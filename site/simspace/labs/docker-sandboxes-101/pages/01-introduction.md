<!-- Generated from labspaces/sbx/docker-sandboxes-101/labspace/01-introduction.md by simspace/generator/generate.ts. Edit the lesson, not this file. -->

> [!IMPORTANT]
> **This lab follows the [Docker Sandboxes 101](https://www.dockerworkshop.com/labspace/docker-sandboxes-101/) Labspace track.** Commands run in the browser, not on your machine, and print the output shown in the workshop instructions. To run them on your own machine, follow the Labspace track. Prefer pictures? See the [visual guide](https://www.dockerworkshop.com/lab8/slides/101/).

# What is a sandbox?

![A container shares the host kernel. A sandbox is a microVM with its own kernel behind a hypervisor boundary](/lab8/slides/images/slide-03.webp)

👋 Welcome to **Docker Sandboxes 101**. By the end of this lab you'll be able to:

- Explain the Docker Sandbox mental model — **box, door guard, pretend key**
- Run a real AI coding agent inside a sandbox with the `sbx` CLI
- Run two sandboxes and control what they can reach with **network rules**
- Capture a whole environment in **`sbxenv.yaml`** and reproduce it with one command

> **How this lab works.** This is a simulated lab. Press **Run** on a command to see it in the
> terminal. Nothing runs on your machine.

## Before you start

You need the `sbx` CLI, signed in. Check it in **Terminal 1**:

```bash
sbx version
```

Not installed? On macOS: `brew install docker/tap/sbx` (Docker Desktop is **not**
required — `sbx` runs its own microVMs). On Windows: `winget install -h Docker.sbx`.
On Linux (Ubuntu 22.04+) you need KVM — see the
[docs](https://docs.docker.com/ai/sandboxes/). Then sign in:

```bash
sbx login
```

The first time, you choose a default network policy. **Balanced** (deny-by-default
plus common dev sites) is the recommended start: the door guard is on, but npm and
PyPI still work.

## The mental model

An AI coding agent is useful because it can *act* — read files, run commands,
install packages, call APIs. That's also what makes it risky on your laptop. A
**Docker Sandbox** is a box you put around the agent so a mistake — or a prompt
injection — can't reach the rest of your machine.

Three ideas, one picture:

1. **The box — an isolated environment.** A separate microVM with its own kernel,
   its own Docker daemon, and its own network. Only what you choose goes in —
   your project, nothing else. No SSH keys, no browser cookies, no other repos.

2. **The door guard — a network proxy.** Every outbound request leaves through a
   proxy you control, checked against an allowlist. The agent can't see or edit
   that list. If a destination isn't allowed, it doesn't leave.

3. **The pretend key — credential injection.** Your real keys stay *outside* the
   box in your OS keychain. The guard swaps in the real key on the way out, so
   the agent uses your accounts without ever holding the key.

> **What about kits?** Kits add tools to the box. They get their own course:
> [Docker Sandboxes 201](https://github.com/ajeetraina/labspace-docker-sandboxes-201).

## Explore the sample project

A tiny project ships with this lab — the same kind of thing you'd hand an agent.
Move into it and look around:

```bash
cd project
ls -a
```

```bash
cat app.py
```

```bash
cat sbxenv.yaml
```

That `sbxenv.yaml` is where this course is headed: a file that declares the
whole sandbox. We'll build up to it.

----

Next: why a container alone wasn't enough, and what the agent changed. →
