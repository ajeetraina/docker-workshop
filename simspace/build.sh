#!/usr/bin/env bash
# Build the Simspace static site and publish it into the MkDocs output, so it is
# served at https://www.dockerworkshop.com/simspace/ by the existing Vercel
# deployment (which serves the committed site/ directory).
#
# Labs are GENERATED from the Labspace docs (see generator/generate.ts), so
# this rebuilds them first. Then it mirrors the "Assemble static site" job of the official reusable workflow
# dockersamples/simspace/.github/workflows/deploy-lab.yml:
#   0. generate labs from docs   (authoring image: generator/generate.ts)
#   1. validate every lab        (authoring image: npm run validate-lab)
#   2. copy the runtime payload  (runtime image: /usr/share/nginx/html)
#   3. swap in our labs/         (replacing the runtime's sample labs)
#   4. generate labs.json        (authoring image: npm run generate-catalog)
#   5. write config.json         (site title; tracking disabled = fully static)
# then copies the result to ../site/simspace/.
#
# Requires only Docker. Usage (from anywhere):  simspace/build.sh
#
# Images are pinned by digest for reproducible output. To upgrade, pull the new
# images and update both digests together (runtime and authoring must match):
#   docker pull dockersamples/simspace:latest dockersamples/simspace-authoring:latest
#   docker image inspect --format '{{index .RepoDigests 0}}' <image>
set -euo pipefail

RUNTIME_IMAGE="${SIMSPACE_RUNTIME_IMAGE:-dockersamples/simspace@sha256:0869c15fe4257a3f2570f7701b2dbea8ed6f93e92bc5c5ccf86e92d45a91f4f1}"
AUTHORING_IMAGE="${SIMSPACE_AUTHORING_IMAGE:-dockersamples/simspace-authoring@sha256:1c6b637a287474ef64142fe3757186692743b96ffc0a58cda0a490f50b89f91a}"
SITE_TITLE="Docker Workshop Simspace"

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(dirname "$HERE")"
DIST="$HERE/dist"

echo "==> Generating labs from the Labspace docs"
docker run --rm -v "$ROOT:/repo" "$AUTHORING_IMAGE" \
  node scripts/run-ts.mjs /repo/simspace/generator/generate.ts /repo

echo "==> Validating labs"
docker run --rm -v "$HERE/labs:/labs:ro" "$AUTHORING_IMAGE" npm run --silent validate-lab -- /labs

echo "==> Running playthrough tests"
docker run --rm -v "$HERE/labs:/labs:ro" -v "$HERE/tests:/tests:ro" -v "$ROOT/docs:/docs:ro" -v "$ROOT/labspaces:/labspaces:ro" \
  -v "$HERE/generator/expected:/expected:ro" "$AUTHORING_IMAGE" \
  node scripts/run-ts.mjs /tests/playthrough.ts /labs /docs /expected

echo "==> Assembling static site in simspace/dist"
rm -rf "$DIST"
mkdir -p "$DIST"
cid="$(docker create "$RUNTIME_IMAGE")"
trap 'docker rm -f "$cid" >/dev/null 2>&1 || true' EXIT
docker cp -q "$cid":/usr/share/nginx/html/. "$DIST/"
rm -rf "$DIST/labs" "$DIST/labs.json"
mkdir -p "$DIST/labs"
cp -R "$HERE/labs/." "$DIST/labs/"
rm -f "$DIST/labs/labs.json"
docker run --rm -v "$HERE/labs:/labs:ro" -v "$DIST:/out" "$AUTHORING_IMAGE" \
  npm run --silent generate-catalog -- /labs /out/labs.json
# The runtime ships a dev config.json pointing at a localhost analytics backend.
# Replace it: site title only, no tracking (no backend calls from the site).
printf '{\n  "title": "%s"\n}\n' "$SITE_TITLE" > "$DIST/config.json"

echo "==> Publishing to site/simspace"
rm -rf "$ROOT/site/simspace"
mkdir -p "$ROOT/site"
cp -R "$DIST" "$ROOT/site/simspace"

echo "Done. $(jq -r '.labs | length' "$DIST/labs.json" 2>/dev/null || echo '?') lab(s) published to site/simspace/."
echo "Commit simspace/ and site/simspace/ together with your docs changes."
