#!/usr/bin/env bash
# Publish one tested Labspace and add it to the /labspace/ catalog.
#
#   labspaces/publish.sh <track-id>
#
# Gate (in order; any failure stops):
#   1. labspaces/<id>/TEST-REPORT.md must say "Result: PASS" (labspaces/test.py,
#      run locally with nothing skipped).
#   2. Push labspaces/<id>/ to github.com/ajeetraina/labspace-dockerworkshop-<id>
#      (created public if missing) — the repo the Labspace clones at start-up.
#   3. Publish the Compose artifact ajeetraina777/labspace-dockerworkshop-<id>
#      (docker compose -f oci://dockersamples/labspace -f compose.override.yaml publish).
#   4. Re-test the PUBLISHED artifact exactly as a learner launches it
#      (labspaces/test.py --published).
#   5. Record it in labspaces/published.yaml and regenerate docs/labspace/index.md.
set -euo pipefail
id="$1"
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"
dir="$ROOT/labspaces/$id"
name="labspace-dockerworkshop-$id"
repo="ajeetraina/$name"
artifact="ajeetraina777/$name"

grep -q '^\*\*Result: PASS\*\*' "$dir/TEST-REPORT.md" || { echo "✗ $id has not passed labspaces/test.py"; exit 1; }

echo "==> GitHub: $repo"
title=$(python3 -c "import yaml;print(yaml.safe_load(open('$dir/labspace/labspace.yaml'))['title'])")
gh repo view "$repo" >/dev/null 2>&1 || gh repo create "$repo" --public \
  --description "Docker Workshop: $title as a hands-on Labspace (generated from dockerworkshop.com docs)"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
git clone -q "https://github.com/$repo.git" "$tmp/repo" 2>/dev/null || { mkdir -p "$tmp/repo"; git -C "$tmp/repo" init -q -b main; git -C "$tmp/repo" remote add origin "https://github.com/$repo.git"; }
find "$tmp/repo" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -R "$dir/." "$tmp/repo/"
rm -f "$tmp/repo/TEST-REPORT-published.md"
git -C "$tmp/repo" add -A
if ! git -C "$tmp/repo" diff --cached --quiet; then
  git -C "$tmp/repo" -c commit.gpgsign=false commit -q -m "$title Labspace, generated from the Docker Workshop docs and tested with labspaces/test.py

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
  git -C "$tmp/repo" push -q -u origin main
fi

echo "==> Docker Hub: $artifact"
(cd "$dir" && docker compose -f oci://dockersamples/labspace -f compose.override.yaml publish "$artifact" --with-env -y >/dev/null)

echo "==> Testing the published Labspace"
python3 "$ROOT/labspaces/test.py" "$id" --published

# Ship the published-test evidence with the repo too.
cp "$dir/TEST-REPORT-published.md" "$tmp/repo/"
git -C "$tmp/repo" add TEST-REPORT-published.md
git -C "$tmp/repo" -c commit.gpgsign=false commit -q -m "Add published-artifact test report" && git -C "$tmp/repo" push -q

python3 - "$id" "$repo" "$artifact" <<'EOF'
import sys, os, yaml
tid, repo, artifact = sys.argv[1:]
root = os.path.dirname(os.path.abspath("labspaces"))
p = os.path.join("labspaces", "published.yaml")
data = (yaml.safe_load(open(p)) if os.path.exists(p) else None) or {"published": []}
tracks = yaml.safe_load(open(os.path.join("simspace", "tracks.yaml")))["tracks"]
docs = next(t for t in tracks if t["id"] == tid)
first = yaml.safe_load(open(os.path.join("labspaces", tid, "labspace", "labspace.yaml")))["sections"][0]["contentPath"]
url = "../" + first.removeprefix("pages/").removesuffix(".md").removesuffix("index") + "/"
data["published"] = [e for e in data["published"] if e["track"] != tid] + [
    {"track": tid, "repo": repo, "artifact": artifact, "docs": url.replace("//", "/")}]
order = [t["id"] for t in tracks]
data["published"].sort(key=lambda e: order.index(e["track"]))
open(p, "w").write("# Labspaces that passed labspaces/test.py locally AND as published. Written by publish.sh.\n"
                   + yaml.safe_dump(data, sort_keys=False))
EOF
python3 "$ROOT/labspaces/catalog.py"
echo "✓ $id published: docker compose -f oci://$artifact up -d"
