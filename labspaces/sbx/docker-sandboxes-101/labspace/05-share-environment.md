# Define and share your environment

So far you've assembled a sandbox with flags — pick an agent, add a kit, allow a
host. That works for you, right now. But "works on my machine" is exactly the
problem Docker solved for apps, and `sbxenv.yaml` solves it for sandboxes.

## The environment file

This project already has one. Read it:

```bash no-run-button
grep -v '^#' sbxenv.yaml | grep -v '^$'
```

Everything you did by hand in the last two lessons — choosing the agent,
mounting the project (`workspace: .`), adding the mise kit — is now **declared**,
not typed. `name:` gives the environment its own sandbox. Checked into the repo, it's the
single source of truth for "the sandbox this project expects."

## Preview it

`sbx env plan` shows what applying the file would set up — and changes nothing:

```bash no-run-button
sbx env plan
```

The workspace is marked `!`: mounting a folder from your machine needs your
approval, which `sbx env run` asks for once.

## Reproduce it with one command

```bash no-run-button
sbx env run
```

That reads `sbxenv.yaml`, asks you to approve, resolves the kit, creates the
sandbox exactly as described, publishes the sandbox's port 8000 on your
machine's port 18000, and attaches you to the agent.
No flags to remember, no README step that drifts. Anyone who clones the repo runs
the same command and gets the same sandbox.

Exit the agent (or switch to **Terminal 2**) and see it next to the others — note
the published port:

```bash no-run-button
sbx ls
```

## Why this is the keystone of 101

| Without `sbxenv.yaml` | With it |
|---|---|
| Setup lives in someone's shell history | Setup lives in the repo |
| "Which kit did you use again?" | `kits:` lists it |
| Onboarding is a wiki page | Onboarding is `sbx env run` |

It's the same leap as going from "run these ten commands" to a `compose.yaml`: the
environment becomes a reviewable, versioned artifact that travels with the code.

> 💡 Pin kits to a released tag (e.g. `sbx/mise:2026.12.9-1`) when a project needs a
> fixed target. `:latest` re-resolves every run — great for staying current, risky
> for reproducibility.

----

Last stop: clean up, and where to go after 101. →
