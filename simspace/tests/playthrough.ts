// Plays every generated Simspace lab through the REAL simulator engine shipped
// in the dockersamples/simspace-authoring image, and checks the labs against
// the Labspace docs they were generated from:
//
//   cd simspace && docker compose run --rm test
//
// For every lab, section by section (in order, like a learner):
//   1. Run buttons: every runnable code block (parsed with the same markdown
//      parser the app uses) is executed exactly as the Run button sends it.
//      It must match a scenario, exit 0, and print EITHER the simulated notice
//      OR output that appears verbatim, line for line, in the source docs page.
//   2. Typed lines: every line of every block is typed on its own. It must be
//      handled by a scenario (standalone commands succeed; fragments of a
//      multi-line command return an error pointing to the Run button).
//   3. Completion: running the blocks completes every milestone step.
//   4. Coverage: every scenario is exercised (except replay fallbacks).
//   5. Unknown commands exit 127 with an error.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { parse } from "/usr/local/app/node_modules/yaml/dist/index.js";
import { fromMarkdown } from "/usr/local/app/node_modules/mdast-util-from-markdown/index.js";
import { Simulator } from "/usr/local/app/packages/simulator/src/engine/index.ts";

const labsDir = process.argv[2] ?? "/labs";
const docsDir = process.argv[3] ?? "/docs";
const expectedDir = process.argv[4] ?? "/expected";
const labspacesDir = process.argv[5] ?? "/labspaces";
const ACK = "✓ Command accepted. The workshop instructions describe what to expect.";

let failures = 0, runs = 0, typed = 0, documented = 0;
const fail = (m: string) => { failures++; if (failures <= 60) console.log(`    ✗ ${m}`); };

function codeNodes(tree: any): any[] {
  const out: any[] = [];
  const walk = (n: any) => { if (n.type === "code") out.push(n); (n.children ?? []).forEach(walk); };
  walk(tree);
  return out;
}
// Docs text with list indentation and blockquote markers removed, for verbatim checks.
const normalize = (t: string) => t.split("\n").map((l) => l.replace(/^[\s>]*/, "").trimEnd()).join("\n");

for (const id of readdirSync(labsDir).sort()) {
  const labDir = join(labsDir, id);
  if (!existsSync(join(labDir, "labspace.yaml"))) continue;
  const labspace = parse(readFileSync(join(labDir, "labspace.yaml"), "utf8"));
  const spec = readFileSync(join(labDir, labspace.simulator), "utf8");
  const scenarioIds: string[] = parse(spec).scenarios.map((s: any) => s.id);
  const stepIds: string[] = labspace.sections.flatMap((s: any) => (s.steps ?? []).map((x: any) => x.id));
  const sim = new Simulator({ spec });
  const typedSim = new Simulator({ spec }); // typed lines must not disturb the Run playthrough
  // What the generator intended each Run block to print, in page order.
  const expected: { page: number; text: string; output: string[] }[] =
    JSON.parse(readFileSync(join(expectedDir, `${id}.json`), "utf8"));
  let ei = 0;
  const hit = new Set<string>(), done = new Set<string>();
  const before = failures;
  let labRuns = 0, labDocumented = 0;

  for (const section of labspace.sections) {
    const md = readFileSync(join(labDir, section.contentPath), "utf8");
    const srcPath = md.match(/Generated from ((?:docs|labspaces)\/\S+)/)?.[1];
    if (!srcPath) { fail(`${id}: ${section.contentPath} has no source marker`); continue; }
    const source = normalize(readFileSync(srcPath.replace(/^docs/, docsDir).replace(/^labspaces/, labspacesDir), "utf8"));
    const blocks = codeNodes(fromMarkdown(md)).filter((n) => !(n.meta ?? "").split(/\s+/).includes("no-run-button"));

    for (const b of blocks) {
      const where = `${id} › ${section.title}: \`${b.value.split("\n")[0].slice(0, 70)}\``;
      // 1. Run button
      const out = sim.execute(b.value.trim(), "host");
      runs++; labRuns++;
      if (!out.matched) fail(`${where}: Run is not handled by any scenario`);
      else hit.add(out.matched);
      if (out.exit !== 0) fail(`${where}: Run exited ${out.exit}`);
      if (out.completes) done.add(out.completes);
      const lines = out.lines.map((l: any) => l.text ?? "");
      const exp = expected[ei++];
      if (!exp || exp.text !== b.value.trim()) fail(`${where}: Run block order differs from generator manifest`);
      else if (JSON.stringify(lines) !== JSON.stringify(exp.output))
        fail(`${where}: printed ${JSON.stringify(lines).slice(0, 160)}\n      expected ${JSON.stringify(exp.output).slice(0, 160)}`);
      if (!(lines.length === 1 && lines[0] === ACK)) {
        documented++; labDocumented++;
        const printed = normalize(lines.join("\n")).replace(/^\n+|\n+$/g, "");
        if (!source.includes(printed)) fail(`${where}: printed output is not verbatim from ${srcPath}\n${printed}`);
      }
      // 2. Typed lines: each raw line (the validator's view), plus each
      //    `\`-continued command joined into one line (how a learner types it).
      const typedLines = b.value.split("\n");
      {
        let acc = "";
        for (const raw of b.value.split("\n")) {
          const l = raw.trim();
          if (l.includes("<<")) break; // heredoc bodies aren't typed commands
          if (!l || l.startsWith("#")) continue;
          if (acc || l.endsWith("\\")) {
            acc += (acc ? " " : "") + l.replace(/\\$/, "").trim();
            if (!l.endsWith("\\")) { typedLines.push(acc); acc = ""; }
          }
        }
      }
      for (const raw of typedLines) {
        let line = raw.trim();
        if (!line || line.startsWith("#") || line.startsWith("/")) continue;
        if (line.startsWith("!")) line = line.slice(1).trim();
        const t = typedSim.execute(line, "host");
        typed++;
        // A flag-only continuation line (`--name x \`) has no command word, so it
        // falls through to the unmatched error, which points to the Run buttons.
        if (!t.matched) {
          if (!(line.startsWith("-") && t.exit === 127)) fail(`${where}: typed line not handled: \`${line}\``);
        } else hit.add(t.matched);
        if (t.exit !== 0 && !t.lines.some((l: any) => (l.text ?? "").includes("Run button")))
          fail(`${where}: typed line \`${line}\` failed without guidance`);
      }
    }
  }

  // 1b. Re-run pass: replay every Run block again with the learner already on
  //     that page (state `page` pinned), as when a command is run twice. It
  //     must print the same expected output.
  const rerun = new Simulator({ spec });
  let ri = 0;
  labspace.sections.forEach((section: any, si: number) => {
    const md = readFileSync(join(labDir, section.contentPath), "utf8");
    for (const b of codeNodes(fromMarkdown(md)).filter((n) => !(n.meta ?? "").split(/\s+/).includes("no-run-button"))) {
      rerun.setControl("page", si + 1);
      const out = rerun.execute(b.value.trim(), "host");
      if (out.matched) hit.add(out.matched);
      const exp = expected[ri++];
      const lines = out.lines.map((l: any) => l.text ?? "");
      if (exp && JSON.stringify(lines) !== JSON.stringify(exp.output))
        fail(`${id} › ${section.title} (re-run): \`${b.value.split("\n")[0].slice(0, 60)}\` printed ${JSON.stringify(lines).slice(0, 120)}`);
    }
  });

  // 3. Completion
  const missing = stepIds.filter((s) => !done.has(s));
  if (missing.length) fail(`${id}: steps never completed: ${missing.join(", ")}`);
  // 4. Coverage
  // "-any" scenarios cover a repeated command run from another page; flag-led
  // fragment scenarios exist for the validator's per-line check only.
  // Fragment scenarios (stderr pointing at the Run button) back the validator's
  // per-line check; typed lines are verified above, so they're not required here.
  const flagOnly = new Set(parse(spec).scenarios.filter((s: any) => s.then.stderr).map((s: any) => s.id));
  const unhit = scenarioIds.filter((s) => !hit.has(s) && !s.endsWith("-any") && !flagOnly.has(s));
  if (unhit.length) fail(`${id}: scenarios never exercised: ${unhit.slice(0, 10).join(", ")}${unhit.length > 10 ? "…" : ""}`);
  // 5. Unknown command
  const u = sim.execute("definitely-not-a-workshop-command --x", "host");
  if (u.exit !== 127 || u.matched) fail(`${id}: unknown command did not fail with 127`);

  if (ei !== expected.length) fail(`${id}: ${expected.length - ei} manifest blocks were not found in the pages`);
  console.log(`  ${failures === before ? "✓" : "✗"} ${id}: ${labspace.sections.length} pages, ${labRuns} Run blocks ` +
    `(${labDocumented} with documented output), ${stepIds.length - missing.length}/${stepIds.length} steps, ` +
    `${scenarioIds.length} scenarios`);
}

console.log(`\n${runs} Run blocks (${documented} printing documented output), ${typed} typed lines, ${failures} failure(s).`);
process.exit(failures ? 1 : 0);
