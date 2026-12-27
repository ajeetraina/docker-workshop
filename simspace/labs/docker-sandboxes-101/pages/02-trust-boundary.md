<!-- Generated from labspaces/sbx/docker-sandboxes-101/labspace/02-trust-boundary.md by simspace/generator/generate.ts. Edit the lesson, not this file. -->

# Why agents need a new trust boundary

![Five nested layers around the agent: hypervisor, network, Docker Engine, workspace and credentials](/lab8/slides/images/slide-04.webp)

You already know how to isolate a *workload*. So why a whole new thing for an
agent?

## From running code you wrote to running decisions a model makes

When you `docker run` your app, you execute code **you** wrote and reviewed. The
trust boundary is clear: the container protects the host from bugs in code you
already chose to run.

An agent flips that. You don't know its next command before it issues it. The
model decides — influenced by your prompt, by files in the repo, by a web page it
just fetched. A malicious README, a poisoned dependency, a "helpful" issue comment
can all become *instructions* the agent follows. This is **prompt injection**, and
no code review catches it, because there's no code to review until it runs.

## What the new boundary has to do

| Concern | Container alone | Docker Sandbox |
|---|---|---|
| **Blast radius** — a bad command shouldn't reach the host | Shares host kernel | Separate kernel per microVM |
| **Exfiltration** — the agent shouldn't phone secrets home | Network open by default | Proxy allowlist you control |
| **Credential theft** — a leaked key is forever | Keys mounted as env vars | Keys injected at the proxy; never enter the box |

A container keeps *your workload's bugs* away from the host. A sandbox keeps an
*autonomous actor* — one that may be working against you — inside a boundary it
can't reason its way out of.

> 💡 The hypervisor boundary is the security control, **not** in-VM permissions.
> The agent even has `sudo` inside the box by design — the wall is the box, not a
> lock on a door inside it.

## The asymmetry that makes it safe

The design is deliberately lopsided: **the agent operates under constraints; you
keep the controls.** It can use your accounts but can't read your keys. It can
reach allowed hosts but can't change the allowlist. It can do anything inside the
box but can't see outside it.

Give the agent enough room to be useful, and not one inch more.

----

Next: enough theory — set up `sbx` and run a real agent in a box. →
