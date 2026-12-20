# From laptop to cloud

> ⏱️ ~10 min · The same box you ran in 101 — now on Docker-managed compute.

> **How this lab works.** The **Terminal 1** and **Terminal 2** tabs are a real
> terminal **on your own machine**, opened in the folder you cloned. Every
> command runs there, for real. Copy each command into a terminal tab.
>
> **You need:** `sbx` signed in to a Docker account with **Cloud Sandboxes**
> access (the Docker Agentic Platform). Cloud sandboxes **bill while they run** —
> every lesson tears down what it creates, and the last one checks nothing is left.

In 101 and 201 the sandbox was a microVM **on your laptop**. That's perfect until
the work outgrows the machine: an agent doing long-horizon work (hours), many
agents at once, or a task that must keep running after you close the lid.
**Cloud Sandboxes** run the *exact same* microVM model on Docker-managed compute.

The point is that **the security model doesn't change**: own kernel, private
Docker daemon, a secrets proxy, and network policy — identical whether the box is
local or in the cloud. How much you can trust your agent shouldn't depend on
where it happens to run.

```mermaid
flowchart LR
  subgraph YOU["🖥️ Your machine"]
    CLI["sbx --cloud …<br/>CLI / SDK"]
  end
  subgraph CLOUD["☁️ Docker Cloud Sandboxes"]
    PROXY["🚪 secrets proxy<br/>+ network policy"]
    subgraph VM["📦 Cloud sandbox · microVM"]
      AGENT["🤖 agent + private Docker daemon"]
    end
  end
  REPO["🌐 git repo / allowed hosts"]

  CLI -->|"create · attach · exec"| PROXY
  PROXY --> AGENT
  AGENT -->|"outbound (policed)"| PROXY
  PROXY --> REPO
```

## Check your cloud access

```bash no-run-button
sbx diagnose --cloud
```

You want **Authentication**, **Cloud API** and **Cloud entitlement** all passing.

## What's different in the cloud

- **Separate state.** A cloud sandbox can't mount a host workspace or use host
  hardware; its secrets, policy, ports, and lifecycle are managed in the cloud.
  You clone a repo *into* it instead of bind-mounting.
- **Sizes.** `micro` (1 vCPU/2 GB) → `xl` (16/32). You pick per sandbox.
- **TTL + billing.** Sandboxes have a time-to-live and bill only while running. A
  `--on-timeout` action decides what happens when the TTL lapses: `stop`,
  `restart`, or `delete`.

## Move a sandbox either way

Start local, finish in the cloud (or back). Make a small local sandbox:

```bash no-run-button
sbx create shell . --name my-project
```

Move it to the cloud. `move` normally asks you to confirm, because the host
workspace bind mount doesn't travel — only the sandbox's own filesystem does
(`-f` skips the prompt):

```bash no-run-button
sbx move my-project --to cloud --name my-project-cloud --ttl 30m -f
```

```bash no-run-button
sbx ls --cloud
```

It's a cloud sandbox now. Delete it — a running box bills:

```bash no-run-button
sbx rm --force my-project-cloud --cloud
```

> This lab follows the open demo repo
> [`ajeetraina/docker-cloud-sandboxes-demo`](https://github.com/ajeetraina/docker-cloud-sandboxes-demo),
> which wraps these commands in small `launch.sh` / `teardown.sh` scripts. You'll
> run the commands those scripts run.

----

**Same box, bigger machine, nothing to babysit.** Next: bring one up. →
