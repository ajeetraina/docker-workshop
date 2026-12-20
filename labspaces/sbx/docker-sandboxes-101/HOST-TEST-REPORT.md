# Host test report: Docker Sandboxes 101

- Date: 2026-12-20
- `sbx version v0.57.0 9d19048e5ee8fb0caeefbb564ec858260a6ce6dc (build 49776327632.1)`
- Host: Darwin arm64
- Every block below ran for real, in order, in one shell session started in a fresh copy of the repo.
**Result: PASS** (25 blocks)


## What is a sandbox?

```bash
sbx version
```

```text
sbx version v0.57.0 9d19048e5ee8fb0caeefbb564ec858260a6ce6dc (build 49776327632.1)
```
**PASS**

```bash
cd project
ls -a
```

```text
.
..
app.py
README.md
sbxenv.yaml
```
**PASS**

```bash
cat app.py
```

```text
# A tiny project for an AI agent to work on inside a Docker Sandbox.
def greet(name: str) -> str:
    return f"Hello, {name}!"


if __name__ == "__main__":
    print(greet("sandbox"))
```
**PASS**

```bash
cat sbxenv.yaml
```

```text
# Sandbox environment definition for this project.
#
#   sbx env run     # create the sandbox exactly as described below and attach
#   sbx env rm      # tear it down
#
# Checked into the repo, this is the single source of truth for the sandbox this
# project expects. Anyone who clones it gets the same box with one command.
schemaVersion: "1"

# Its own sandbox name, so it doesn't collide with the ones you made by hand.
name: claude-env

# The AI coding agent to run in the box.
agent: claude

# Mount this project directory into the sandbox (without this, nothing is mounted).
workspace: .

# Kits layer tools + network rules into the sandbox without a Dockerfile.
kits:
  - docker.io/sbx/mise:latest

# Publish sandbox port 8000 on host port 18000 (8000 is often taken on laptops).
ports:
  - sandbox: 8000
    host: 18000
```
**PASS**

## Run your first AI agent

```bash
sbx secret ls | grep -E 'SCOPE|anthropic'
```

```text
SCOPE                       TYPE      NAME             SECRET
(global)                    service   anthropic        (oauth configured)
SCOPE         TARGETS                HEADERS                                    ENV                       PLACEHOLDER                     SECRET
(global)      api.anthropic.com      (default)                                  CLAUDE_CODE_OAUTH_TOKEN   sk-ant-oat01-<placeholder>   sk-ant**********
```
**PASS**

```bash
sbx run claude
```

**Ran instead (reviewed):** `sbx create claude .` — sbx run attaches an interactive agent session; sbx create makes the same sandbox without attaching.

```text

SANDBOX
  Name:       claude-project
  Agent:      claude
  Kit:        docker.io/sbx/claude@sha256:95eb7138d386c4e4011c1129b2acf66254d61424c584644412e9aad05dd79c64
  Workspace:  /Users/you/docker-sandboxes-101/project (rw)
  Skills:     9 entries · read-only
    Source:   /Users/you/Library/Application Support/com.docker.sandboxes/sandboxes/agent-skills
    Target:   /home/agent/.claude/skills
  Image:      docker.io/sbx/claude@sha256:95eb7138d386c4e4011c1129b2acf66254d61424c584644412e9aad05dd79c64
  CPU:        18
  Memory:     18 GiB

IMAGE
  ○ image — checking…
  ✓ image — ready · 363.8 MB

AGENT
  ✓ assembled kit image ready (cached)

  ✓ Created sandbox claude-project
info: "claude" now ships as a kit; resolving docker.io/sbx/claude:latest
```
**PASS**

```bash
sbx ls
```

```text
SANDBOX          AGENT    STATUS      PORTS   WORKSPACE                                                                                             CREATED
claude-project   claude   ● running           /Users/you/docker-sandboxes-101/project   4s
```
**PASS**

```bash
sbx exec claude-project sh -c 'cat ~/.ssh/id_rsa' || true
```

```text
cat: /home/agent/.ssh/id_rsa: No such file or directory
```
**PASS**

```bash
sbx exec claude-project curl -sS -o /dev/null -w '%{http_code}\n' https://example.org
```

```text
403
```
**PASS**

```bash
sbx exec claude-project sh -c 'env | grep -i -E "anthropic|claude_code"'
```

```text
SBX_CRED_ANTHROPIC_MODE=none
CLAUDE_CODE_OAUTH_TOKEN=sk-ant-oat01-<placeholder>
```
**PASS**

```bash
sbx secret ls | grep -E 'PLACEHOLDER|anthropic'
```

```text
(global)                    service   anthropic        (oauth configured)
SCOPE         TARGETS                HEADERS                                    ENV                       PLACEHOLDER                     SECRET
(global)      api.anthropic.com      (default)                                  CLAUDE_CODE_OAUTH_TOKEN   sk-ant-oat01-<placeholder>   sk-ant**********
```
**PASS**

```bash
sbx exec claude-project python3 app.py
```

```text
Hello, sandbox!
```
**PASS**

## Customize your sandbox with kits

```bash
sbx policy allow network api.internal.example.com
```

```text
Added rule 4e0b7768-18a6-4f1c-887c-1c6d950cc245 to policy local (scope: global): api.internal.example.com [tcp]
```
**PASS**

```bash
sbx policy check network api.internal.example.com
```

```text
  Allowed:     api.internal.example.com:443
  Governance:  Local policy only
  Context:     global
  Rule:        4e0b7768-18a6-4f1c-887c-1c6d950cc245
```
**PASS**

```bash
sbx policy rm network --resource api.internal.example.com --force
```

```text
Removed rule from policy local: resources=api.internal.example.com
```
**PASS**

```bash
sbx run claude --name claude-mise --kit sbx/mise
```

**Ran instead (reviewed):** `sbx create claude . --name claude-mise --kit sbx/mise` — sbx run attaches an interactive agent session; sbx create makes the same sandbox without attaching.

```text

SANDBOX
  Name:       claude-mise
  Agent:      claude
  Kits:       docker.io/sbx/claude@sha256:95eb7138d386c4e4011c1129b2acf66254d61424c584644412e9aad05dd79c64
              sbx/mise
  Workspace:  /Users/you/docker-sandboxes-101/project (rw)
  Skills:     9 entries · read-only
    Source:   /Users/you/Library/Application Support/com.docker.sandboxes/sandboxes/agent-skills
    Target:   /home/agent/.claude/skills
  Image:      docker.io/sbx/claude@sha256:95eb7138d386c4e4011c1129b2acf66254d61424c584644412e9aad05dd79c64
  CPU:        18
  Memory:     18 GiB

IMAGE
  ○ image — checking…
  ✓ image — ready · 363.8 MB

AGENT
  ✓ assembled kit image ready (cached)
    setting 2 environment variables
      +CLAUDE_MODEL +CLAUDE_REASONING_EFFORT
    running 7 install commands
      $ Derive a stable per-sandbox /etc/machine-id from SANDBOX_ID (kit=claude, user=0)
      ✓ Derive a stable per-sandbox /etc/machine-id from SANDBOX_ID (kit=claude, user=0, 7ms)
      $ Seed Claude bypass/trust flags (root; overwrites image-ship… (kit=claude, user=0)
      ✓ Seed Claude bypass/trust flags (root; overwrites image-ship… (kit=claude, user=0, 6ms)
      $ Ensure ~/.claude is agent-owned before settings seed (kit=claude, user=0)
      ✓ Ensure ~/.claude is agent-owned before settings seed (kit=claude, user=0, 6ms)
      $ Seed Claude settings.json from the surfaced auth mode (kit=claude, user=agent)
      ✓ Seed Claude settings.json from the surfaced auth mode (kit=claude, user=agent, 9ms)
      $ Register the sandbox MCP gateway (install-time, race-free) (kit=claude, user=agent)
      ✓ Register the sandbox MCP gateway (install-time, race-free) (kit=claude, user=agent, 420ms)
      $ Hook `mise activate bash` into ~/.bashrc for interactive sh… (kit=mise, user=1000)
      ✓ Hook `mise activate bash` into ~/.bashrc for interactive sh… (kit=mise, user=1000, 11ms)
      $ Activate mise shims in the workload's non-interactive shells (kit=mise, user=0)
      ✓ Activate mise shims in the workload's non-interactive shells (kit=mise, user=0, 7ms)
      view install logs in the sandbox: ls /var/log/sbx-kits
    registering 2 startup commands, run on every container start
      ○ Update apt package cache in background (kit=claude, background, user=0)
      ○ Register the sandbox MCP gateway (startup fallback) (kit=claude, user=agent)
      view startup log in the sandbox: cat /var/log/sbx-kit-startup.log

  ✓ Created sandbox claude-mise
info: "claude" now ships as a kit; resolving docker.io/sbx/claude:latest
```
**PASS**

```bash
sbx exec claude-mise mise --version
```

```text
2026.12.9 linux-arm64 (2026-12-15)
```
**PASS**

```bash
sbx run claude --name claude-mise --kit sbx/mise
```

**Ran instead (reviewed):** `sbx create claude . --name claude-mise --kit sbx/mise` — sbx run attaches an interactive agent session; sbx create makes the same sandbox without attaching.

```text
info: "claude" now ships as a kit; resolving docker.io/sbx/claude:latest
error: sandbox 'claude-mise' already exists; connect to the existing sandbox
  try: sbx run --name claude-mise
```
**PASS (expected failure: the lesson shows that re-using a name with --kit fails.)**

## Define and share your environment

```bash
grep -v '^#' sbxenv.yaml | grep -v '^$'
```

```text
schemaVersion: "1"
name: claude-env
agent: claude
workspace: .
kits:
  - docker.io/sbx/mise:latest
ports:
  - sandbox: 8000
    host: 18000
```
**PASS**

```bash
sbx env plan
```

```text

ENVIRONMENT
  Name:  claude-env
  File:  /Users/you/docker-sandboxes-101/project/sbxenv.yaml

SANDBOX
  + claude-env
      agent: claude

KITS
  + docker.io/sbx/mise:latest

WORKSPACES
  ! /Users/you/docker-sandboxes-101/project — present, not recorded as applied, needs your approval

PORTS
  + 8000/tcp4
      host: 18000

  3 to add · 0 to change · 0 to destroy · 1 needs approval
  ○ not approved yet — applying asks once
```
**PASS**

```bash
sbx env run
```

**Ran instead (reviewed):** `sbx env create --force` — sbx env run asks for approval and attaches the agent; env create --force applies the same file without attaching.

```text

ENVIRONMENT
  Name:  claude-env
  File:  /Users/you/docker-sandboxes-101/project/sbxenv.yaml

SANDBOX
  + claude-env
      agent: claude

KITS
  + docker.io/sbx/mise:latest

WORKSPACES
  ! /Users/you/docker-sandboxes-101/project — present, not recorded as applied, needs your approval

PORTS
  + 8000/tcp4
      host: 18000

  3 to add · 0 to change · 0 to destroy · 1 needs approval

SANDBOX
  Name:       claude-env
  Agent:      claude
  Kits:       docker.io/sbx/claude@sha256:95eb7138d386c4e4011c1129b2acf66254d61424c584644412e9aad05dd79c64
              docker.io/sbx/mise:latest
  Workspace:  /Users/you/docker-sandboxes-101/project (rw)
              /Users/you/docker-sandboxes-101/project/sbxenv.yaml (ro)
  Skills:     9 entries · read-only
    Source:   /Users/you/Library/Application Support/com.docker.sandboxes/sandboxes/agent-skills
    Target:   /home/agent/.claude/skills
  Image:      docker.io/sbx/claude@sha256:95eb7138d386c4e4011c1129b2acf66254d61424c584644412e9aad05dd79c64
  CPU:        18
  Memory:     18 GiB

IMAGE
  ○ image — checking…
  ✓ image — ready · 363.8 MB

AGENT
  ✓ assembled kit image ready (cached)
    setting 2 environment variables
      +CLAUDE_MODEL +CLAUDE_REASONING_EFFORT
    running 7 install commands
      $ Derive a stable per-sandbox /etc/machine-id from SANDBOX_ID (kit=claude, user=0)
      ✓ Derive a stable per-sandbox /etc/machine-id from SANDBOX_ID (kit=claude, user=0, 8ms)
      $ Seed Claude bypass/trust flags (root; overwrites image-ship… (kit=claude, user=0)
      ✓ Seed Claude bypass/trust flags (root; overwrites image-ship… (kit=claude, user=0, 7ms)
      $ Ensure ~/.claude is agent-owned before settings seed (kit=claude, user=0)
      ✓ Ensure ~/.claude is agent-owned before settings seed (kit=claude, user=0, 7ms)
      $ Seed Claude settings.json from the surfaced auth mode (kit=claude, user=agent)
      ✓ Seed Claude settings.json from the surfaced auth mode (kit=claude, user=agent, 6ms)
      $ Register the sandbox MCP gateway (install-time, race-free) (kit=claude, user=agent)
      ✓ Register the sandbox MCP gateway (install-time, race-free) (kit=claude, user=agent, 453ms)
      $ Hook `mise activate bash` into ~/.bashrc for interactive sh… (kit=mise, user=1000)
      ✓ Hook `mise activate bash` into ~/.bashrc for interactive sh… (kit=mise, user=1000, 9ms)
      $ Activate mise shims in the workload's non-interactive shells (kit=mise, user=0)
      ✓ Activate mise shims in the workload's non-interactive shells (kit=mise, user=0, 7ms)
      view install logs in the sandbox: ls /var/log/sbx-kits
    registering 2 startup commands, run on every container start
      ○ Update apt package cache in background (kit=claude, background, user=0)
      ○ Register the sandbox MCP gateway (startup fallback) (kit=claude, user=agent)
      view startup log in the sandbox: cat /var/log/sbx-kit-startup.log

  ✓ Created sandbox claude-env
info: "claude" now ships as a kit; resolving docker.io/sbx/claude:latest
  ✓ port 8000/tcp4 — published 127.0.0.1:18000
```
**PASS**

```bash
sbx ls
```

```text
SANDBOX          AGENT    STATUS      PORTS                        WORKSPACE                                                                                                                                                                                                                 CREATED
claude-env       claude   ● running   127.0.0.1:18000->8000/tcp4   /Users/you/docker-sandboxes-101/project, /Users/you/docker-sandboxes-101/project/sbxenv.yaml:ro   2s
claude-mise      claude   ● running                                /Users/you/docker-sandboxes-101/project                                                                                                                       13s
claude-project   claude   ● running                                /Users/you/docker-sandboxes-101/project                                                                                                                       26s
```
**PASS**

## Clean up and next steps

```bash
sbx env rm --force
```

```text

SANDBOX
  - claude-env
      agent: claude

  0 to add · 0 to change · 1 to destroy
Removed sandbox claude-env
```
**PASS**

```bash
sbx rm --force claude-project claude-mise
```

```text
Removed sandbox claude-project
Removed sandbox claude-mise
```
**PASS**

```bash
sbx ls
```

```text
SANDBOX       AGENT    STATUS      PORTS   WORKSPACE                CREATED
```
**PASS**

