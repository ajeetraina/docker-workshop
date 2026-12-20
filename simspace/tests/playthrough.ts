// Scripted playthrough of every Simspace lab, run against the REAL simulator
// engine that ships in the dockersamples/simspace-authoring image:
//
//   cd simspace && docker compose run --rm test
//
// For each labs/<id>/ there must be a tests/<id>.yaml listing one or more
// `runs`. Each run starts from a fresh simulator (like pressing Reset) and
// executes its steps in order, asserting per step:
//   run:       the command line typed into the terminal
//   exit:      expected exit code (default 0)
//   matched:   expected scenario id ("" = no scenario: unmatched default)
//   contains:  substring expected somewhere in the output (stdout + stderr)
//   completes: expected milestone step id (omit = must complete nothing)
//
// Lab-level checks:
//   - every scenario in simulator.yaml is exercised by at least one step
//     ("test every supported simulated command");
//   - a run with `completesLab: true` completes every step declared in
//     labspace.yaml (the lab's completion condition is reachable);
//   - every step with a non-zero exit writes an error (no silent failures),
//     and the unmatched default exits non-zero.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { parse } from "/usr/local/app/node_modules/yaml/dist/index.js";
import { Simulator } from "/usr/local/app/packages/simulator/src/engine/index.ts";

const labsDir = process.argv[2] ?? "/labs";
const testsDir = "/tests";

let failures = 0;
let assertions = 0;
const fail = (msg: string) => {
  failures++;
  console.log(`    ✗ ${msg}`);
};

for (const id of readdirSync(labsDir).sort()) {
  const labDir = join(labsDir, id);
  if (!existsSync(join(labDir, "labspace.yaml"))) continue;
  console.log(`\n── ${id} ──`);

  const labspace = parse(readFileSync(join(labDir, "labspace.yaml"), "utf8"));
  const spec = readFileSync(join(labDir, labspace.simulator), "utf8");
  const scenarioIds: string[] = parse(spec).scenarios.map((s: { id: string }) => s.id);
  const stepIds: string[] = (labspace.sections ?? []).flatMap(
    (s: { steps?: { id: string }[] }) => (s.steps ?? []).map((st) => st.id),
  );

  const casePath = join(testsDir, `${id}.yaml`);
  if (!existsSync(casePath)) {
    fail(`missing test file tests/${id}.yaml`);
    continue;
  }
  const cases = parse(readFileSync(casePath, "utf8"));
  const hit = new Set<string>();
  let labCompletable = false;

  for (const run of cases.runs) {
    const sim = new Simulator({ spec, files: labspace.files ?? {} });
    const done = new Set<string>();
    let runFailures = 0;
    for (const step of run.steps) {
      const out = sim.execute(step.run, "host");
      const text = out.lines.map((l: { text?: string }) => l.text ?? "").join("\n");
      const expectExit = step.exit ?? 0;
      const where = `[${run.name}] \`${step.run}\``;
      assertions++;
      const before = failures;
      if (out.exit !== expectExit) fail(`${where}: exit ${out.exit}, expected ${expectExit}\n${text}`);
      if (step.matched !== undefined && out.matched !== step.matched)
        fail(`${where}: matched "${out.matched}", expected "${step.matched}"`);
      if (step.contains !== undefined && !text.includes(step.contains))
        fail(`${where}: output lacks "${step.contains}"\n${text}`);
      if ((out.completes ?? undefined) !== (step.completes ?? undefined))
        fail(`${where}: completes "${out.completes}", expected "${step.completes}"`);
      if (out.exit !== 0 && text.trim() === "") fail(`${where}: non-zero exit with no message`);
      runFailures += failures - before;
      if (out.matched) hit.add(out.matched);
      if (out.completes) done.add(out.completes);
    }
    if (run.completesLab) {
      const missing = stepIds.filter((s) => !done.has(s));
      if (missing.length) fail(`[${run.name}] lab not complete; missing steps: ${missing.join(", ")}`);
      else labCompletable = true;
    }
    console.log(`  ${runFailures ? "✗" : "✓"} ${run.name} (${run.steps.length} commands)`);
  }

  const unhit = scenarioIds.filter((s) => !hit.has(s));
  if (unhit.length) fail(`scenarios never exercised: ${unhit.join(", ")}`);
  else console.log(`  ✓ all ${scenarioIds.length} scenarios exercised`);
  if (!labCompletable) fail("no run with completesLab: true completed every step");
  else console.log(`  ✓ completion condition reachable (${stepIds.length} steps)`);
}

console.log(`\n${assertions} command(s) checked, ${failures} failure(s).`);
process.exit(failures ? 1 : 0);
