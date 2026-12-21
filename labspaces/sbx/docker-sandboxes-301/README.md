# Docker Sandboxes 301 — Cloud & the Agentic Platform

Take the same sandbox off your laptop. Move a sandbox to Docker's cloud, bring up a Codex agent in a cloud sandbox, enforce network policy at the edge with deny rules, give the agent tools with MCP, reproduce it all from one sbxenv.yaml, and see where sandboxes sit in the Docker Agentic Platform.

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
- **Docker Cloud Sandboxes access** (Docker Agentic Platform). Cloud sandboxes **bill while running**; every lesson tears down what it creates.
- An OpenAI key or account for Codex (`sbx secret set openai --cloud`).
- Docker Desktop with Model Runner and Docker Agent (last lesson).

## Start

```bash
git clone https://github.com/ajeetraina/labspace-docker-sandboxes-301
cd labspace-docker-sandboxes-301
bash start-labspace.sh
```

Open **http://localhost:3030**. Press **Ctrl+C** in that terminal to stop it.
Only one Labspace can run at a time (they share ports 3030 and 8085).

## Lessons

1. From laptop to cloud
2. Bring up an agent in the cloud
3. Network policy, enforced at the edge
4. Give the agent tools with MCP
5. Declarative, reproducible environments
6. The Docker Agentic Platform & clean up

## Tested

Every command in the lessons was run for real, in order, on a Mac with
`labspaces/sbx/test_host.py` from the
[docker-workshop](https://github.com/ajeetraina/docker-workshop) repo. See
[HOST-TEST-REPORT.md](HOST-TEST-REPORT.md) for each command and its output, and
[host-test.yaml](host-test.yaml) for the reviewed exceptions (interactive steps
the test ran non-interactively).
