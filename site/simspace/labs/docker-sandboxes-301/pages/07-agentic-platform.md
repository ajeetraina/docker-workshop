<!-- Generated from labspaces/sbx/docker-sandboxes-301/labspace/07-agentic-platform.md by simspace/generator/generate.ts. Edit the lesson, not this file. -->

# The Docker Agentic Platform & clean up

![sbx rm with the cloud flag deletes the sandboxes and the screenshots in them. Your kits stay on Docker Hub](/lab8/slides/images/slide-75.webp)

![From your laptop to the cloud: my-playwright, the web-tester set and sbxenv.yaml create the web-cloud sandbox](/lab8/slides/images/slide-76.webp)

> ⏱️ ~10 min · Where sandboxes fit in the bigger picture — and the golden rule of
> the cloud: tear everything down.

Cloud Sandboxes are the **runtime** layer of Docker's agentic platform: the
isolated place where agentic work actually executes. Around them, Docker provides
the rest of the stack, all through the familiar Docker workflow:

```mermaid no-run-button
flowchart TB
  subgraph PLATFORM["Docker Agentic Platform"]
    AGENTS["🤖 Agents — Docker Agent<br/>(goal → plan → act)"]
    MODELS["🧠 Models — Docker Model Runner<br/>(OpenAI-compatible inference)"]
    MCP["🔌 Tools — MCP Gateway + Catalog"]
    SBX["📦 Runtime — Docker Sandboxes<br/>(isolated microVMs, local or cloud)"]
  end
  AGENTS --> MODELS
  AGENTS --> MCP
  AGENTS --> SBX
```

These two run on your machine with Docker Desktop:

- **Docker Model Runner** — run and serve models behind an OpenAI-compatible API.
  This is the "models" layer agents reason with:

```bash
docker model run ai/smollm2 "Hi"
```

- **Docker Agent** — Docker's open-source agent runtime. An agent is **one YAML
  file**: model + instructions + tools (via MCP) + delegation, distributable over
  OCI registries. Run one from the agent catalog on the local model you just
  used — no API key needed:

```bash
docker agent run agentcatalog/pirate --model dmr/ai/smollm2 --exec "Say hi in one short sentence."
```

Because a sandbox has its *own* Docker daemon, an agent inside one can run Model
Runner and the MCP Gateway itself — the whole platform composes.

## Clean up — the golden rule

Cloud compute means you can run **many** agents in parallel. The one discipline
that keeps the bill sane: **tear everything down.** A running box bills. Each
lesson removed what it made. If you skipped one of those steps, this removes the rest (an
error here means it is already gone):

```bash
sbx rm --force web-test-cloud web-demo web-cloud --cloud || true
```

And the screenshots:

```bash
rm -f hello.png page.png
```

The kits you pushed stay on Docker Hub. Delete `my-playwright` and `web-tester` there if you
do not need them.

Then confirm nothing is left running in the cloud:

```bash
sbx ls --cloud
```

(`sbx prune` cleans up stopped *local* sandboxes; cloud teardown is `rm` by name.)

## 🎉 That's 301 — and the ladder

In 101 an agent made a web page in a sandbox. In 201 you gave it a browser and read the kit
line by line. In 301 you joined the kit with Claude Code, published it and ran it in the
cloud from one file. A good next step is a small mixin for one tool your team uses every
day.

Docs: [Docker Sandboxes](https://docs.docker.com/ai/sandboxes/).

