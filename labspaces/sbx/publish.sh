#!/usr/bin/env bash
# Publish one Docker Sandboxes Labspace and add it to the /labspace/ catalog.
#
#   labspaces/sbx/publish.sh docker-sandboxes-101
#
# Gate (in order; any failure stops):
#   1. labspaces/sbx/<id>/HOST-TEST-REPORT.md says "Result: PASS"
#      (labspaces/sbx/test_host.py ran every command for real on this machine).
#   2. UI check: start-labspace.sh, run from a fresh copy exactly as a learner
#      would, serves the Labspace on :3030 with every section, and its terminal
#      on 127.0.0.1:8085 (loopback only). Then it is stopped.
#   3. Push labspaces/sbx/<id>/ to github.com/ajeetraina/labspace-<id>
#      (created public if missing) — the repo learners clone.
#   4. Record it in labspaces/sbx/published.yaml and regenerate docs/labspace/index.md.
set -euo pipefail
id="$1"
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
dir="$ROOT/labspaces/sbx/$id"
repo="ajeetraina/labspace-$id"
cd "$ROOT"

grep -q '^\*\*Result: PASS\*\*' "$dir/HOST-TEST-REPORT.md" || { echo "✗ $id has not passed test_host.py"; exit 1; }

echo "==> UI check"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
cp -R "$dir/." "$tmp/$id"
rm -f "$tmp/$id/HOST-TEST-REPORT.md" "$tmp/$id/host-test.yaml"
( cd "$tmp/$id" && bash start-labspace.sh >"$tmp/start.log" 2>&1 ) &
starter=$!
for _ in $(seq 1 90); do curl -fs -o /dev/null http://localhost:3030 && break; sleep 2; done
ok=1
n=$(python3 -c "import yaml;print(len(yaml.safe_load(open('$dir/labspace/labspace.yaml'))['sections']))")
api=$(curl -fs http://localhost:3030/api/labspace) || ok=0
[ "$ok" = 1 ] && python3 - "$n" "$api" <<'EOF' || ok=0
import json, sys, urllib.request
n, api = int(sys.argv[1]), json.loads(sys.argv[2])
secs = api["sections"]
assert len(secs) == n, f"{len(secs)} sections served, {n} expected"
for s in secs:
    body = json.load(urllib.request.urlopen(f"http://localhost:3030/api/labspace/sections/{s['id']}"))
    assert body.get("content"), f"section {s['id']} is empty"
print(f"  ✓ {api['title']}: {n} sections served")
EOF
curl -fs -o /dev/null http://127.0.0.1:8085 && echo "  ✓ terminal on 127.0.0.1:8085" || ok=0
lsof -nP -iTCP:8085 -sTCP:LISTEN | awk 'NR>1 && $1=="ttyd" {print $9}' | grep -qv '^127\.0\.0\.1:' && { echo "  ✗ ttyd is not loopback-only"; ok=0; }
pkill -TERM -P "$starter" -f start-labspace.sh 2>/dev/null || true
wait "$starter" 2>/dev/null || true
(cd "$tmp/$id" && CONTENT_PATH="$PWD" docker compose down >/dev/null 2>&1) || true
[ -f "$tmp/$id/.ttyd.pid" ] && kill "$(cat "$tmp/$id/.ttyd.pid")" 2>/dev/null || true
[ "$ok" = 1 ] || { echo "✗ UI check failed"; cat "$tmp/start.log"; exit 1; }

echo "==> GitHub: $repo"
title=$(python3 -c "import yaml;print(yaml.safe_load(open('$dir/labspace/labspace.yaml'))['title'])")
gh repo view "$repo" >/dev/null 2>&1 || gh repo create "$repo" --public \
  --description "$title: a hands-on Labspace for Docker Sandboxes (sbx), tested on a real machine"
git clone -q "https://github.com/$repo.git" "$tmp/repo" 2>/dev/null || { mkdir -p "$tmp/repo"; git -C "$tmp/repo" init -q -b main; git -C "$tmp/repo" remote add origin "https://github.com/$repo.git"; }
find "$tmp/repo" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -R "$dir/." "$tmp/repo/"
rm -f "$tmp/repo/.ttyd.pid"
git -C "$tmp/repo" add -A
if ! git -C "$tmp/repo" diff --cached --quiet; then
  git -C "$tmp/repo" -c commit.gpgsign=false commit -q -m "$title Labspace, tested with labspaces/sbx/test_host.py

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
  git -C "$tmp/repo" push -q -u origin main
fi

python3 - "$id" "$repo" <<'EOF'
import os, sys, yaml
tid, repo = sys.argv[1:]
p = os.path.join("labspaces", "sbx", "published.yaml")
data = (yaml.safe_load(open(p)) if os.path.exists(p) else None) or {"published": []}
data["published"] = sorted([e for e in data["published"] if e["id"] != tid] + [{"id": tid, "repo": repo}],
                           key=lambda e: e["id"])
open(p, "w").write("# Docker Sandboxes Labspaces that passed test_host.py and the UI check. Written by publish.sh.\n"
                   + yaml.safe_dump(data, sort_keys=False))
EOF
python3 "$ROOT/labspaces/catalog.py"
echo "✓ $id published: git clone https://github.com/$repo && cd labspace-$id && bash start-labspace.sh"
