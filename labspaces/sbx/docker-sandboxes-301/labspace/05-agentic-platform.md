# The Docker Agentic Platform & clean up

> ⏱️ ~10 min · Where sandboxes fit in the bigger picture — and the golden rule of
> the cloud: tear everything down.

Cloud Sandboxes are the **runtime** layer of Docker's agentic platform: the
isolated place where agentic work actually executes. Around them, Docker provides
the rest of the stack, all through the familiar Docker workflow:

```mermaid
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

```bash no-run-button
docker model run ai/smollm2 "Hi"
```

- **Docker Agent** — Docker's open-source agent runtime. An agent is **one YAML
  file**: model + instructions + tools (via MCP) + delegation, distributable over
  OCI registries. Run one from the agent catalog on the local model you just
  used — no API key needed:

```bash no-run-button
docker agent run agentcatalog/pirate --model dmr/ai/smollm2 --exec "Say hi in one short sentence."
```

Because a sandbox has its *own* Docker daemon, an agent inside one can run Model
Runner and the MCP Gateway itself — the whole platform composes.

## Clean up — the golden rule

Cloud compute means you can run **many** agents in parallel. The one discipline
that keeps the bill sane: **tear everything down.** A running box bills. Remove
the DHI box from lesson 3:

```bash no-run-button
sbx rm --force codex-dhi-demo --cloud
```

…the local one `sbx env` made in lesson 5 (with the secrets it provisioned):

```bash no-run-button
sbx env rm --force dhi-mixin
```

…and the local sandbox from lesson 1 (`move` stopped it but kept it):

```bash no-run-button
sbx rm --force my-project
```

Then confirm nothing is left running in the cloud:

```bash no-run-button
sbx ls --cloud
```

(`sbx prune` cleans up stopped *local* sandboxes; cloud teardown is `rm` by name —
exactly what `teardown.sh` does.) Bring-up and teardown are a pair; never do one
without the other.

## 🎉 That's 301 — and the ladder

You went from the mental model (101) to authoring kits (201) to running them in
the cloud inside Docker's agentic platform (301). Same box, all the way up.

Docs: [Docker Sandboxes](https://docs.docker.com/ai/sandboxes/) ·
[demo repo](https://github.com/ajeetraina/docker-cloud-sandboxes-demo).

Press **Ctrl+C** in the terminal where you ran `start-labspace.sh` to stop the
Labspace.
