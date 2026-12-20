# Customize your sandbox with kits

A bare sandbox has the agent and your project. Real work needs more — a runtime, a
linter, a test runner, maybe one extra host. **Kits** add those: reusable bundles
of tools, config, and the network rules that go with them.

## First, open a door — on purpose

Say your project talks to an internal service the Balanced policy doesn't know.
*You* allow it:

```bash no-run-button
sbx policy allow network api.internal.example.com
```

**You** added that host — not the agent. The agent can now reach it but couldn't
have opened the door itself; it can't even see the allowlist. Check your rule is
there with the policy checker:

```bash no-run-button
sbx policy check network api.internal.example.com
```

> ⚠️ Deny always beats allow. And `example.com` does **not** match
> `api.example.com` — wildcards (`*.example.com`) and the root are separate rules.
> Be explicit. Review what's allowed with `sbx policy ls` and what actually
> happened with `sbx policy log`.

This lab's host was only an example, so remove the rule again:

```bash no-run-button
sbx policy rm network --resource api.internal.example.com --force
```

## Put real tools in the box with a kit

Instead of hand-installing runtimes every run, pull a kit that ships the
tooling. `sbx/mise` adds [mise](https://mise.jdx.dev), the polyglot version
manager, so the agent can `mise use python@3.12` (or Node, Go, …) on demand:

```bash no-run-button
sbx run claude --name claude-mise --kit sbx/mise
```

A kit is layered in when a sandbox is **created**, so `--name` makes a second
sandbox next to the one from the last lesson. The kit's install hooks run **and**
the network rules the tool needs come *with* the kit, so you don't allow them one
by one. Exit the agent (or switch to **Terminal 2**) and check the tool is in
the box:

```bash no-run-button
sbx exec claude-mise mise --version
```

Re-using a name with `--kit` fails — a kit can't be added to an existing sandbox:

```bash no-run-button
sbx run claude --name claude-mise --kit sbx/mise
```

## What a kit bundles

| A kit can carry | Example |
|---|---|
| **Tools** | Python, Node, the Docker CLI, a database client |
| **The agent itself** | swap Claude Code for Codex, Copilot, or OpenCode |
| **Config** | editor settings, pre-run setup scripts |
| **Network rules** | the hosts those tools legitimately need |

Because a kit is addressable (`org/name:tag`), it's shareable and versionable, the
same way an image is. Your teammate runs the same kit and gets the same box.

## The payoff

You customized a sandbox two ways — one network rule you chose, one kit that
brought its own — **without writing a Dockerfile.** That's the 101 ceiling on
customization; authoring your *own* kits is where 201 begins.

----

Next: capture all of this in a file anyone can run. →
