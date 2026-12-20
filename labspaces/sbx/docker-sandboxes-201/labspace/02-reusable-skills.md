# Give your agents reusable skills

> ⏱️ ~20 min · Package your team's conventions once, so every agent in every
> sandbox already knows them.

Two capabilities carry knowledge into a sandbox, and the difference is worth
getting right:

| | `agent-skill@1` | `agent-context@1` |
|---|---|---|
| **What** | a *procedure* the agent runs when relevant | *facts* always in view |
| **When** | invoked on demand (a `SKILL.md`) | loaded every session |
| **Use for** | "how to write a changelog entry" | "ticket IDs look like ACME-123" |

Use a **skill** for a multi-step task the agent should follow precisely; use
**context** for always-true facts. The `acme-skills` kit ships both.

## The kit: `acme-skills`

The descriptor points at a skill directory in the image and a context file:

```bash no-run-button
cat acme-skills/acme-skills.yaml
```

The skill itself is just Markdown — a `SKILL.md` with a name/description and
numbered steps, plus a `references/format.md` it can open:

```bash no-run-button
cat acme-skills/changelog-entry/SKILL.md
```

The build **refuses to ship a declared skill whose `SKILL.md` isn't in the
image** — so a kit can't advertise a skill it doesn't carry.

## 1. Build the skills kit

```bash no-run-button
docker buildx build -f acme-skills/acme-skills.yaml -t acme-skills:dev acme-skills/
```

## 2. Expose the skill to an agent

Compose it with the Claude agent mixin:

```bash no-run-button
sbx run sbx/shell:1.1.0 --name acme-skills-demo --kit sbx/claude-mixin:2.1.329 --kit ./acme-skills
```

Three kits compose here — the `sbx/shell` workload, the Claude mixin, and yours:

```bash no-run-button sandbox=acme-skills-demo
ls /usr/share/sandbox/kit/
```

The skill lands in the agent's skills directory, next to any skills you already
share with your sandboxes:

```bash no-run-button sandbox=acme-skills-demo
ls ~/.claude/skills/changelog-entry
```

…and the context is indexed into the agent's `CLAUDE.md`:

```bash no-run-button sandbox=acme-skills-demo
grep -i acme ~/.claude/CLAUDE.md
```

Now the agent knows *how* to write a changelog entry **and** that it always
should — without you pasting conventions into every session.

> Sandboxes connects *sources* (your kit's files) to *destinations* (the agent's
> skills dir). You declare what the kit provides; the runtime wires it in.

Type `exit` to leave the sandbox.

----

**Your conventions travel with the box.** Next: let the agent call a real service
— without ever handing it the token. →
