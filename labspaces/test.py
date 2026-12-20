#!/usr/bin/env python3
"""Launch a generated Labspace on this machine and run every step for real.

  python3 labspaces/test.py <track-id> [--keep] [--published]

1. Starts the Labspace exactly as a learner would get it: the published runtime
   (oci://dockersamples/labspace) + the Labspace's compose.override.yaml. The
   only difference is the infra's documented LOCAL_MODE, so the configurator
   copies labspaces/<id>/ instead of cloning its GitHub repo (not yet created).
2. Checks the interface (http://localhost:3030) serves the Labspace and every
   section page and image.
3. Runs every block that gets a Run button, in page order, inside the real
   workspace container (user `coder`, /home/coder/project, the proxied Docker
   socket), in one continuing shell session like the Labspace terminal: the
   working directory and exported variables carry over between blocks.
   Interactive commands get a pseudo-terminal and `exit` on stdin.
   A block PASSES if no command in it fails (ERR trap) and it finishes within
   the timeout. Commands that keep running in the foreground (servers, watch,
   agents) are reported as TIMEOUT for review.
4. Writes labspaces/<id>/TEST-REPORT.md and tears the Labspace down (unless --keep).
"""
import os
import re
import shlex
import subprocess
import sys
import time
import urllib.request

import yaml

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RUNNABLE = {"bash", "sh", "shell", "console"}
# Steps that would act on the learner's real accounts or cost money (pushes,
# logins, secrets, account API writes, billed cloud). The workspace has the
# host's Docker credentials, so these are never executed automatically; they
# are reported as SKIPPED and the track cannot be a full PASS.
RISKY = re.compile(
    # (`docker login` is allowed: it re-authenticates with the credentials the
    # Labspace copied in, without changing the account.)
    r"\bdocker\s+(push|compose\s+publish)\b|buildx\s+build[^\n]*--push|\bgit\s+push\b"
    r"|curl[^\n]*-X\s*(POST|PUT|PATCH|DELETE)|\b(docker\s+mcp|sbx)\s+secret\b|^\s*op\s"
    r"|\boffload\s+(start|create)\b|--cloud\b", re.M | re.I)
BLOCK_TIMEOUT = int(os.environ.get("BLOCK_TIMEOUT", "300"))
LOCAL = """services:
  configurator:
    volumes:
      - {dir}:/custom-content:ro
    environment:
      LOCAL_MODE: "true"
      LOCAL_CONTENT_PATH: /custom-content
"""


def sh(cmd, **kw):
    return subprocess.run(cmd, shell=True, capture_output=True, text=True, **kw)


def cleanup(compose):
    """Tear down the Labspace and everything the steps created. Anything made
    through the Labspace's Docker socket proxy carries labspace-resource=true."""
    sh(f"{compose} down -v")
    sh("docker rm -f $(docker ps -aq --filter label=labspace-resource=true) 2>/dev/null")
    sh("docker network prune -f --filter label=labspace-resource=true")
    sh("docker volume rm $(docker volume ls -q --filter label=labspace-resource=true) 2>/dev/null")


def blocks(md):
    """Fenced code blocks the Labspace interface gives a Run button."""
    out, lines, i = [], md.split("\n"), 0
    while i < len(lines):
        m = re.match(r"^([\s>]*)(`{3,})\s*(\S*)(.*)$", lines[i])
        if m:
            prefix, fence, lang, meta = m.groups()
            body, j = [], i + 1
            while j < len(lines) and not re.match(r"^[\s>]*" + fence + r"\s*$", lines[j]):
                l = lines[j]
                body.append(l[len(prefix):] if l.startswith(prefix) else l.lstrip(" >"))
                j += 1
            if lang.lower() in RUNNABLE and "no-run-button" not in meta:
                out.append("\n".join(body).strip("\n"))
            i = j
        i += 1
    return out


def main():
    tid, keep = sys.argv[1], "--keep" in sys.argv
    d = os.path.join(ROOT, "labspaces", tid)
    proj = f"ls-{tid}"
    local = f"/tmp/ls-local-{tid}.yaml"
    open(local, "w").write(LOCAL.format(dir=d))
    published = "--published" in sys.argv
    if published:
        # Exactly what a learner runs: the published artifact, content cloned from GitHub.
        name = yaml.safe_load(open(os.path.join(d, "labspace", "labspace.yaml")))["metadata"]["id"]
        compose = f"docker compose -p {proj} -f oci://{name}"
    else:
        compose = f"docker compose -p {proj} -f oci://dockersamples/labspace -f {d}/compose.override.yaml -f {local}"
    ws = f"{proj}-workspace-1"

    # Never run beside someone else's Labspace: every Labspace shares the fixed
    # volumes labspace-socket-proxy and labspace-content, so a test's socket
    # proxy deletes the other Labspace's Docker socket when it stops, and the
    # cleanup below removes every labspace-resource container.
    others = set()
    for vol in ("labspace-socket-proxy", "labspace-content"):
        for line in sh(f"docker ps --filter volume={vol} --format "
                       "'{{.Label \"com.docker.compose.project\"}}'").stdout.split():
            if not line.startswith("ls-"):
                others.add(line)
    if others:
        sys.exit("another Labspace is running (compose project: " + ", ".join(sorted(others)) +
                 "). Stop it first, e.g. docker compose -p <project> down; refusing to test.")

    # Fresh start: no earlier test Labspace may hold the shared ports/volumes.
    for p in sh("docker compose ls -aq").stdout.split():
        if p.startswith("ls-"):
            cleanup(f"docker compose -p {p} -f oci://dockersamples/labspace")
    images_before = set(sh("docker images -q --no-trunc").stdout.split())
    r = sh(f"{compose} up -d -y")
    if r.returncode:
        sys.exit(f"launch failed:\n{r.stderr}")

    how = (f"the published Labspace `{compose.split(' -f ')[1]}` (content cloned from GitHub), exactly as a learner launches it"
           if published else "the Labspace runtime oci://dockersamples/labspace + this Labspace's compose.override.yaml, local content")
    report = [f"# Labspace test report: {tid}", "",
              f"Run on {time.strftime('%Y-%m-%d %H:%M %Z')} with `labspaces/test.py`, using {how}.", ""]
    ok = True

    # 2. Interface, sections, images
    for _ in range(40):
        try:
            if urllib.request.urlopen("http://localhost:3030/", timeout=3).status == 200:
                break
        except Exception:
            time.sleep(3)
    else:
        sys.exit("interface did not come up on :3030")
    spec = yaml.safe_load(open(os.path.join(d, "labspace", "labspace.yaml")))
    cfg = ((yaml.safe_load(open(os.path.join(ROOT, "labspaces", "tracks.yaml"))) or {})
           .get("labspaces", {}).get(tid) or {})
    variables = cfg.get("test_variables", {})   # values for $$NAME$$ (the learner's answers)
    expect_fail = cfg.get("expect_fail", [])    # reviewed steps the docs show failing
    checks = []
    for sec in spec["sections"]:
        md = open(os.path.join(d, "labspace", sec["contentPath"])).read()
        urls = ["/" + sec["contentPath"]] + re.findall(r'(?:\]\(|src=")(/pages/[^)"\s]+)', md)
        for u in urls:
            try:
                resp = urllib.request.urlopen("http://localhost:3030" + u, timeout=5)
                good = resp.status == 200 and "text/html" not in resp.headers.get("content-type", "")
            except Exception:
                good = False
            checks.append((u, good))
            ok &= good
    report += ["## Interface", "",
               f"- Interface on http://localhost:3030: OK",
               f"- Section pages and images served: {sum(g for _, g in checks)}/{len(checks)}"]
    report += [f"  - ❌ `{u}`" for u, g in checks if not g]

    # 3. Commands
    sh(f"docker exec -u coder {ws} bash -c 'echo /home/coder/project > /tmp/ls-cwd; : > /tmp/ls-env'")
    report += ["", "## Commands (Run buttons, in page order)", "",
               "| # | Page | Command | Result |", "| --- | --- | --- | --- |"]
    details, n = [], 0
    for sec in spec["sections"]:
        md = open(os.path.join(d, "labspace", sec["contentPath"])).read()
        for b in blocks(md):
            n += 1
            # The Labspace interface substitutes variables before running a block.
            for k, v in variables.items():
                b = b.replace("$$" + k + "$$", str(v))
            first = b.splitlines()[0][:60].replace("|", "\\|")
            if RISKY.search(b):
                ok = False
                res = "⚠️ SKIPPED (acts on real accounts/billing — verify manually)"
                report.append(f"| {n} | {sec['title'][:40]} | `{first}` | {res} |")
                print(f"[{n}] {res}  {first}", flush=True)
                details += [f"### {n}. {sec['title']}", "", "```bash", b, "```", "", "_Not executed (see above)._", ""]
                continue
            script = (
                'cd "$(cat /tmp/ls-cwd)" 2>/dev/null; source /tmp/ls-env 2>/dev/null\n'
                ': > /tmp/ls-fails\n'
                "trap 'echo \"$?: $BASH_COMMAND\" >> /tmp/ls-fails' ERR\n"
                f"{b}\n"
                'trap - ERR; pwd > /tmp/ls-cwd; export -p > /tmp/ls-env\n'
            )
            sh(f"docker exec -i -u coder {ws} bash -c 'cat > /tmp/ls-block.sh'", input=script)
            t0 = time.time()
            r = sh(f"docker exec -i -u coder {ws} timeout {BLOCK_TIMEOUT} "
                   "script -qec 'bash /tmp/ls-block.sh' /dev/null", input="exit\n")
            dt = time.time() - t0
            fails = sh(f"docker exec -u coder {ws} cat /tmp/ls-fails").stdout.strip()
            out = re.sub(r"\x1b\[[0-9;?]*[A-Za-z]|\r", "", r.stdout + r.stderr).strip()
            if r.returncode == 124:
                res = f"⏱ TIMEOUT ({BLOCK_TIMEOUT}s, still running)"
                ok = False
            elif (fails or r.returncode != 0) and (xf := next(
                    (e for e in expect_fail if b.startswith(e["run"]) and e["error"] in out), None)):
                # Reviewed in tracks.yaml: the docs show this step failing with this error.
                res = f"✅ PASS (expected failure, as documented: “{xf['error'][:50]}”)"
            elif fails or r.returncode != 0:
                # ERR trap catches failing commands; a non-zero exit also catches
                # what the trap can't (e.g. a syntax error from an unfilled
                # <PLACEHOLDER>, which aborts the block).
                why = fails.splitlines()[0] if fails else f"exit {r.returncode}: " + (out.splitlines() or [""])[-1]
                res = "❌ FAIL: " + why[:80].replace("|", "\\|")
                ok = False
            else:
                res = f"✅ PASS ({dt:.0f}s)"
            report.append(f"| {n} | {sec['title'][:40]} | `{first}` | {res} |")
            print(f"[{n}] {res}  {first}", flush=True)
            details += [f"### {n}. {sec['title']}", "", "```bash", b, "```", "",
                        "<details><summary>Output</summary>", "", "```text",
                        "\n".join(out.splitlines()[-40:]) or "(no output)", "```", "", "</details>", ""]

    report += ["", f"**Result: {'PASS' if ok else 'FAIL'}** ({n} commands)", "", "## Output", ""] + details
    open(os.path.join(d, "TEST-REPORT-published.md" if published else "TEST-REPORT.md"), "w").write("\n".join(report) + "\n")
    if not keep:
        cleanup(compose)
        # Images the steps built or pulled (images carry no Labspace label):
        # remove only ones that did not exist before this test started.
        new = set(sh("docker images -q --no-trunc").stdout.split()) - images_before
        if new:
            sh("docker rmi -f " + " ".join(sorted(new)))
    print("RESULT:", "PASS" if ok else "FAIL", f"({n} commands) -> labspaces/{tid}/TEST-REPORT.md")
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
