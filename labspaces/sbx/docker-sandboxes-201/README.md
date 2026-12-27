# Docker Sandboxes 201 — Kits

Give the agent a browser with a ready-made Playwright kit. Then build your own Playwright kit and read every line of its YAML: values, network rules, setup, a token the agent never sees, a skill, `sbxenv.yaml`, and publishing.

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

- Any Docker Engine with Buildx and Compose v2.39+, used to serve the instructions panel and for the `docker buildx` / `docker login` steps. Docker Desktop is **not** required: `sbx` runs its own microVMs.
- The `sbx` CLI, signed in (`sbx login`). macOS: `brew install docker/tap/sbx`
- `ttyd`. macOS: `brew install ttyd` · Ubuntu/Debian: `sudo apt install ttyd`
- An Anthropic account or key for Claude Code (lesson 1, `sbx secret set anthropic`).
- Docker with `buildx`, and a Docker Hub account you can push to (lesson 8).
- `kit-tck` from the [sandbox-kit-spec releases](https://github.com/docker/sandbox-kit-spec/releases) (lesson 8).

## Start

```bash
git clone https://github.com/ajeetraina/labspace-docker-sandboxes-201
cd labspace-docker-sandboxes-201
bash start-labspace.sh
```

Open **http://localhost:3030**. Press **Ctrl+C** in that terminal to stop it.
Only one Labspace can run at a time (they share ports 3030 and 8085).

## Lessons

1. Use your first kit
2. Read and build a Playwright kit
3. Create a sandbox with your values
4. Network rules and setup
5. Send a report, keep the token safe
6. Teach the agent
7. sbxenv.yaml: write it all down
8. Publish and share your kits
9. The v3 kit file on one page
10. Clean up and next steps

All lessons use one kit, `project/my-playwright`. The lessons follow the 201 slides, and each
lesson says which steps it covers.

## Tested

> **Partly run.** The lessons now use the Playwright kit. The kit files pass the v3 spec
> parser, and the image build works on a Mac. The other `sbx` commands have not all been run. The test report is
> from an older version of this lab, with other kits. Run the host test to refresh it.

The older version was run with
`labspaces/sbx/test_host.py` from the
[docker-workshop](https://github.com/ajeetraina/docker-workshop) repo. See
[HOST-TEST-REPORT.md](HOST-TEST-REPORT.md) for its output, and
[host-test.yaml](host-test.yaml) for the interactive steps that the test runs in another way.
