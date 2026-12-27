<!-- Generated from labspaces/sbx/docker-sandboxes-101/labspace/08-share-environment.md by simspace/generator/generate.ts. Edit the lesson, not this file. -->

# Define and share your environment

![sbx env run asks for approval, then builds the microVM and publishes the port](/lab8/slides/images/slide-27.webp)

So far you've assembled a sandbox with flags — pick an agent, share a folder, publish
a port. That works for you, right now. But "works on my machine" is exactly the
problem Docker solved for apps, and `sbxenv.yaml` solves it for sandboxes.

## The environment file

This project already has one. Read it:

```bash
grep -v '^#' sbxenv.yaml | grep -v '^$'
```

The things you did by hand — choosing the agent, mounting the project
(`workspace: .`), publishing a port — are now **declared**,
not typed. `name:` gives the environment its own sandbox. Checked into the repo, it's the
single source of truth for "the sandbox this project expects."

## Preview it

`sbx env plan` shows what applying the file would set up — and changes nothing:

```bash
sbx env plan
```

The workspace is marked `!`: mounting a folder from your machine needs your
approval, which `sbx env run` asks for once.

## Reproduce it with one command

```bash
sbx env run
```

That reads `sbxenv.yaml`, asks you to approve, creates the sandbox exactly as described, publishes the sandbox's port 8000 on your
machine's port 18000, and attaches you to the agent.
No flags to remember, no README step that drifts. Anyone who clones the repo runs
the same command and gets the same sandbox.

Exit the agent (or switch to **Terminal 2**) and see it next to the others — note
the published port:

```bash
sbx ls
```

## Why this is the keystone of 101

| Without `sbxenv.yaml` | With it |
|---|---|
| Setup lives in someone's shell history | Setup lives in the repo |
| "Which port did you publish again?" | `ports:` lists it |
| Onboarding is a wiki page | Onboarding is `sbx env run` |

It's the same leap as going from "run these ten commands" to a `compose.yaml`: the
environment becomes a reviewable, versioned artifact that travels with the code.

> 💡 The same file can also add kits, which put extra tools in the box. That's
> where 201 begins.

----

Next: connect to a sandbox with SSH and your code editor. →
