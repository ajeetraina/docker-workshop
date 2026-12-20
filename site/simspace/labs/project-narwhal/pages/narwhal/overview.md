<!-- Generated from docs/narwhal/overview.md by simspace/generator/generate.ts. Edit the docs page, not this file. -->

> [!IMPORTANT]
> **This lab follows the [Project Narwhal](https://www.dockerworkshop.com/narwhal/overview/) Labspace track.** Commands run in the browser, not on your machine, and print the output shown in the workshop instructions. To run them on your own machine, follow the Labspace track.

# Project Narwhal - Overview

**Project Narwhal** is a Mac app that runs coding agents - Claude Code, Codex, or OpenCode - and brings their work back to one window. Its one rule: **an agent never runs directly on your Mac.** Every agent runs inside its own Docker Sandbox (a small microVM), so it can work without asking before every command. You set the limits with the sandbox's allowed sites and kits.

Narwhal does not make sandboxes itself. It drives **Docker Sandboxes** (the `sbx` CLI) - the same tool you used in the Docker Sandboxes lab.

> [!WARNING]
> **Alpha software**
>
> Narwhal is in **alpha**. Screens and commands may change between releases. This lab was checked with **Narwhal 0.18.0** and **sbx v0.57.0** in December 2026. Source: the [Narwhal docs](https://dockerstud.io/narwhal/docs/).


---

## Requirements

| You need | Why |
|---|---|
| A Mac with **Apple silicon**, **macOS 14** or newer | Sandboxes are microVMs. A Mac that is itself a virtual machine cannot run them. |
| A **Docker account** | Sandboxes do not run until you sign in to Docker. |
| An agent account or key - *optional* | Claude Code needs a Claude account or Anthropic key, Codex an OpenAI account or key. **OpenCode needs neither**, so this lab uses it. |
| An **M3 chip or newer** - *optional* | Only for nested virtualization (an agent starting its own VMs). |

---

## Key terms

| Term | Meaning |
|---|---|
| **Session** | You and an agent working on one task. It starts in a folder, and can run in a project. |
| **Sandbox** | A small virtual machine with exactly one agent, plus its kits and the work. Your keys stay outside it. |
| **Agent** | The worker inside a sandbox: Claude Code, Codex, or OpenCode. |
| **Kit** | A packaged image plus a description of what it needs (sites, keys, storage, ports). Kits can be added to a sandbox but not removed. |
| **Folder vs. project** | A folder is the quick path - nothing carries between sessions. A project is a folder plus its own sandbox, instructions, documents, and memory. |
| **Needs you** | The queue of requests waiting for your decision, such as blocked sites. |
| **Balanced** | The default network rule: common developer sites are allowed, anything else asks. |
| **sbxenv** | An environment file (`sbxenv.yaml`) that describes a sandbox as code. |
| **Split** | Several agents on one task at once. Needs the optional marsh engine. |

---

## How the pieces fit

```mermaid no-run-button
flowchart LR
    N[Narwhal app] -->|drives| S[sbx / Docker Sandboxes]
    S --> V1[Sandbox: agent + kits + work]
    S --> V2[Sandbox: agent + kits + work]
    V1 -->|changes, artifacts, requests| N
    V2 -->|changes, artifacts, requests| N
```

---

## What you'll do in this lab

| Module | You'll learn to |
|---|---|
| [Install & Set Up](https://www.dockerworkshop.com/narwhal/install/) | Install Narwhal, run the guided setup, and know the `sbx` commands it runs for you |
| [Your First Session](https://www.dockerworkshop.com/narwhal/first-session/) | Start an OpenCode session and answer a **Needs you** request |
| [Sandboxes as Code (sbxenv)](https://www.dockerworkshop.com/narwhal/sbxenv/) | Describe a sandbox in `sbxenv.yaml`, preview it with `sbx env plan`, create and remove it |
| [Drive Narwhal from Terminal](https://www.dockerworkshop.com/narwhal/terminal/) | Use the `narwhal` command to list sandboxes and start sessions |
| [Going Further](https://www.dockerworkshop.com/narwhal/going-further/) | Splits (several agents, one task) and reviewing pull requests |

---

## ✅ Checkpoint

- [ ] Narwhal runs every agent in a **Docker Sandbox**, never directly on your Mac
- [ ] Narwhal uses **`sbx`** under the hood
- [ ] A sandbox holds **exactly one agent**, plus kits and the work
- [ ] **OpenCode** lets you follow this lab with no API key
