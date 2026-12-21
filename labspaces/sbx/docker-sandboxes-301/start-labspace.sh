#!/usr/bin/env bash
# Start this Docker Sandboxes Labspace.
#
#   bash start-labspace.sh        # then open http://localhost:3030
#   Ctrl+C                        # stops the Labspace and the terminal
#
# Why a script: sbx runs each agent in a microVM on YOUR machine, and a microVM
# can't nest inside the Labspace's container. So the Labspace's terminal tabs are
# a real terminal on your machine (ttyd), and every lab command runs there.
#
# The terminal listens on 127.0.0.1 only, so nobody else on your network can use it.
#
# Needs: sbx, ttyd, and any Docker Engine with Compose v2.39+ (only to serve the
# instructions panel). Docker Desktop is not required.
#   macOS:  brew install docker/tap/sbx ttyd
#   Linux:  see https://docs.docker.com/ai/sandboxes/ for sbx;  sudo apt install ttyd
set -euo pipefail
cd "$(dirname "$0")"

TTYD_PORT=8085
die() { printf '\033[0;31mERROR:\033[0m %s\n' "$*" >&2; exit 1; }
info() { printf '\033[0;32m==>\033[0m %s\n' "$*"; }

command -v docker >/dev/null || die "docker not found. Install any Docker Engine with Compose v2.39+ (it only serves the instructions panel; Docker Desktop is not required)."
command -v sbx    >/dev/null || die "sbx not found. macOS: brew install docker/tap/sbx  (others: https://docs.docker.com/ai/sandboxes/)"
command -v ttyd   >/dev/null || die "ttyd not found. macOS: brew install ttyd  ·  Ubuntu/Debian: sudo apt install ttyd"
docker info >/dev/null 2>&1 || die "The Docker engine isn't running. Start it and try again."

info "$(sbx version 2>/dev/null | head -1)"

# Port 8085 must be free. Only ever stop a ttyd we started; never kill anything else.
if [ -f .ttyd.pid ] && kill -0 "$(cat .ttyd.pid)" 2>/dev/null; then
  kill "$(cat .ttyd.pid)" 2>/dev/null || true; sleep 1
fi
if lsof -nP -iTCP:$TTYD_PORT -sTCP:LISTEN >/dev/null 2>&1; then
  die "port $TTYD_PORT is in use by: $(lsof -nP -iTCP:$TTYD_PORT -sTCP:LISTEN | awk 'NR==2{print $1" (pid "$2")"}'). Stop it (often another Labspace: docker compose down in its folder) and retry."
fi
lsof -nP -iTCP:3030 -sTCP:LISTEN >/dev/null 2>&1 && \
  die "port 3030 is in use, probably by another Labspace. Stop it first (docker compose down in its folder)."

LO=lo; [ "$(uname)" = "Darwin" ] && LO=lo0
SHELL_BIN="${SHELL:-/bin/bash}"
info "Starting your terminal on http://127.0.0.1:$TTYD_PORT (in $(pwd))"
ttyd -i "$LO" -p "$TTYD_PORT" --writable --max-clients 4 "$SHELL_BIN" >/dev/null 2>&1 &
echo $! > .ttyd.pid
sleep 1
kill -0 "$(cat .ttyd.pid)" 2>/dev/null || die "ttyd failed to start"

cleanup() {
  info "Stopping the Labspace..."
  kill "$(cat .ttyd.pid 2>/dev/null)" 2>/dev/null || true
  rm -f .ttyd.pid
  CONTENT_PATH="$PWD" docker compose down >/dev/null 2>&1 || true
}
trap cleanup EXIT INT TERM

info "Starting the Labspace..."
CONTENT_PATH="$PWD" docker compose up -d --quiet-pull >/dev/null
for _ in $(seq 1 60); do
  curl -fs -o /dev/null http://localhost:3030 && break
  sleep 2
done

cat <<EOF

  ===========================================================
    Labspace ready:  http://localhost:3030
    Terminal tabs = a real terminal on this machine, in:
      $(pwd)
    Copy each command from the instructions into a terminal tab.
    Press Ctrl+C here to stop.
  ===========================================================

EOF
wait "$(cat .ttyd.pid)"
