# Docker Sandboxes 301 — Cloud & the Agentic Platform

Take the Playwright sandbox from 201 off your laptop. Move it to Docker's cloud, take screenshots there, block sites with deny rules, join Claude Code and your Playwright kit into one kit for the team, and run it all from one `sbxenv.yaml`.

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
- An Anthropic key for Claude Code (`sbx secret set anthropic --cloud`).
- A Docker Hub account you can push to (lessons 5 and 6).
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
2. Start Claude Code with Playwright in the cloud
3. Deny beats allow
4. What changes in the cloud
5. One kit for the whole team
6. Run it in the cloud from one file
7. The Docker Agentic Platform & clean up

The lessons follow the 301 slides, and each lesson says which steps it covers.

## Tested

> **Not run yet.** The lessons now use the Playwright kit. The kit files pass the v3 spec
> parser, but the image build and the new `sbx` commands have not been run. The test report
> is from an older version of this lab, with Codex and the DHI mixin. Run the host test to
> refresh it.

The older version was run with
`labspaces/sbx/test_host.py` from the
[docker-workshop](https://github.com/ajeetraina/docker-workshop) repo. See
[HOST-TEST-REPORT.md](HOST-TEST-REPORT.md) for its output, and
[host-test.yaml](host-test.yaml) for the interactive steps that the test runs in another way.
