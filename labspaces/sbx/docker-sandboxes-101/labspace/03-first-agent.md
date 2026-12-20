# Run your first AI agent

Time to run a real agent in a real box. Use the terminal tabs — they're your own
machine, where `sbx` can create microVMs.

## 1. Store your agent's credentials

Your key goes in the OS keychain, *outside* any sandbox. Service secrets are
global by default (add `--sandbox <name>` to scope one to a single box):

```bash no-run-button no-test
sbx secret set anthropic
```

The proxy injects this key into outbound API calls — **the raw value never enters
the box.** That's the "pretend key," made real. Check what's stored:

```bash no-run-button
sbx secret ls | grep -E 'SCOPE|anthropic'
```

## 2. Run your first agent

In **Terminal 1**, from the `project` folder, one command creates the sandbox and
attaches you to the agent:

```bash no-run-button
sbx run claude
```

First run pulls the sandbox image (slow, once), boots a microVM, mounts **only**
the current directory, and drops you into Claude Code running inside. To the
agent, your project is the entire world. The sandbox is named after the agent and
the folder: `claude-project`.

> Using a different agent? `sbx run codex`, `sbx run copilot`, or `sbx run opencode`
> work the same way (each needs its own credential — e.g. `openai`, `github`).

## 3. See it running

Switch to **Terminal 2** — leave the agent running in Terminal 1:

```bash no-run-button
sbx ls
```

## Push on the walls

Ask the agent to do things that *should* fail — or check them yourself from
**Terminal 2** with `sbx exec`, which runs a command inside the box:

Your SSH keys were never mounted:

```bash no-run-button
sbx exec claude-project sh -c 'cat ~/.ssh/id_rsa' || true
```

A host that isn't on the allowlist is refused by the proxy:

```bash no-run-button
sbx exec claude-project curl -sS -o /dev/null -w '%{http_code}\n' https://example.org
```

And the agent never holds your real key — only a placeholder the proxy swaps on
the way out:

```bash no-run-button
sbx exec claude-project sh -c 'env | grep -i -E "anthropic|claude_code"'
```

Compare that value with the **PLACEHOLDER** column on your machine:

```bash no-run-button
sbx secret ls | grep -E 'PLACEHOLDER|anthropic'
```

## The project, from inside the box

The box sees your project — and only your project — at the same path:

```bash no-run-button
sbx exec claude-project python3 app.py
```

----

You've got an agent in a box. Next: change what's *in* the box with kits. →
