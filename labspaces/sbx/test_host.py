#!/usr/bin/env python3
"""Run every command of an sbx Labspace for real, on this machine.

  python3 labspaces/sbx/test_host.py <lab-dir> [--keep-tmp]

The sbx Labspaces have no workspace container: their terminal tabs are a real
terminal on the learner's machine (ttyd), opened in the root of their clone.
So this test does exactly what a learner does:

1. Copies <lab-dir> to a fresh temporary folder (= a fresh `git clone`).
2. Runs every ```bash / ```sh block of every section, in labspace.yaml order,
   in one continuing shell session (the working directory and exported
   variables carry over between blocks), starting in that folder.
3. A block PASSES if it exits 0 within the timeout.

<lab-dir>/host-test.yaml holds REVIEWED exceptions, each with a reason:
  substitute: - { run: <block's first line>, with: <command>, reason: ... }
      for interactive steps (an agent session, a browser login): the test runs
      the non-interactive equivalent instead.
  skip:       - { run: <block's first line>, reason: ... }
  expect_fail:- { run: <block's first line>, error: <text in output>, reason: ... }
  cleanup:    commands run after the last block (also on failure).

Writes <lab-dir>/HOST-TEST-REPORT.md (every command with its real output).
"""
import datetime
import json
import os
import re
import shlex
import shutil
import subprocess
import sys
import tempfile

import yaml

TIMEOUT = int(os.environ.get("BLOCK_TIMEOUT", "900"))
FENCE = re.compile(r"^```([A-Za-z]*)([^\n]*)\n(.*?)^```", re.M | re.S)


def blocks(lab):
    spec = yaml.safe_load(open(os.path.join(lab, "labspace", "labspace.yaml")))
    for sec in spec["sections"]:
        md = open(os.path.join(lab, "labspace", sec["contentPath"])).read()
        for lang, meta, body in FENCE.findall(md):
            if lang in ("bash", "sh") and "no-test" not in meta:
                m = re.search(r"\bsandbox=([\w.-]+)", meta)
                yield sec["title"], body.rstrip("\n"), (m.group(1) if m else None)


def existing_sandboxes():
    """Sandboxes (local and cloud) that existed before the test: the learner's own, not the lab's."""
    names = set()
    for args in (["sbx", "ls", "--json"], ["sbx", "--cloud", "ls", "--json"]):
        try:
            names |= {d["name"] for d in json.loads(subprocess.run(args, capture_output=True, text=True).stdout or "[]")}
        except (ValueError, KeyError, TypeError):
            pass
    return names


PREEXISTING = set()


def redact(out):
    """Keep machine-specific values out of a published report."""
    lines, skip = [], False
    for l in out.splitlines():
        if "custom secrets stored before" in l:  # a legacy-secret warning about this machine
            skip = True
            continue
        if skip and l.lstrip().startswith(("try: sbx secret set-custom", "or: sbx secret set-custom")):
            continue
        skip = False
        if l.split()[:1] and l.split()[0] in PREEXISTING:  # a row for one of the machine's own sandboxes
            continue
        lines.append(l)
    out = "\n".join(lines)
    out = re.sub(r'("origin": ")[^"]*(")', r"\1<your public IP>\2", out)
    out = re.sub(r"\b(sk-ant-oat01-|sk-ant-api03-|sbx-cs-)[A-Za-z0-9_-]+", r"\1<placeholder>", out)
    return out.replace(os.path.expanduser("~"), "/Users/you")


def first(body):
    return next((l for l in body.splitlines() if l.strip() and not l.lstrip().startswith("#")), "").strip()


def match(rules, body):
    f = first(body)
    return next((r for r in rules or [] if f.startswith(r["run"])), None)


def run(cmd, state, cwd0):
    script = f"""
cd "$(cat {state}/cwd 2>/dev/null || echo {cwd0})"
[ -f {state}/env ] && . {state}/env
set -o pipefail
trap 'rc=$?; pwd > {state}/cwd; export -p > {state}/env; exit $rc' EXIT
{cmd}
"""
    try:
        p = subprocess.run(["bash", "-c", script], stdin=subprocess.DEVNULL, capture_output=True,
                           text=True, timeout=TIMEOUT, env={**os.environ, "TERM": "dumb", "NO_COLOR": "1", "SBX_LABS": os.path.dirname(os.path.abspath(__file__))})
        return p.returncode, (p.stdout + p.stderr)
    except subprocess.TimeoutExpired as e:
        out = (e.stdout or b"").decode() + (e.stderr or b"").decode() if isinstance(e.stdout, bytes) else (e.stdout or "")
        return "TIMEOUT", out


def main():
    lab = os.path.abspath(sys.argv[1])
    PREEXISTING.update(existing_sandboxes())
    cfg = yaml.safe_load(open(os.path.join(lab, "host-test.yaml"))) if os.path.exists(os.path.join(lab, "host-test.yaml")) else {}
    cfg = cfg or {}
    tmp = tempfile.mkdtemp(prefix="sbx-labspace-")
    clone = os.path.join(tmp, os.path.basename(lab))
    shutil.copytree(lab, clone, ignore=shutil.ignore_patterns("HOST-TEST-REPORT.md", ".ttyd.pid"))
    state = os.path.join(tmp, ".state")
    os.makedirs(state)
    title = yaml.safe_load(open(os.path.join(lab, "labspace", "labspace.yaml")))["title"]
    sbxv = subprocess.run(["sbx", "version"], capture_output=True, text=True).stdout.strip()
    rep = [f"# Host test report: {title}", "",
           f"- Date: {datetime.date.today()}", f"- `{sbxv}`",
           f"- Host: {os.uname().sysname} {os.uname().machine}",
           "- Every block below ran for real, in order, in one shell session started in a fresh copy of the repo.", ""]
    ok, n, cur = True, 0, None
    try:
        for sec, body, box in blocks(lab):
            if sec != cur:
                rep += [f"## {sec}", ""]
                cur = sec
            n += 1
            sub, skip, xf = match(cfg.get("substitute"), body), match(cfg.get("skip"), body), match(cfg.get("expect_fail"), body)
            rep += ["```bash", body, "```", ""]
            if skip:
                rep += [f"**SKIPPED (reviewed):** {skip['reason']}", ""]
                print(f"  - SKIP  {first(body)[:70]}")
                continue
            cmd = body
            if box:  # typed inside the sandbox's shell (after `sbx run`): same command via sbx exec
                cmd = f"sbx exec {box} bash -lc {shlex.quote(body)}"
                rep += [f"*Typed inside sandbox `{box}`; the test runs it with `sbx exec {box}`.*", ""]
            if sub:
                cmd = sub["with"]
                rep += [f"**Ran instead (reviewed):** `{cmd}` — {sub['reason']}", ""]
            rc, out = run(cmd, state, clone)
            out = redact(out.replace(tmp, "/Users/you")).rstrip()
            passed = rc == 0 or bool(xf and xf["error"] in out)
            ok &= passed
            label = "PASS" if rc == 0 else ("PASS (expected failure: " + xf["reason"] + ")" if passed else f"FAIL (exit {rc})")
            rep += ["```text", out or "(no output)", "```", f"**{label}**", ""]
            print(f"  {'✓' if passed else '✗'} {first(body)[:70]}{'' if passed else '  -> ' + str(rc)}")
            if not passed:
                break
    finally:
        for c in cfg.get("cleanup") or []:
            run(c, state, clone)
        if "--keep-tmp" not in sys.argv:
            shutil.rmtree(tmp, ignore_errors=True)
    rep.insert(6, f"**Result: {'PASS' if ok else 'FAIL'}** ({n} blocks)\n")
    open(os.path.join(lab, "HOST-TEST-REPORT.md"), "w").write("\n".join(rep) + "\n")
    print("RESULT:", "PASS" if ok else "FAIL", f"({n} blocks) -> {os.path.join(lab, 'HOST-TEST-REPORT.md')}")
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
