// Scenario tests for the Docker Workshop Simspace labs.
//
// Runs each lab's simulator.yaml through the real Simspace engine and checks
// every supported command: exit code, which scenario fired, which step it
// completed, and key output text. It also checks that unsupported commands
// fail (non-zero exit) instead of silently succeeding, and that every step in
// labspace.yaml can be completed by following the lab.
//
// Run from a checkout of github.com/dockersamples/simspace (app/ directory,
// after `npm ci`):
//
//   node scripts/run-ts.mjs /path/to/docker-workshop/simspace/tests/run-scenarios.ts \
//        /path/to/docker-workshop/simspace/labs
//
// scripts/build-simspace.sh --test does this for you.

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { createRequire } from "node:module";
import { Simulator } from "@dockersamples/simspace-simulator";

// `yaml` is resolved from the simspace app checkout we run from (its cwd),
// so this repo needs no node_modules of its own.
const { parse } = createRequire(join(process.cwd(), "package.json"))("yaml");

type Expect = {
  exit?: number;
  matched?: string;
  completes?: string;
  contains?: string;
  fails?: boolean; // any non-zero exit
};
type Case = [string, Expect];

const labsDir = process.argv[2];
if (!labsDir) {
  console.error("usage: run-scenarios.ts <labs-dir>");
  process.exit(2);
}

const CASES: Record<string, Case[]> = {
  "docker-101-first-commands": [
    ["docker version", { exit: 0, matched: "docker-version", completes: "check-version", contains: "Server: Docker Engine" }],
    ["docker --version", { exit: 0, matched: "docker-dash-version", contains: "Docker version" }],
    ["docker images", { exit: 0, matched: "images-empty" }],
    ["docker ps -a", { exit: 0, matched: "ps-all-none", completes: "list-all" }],
    ["docker ps --all", { exit: 0, matched: "ps-all-long-none", completes: "list-all" }],
    ["docker run", { fails: true, matched: "run-no-image" }],
    ["docker run ubuntu", { fails: true, matched: "run-other-image" }],
    ["docker run hello-world", { exit: 0, matched: "run-hello-first", completes: "run-hello-world", contains: "Pulling from library/hello-world" }],
    ["docker ps -a", { exit: 0, matched: "ps-all-one", contains: "eager_turing" }],
    ["docker ps --all", { exit: 0, matched: "ps-all-long-one" }],
    ["docker run hello-world", { exit: 0, matched: "run-hello-again", completes: "run-hello-world", contains: "Hello from Docker!" }],
    ["docker run hello-world:latest", { exit: 0, matched: "run-hello-again" }],
    ["docker ps", { exit: 0, matched: "ps-running", completes: "list-running" }],
    ["docker ps -a", { exit: 0, matched: "ps-all-two", completes: "list-all", contains: "quirky_hopper" }],
    ["docker ps --all", { exit: 0, matched: "ps-all-long-two" }],
    ["docker ps nonsense", { fails: true, matched: "ps-unsupported" }],
    ["docker images", { exit: 0, matched: "images-hello", contains: "hello-world" }],
    ["docker build .", { fails: true, matched: "docker-other" }],
    ["kubectl get pods", { exit: 127 }],
  ],

  "images-and-containers": [
    ["docker images", { exit: 0, matched: "images-empty" }],
    ["docker image history nginx", { fails: true, matched: "history-not-pulled" }],
    ["docker pull redis", { fails: true, matched: "pull-other" }],
    ["docker pull nginx", { exit: 0, matched: "pull-nginx", completes: "pull-image", contains: "Downloaded newer image" }],
    ["docker pull nginx", { exit: 0, matched: "pull-nginx-cached", completes: "pull-image", contains: "up to date" }],
    ["docker images", { exit: 0, matched: "images-nginx", completes: "list-images", contains: "nginx" }],
    ["docker image ls", { exit: 0, matched: "image-ls-nginx", completes: "list-images" }],
    ["docker image history nginx", { exit: 0, matched: "history-nginx", completes: "view-history", contains: "ENTRYPOINT" }],
    ["docker image history alpine", { fails: true, matched: "history-other" }],
    ["docker ps", { exit: 0, matched: "ps-none" }],
    ["docker exec web1 ls /tmp", { fails: true, matched: "exec-web1-missing" }],
    ["docker run --name web1 nginx", { fails: true, matched: "run-unsupported" }],
    ["docker run -d --name web3 nginx", { fails: true, matched: "run-unsupported" }],
    ["docker run -d --name web1 nginx", { exit: 0, matched: "run-web1", completes: "run-web1" }],
    ["docker run -d --name web1 nginx", { exit: 125, matched: "run-web1-exists" }],
    ["docker ps", { exit: 0, matched: "ps-web1", contains: "web1" }],
    ["docker run -d --name web2 nginx", { exit: 0, matched: "run-web2", completes: "run-web2" }],
    ["docker ps", { exit: 0, matched: "ps-both", completes: "list-containers", contains: "web2" }],
    ["docker exec web2 ls /tmp", { exit: 0, matched: "exec-web2-ls" }],
    ["docker exec web1 ls /tmp", { exit: 0, matched: "exec-web1-ls-empty" }],
    ["docker exec web1 touch /tmp/hello.txt", { exit: 0, matched: "exec-web1-touch", completes: "write-file" }],
    ["docker exec web1 ls /tmp", { exit: 0, matched: "exec-web1-ls-file", contains: "hello.txt" }],
    ["docker exec web2 ls /tmp", { exit: 0, matched: "exec-web2-ls-after-write", completes: "check-isolation" }],
    ["docker exec web1 rm -rf /", { fails: true, matched: "exec-unsupported" }],
    ["docker stop web1", { fails: true, matched: "docker-other" }],
    ["curl localhost", { exit: 127 }],
    // Fresh start: docker run pulls automatically; web2 first.
    ["#reset", {}],
    ["docker image ls", { exit: 0, matched: "image-ls-empty" }],
    ["docker exec web2 ls /tmp", { fails: true, matched: "exec-web2-missing" }],
    ["docker run -d --name web2 nginx", { exit: 0, matched: "run-web2-autopull", completes: "run-web2", contains: "Pulling" }],
    ["docker ps", { exit: 0, matched: "ps-web2" }],
    ["docker run -d --name web2 nginx", { exit: 125, matched: "run-web2-exists" }],
    ["#reset", {}],
    ["docker run -d --name web1 nginx", { exit: 0, matched: "run-web1-autopull", completes: "run-web1", contains: "Pulling" }],
  ],

  "container-lifecycle": [
    ["docker ps -a", { exit: 0, matched: "ps-all-none" }],
    ["docker start web", { fails: true, matched: "lifecycle-missing", contains: "No such container: web" }],
    ["docker stop", { fails: true, matched: "lifecycle-no-arg" }],
    ["docker run -d nginx", { fails: true, matched: "run-not-here" }],
    ["docker create nginx", { fails: true, matched: "create-unsupported" }],
    ["docker create --name web nginx", { exit: 0, matched: "create-web-pull", completes: "create-container", contains: "Pulling" }],
    ["docker create --name web nginx", { exit: 1, matched: "create-conflict" }],
    ["docker ps", { exit: 0, matched: "ps-empty" }],
    ["docker ps -a", { exit: 0, matched: "ps-all-created", contains: "Created" }],
    ["docker stop web", { exit: 0, matched: "stop-created" }],
    ["docker start web", { exit: 0, matched: "start-created", completes: "start-container" }],
    ["docker start web", { exit: 0, matched: "start-running" }],
    ["docker ps", { exit: 0, matched: "ps-running", contains: "Up" }],
    ["docker ps -a", { exit: 0, matched: "ps-all-running", contains: "Up" }],
    ["docker create --name web nginx", { exit: 1, matched: "create-conflict-running" }],
    ["docker stop web", { exit: 0, matched: "stop-running", completes: "stop-container" }],
    ["docker stop web", { exit: 0, matched: "stop-not-running" }],
    ["docker ps", { exit: 0, matched: "ps-empty" }],
    ["docker ps -a", { exit: 0, matched: "ps-all-exited", contains: "Exited (0)" }],
    ["docker create --name web nginx", { exit: 1, matched: "create-conflict-exited" }],
    ["docker start web", { exit: 0, matched: "start-exited", completes: "restart-container" }],
    ["docker restart web", { exit: 0, matched: "restart-running", completes: "restart-container" }],
    ["docker stop db", { fails: true, matched: "lifecycle-missing", contains: "No such container: db" }],
    ["docker rm web", { exit: 1, matched: "rm-running", completes: "remove-blocked", contains: "container is running" }],
    ["docker stop web", { exit: 0, matched: "stop-running" }],
    ["docker restart web", { exit: 0, matched: "restart-exited", completes: "restart-container" }],
    ["docker stop web", { exit: 0, matched: "stop-running" }],
    ["docker rm web", { exit: 0, matched: "rm-exited", completes: "remove-container" }],
    ["docker ps -a", { exit: 0, matched: "ps-all-none" }],
    ["docker rm web", { fails: true, matched: "lifecycle-missing" }],
    // Second pass: force-remove paths.
    ["docker create --name web nginx", { exit: 0, matched: "create-web", completes: "create-container" }],
    ["docker restart web", { exit: 0, matched: "restart-created" }],
    ["docker rm -f web", { exit: 0, matched: "rm-force", completes: "remove-container" }],
    ["docker rm -f web", { fails: true, matched: "rm-force-missing" }],
    ["docker create --name web nginx", { exit: 0, matched: "create-web" }],
    ["docker rm web", { exit: 0, matched: "rm-created" }],
    ["docker create --name web nginx", { exit: 0, matched: "create-web" }],
    ["docker start web", { exit: 0, matched: "start-created" }],
    ["docker rm --force web", { exit: 0, matched: "rm-force-long" }],
    ["docker create --name web nginx", { exit: 0, matched: "create-web" }],
    ["docker rm -f web", { exit: 0, matched: "rm-force-created" }],
    ["docker create --name web nginx", { exit: 0, matched: "create-web" }],
    ["docker start web", { exit: 0, matched: "start-created" }],
    ["docker stop web", { exit: 0, matched: "stop-running" }],
    ["docker rm -f web", { exit: 0, matched: "rm-force-stopped" }],
    ["docker logs web", { fails: true, matched: "docker-other" }],
    ["rm -rf /", { exit: 127 }],
  ],
};

let failures = 0;
let total = 0;

for (const [labId, cases] of Object.entries(CASES)) {
  const dir = join(labsDir, labId);
  const labspace = parse(readFileSync(join(dir, "labspace.yaml"), "utf8"));
  const spec = readFileSync(join(dir, labspace.simulator), "utf8");
  const sim = new Simulator({ spec, files: labspace.files ?? {} });

  const declaredSteps = new Set<string>();
  for (const s of labspace.sections ?? []) for (const st of s.steps ?? []) declaredSteps.add(st.id);
  const completed = new Set<string>();
  const scenarioIds = new Set<string>(
    (parse(spec).scenarios ?? []).map((s: { id: string }) => s.id),
  );
  const fired = new Set<string>();

  console.log(`\n── ${labId} ──`);
  for (const [line, exp] of cases) {
    if (line === "#reset") {
      sim.reset();
      console.log("  ↺ reset");
      continue;
    }
    total++;
    const out = sim.execute(line);
    const text = out.lines.map((l) => l.text).join("\n");
    if (out.completes) completed.add(out.completes);
    if (out.matched) fired.add(out.matched);
    const problems: string[] = [];
    if (exp.exit !== undefined && out.exit !== exp.exit) problems.push(`exit ${out.exit} != ${exp.exit}`);
    if (exp.fails && out.exit === 0) problems.push("expected a failure, got exit 0");
    if (exp.matched && out.matched !== exp.matched) problems.push(`matched '${out.matched}' != '${exp.matched}'`);
    if (exp.completes && out.completes !== exp.completes) problems.push(`completes '${out.completes}' != '${exp.completes}'`);
    if (exp.contains && !text.includes(exp.contains)) problems.push(`output lacks '${exp.contains}'`);
    if (problems.length) {
      failures++;
      console.log(`  ✗ $ ${line}\n      ${problems.join("; ")}\n      output: ${JSON.stringify(text.slice(0, 200))}`);
    } else {
      console.log(`  ✓ $ ${line}  [${out.matched || "unmatched"} → exit ${out.exit}]`);
    }
  }

  // Every step must be completable, and every scenario must have been exercised.
  for (const step of declaredSteps) {
    if (!completed.has(step)) {
      failures++;
      console.log(`  ✗ step '${step}' was never completed`);
    }
  }
  for (const id of scenarioIds) {
    if (!fired.has(id)) {
      failures++;
      console.log(`  ✗ scenario '${id}' was never exercised by a test`);
    }
  }
  console.log(`  steps completed: ${completed.size}/${declaredSteps.size}; scenarios exercised: ${fired.size}/${scenarioIds.size}`);
}

console.log(`\n${total} command(s) checked, ${failures} failure(s).`);
process.exit(failures ? 1 : 0);
