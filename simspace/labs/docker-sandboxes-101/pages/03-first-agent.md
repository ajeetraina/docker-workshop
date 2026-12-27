<!-- Generated from labspaces/sbx/docker-sandboxes-101/labspace/03-first-agent.md by simspace/generator/generate.ts. Edit the lesson, not this file. -->

# Run your first AI agent

![sbx run claude creates the microVM with Claude Code, the project folder and its own Linux kernel](/lab8/slides/images/slide-09.webp)

Time to run a real agent in a real box. Use the terminal tabs. They are simulated here.

## 1. Store your agent's credentials

Your key goes in the OS keychain, *outside* any sandbox. Service secrets are
global by default (add `--sandbox <name>` to scope one to a single box):

```bash
sbx secret set anthropic
```

The proxy injects this key into outbound API calls — **the raw value never enters
the box.** That's the "pretend key," made real. Check what's stored:

```bash
sbx secret ls | grep -E 'SCOPE|anthropic'
```

## 2. Run your first agent

`sbx` links a **shared skills store** into every new sandbox's agent skills
directory (`/home/agent/.claude/skills`). It's one folder on your machine, separate
from your project and from your host's `~/.claude/skills`. Whatever you've
collected there would follow the agent into the box, so first check whether yours
has anything in it:

```bash
ls -A "$HOME/Library/Application Support/com.docker.sandboxes/sandboxes/agent-skills" 2>/dev/null || echo "no shared skills"
```

`--skills` only works when a sandbox is **created**, so decide now. In
**Terminal 1**, from the `project` folder, this creates the sandbox (with
`--skills off` if your store has skills) and attaches you to the agent:

```bash
STORE="$HOME/Library/Application Support/com.docker.sandboxes/sandboxes/agent-skills"
if [ -n "$(ls -A "$STORE" 2>/dev/null)" ]; then sbx run claude --skills off; else sbx run claude; fi
```

On an empty store that's just `sbx run claude`. First run pulls the sandbox image
(slow, once), boots a microVM, mounts **only** the current directory, and drops you
into Claude Code running inside. To the agent, your project is the entire world.
The sandbox is named after the agent and the folder: `claude-project`.

> Using a different agent? `sbx run codex`, `sbx run copilot`, or `sbx run opencode`
> work the same way (each needs its own credential — e.g. `openai`, `github`).

Already ran plain `sbx run claude` with skills in your store? `--skills` can't be
added later, so remove the box and run it again. Your project files are mounted,
not copied, so they stay on your host:

```bash
sbx rm claude-project
sbx run claude --skills off
```

To make "off" the default for every new sandbox: `sbx settings set skills.defaultMode off`.

### What's in the banner

Before attaching, `sbx` prints what it built: the sandbox **Name**, the **Kit**
image (pinned by digest), the **Workspace** it mounted, CPU and memory. When shared
skills are linked in, it also shows a **Skills** line, for example:

```text no-run-button
    Skills:     9 entries · read-only
      Source:   ~/Library/Application Support/com.docker.sandboxes/sandboxes/agent-skills
      Target:   /home/agent/.claude/skills
```

By default (`skills.defaultMode=readonly`) the agent can *use* those skills but
can't change the store on your host.

## 3. See it running

Switch to **Terminal 2** — leave the agent running in Terminal 1:

```bash
sbx ls
```

## Push on the walls

Ask the agent to do things that *should* fail — or check them yourself from
**Terminal 2** with `sbx exec`, which runs a command inside the box:

Your SSH keys were never mounted:

```bash
sbx exec claude-project sh -c 'cat ~/.ssh/id_rsa' || true
```

A host that isn't on the allowlist is refused by the proxy:

```bash
sbx exec claude-project curl -sS -o /dev/null -w '%{http_code}\n' https://example.org
```

And the agent never holds your real key — only a placeholder the proxy swaps on
the way out:

```bash
sbx exec claude-project sh -c 'env | grep -i -E "anthropic|claude_code"'
```

Compare that value with the **PLACEHOLDER** column on your machine:

```bash
sbx secret ls | grep -E 'PLACEHOLDER|anthropic'
```

Your shared skills store stayed outside, too. If you created the box with
`--skills off`, this lists nothing from it:

```bash
sbx exec claude-project sh -c 'ls ~/.claude/skills 2>/dev/null || echo "no shared skills"'
```

## The project, from inside the box

The box sees your project — and only your project — at the same path:

```bash
sbx exec claude-project python3 app.py
```

----

You've got an agent in a box. Next: run a second one, and see if they can talk. →
