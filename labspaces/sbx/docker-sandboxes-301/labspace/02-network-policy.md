# Network policy, enforced at the edge

> ⏱️ ~12 min · Steering an agent is a suggestion. The network policy is the wall.

The demo's flagship sandbox gives Codex access to **Docker Hardened Images** and
wants it to *prefer* DHI over other hardened-image registries. There are two ways
to push an agent toward that, and only one actually holds:

- **Steering** — an `AGENTS.md` file telling the agent to use DHI. A *suggestion*.
  A clever prompt, or the model just drifting, can ignore it.
- **Enforcement** — a network **deny** rule. The agent physically cannot reach a
  denied host, whatever it decides to do.

You want both: steer for good behavior, enforce for safety. And the key rule —
**deny beats allow**. This is what `agent-cli/codex-dhi/launch.sh` does; move there:

```bash no-run-button
cd ../codex-dhi
```

## 1. Bring up the DHI sandbox

This lesson works on its own box, `codex-dhi-demo`, created with a per-sandbox
allow for `dhi.io` (it reuses the `openai` secret from lesson 2):

```bash no-run-button
sbx run -d --name codex-dhi-demo --cpus 1 --memory 2g --ttl 2h --allow-network dhi.io codex --cloud
```

## 2. Apply the Balanced base policy

`Balanced` is deny-all plus the common dev hosts. Applying it to an existing
sandbox keeps the per-sandbox allows already on it (like `dhi.io`):

```bash no-run-button
sbx policy init balanced --sandbox codex-dhi-demo --cloud
```

> If your organization manages network policy through **Docker governance**,
> this step is refused — the org's policy is already the base. Skip to the deny
> rules; they still apply.

## 3. Deny competitor registries — deny beats allow

Now block the registries you don't want the agent pulling from, even if its
steering fails:

```bash no-run-button
sbx policy deny network 'cgr.dev,*.cgr.dev,chainguard.dev,*.chainguard.dev,wolfi.dev' --sandbox codex-dhi-demo --cloud
```

> Keep the quotes: in zsh (the macOS default shell) an unquoted `*.cgr.dev` is a
> filename glob, and the command fails with `no matches found` before `sbx` runs.

Even if the model ignores `AGENTS.md` and runs `docker pull cgr.dev/...`, the
pull dies at the sandbox edge. DHI still resolves, so the *intended* path keeps
working.

## 4. See the rules on the box

```bash no-run-button
sbx policy ls codex-dhi-demo --cloud
```

```mermaid
flowchart LR
  AGENT["🤖 agent<br/>(may drift)"] --> EDGE{"🚪 policy<br/>deny beats allow"}
  EDGE -->|"allow dhi.io"| DHI["✅ DHI"]
  EDGE -.->|"deny cgr.dev, wolfi.dev"| X["⛔ blocked at the edge"]
```

> This is the same proxy from 101 — now the control is in the cloud, and you're
> using *deny* rules, not just allows. Precedence matters: a deny always wins, and
> `example.com` ≠ `api.example.com`, so be explicit (note the `*.cgr.dev`).

----

**The wall holds even when the agent misbehaves.** Next: give it tools, the
standard way — MCP. →
