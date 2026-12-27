<!-- Generated from labspaces/sbx/docker-sandboxes-301/labspace/01-laptop-to-cloud.md by simspace/generator/generate.ts. Edit the lesson, not this file. -->

> [!IMPORTANT]
> **This lab follows the [Docker Sandboxes 301](https://www.dockerworkshop.com/labspace/docker-sandboxes-301/) Labspace track.** Commands run in the browser, not on your machine, and print the output shown in the workshop instructions. To run them on your own machine, follow the Labspace track. Prefer pictures? See the [visual guide](https://www.dockerworkshop.com/lab8/slides/301/).

# From laptop to cloud

![The same Playwright sandbox can run on your machine or on Docker compute](/lab8/slides/images/slide-57.webp)

![sbx move copies the sandbox filesystem. Your shared folder, secrets and local rules stay behind](/lab8/slides/images/slide-59.webp)

> ⏱️ ~15 min · Slides: 301, steps 1 to 3 and 7. The Playwright sandbox from 201, now on
> Docker's compute.

> **How this lab works.** This is a simulated lab. Press **Run** on a command to see it in the
> terminal. Nothing runs on your machine.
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

```mermaid no-run-button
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

```bash
sbx diagnose --cloud
```

You want **Authentication**, **Cloud API** and **Cloud entitlement** all passing.

## What's different in the cloud

- **Separate state.** A cloud sandbox can't mount a host workspace or use host
  hardware; its secrets, policy, ports, and lifecycle are managed in the cloud.
  You clone a repo *into* it instead of bind-mounting.
- **Sizes.** You pick one for each sandbox (see the table below).
- **TTL + billing.** Sandboxes have a time-to-live and bill only while running. A
  `--on-timeout` action decides what happens when the TTL lapses: `stop` keeps the
  files, `delete` removes them. Use `--ttl none` to run without a limit.

| Size | CPU and memory | Good for |
|---|---|---|
| `micro` | 1 CPU, 2 GB | One simple page |
| `small` | 2 CPUs, 4 GB | The default size |
| `medium` | 4 CPUs, 8 GB | A full set of web tests |
| `large` | 8 CPUs, 16 GB | Many tests at the same time |
| `xl` | 16 CPUs, 32 GB | Heavy builds and tests |

Pick a size with `--type medium`, or use `--cpus` and `--memory`. The last column is a
suggestion, not a rule.

## Move a sandbox to the cloud

Make a local sandbox with the ready-made Playwright kit, as you did in 201:

```bash
cd project
sbx create claude . --name web-test --kit sbx/playwright
```

Move it. `move` normally asks you to confirm, because your shared folder does not travel.
`-f` skips the question:

```bash
sbx move web-test --to cloud --name web-test-cloud --ttl 30m -f
```

| Moves | Stays behind |
|---|---|
| Playwright, Chromium, files in the sandbox | Your shared folder, secrets, local network rules |

```bash
sbx ls --cloud
```

The browser tool moved with it:

```bash
sbx --cloud exec web-test-cloud playwright --version
```

The move made a second sandbox. The local one is stopped, not deleted. Remove both, because
a running cloud sandbox costs money:

```bash
sbx rm --force web-test-cloud --cloud
sbx rm --force web-test
```

----

**Same sandbox, another computer.** Next: start one in the cloud from the beginning. →
