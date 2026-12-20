#!/bin/sh
# req-echo <path> [curl options]: send a request to https://httpbin.org/anything/<path>
# and print what the server received.
set -eu
[ $# -ge 1 ] || { echo "usage: req-echo <path> [curl options]" >&2; exit 2; }
path="$1"; shift
exec curl -sS "$@" "https://httpbin.org/anything/${path}"
