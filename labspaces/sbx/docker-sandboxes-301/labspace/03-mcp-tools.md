# Give the agent tools with MCP

> ⏱️ ~12 min · One standard way to plug an agent into external tools.

An agent is far more useful when it can call tools: query an API, read a
database, list CVEs for an image. **MCP** (the Model Context Protocol) is the
standard way to expose those tools. The demo wires the hosted **DHI MCP server**
into Codex so it can list hardened repositories and image CVEs.

```mermaid
flowchart LR
  AGENT["🤖 agent<br/>(codex)"] --> PROXY["🚪 sandbox proxy<br/>policy · injected creds"]
  PROXY --> S1["🛠️ DHI MCP server<br/>dhi.io/mcp"]
```

## 1. Register an MCP server with the agent

```bash no-run-button
sbx exec codex-dhi-demo codex mcp add dhi --url https://dhi.io/mcp --cloud
```

`sbx exec <name> <cmd> --cloud` runs a command *inside* the cloud sandbox — the
same way `launch.sh` registers this server and deploys the `AGENTS.md` steering
file. The registration lands in the agent's config, so a **new** Codex session
picks up the tools.

## 2. Confirm the registration

```bash no-run-button
sbx exec codex-dhi-demo codex mcp list --cloud
```

Now, inside a fresh Codex session (`sbx attach codex-dhi-demo --cloud`), `/mcp`
lists the DHI tools. The agent reaches them through the sandbox proxy, under the
same network policy you set in the last lesson.

> In 201 you did this *declaratively*: a mixin kit's `lifecycle` capability can
> run `codex mcp add …` as a startup hook, so the kit wires the tool in with no
> manual `exec`. That's exactly what the DHI mixin in the next lesson does.

----

**The agent has tools.** Next: stop doing all this by hand — declare it once. →
