#!/usr/bin/env bash
# Build the Simspace app for /simspace/ into simspace/dist/.
#
# simspace/dist/ is the static Simspace site (runtime + our labs + labs.json).
# It is committed, like site/. The MkDocs hook in hooks/simspace.py copies it
# to <site_dir>/simspace/ on every `mkdocs build` and `mkdocs serve`, so the
# normal MkDocs workflow keeps /simspace/ in place.
#
# Usage:
#   scripts/build-simspace.sh            # Docker mode (default): prebuilt images
#   scripts/build-simspace.sh --source   # No Docker: build from simspace source (Node 20+)
#   scripts/build-simspace.sh --test     # Source mode + run the scenario tests
#
# Environment:
#   SIMSPACE_TAG   image tag for Docker mode       (default: latest)
#   SIMSPACE_REF   git ref for source mode         (default: pinned commit below)
#   SIMSPACE_SRC   reuse an existing simspace checkout instead of cloning
#   SIMSPACE_TITLE landing-page title              (default: "Docker Workshop Simspace")
#
# After building, run `mkdocs build` and commit both simspace/dist/ and site/.

set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
LABS="$ROOT/simspace/labs"
DIST="$ROOT/simspace/dist"
TAG="${SIMSPACE_TAG:-latest}"
REF="${SIMSPACE_REF:-e90fd976575031613e43848268f2b4068a2cf26d}"
TITLE="${SIMSPACE_TITLE:-Docker Workshop Simspace}"
MODE="docker"
RUN_TESTS=0

for arg in "$@"; do
  case "$arg" in
    --source) MODE="source" ;;
    --test) MODE="source"; RUN_TESTS=1 ;;
    -h|--help) sed -n '2,22p' "$0"; exit 0 ;;
    *) echo "unknown option: $arg" >&2; exit 2 ;;
  esac
done

write_config() {
  # Deployment settings for the runtime. No tracking endpoint: the site stays
  # fully static and makes no backend calls.
  printf '{\n  "title": "%s"\n}\n' "$TITLE" > "$DIST/config.json"
}

if [ "$MODE" = "docker" ]; then
  command -v docker >/dev/null || { echo "docker not found. Use --source." >&2; exit 1; }
  RUNTIME="dockersamples/simspace:$TAG"
  AUTHORING="dockersamples/simspace-authoring:$TAG"

  echo "→ Validating labs with $AUTHORING"
  docker run --rm -v "$LABS:/labs:ro" "$AUTHORING" npm run validate-lab -- /labs

  echo "→ Extracting runtime from $RUNTIME"
  rm -rf "$DIST" && mkdir -p "$DIST"
  docker pull -q "$RUNTIME" >/dev/null
  cid="$(docker create "$RUNTIME")"
  docker cp "$cid":/usr/share/nginx/html/. "$DIST/"
  docker rm "$cid" >/dev/null

  echo "→ Swapping in our labs and generating labs.json"
  rm -rf "$DIST/labs" "$DIST/labs.json"
  cp -R "$LABS" "$DIST/labs"
  docker run --rm -v "$DIST:/out" "$AUTHORING" \
    npm run generate-catalog -- /out/labs /out/labs.json
  write_config
else
  command -v node >/dev/null || { echo "node not found (need Node 20+)." >&2; exit 1; }
  SRC="${SIMSPACE_SRC:-}"
  if [ -z "$SRC" ]; then
    SRC="$(mktemp -d)/simspace"
    echo "→ Cloning dockersamples/simspace at $REF"
    git clone -q https://github.com/dockersamples/simspace "$SRC"
    git -C "$SRC" checkout -q "$REF"
  fi
  APP="$SRC/app"
  [ -d "$APP/node_modules" ] || (cd "$APP" && npm ci --no-audit --no-fund)

  echo "→ Validating labs"
  (cd "$APP" && npm run validate-lab -- "$LABS")
  rm -f "$ROOT/simspace/labs.json"   # validate writes this next to labs/; not needed

  if [ "$RUN_TESTS" = 1 ]; then
    echo "→ Running scenario tests"
    (cd "$APP" && node scripts/run-ts.mjs "$ROOT/simspace/tests/run-scenarios.ts" "$LABS")
  fi

  echo "→ Building the runtime with our labs"
  BUILD="$(mktemp -d)"
  cp -R "$APP/." "$BUILD/"
  rm -rf "$BUILD/public/labs" "$BUILD/public/labs.json"
  cp -R "$LABS" "$BUILD/public/labs"
  (cd "$BUILD" && npx vite build --logLevel warn --outDir dist)
  rm -rf "$DIST" && cp -R "$BUILD/dist" "$DIST"
  rm -rf "$BUILD"
  write_config
fi

echo "✓ Simspace built into simspace/dist/ ($(ls "$DIST/labs" | wc -l | tr -d ' ') labs)"
echo "  Next: mkdocs build   (copies it to site/simspace/)"
