# Docker Sandboxes 101

Get started with Docker Sandboxes. Learn the mental model (box, door guard, pretend key), run your first AI agent in a real microVM sandbox, connect two sandboxes, control the network, and capture the whole environment in an `sbxenv.yaml` anyone can reproduce.

A hands-on [Labspace](https://github.com/dockersamples/labspace-starter) for
[Docker Sandboxes](https://docs.docker.com/ai/sandboxes/) (`sbx`). Part of the
**Docker Sandboxes 101 → 201 → 301** path on [dockerworkshop.com/labspace](https://www.dockerworkshop.com/labspace/).

## Why this Labspace is different

`sbx` runs each AI agent in its own **microVM**, and a microVM can't nest inside a
container. So the Labspace's terminal tabs are **a real terminal on your machine**
([ttyd](https://github.com/tsl0922/ttyd), started by `start-labspace.sh` and
listening on `127.0.0.1` only), and every command runs there, for real. The
instructions panel is the standard Labspace interface.

## Prerequisites

- Any Docker Engine with Compose v2.39+, used only by `start-labspace.sh` to serve the instructions panel. Docker Desktop is **not** required: `sbx` runs its own microVMs.
- The `sbx` CLI, signed in (`sbx login`). macOS: `brew install docker/tap/sbx`
- `ttyd`. macOS: `brew install ttyd` · Ubuntu/Debian: `sudo apt install ttyd`
- An Anthropic account or key for Claude Code (`sbx secret set anthropic`).

## Start

```bash
git clone https://github.com/ajeetraina/labspace-docker-sandboxes-101
cd labspace-docker-sandboxes-101
bash start-labspace.sh
```

Open **http://localhost:3030**. Press **Ctrl+C** in that terminal to stop it.
Only one Labspace can run at a time (they share ports 3030 and 8085).

## Lessons

1. What is a sandbox?
2. Why agents need a new trust boundary
3. Run your first AI agent
4. Connect two sandboxes
5. Control what your sandbox can reach
6. See the network proxy at work
7. Network proxy: how it goes out
8. Define and share your environment
9. Connect with SSH
10. Clean up and next steps

## Tested

Every command in the lessons was run for real, in order, on a Mac with
`labspaces/sbx/test_host.py` from the
[docker-workshop](https://github.com/ajeetraina/docker-workshop) repo. See
[HOST-TEST-REPORT.md](HOST-TEST-REPORT.md) for each command and its output, and
[host-test.yaml](host-test.yaml) for the reviewed exceptions (interactive steps
the test ran non-interactively).
