// Generates one Simspace lab per Labspace track from the EXISTING, tested
// workshop content in ../docs — nothing is invented:
//
//   cd simspace && docker compose run --rm generate
//
// For every page of a track (as listed in ../mkdocs.yml `nav`):
//   - the page's markdown becomes a lab section. Only MkDocs-specific syntax is
//     converted (admonitions → GitHub alerts, content tabs → bold labels,
//     links → absolute Labspace URLs); the wording is unchanged.
//   - every shell code block becomes runnable in the simulated terminal.
//   - a command prints the output block that FOLLOWS it in the docs, verbatim.
//     When the docs show no output for a command, the terminal prints a
//     one-line "(simulated)" notice instead of inventing output.
//
// Runs inside the dockersamples/simspace-authoring image so command matching
// uses the simulator engine's own tokenizer and parser.
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync, copyFileSync, readdirSync } from "node:fs";
import { join, dirname, normalize, posix } from "node:path";
import { parse, stringify } from "/usr/local/app/node_modules/yaml/dist/index.js";
import { tokenize, parseCommand } from "/usr/local/app/packages/simulator/src/engine/commands.ts";

const repo = process.argv[2] ?? "/repo";
const DOCS = join(repo, "docs");
const OUT = join(repo, "simspace", "labs");
const SITE = "https://www.dockerworkshop.com/";

export const ACK = "✓ Command accepted. The workshop instructions describe what to expect.";
const FRAGMENT = [
  "simspace: this line is only part of a multi-line command in the instructions.",
  "Use the Run button on its code block to run the whole command.",
];
const UNMATCHED = [
  "simspace: this command isn't part of this lab.",
  "Use the Run buttons in the instructions, or type a command exactly as shown.",
];

// ---------------------------------------------------------------- nav
// `file` is relative to docs/, or to the repo root for Labspace lessons (`lab`).
type Page = { titles: string[]; file: string; lab?: boolean; images?: string[] };

/** Lab lessons are written for a real terminal on the learner's machine. In the
 *  simulated lab, change only the few sentences where that is not true. */
function forSimulator(src: string): string {
  return src
    .replace(/^> \*\*How this lab works\.\*\*.*\n(?:> .*\n)*/m,
      "> **How this lab works.** This is a simulated lab. Press **Run** on a command to see it in the\n" +
      "> terminal. Nothing runs on your machine.\n")
    .replace(/Use the terminal tabs — they're your own\s+machine, where `sbx` can create microVMs\./,
      "Use the terminal tabs. They are simulated here.")
    .replace(/Press \*\*Ctrl\+C\*\* in the terminal where you ran `start-labspace\.sh` to\s+stop[^.]*\.\s*/, "");
}

/** A Labspace's own lessons (labspaces/sbx/<id>/labspace/), in labspace.yaml order.
 *  `slides` adds pictures from the visual guide under a lesson's title. */
function labLessons(track: any): Page[] {
  const dir = posix.join("labspaces", "sbx", track.labspace, "labspace");
  const spec = parse(readFileSync(join(repo, dir, "labspace.yaml"), "utf8"));
  const guide = track.guide ? readFileSync(join(DOCS, track.guide), "utf8") : "";
  const slides: Record<string, string[]> = track.slides ?? {};
  const known = new Set(spec.sections.map((s: any) => s.contentPath));
  for (const k of Object.keys(slides)) if (!known.has(k)) throw new Error(`${track.id}: slides for unknown lesson ${k}`);
  return spec.sections.map((s: any) => ({
    titles: [s.title], file: posix.join(dir, s.contentPath), lab: true,
    images: (slides[s.contentPath] ?? []).map((n) => {
      const m = guide.match(new RegExp(`!\\[([^\\]]*)\\]\\((images/${n}\\.webp)\\)`));
      if (!m) throw new Error(`${track.id}: ${n} is not in docs/${track.guide}`);
      return `![${m[1]}](/${posix.join(posix.dirname(track.guide), m[2])})`;
    }),
  }));
}

function loadNav(): any[] {
  const raw = readFileSync(join(repo, "mkdocs.yml"), "utf8").replace(/!!python\/name:\S*/g, "");
  return parse(raw).nav;
}

function findGroup(items: any[], path: string[]): any[] {
  let cur: any = items;
  for (const name of path) {
    const hit = (cur as any[]).find((it) => typeof it === "object" && name in it);
    if (!hit) throw new Error(`nav group not found: ${path.join(" > ")}`);
    cur = hit[name];
  }
  return cur;
}

function flatten(items: any[], prefix: string[], exclude: string[]): Page[] {
  const out: Page[] = [];
  for (const it of items) {
    const [title, v] = Object.entries(it)[0] as [string, any];
    if (Array.isArray(v)) {
      if (exclude.includes(title)) continue;
      out.push(...flatten(v, [...prefix, title], []));
    } else out.push({ titles: [...prefix, title], file: v });
  }
  return out;
}

// ------------------------------------------- MkDocs → Simspace markdown
const ALERT: Record<string, string> = {
  note: "NOTE", info: "NOTE", abstract: "NOTE", summary: "NOTE", example: "NOTE", question: "NOTE", quote: "NOTE",
  tip: "TIP", hint: "TIP", success: "TIP", check: "TIP", done: "TIP",
  warning: "WARNING", caution: "WARNING", attention: "WARNING",
  danger: "CAUTION", error: "CAUTION", failure: "CAUTION", fail: "CAUTION", bug: "CAUTION",
  important: "IMPORTANT",
};
const indentOf = (l: string) => l.length - l.trimStart().length;

/** Admonitions (!!! / ???) → GitHub alerts; content tabs (=== "x") → bold label + body. */
function convertBlocks(lines: string[]): string[] {
  const out: string[] = [];
  let inFence: string | null = null;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const fence = line.trimStart().match(/^(`{3,}|~{3,})/);
    if (fence) {
      if (!inFence) inFence = fence[1];
      else if (line.trim().startsWith(inFence) && line.trim().replace(/[`~]/g, "") === "") inFence = null;
      out.push(line);
      continue;
    }
    if (inFence) { out.push(line); continue; }
    const adm = line.match(/^(\s*)(?:!!!|\?\?\?\+?)\s+([\w-]+)(?:[^"\n]*"([^"]*)")?\s*$/);
    const tab = line.match(/^(\s*)===\+?\s+"([^"]*)"\s*$/);
    if (!adm && !tab) { out.push(line); continue; }
    const base = (adm ?? tab)![1];
    const bodyIndent = base.length + 4;
    const body: string[] = [];
    let j = i + 1;
    for (; j < lines.length; j++) {
      const l = lines[j];
      if (l.trim() === "" || indentOf(l) >= bodyIndent) body.push(l.trim() === "" ? "" : l.slice(bodyIndent));
      else break;
    }
    while (body.length && body[body.length - 1] === "") { body.pop(); j--; }
    while (j > i + 1 && lines[j - 1]?.trim() === "" && body.length === 0) j--;
    const inner = convertBlocks(body);
    if (adm) {
      const type = ALERT[adm[2].toLowerCase()] ?? "NOTE";
      out.push(`${base}> [!${type}]`);
      if (adm[3]) out.push(`${base}> **${adm[3]}**`, `${base}>`);
      for (const l of inner) out.push(l === "" ? `${base}>` : `${base}> ${l}`);
    } else {
      out.push(`${base}**${tab![2]}**`, "");
      for (const l of inner) out.push(l === "" ? "" : base + l);
    }
    out.push("");
    i = j - 1;
  }
  return out;
}

// --------------------------------------------------------- code blocks
type Block = {
  start: number; end: number; prefix: string; fence: string;
  lang: string; info: string; body: string[];
};

function findBlocks(lines: string[]): Block[] {
  const blocks: Block[] = [];
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^([\s>]*?)(`{3,}|~{3,})\s*([^`]*)$/);
    if (!m) continue;
    const prefix = m[1], fence = m[2], info = m[3].trim();
    const body: string[] = [];
    let j = i + 1;
    for (; j < lines.length; j++) {
      let l = lines[j];
      l = l.startsWith(prefix) ? l.slice(prefix.length) : l.replace(/^[\s>]*/, "");
      if (l.trim().startsWith(fence[0].repeat(fence.length)) && l.trim().replace(new RegExp(`\\${fence[0]}`, "g"), "") === "") break;
      body.push(l);
    }
    blocks.push({ start: i, end: j, prefix, fence, lang: info.split(/\s+/)[0].toLowerCase(), info, body });
    i = j;
  }
  return blocks;
}

const CLI = new Set(("docker sbx kubectl git curl cd export npm npx node python python3 pip pip3 brew mkdir cat echo ls " +
  "helm kind dhictl cagent ssh op wget chmod sudo apt apt-get make go uv uvx source set winget wsl code open gh cp mv rm " +
  "touch psql bash sh jq tar unzip ollama vi nano scp systemctl journalctl free df top htop nproc uname ping nslookup dig " +
  "sed grep tee env printenv which pnpm yarn java mvn gradle mcp-gateway docker-compose rpi-eeprom-update vcgencmd lsblk " +
  "tail head watch kill ps lscpu cosign syft grype trivy openssl base64 history clear exit").split(" "));
const looksLikeCommand = (body: string[]) => {
  const first = body.find((l) => l.trim() !== "")?.trim() ?? "";
  if (first.startsWith("$ ")) return true;
  const tok = first.split(/\s+/)[0].replace(/^\.\//, "");
  return CLI.has(tok) || first.startsWith("./") || /^[A-Z_]+=\S+\s+\S/.test(first) || first.startsWith("$env:");
};
const SHELL = new Set(["bash", "sh", "shell", "zsh", "console", "powershell", "pwsh", "ps1", "ps"]);
const OUTPUT_LANGS = new Set(["", "text", "plaintext", "output", "txt"]);
const OUTPUT_HINT = /\b(output|you'll see|you will see|you should see|should see|see something like|get back|returns?|response|results?|prints?|shows?|displays?|looks? like|expected|similar to|like this)\b/i;

// ------------------------------------------------------------ helpers
const slug = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, "").trim().replace(/\s+/g, "-");
const isRel = (u: string) => !/^([a-z][a-z0-9+.-]*:|#|\/\/|\/)/i.test(u);

function pageUrl(docPath: string, anchor = "") {
  let p = docPath.replace(/\.md$/, "");
  p = p.endsWith("index") ? p.slice(0, -5) : p + "/";
  return SITE + p.replace(/^\/+/, "") + anchor;
}

// ----------------------------------------------------------- generate
type Scen = { key: string; when: any; output: string[]; completes?: string; weight: number; fragment?: boolean; page: number };

const manifest = parse(readFileSync(join(repo, "simspace", "tracks.yaml"), "utf8"));
const tracks = manifest.tracks;
const forced: { doc: string; first_line: string }[] = manifest.outputs ?? [];
const forcedUsed = new Set<string>();
// Blocks that follow a command but are not its output (e.g. a prompt to type).
const notOutput: { doc: string; first_line: string }[] = manifest.not_outputs ?? [];
const nav = loadNav();

for (const d of existsSync(OUT) ? readdirSync(OUT) : []) rmSync(join(OUT, d), { recursive: true, force: true });

let total = { labs: 0, pages: 0, blocks: 0, withOutput: 0 };
const report: string[] = [];
const pairs: string[] = ["# Command → documented output pairings\n\nGenerated for review: each command below prints this output block, taken verbatim from the docs page.\n"];

tracks.forEach((track: any, ti: number) => {
  const pages = track.labspace ? labLessons(track) : flatten(findGroup(nav, track.nav), [], track.exclude ?? []);
  const trackUrl = (p: Page) => (track.labspace ? `${SITE}labspace/${track.labspace}/` : pageUrl(p.file));
  const labDir = join(OUT, track.id);
  const scen: Scen[] = [];
  const sections: any[] = [];
  const expected: { page: number; text: string; output: string[] }[] = [];
  const usedSlugs = new Set<string>();

  pages.forEach((page, pi) => {
    const srcPath = page.lab ? page.file : `docs/${page.file}`;
    let src = readFileSync(join(repo, srcPath), "utf8");
    if (page.lab) src = forSimulator(src);
    if (page.images?.length) src = src.replace(/^(# .*\n)/, `$1\n${page.images.join("\n\n")}\n`);
    let lines = convertBlocks(src.replace(/\r\n/g, "\n").split("\n"));
    const blocks = findBlocks(lines);
    // Some pages label terminal transcripts with another language (e.g. `json`
    // in the Offload track). If the first line is clearly a shell command, treat
    // the block like an unlabeled transcript: command, then its output.
    for (const b of blocks)
      if (!SHELL.has(b.lang) && !OUTPUT_LANGS.has(b.lang) && b.lang !== "mermaid" && looksLikeCommand(b.body)) b.lang = "";
    const replace = new Map<number, string[]>(); // block start → new lines (whole block)
    const runnable: { text: string; output: string[] | null; perLine: string[]; fragments: string[] }[] = [];

    blocks.forEach((b, bi) => {
      const fenceLine = (info: string) => `${b.prefix}${b.fence}${info}`;
      const bodyLines = (body: string[]) => body.map((l) => (l === "" ? b.prefix.trimEnd() : b.prefix + l));
      const close = `${b.prefix}${b.fence}`;
      const isConsole = b.lang === "console" || (b.body.some((l) => l.startsWith("$ ")) && (b.lang === "" || SHELL.has(b.lang)));
      const shell = SHELL.has(b.lang) || (b.lang === "" && looksLikeCommand(b.body));
      if (!shell) {
        // Non-runnable: keep as-is, just suppress the Run button.
        const info = b.info ? `${b.info} no-run-button` : "text no-run-button";
        replace.set(b.start, [fenceLine(info), ...bodyLines(b.body), close]);
        return;
      }
      let cmdBody = b.body, inlineOut: string[] | null = null;
      if (isConsole) {
        cmdBody = b.body.filter((l) => l.startsWith("$ ")).map((l) => l.slice(2));
        const rest = b.body.filter((l) => !l.startsWith("$ "));
        if (rest.some((l) => l.trim())) inlineOut = rest;
      }
      // Unlabeled transcript: a command followed by its output in one block
      // (e.g. `docker model --help` + help text). Split at the first line that
      // isn't a command, comment, or continuation; the rest is its output.
      if (b.lang === "" && !isConsole && !b.body.join("\n").includes("<<")) {
        let cut = -1;
        for (let k = 1; k < b.body.length; k++) {
          const l = b.body[k].trim(), prev = b.body[k - 1].trim();
          if (!l || l.startsWith("#") || prev.endsWith("\\")) continue;
          if (!looksLikeCommand([l])) { cut = k; break; }
        }
        if (cut > 0 && b.body.slice(cut).some((l) => l.trim())) {
          cmdBody = b.body.slice(0, cut);
          inlineOut = b.body.slice(cut);
          while (inlineOut.length && inlineOut[0].trim() === "") inlineOut = inlineOut.slice(1);
        }
      }
      while (cmdBody.length && cmdBody[cmdBody.length - 1].trim() === "") cmdBody = cmdBody.slice(0, -1);
      const text = cmdBody.join("\n").trim();
      if (!text) return;

      // Output = console output, or the next block if the docs present it as output.
      let output = inlineOut;
      const next = blocks[bi + 1];
      if (!output && next) {
        const between = lines.slice(b.end + 1, next.start).join("\n");
        const noHeading = !/^\s*#/m.test(between) && between.length < 400;
        const nextShell = SHELL.has(next.lang) || (next.lang === "" && looksLikeCommand(next.body));
        const firstLine = next.body.find((l) => l.trim() !== "")?.trim();
        const f = forced.find((x) => x.doc === page.file && x.first_line === firstLine);
        if (notOutput.some((x) => x.doc === page.file && x.first_line === firstLine)) { /* not output */ }
        else if (f) { output = next.body; forcedUsed.add(JSON.stringify(f)); }
        else if (noHeading && !nextShell && next.lang !== "mermaid") {
          const hint = OUTPUT_HINT.test(between);
          if ((OUTPUT_LANGS.has(next.lang) && (between.trim() === "" || hint)) || (!OUTPUT_LANGS.has(next.lang) && hint))
            output = next.body;
        }
      }
      if (output) { while (output.length && output[output.length - 1].trim() === "") output = output.slice(0, -1); }
      if (output) pairs.push(`## ${track.id} — ${srcPath}\n\nCommand:\n\n\`\`\`\n${text}\n\`\`\`\n\nOutput (${output.length} lines${inlineOut ? ", from the same block in the docs" : ""}):\n\n\`\`\`\n${output.slice(0, 8).join("\n")}${output.length > 8 ? "\n…" : ""}\n\`\`\`\n`);

      const lang = b.lang === "powershell" || b.lang === "pwsh" || b.lang === "ps1" || b.lang === "ps" ? "console" : "bash";
      const newLines = [fenceLine(lang), ...bodyLines(cmdBody), close];
      if (inlineOut) newLines.push("", fenceLine("text no-run-button"), ...bodyLines(inlineOut), close);
      replace.set(b.start, newLines);

      // Typed variants. The validator checks every raw line of a Run block, and
      // learners may type lines by hand, so each line needs a scenario:
      //  - standalone commands (continuations joined) print the same notice;
      //  - lines that are only part of a larger command (heredoc bodies,
      //    `\` continuations, shell control words) return an error pointing
      //    the learner at the block's Run button instead of pretending to work.
      const perLine: string[] = [];
      const fragments: string[] = [];
      let heredoc: string | null = null;
      let acc = "";
      for (const raw of cmdBody) {
        let l = raw.trim();
        if (!l || l.startsWith("#") || l.startsWith("/")) { if (heredoc && l === heredoc) heredoc = null; continue; }
        if (l.startsWith("!")) l = l.slice(1).trim();
        if (heredoc) { fragments.push(l); if (l === heredoc) heredoc = null; continue; }
        const continued = acc !== "";
        const control = !continued && (/^(if|then|else|elif|fi|for|do|done|while|until|case|esac|\{|\}|\)|;;|EOF)\b/.test(l) || l.startsWith("-"));
        if (continued || control) fragments.push(l);
        if (!control) {
          acc += (acc ? " " : "") + l.replace(/\\$/, "").trim();
          if (!l.endsWith("\\")) { perLine.push(acc); acc = ""; }
          else if (!continued) fragments.push(l);
        }
        const hd = l.match(/<<-?\s*['"]?([A-Za-z_][A-Za-z0-9_]*)['"]?/);
        if (hd) { heredoc = hd[1]; if (acc) { perLine.push(acc); acc = ""; } }
      }
      if (acc) perLine.push(acc);
      runnable.push({ text, output, perLine, fragments });
    });

    // Rebuild markdown with replaced blocks.
    const outLines: string[] = [];
    for (let i = 0; i < lines.length; i++) {
      const b = blocks.find((x) => x.start === i);
      if (b && replace.has(i)) { outLines.push(...replace.get(i)!); i = b.end; continue; }
      if (b) { for (let k = b.start; k <= b.end; k++) outLines.push(lines[k]); i = b.end; continue; }
      outLines.push(lines[i]);
    }

    // Links and images, outside code blocks only.
    const docDir = posix.dirname(page.file);
    let fenceOpen: string | null = null;
    const finalLines = outLines.map((l) => {
      const f = l.replace(/^[\s>]*/, "").match(/^(`{3,}|~{3,})/);
      if (f) { fenceOpen = fenceOpen ? null : f[1]; return l; }
      if (fenceOpen) return l;
      l = l.replace(/(!?)\[([^\]]*)\]\(([^)\s]+)((?:\s+"[^"]*")?)\)(\{[^}]*\})?/g, (all, bang, text, url, title) => {
        if (!isRel(url)) return `${bang}[${text}](${url}${title})`;
        const [path, anchor = ""] = url.split("#");
        const target = posix.normalize(posix.join(docDir, decodeURIComponent(path)));
        if (bang || /\.(png|jpe?g|gif|svg|webp)$/i.test(path)) {
          // MkDocs publishes docs/<path> at /<path>; Simspace is served from
          // the same site, so reference the Labspace copy instead of duplicating it.
          if (!existsSync(join(DOCS, target))) throw new Error(`missing image ${target} in docs/${page.file}`);
          return `${bang}[${text}](/${target}${title})`;
        }
        if (path === "") return `[${text}](${pageUrl(page.file, "#" + anchor)})`;
        if (path.endsWith(".md")) return `[${text}](${pageUrl(target, anchor ? "#" + anchor : "")})`;
        return `[${text}](${SITE}${target}${anchor ? "#" + anchor : ""})`;
      });
      l = l.replace(/(<img[^>]*\ssrc=")([^"]+)(")/g, (all, a, src, c) => {
        if (!isRel(src)) return all;
        const target = posix.normalize(posix.join(docDir, src));
        if (!existsSync(join(DOCS, target))) throw new Error(`missing image ${target} in docs/${page.file}`);
        return `${a}/${target}${c}`;
      });
      return l;
    });

    let md = finalLines.join("\n").replace(/\$\$/g, "\\$\\$");
    const header = [`<!-- Generated from ${srcPath} by simspace/generator/generate.ts. Edit the ${page.lab ? "lesson" : "docs page"}, not this file. -->`, ""];
    if (pi === 0) {
      header.push(
        "> [!IMPORTANT]",
        `> **This lab follows the [${track.title}](${trackUrl(page)}) Labspace track.** ` +
          "Commands run in the browser, not on your machine, and print the output shown in the workshop " +
          "instructions. To run them on your own machine, follow the Labspace track." +
          (track.guide ? ` Prefer pictures? See the [visual guide](${pageUrl(track.guide)}).` : ""),
        "",
      );
    }
    md = header.join("\n") + "\n" + md;
    const contentPath = `pages/${page.lab ? posix.basename(page.file) : page.file}`;
    mkdirSync(dirname(join(labDir, contentPath)), { recursive: true });
    writeFileSync(join(labDir, contentPath), md.endsWith("\n") ? md : md + "\n");

    // Section + milestone.
    let title = page.titles.join(" › ");
    let s = slug(title);
    for (let n = 2; usedSlugs.has(s); n++) { title = `${page.titles.join(" › ")} (${n})`; s = slug(title); }
    usedSlugs.add(s);
    const section: any = { title, contentPath };
    if (runnable.length) {
      const stepId = `page-${String(pi + 1).padStart(2, "0")}`;
      section.steps = [{ id: stepId, title: `Run the commands on “${page.titles[page.titles.length - 1]}”` }];
      runnable.forEach((r, ri) => {
        const isLast = ri === runnable.length - 1;
        const out = r.output ?? [ACK];
        expected.push({ page: pi + 1, text: r.text, output: out });
        addScenario(scen, pi + 1, r.text, out, isLast ? stepId : undefined);
        if (r.perLine.length > 1 || (r.perLine.length === 1 && r.perLine[0] !== r.text))
          r.perLine.forEach((pl) => addScenario(scen, pi + 1, pl, r.perLine.length === 1 ? out : [ACK], undefined));
        r.fragments.forEach((fl) => addScenario(scen, pi + 1, fl, FRAGMENT, undefined, true));
      });
    }
    sections.push(section);
    total.pages++;
    total.blocks += runnable.length;
    total.withOutput += runnable.filter((r) => r.output).length;
    report.push(`${track.id}\t${page.file}\t${runnable.length} commands\t${runnable.filter((r) => r.output).length} with documented output`);
  });

  // ---- simulator.yaml. `page` (state) is the page of the last workshop
  // command the learner ran. A command that appears on several pages with
  // different documented output (or different milestones) resolves by page:
  // the occurrence on the current page, else the next one ahead, else the last.
  const groups = new Map<string, Scen[]>();
  for (const s of scen) groups.set(s.key, [...(groups.get(s.key) ?? []), s]);
  const scenarios: any[] = [];
  const npages = pages.length;
  let gi = 0;
  for (let [key, list] of groups) {
    gi++;
    if (list.some((x) => !x.fragment)) list = list.filter((x) => !x.fragment);
    // Variants per page, in order; identical consecutive repeats collapse.
    const sig = (x: Scen) => JSON.stringify([x.output, x.completes ?? null, x.fragment ?? false]);
    const perPage = new Map<number, Scen[]>();
    for (const x of list) {
      const arr = perPage.get(x.page) ?? [];
      if (!arr.length || sig(arr[arr.length - 1]) !== sig(x)) arr.push(x);
      else if (x.completes && !arr[arr.length - 1].completes) arr[arr.length - 1] = x;
      perPage.set(x.page, arr);
    }
    const pagesWith = [...perPage.keys()].sort((x, y) => x - y);
    const all = pagesWith.flatMap((pg) => perPage.get(pg)!);
    if (new Set(all.map(sig)).size === 1) {
      const sc = toScenario(`c${gi}`, all[0]);
      if (pagesWith.length === 1 && !all[0].fragment) sc.then.state = { page: all[0].page };
      scenarios.push(sc);
      continue;
    }
    // `seq.c<n>` = "<page>:<k>": the next variant to show on that page. A
    // repeated command shows the current page's variants in order (staying on
    // the last); from any other page it shows the first variant of the next
    // page that has one (else the last page's).
    const counter = `seq.c${gi}`;
    const show = (id: string, x: Scen, when: Record<string, any>, k: number, n: number) => {
      const sc = toScenario(id, x);
      sc.when.state = when;
      if (!x.fragment) sc.then.state = { page: x.page, [counter]: `${x.page}:${Math.min(k + 1, n - 1)}` };
      scenarios.push(sc);
    };
    for (const pg of pagesWith) {
      const vs = perPage.get(pg)!;
      for (let k = 1; k < vs.length; k++) show(`c${gi}-p${pg}-${k + 1}`, vs[k], { page: pg, [counter]: `${pg}:${k}` }, k, vs.length);
      show(`c${gi}-p${pg}`, vs[0], { page: pg }, 0, vs.length);
    }
    for (let v = 0; v <= npages; v++) {
      if (perPage.has(v)) continue;
      const pg = pagesWith.find((x) => x > v) ?? pagesWith[pagesWith.length - 1];
      const vs = perPage.get(pg)!;
      show(`c${gi}-at${v}-any`, vs[0], { page: v }, 0, vs.length);
    }
  }
  const state: Record<string, any> = { page: 0 };
  // Specific (longer) commands first: matching is prefix-based, first match wins.
  scenarios.sort((a, b) => b._w - a._w);
  scenarios.forEach((s) => delete s._w);

  const simulator = {
    version: "2.0",
    metadata: { id: track.id, title: track.title, summary: `Walkthrough of the ${track.title} Labspace track.` },
    state,
    defaults: { unmatched: { stderr: UNMATCHED, exit: 127 } },
    scenarios,
  };
  const labspace = {
    title: track.title,
    description: track.description,
    version: "2.0.0",
    catalog: {
      title: track.title,
      description: track.description,
      icon: track.icon,
      tags: [track.tag],
      order: ti + 1,
    },
    simulator: "simulator.yaml",
    terminals: [
      { id: "host", title: "Terminal 1", icon: "terminal" },
      ...(track.labspace ? [{ id: "term2", title: "Terminal 2", icon: "terminal" }] : []),
    ],
    sections,
  };
  const banner = "# GENERATED by simspace/generator/generate.ts from ../../../docs — do not edit by hand.\n";
  writeFileSync(join(labDir, "labspace.yaml"), banner + stringify(labspace, { lineWidth: 0, aliasDuplicateObjects: false, defaultStringType: "QUOTE_DOUBLE", defaultKeyType: "PLAIN" }));
  writeFileSync(join(labDir, "simulator.yaml"), banner + stringify(simulator, { lineWidth: 0, aliasDuplicateObjects: false, defaultStringType: "QUOTE_DOUBLE", defaultKeyType: "PLAIN" }));
  mkdirSync(join(repo, "simspace", "generator", "expected"), { recursive: true });
  writeFileSync(join(repo, "simspace", "generator", "expected", `${track.id}.json`), JSON.stringify(expected, null, 1) + "\n");
  total.labs++;
});

function addScenario(list: Scen[], page: number, line: string, output: string[], completes?: string, fragment = false) {
  const raw = tokenize(line.trim());
  const isFlag = (t: string) => t.length > 1 && t[0] === "-";
  // The command path is the leading words before the first flag (the shape
  // the validator and the engine's prefix match both expect).
  const path: string[] = [];
  for (const t of raw) { if (isFlag(t)) break; path.push(t); }
  if (path.length === 0) {
    if (!fragment) throw new Error(`command with no leading command word: ${line}`);
    path.push(raw[0]); // flag-led continuation line: matched by the validator only
  }
  const when: any = { command: path };
  if (!fragment) {
    const cmd = parseCommand(raw);
    const args: Record<string, string | boolean> = {};
    cmd.tokens.slice(path.length).forEach((t, i) => { args[String(i)] = t; });
    for (const [k, v] of Object.entries(cmd.flags)) args[`--${k}`] = v === "" ? true : v;
    if (Object.keys(args).length) when.args = args;
  }
  const n = Object.keys(when.args ?? {}).length;
  list.push({ key: JSON.stringify(when), when, output, completes, weight: fragment ? path.length : 1000 + raw.length * 100 + path.length * 10 + n, fragment, page });
}

function toScenario(id: string, s: Scen, fallback = false): any {
  const sc: any = { id, when: JSON.parse(JSON.stringify(s.when)),
    then: s.fragment ? { stderr: s.output, exit: 1 } : { output: s.output } };
  if (s.completes) sc.completes = s.completes;
  sc._w = s.weight * 10 + (fallback ? 0 : 1);
  return sc;
}

for (const f of forced) if (!forcedUsed.has(JSON.stringify(f))) throw new Error(`tracks.yaml output pairing not found: ${f.doc} / ${f.first_line}`);
writeFileSync(join(repo, "simspace", "generator", "report.tsv"), report.join("\n") + "\n");
writeFileSync(join(repo, "simspace", "generator", "pairings.md"), pairs.join("\n"));
console.log(`Generated ${total.labs} labs, ${total.pages} pages, ${total.blocks} runnable blocks ` +
  `(${total.withOutput} with documented output, ${total.blocks - total.withOutput} show the accepted notice).`);
