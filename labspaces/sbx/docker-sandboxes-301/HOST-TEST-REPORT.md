# Host test report: Docker Sandboxes 301 — Cloud & the Agentic Platform

> **Older version.** This report is from before the lessons moved to the Playwright
> example. Run the host test again to refresh it.

- Date: 2026-12-20
- `sbx version v0.57.0 9d19048e5ee8fb0caeefbb564ec858260a6ce6dc (build 49776327632.1)`
- Host: Darwin arm64
- Every block below ran for real, in order, in one shell session started in a fresh copy of the repo.
**Result: PASS** (32 blocks)


## From laptop to cloud

```bash
sbx diagnose --cloud
```

```text

INSTALLATION
  ✓ CLI binary — found
      /opt/homebrew/Caskroom/sbx/0.57.0/Sbx.app/Contents/MacOS/sbx
  ✓ Binary version — v0.57.0

CONNECTION
  ✓ Authentication — authenticated
  ✓ Cloud API — reachable
      https://api.sandboxes-cloud.docker.com
  ✓ Cloud entitlement — subscribed
  ✓ TLS trust store — not overridden in this shell

  6 passed
```
**PASS**

```bash
sbx create shell . --name my-project
```

```text

SANDBOX
  Name:       my-project
  Agent:      shell
  Kit:        docker.io/sbx/shell@sha256:f75a445b85f15e0713b935c684c37b90acfa25569b0c1e095d28a9b6612adbe6
  Workspace:  /Users/you/docker-sandboxes-301 (rw)
  Image:      docker.io/sbx/shell@sha256:f75a445b85f15e0713b935c684c37b90acfa25569b0c1e095d28a9b6612adbe6
  CPU:        18
  Memory:     18 GiB

IMAGE
  ○ image — checking…
  ✓ image — ready · 218.0 MB

AGENT
  ✓ assembled kit image ready (cached)

  ✓ Created sandbox my-project
info: "shell" now ships as a kit; resolving docker.io/sbx/shell:latest
```
**PASS**

```bash
sbx move my-project --to cloud --name my-project-cloud --ttl 30m -f
```

```text
Moved to cloud sandbox my-project-cloud (sbx_001maa5pmtb9z0fa07dk4q9jxrh)
  Attach with:  sbx --cloud run sbx_001maa5pmtb9z0fa07dk4q9jxrh
  Template:     tmpl_001maa5mnvsnbh8y182xhe82aj6 backs it; remove it once the sandbox is deleted
  Remove with:  sbx --cloud template rm tmpl_001maa5mnvsnbh8y182xhe82aj6
  Expires:      Expires in 29m; the sandbox will then be stopped (it can be
                started again later).
warning: Secrets managed by sbx are not copied. The destination may use its own secrets; you may need to sign in again.
warning: Credentials saved in copied files can still travel with the sandbox.
warning: Network rules you added locally are not copied to the cloud sandbox.
warning: sandbox "my-project" uses files outside its container filesystem. These files won't be copied to the cloud:
  "/Users/you/docker-sandboxes-301" (workspace, host bind mount)
○ moving sandbox my-project to cloud
    Warning: source limits are missing for CPU and memory; using cloud defaults for those limits. The source's actual allocation may be larger.
    Using cloud shape small (2 vCPU / 4096 MiB).
    Pushing sandbox my-project to cloud ...
    Upload complete.
```
**PASS**

```bash
sbx ls --cloud
```

```text
SANDBOX                  AGENT   ID                                STATUS      PORTS   WORKSPACE   CREATED
shell/my-project-cloud   shell   sbx_001maa5pmtb9z0fa07dk4q9jxrh   ● running           -           2s
```
**PASS**

```bash
sbx rm --force my-project-cloud --cloud
```

```text
Removed sandbox my-project-cloud
  ○ removing sandbox my-project-cloud
```
**PASS**

## Bring up an agent in the cloud

```bash
git clone https://github.com/ajeetraina/docker-cloud-sandboxes-demo
cd docker-cloud-sandboxes-demo/agent-cli/codex
```

```text
Cloning into 'docker-cloud-sandboxes-demo'...
```
**PASS**

```bash
cat launch.sh
```

```text
#!/usr/bin/env bash
#
# Codex: OpenAI's terminal coding agent, as a built-in cloud sandbox agent.
# No web UI - you attach to a terminal session.
#
#   ./launch.sh [-n NAME] [-t TTL] [-s SIZE] [-k KIT] [-r REPO_URL] [-e KEY[=VALUE]]... [-A]
#
#   -n NAME  sandbox name (default: codex-demo)
#   -t TTL   time to live, e.g. 2h, 90m (default: 4h; 24h hard cap)
#   -s SIZE  micro|small|medium|large|xl (default: small = 2 vCPU / 4 GiB)
#   -k KIT   optional kit to layer on top (repeatable with more -k)
#   -r URL   public https git repo to clone into the sandbox
#   -e VAR   env var, KEY=VALUE or bare KEY (copied from your shell); repeatable
#   -A       attach to the agent session when it is ready (otherwise just print how)
#
# Env overrides: SBX_DEMO_NAME, SBX_DEMO_TTL, SBX_DEMO_SIZE, SBX_DEMO_REPO

set -euo pipefail
HERE=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd); . "$HERE/../../lib/common.sh"

AGENT=codex
NAME="${SBX_DEMO_NAME:-codex-demo}"
TTL="${SBX_DEMO_TTL:-4h}"
SIZE="${SBX_DEMO_SIZE:-small}"
REPO="${SBX_DEMO_REPO:-}"
KITS=(); ENVS=(); ATTACH=0

while getopts "n:t:s:k:r:e:Ah" opt; do
  case $opt in
    n) NAME=$OPTARG ;; t) TTL=$OPTARG ;; s) SIZE=$OPTARG ;;
    k) KITS+=("$OPTARG") ;; r) REPO=$OPTARG ;; e) ENVS+=("$OPTARG") ;;
    A) ATTACH=1 ;; h) sed -n '3,16p' "$0" | sed 's/^# \{0,1\}//'; exit 0 ;;
    *) exit 2 ;;
  esac
done

need_sbx; size_resources "$SIZE"

EXTRA=()
[ -n "$REPO" ] && EXTRA+=(--allow-network "$(repo_host "$REPO")")
for k in ${KITS[@]+"${KITS[@]}"}; do EXTRA+=(--kit "$k"); done
for e in ${ENVS[@]+"${ENVS[@]}"}; do validate_env "$e"; EXTRA+=(--env "$e"); done

cloud_preflight "$NAME"

log "Creating cloud sandbox '$NAME' ($AGENT, $SIZE, ttl $TTL)"
sbx --cloud run -d \
  --name "$NAME" --cpus "$CPUS" --memory "$MEM" --ttl "$TTL" \
  ${EXTRA[@]+"${EXTRA[@]}"} "$AGENT"

[ -n "$REPO" ] && clone_into_home "$NAME" "$REPO"

echo
log "Ready."
cat <<MSG

Codex needs an OpenAI credential. Store one before launching so the proxy
injects it (nothing to sign into inside the sandbox):

  echo "\$OPENAI_API_KEY" | sbx --cloud secret set openai

Attach to the agent session:

  sbx --cloud attach $NAME

Useful: sbx --cloud ttl $NAME   (show/extend TTL)   •   ./teardown.sh   (delete)
MSG

if [ "$ATTACH" -eq 1 ]; then
  log "Attaching to $NAME"
  exec sbx --cloud attach "$NAME"
fi
```
**PASS**

```bash
sbx secret ls --cloud
```

```text
SCOPE      SERVICE       TYPE            SECRET   CREATED
(global)   openai        oauth_refresh   ***      3mo
(global)   anthropic     token           ***      2mo
(global)   github        token           ***      2mo
(global)   dhi-login     custom          ***      2mo
(global)   api-box-com   custom          ***      1mo
```
**PASS**

```bash
sbx run -d --name codex-demo --cpus 1 --memory 2g --ttl 4h codex --cloud
```

```text
sbx_001maa5q78hkekh9bkbck99wmr7
info: "codex" now ships as a kit; resolving docker.io/sbx/codex:latest

SANDBOX
  Name:    codex-demo
  Agent:   codex
  Kit:     oci://docker.io/sbx/codex:latest
  CPU:     1
  Memory:  2 GiB

AGENT
  ○ configuring 1 kit
  ✓ configured 1 kit (5s)
```
**PASS**

```bash
sbx attach codex-demo --cloud
```

**Ran instead (reviewed):** `sbx ls --cloud | grep -E 'SANDBOX|codex-demo'` — attach opens an interactive agent session; the test checks the sandbox is up instead.

```text
SANDBOX            AGENT   ID                                STATUS      PORTS   WORKSPACE   CREATED
codex/codex-demo   codex   sbx_001maa5q78hkekh9bkbck99wmr7   ● running           -           3s
```
**PASS**

```bash
sbx exec codex-demo codex --version --cloud
```

```text
codex-cli 0.179.0
```
**PASS**

```bash
sbx ls --cloud
```

```text
SANDBOX            AGENT   ID                                STATUS      PORTS   WORKSPACE   CREATED
codex/codex-demo   codex   sbx_001maa5q78hkekh9bkbck99wmr7   ● running           -           9s
```
**PASS**

```bash
cat teardown.sh
```

```text
#!/usr/bin/env bash
#
# Delete this demo's cloud sandbox.   ./teardown.sh [-n NAME]
#
set -euo pipefail
NAME="${SBX_DEMO_NAME:-codex-demo}"
while getopts "n:h" opt; do
  case $opt in
    n) NAME=$OPTARG ;;
    h) echo "Usage: ./teardown.sh [-n NAME]"; exit 0 ;;
    *) exit 2 ;;
  esac
done
command -v sbx >/dev/null || { echo "sbx not found." >&2; exit 1; }
sbx --cloud rm --force "$NAME"
```
**PASS**

```bash
sbx rm --force codex-demo --cloud
```

```text
Removed sandbox codex-demo
  ○ removing sandbox codex-demo
```
**PASS**

## Network policy, enforced at the edge

```bash
cd ../codex-dhi
```

```text
(no output)
```
**PASS**

```bash
sbx run -d --name codex-dhi-demo --cpus 1 --memory 2g --ttl 2h --allow-network dhi.io codex --cloud
```

```text
sbx_001maa5qvr0gk365qtw78t8hkgd
info: "codex" now ships as a kit; resolving docker.io/sbx/codex:latest

SANDBOX
  Name:    codex-dhi-demo
  Agent:   codex
  Kit:     oci://docker.io/sbx/codex:latest
  CPU:     1
  Memory:  2 GiB

AGENT
  ○ configuring 1 kit
  ✓ configured 1 kit (6s)
```
**PASS**

```bash
sbx policy init balanced --sandbox codex-dhi-demo --cloud
```

```text
error: sbxcloud: invalid input: this account's network policy is in Docker governance, where a sandbox's own rules have no default; allow or deny hosts with --sandbox instead
```
**PASS (expected failure: the test account's network policy is managed by Docker governance; the lesson says this step is then refused and to skip to the deny rules (which still apply). Without governance it succeeds.)**

```bash
sbx policy deny network 'cgr.dev,*.cgr.dev,chainguard.dev,*.chainguard.dev,wolfi.dev' --sandbox codex-dhi-demo --cloud
```

```text
Denied network cgr.dev, *.cgr.dev, chainguard.dev, *.chainguard.dev, wolfi.dev
DECISION   NETWORK
allow      dhi.io
allow      api.openai.com:443
allow      openai.com:443
allow      auth.openai.com:443
allow      chatgpt.com:443
allow      files.openai.com:443
allow      releases.openai.com:443
allow      api.github.com:443
allow      github.com:443
allow      release-assets.githubusercontent.com:443
allow      codeload.github.com:443
allow      deb.debian.org:80
allow      dhi.io:80
deny       cgr.dev
deny       *.cgr.dev
deny       chainguard.dev
deny       *.chainguard.dev
deny       wolfi.dev
This is the sandbox's own Docker governance policy. The sandbox picks the change up within a few minutes.
```
**PASS**

```bash
sbx policy ls codex-dhi-demo --cloud
```

```text
  Default:  deny-all
DECISION   NETWORK
allow      api.github.com:443
allow      api.openai.com:443
allow      auth.openai.com:443
allow      chatgpt.com:443
allow      codeload.github.com:443
allow      deb.debian.org:80
allow      dhi.io:80
allow      files.openai.com:443
allow      github.com:443
allow      openai.com:443
allow      release-assets.githubusercontent.com:443
allow      releases.openai.com:443
allow      dhi.io
allow      api.openai.com:443
allow      openai.com:443
allow      auth.openai.com:443
allow      chatgpt.com:443
allow      files.openai.com:443
allow      releases.openai.com:443
allow      api.github.com:443
allow      github.com:443
allow      release-assets.githubusercontent.com:443
allow      codeload.github.com:443
allow      deb.debian.org:80
allow      dhi.io:80
```
**PASS**

## Give the agent tools with MCP

```bash
sbx exec codex-dhi-demo codex mcp add dhi --url https://dhi.io/mcp --cloud
```

```text
Added global MCP server 'dhi'.
MCP server may or may not require login. Run `codex mcp login dhi` to login.
```
**PASS**

```bash
sbx exec codex-dhi-demo codex mcp list --cloud
```

```text
Name  Url                 Bearer Token Env Var  Status   Auth   
dhi   https://dhi.io/mcp  -                     enabled  Unknown
```
**PASS**

## Declarative, reproducible environments

```bash
cat dhi-mixin/dhi-mixin.yaml
```

```text
# syntax=docker/sandbox-kit:3

# Docker Hardened Images (DHI) as a MIXIN. Wires any agent (codex, claude) to
# the hosted DHI MCP server at dhi.io, steers it to prefer DHI for hardened
# base images, and blocks competitor registries at the network edge so a
# drifting agent cannot pull from them even if the steering is ignored.
#
# This packages, declaratively, what agent-cli/codex-dhi/launch.sh used to do by
# hand: register the MCP server, allow egress to dhi.io, inject the Docker Hub
# credentials the mirror tools need, deny Chainguard/Wolfi, and drop the DHI
# steering. Compose it: `sbx run <agent-workload> --kit ./dhi-mixin .`
schemaVersion: "3"
kind: mixin

displayName: Docker Hardened Images (DHI)
author: "Ajeet Singh Raina"
description: >-
  Wires an agent to the hosted Docker Hardened Images MCP server (dhi.io),
  steers it to prefer DHI for hardened base images, and denies 3rd party
  registries at the network edge. The kit holds no token:
  bind Docker Hub creds with `sbx secret set dhi-mcp-user` / `dhi-mcp-pat` to
  enable the DHI mirror tools; without them the read-only DHI tools still work.
sourceUrl: https://github.com/ajeetraina/docker-cloud-sandboxes-demo
version: "1.0.0"
licenses:
  - Apache-2.0

args:
  # The DHI MCP endpoint. Resolves at CREATE (not build) and is exported into
  # the sandbox as DHI_MCP_URL, so one published kit can point at a different
  # endpoint without a rebuild:
  # `sbx run ... --kit ./dhi-mixin --kit-arg mcpUrl=https://dhi.io/mcp`.
  mcpUrl:
    default: "https://dhi.io/mcp"
    pattern: '^https://[A-Za-z0-9.-]+(:[0-9]+)?(/.*)?$'
    description: >-
      DHI MCP server endpoint registered with the agent. Must be an https URL
      on a host covered by the network-policy allow list below (dhi.io).
    env: DHI_MCP_URL

capabilities:
  # --- Network policy -------------------------------------------------------
  # Allow the agent to reach the DHI MCP server, and DENY the 3rd party
  # registries. Deny takes precedence over allow (even over an allow-all base),
  # so the 3rd party URLs block holds no matter what policy the composed
  # workload ships. DHI image pulls go through Docker Hub, which the base
  # workload's own policy allows, so they are untouched here. dhi.io is also the
  # credential inject domain below, so it must appear in this allow list.
  - type: com.docker.sandbox/network-policy@1
    config:
      runtime:
        allow:
          - dhi.io
        deny:
          - cgr.dev              
          - "*.cgr.dev"
          - chainguard.dev       
          - "*.chainguard.dev"
          - wolfi.dev            
          - "*.wolfi.dev"
          - apk.dag.dev          

  # --- Credentials (mirror tools, opt-in) -----------------------------------
  # The DHI mirror tools (dhi_create_mirror, etc.) need Docker Hub creds sent as
  # X-Docker-* headers. Two inject-only credentials: no value lands in the
  # sandbox; the sbx proxy presents each secret on the wire to dhi.io only. Both
  # optional: without them the read-only DHI tools still work, matching the
  # script's "DHI read-only tools only" fallback. Bind on the host with
  # `sbx secret set dhi-mcp-user` and `sbx secret set dhi-mcp-pat`.
  - type: com.docker.sandbox/credential@1
    optional: true
    description: Docker Hub username, injected as X-Docker-Username on dhi.io for the DHI mirror tools
    config:
      service: dhi-mcp-user
      phase: runtime
      apiKey:
        inject:
          - {domain: dhi.io, header: X-Docker-Username, format: "%s"}

  - type: com.docker.sandbox/credential@1
    optional: true
    description: Docker Hub PAT, injected as X-Docker-Pat on dhi.io for the DHI mirror tools
    config:
      service: dhi-mcp-pat
      phase: runtime
      apiKey:
        inject:
          - {domain: dhi.io, header: X-Docker-Pat, format: "%s"}

  # --- Lifecycle ------------------------------------------------------------
  - type: com.docker.sandbox/lifecycle@1
    config:
      startup:
        # Register the DHI MCP server with whichever agent is present. The DHI
        # MCP is read-only and needs no auth, so this is a plain registration.
        # Best-effort: no-op if the agent binary is absent, and `|| true` keeps
        # a re-add (the add verbs are not idempotent) from failing the boot. A
        # NEW agent session then picks up the server.
        - command: |
            if command -v codex >/dev/null 2>&1; then
              codex mcp add dhi --url "$DHI_MCP_URL" >/dev/null 2>&1 || true
            fi
            if command -v claude >/dev/null 2>&1; then
              claude mcp add --transport http dhi "$DHI_MCP_URL" >/dev/null 2>&1 || true
            fi
          user: "1000"
          env: [DHI_MCP_URL]
          description: Register the DHI MCP server with codex/claude (best-effort; no-op elsewhere)
      files:
        # Portable MCP definition for any agent that reads an mcpServers block.
        # overwrite: false so a copy the user has edited survives a recreate.
        - path: /home/agent/.dhi/mcp.json
          mode: "0644"
          overwrite: false
          description: Portable DHI MCP definition for agents that read an mcpServers block
          content: |
            {
              "mcpServers": {
                "dhi": {
                  "type": "http",
                  "url": "${{ kit.args.mcpUrl }}"
                }
              }
            }

  # --- Agent context --------------------------------------------------------
  # The DHI steering. Contributes instructions the agent reads; the host places
  # the body where the specific agent looks (AGENTS.md for codex, CLAUDE.md for
  # claude), so this is more portable than the script's hardcoded AGENTS.md
  # drop. A mixin owns no profile, so contentFile alone (no filename).
  - type: com.docker.sandbox/agent-context@1
    config:
      contentFile: ./dhi-context.md
```
**PASS**

```bash
grep -v '^\s*#' dhi-mixin/sbxenv.yaml | grep -v '^$'
```

```text
schemaVersion: "1"
name: codex-dhi-demo
agent: codex
kits:
  - source: sbx/codex:0.179.0
  - source: .
workspace: .
sandboxOptions:
  cpus: 1
  memory: 2g
  pullPolicy: always  # re-resolve each kit tag on every create
secrets:
  openai:
    command: printf '%s' "${OPENAI_API_KEY:?export OPENAI_API_KEY first}"
  github:
    command: printf '%s' "${GITHUB_TOKEN:?export GITHUB_TOKEN first}"
bindings:
  openai:
    apiKey:
      domains:
        - api.openai.com
  github:
    apiKey:
      domains:
        - api.github.com
        - github.com
```
**PASS**

```bash
sbx env plan dhi-mixin
```

**Ran instead (reviewed):** `export OPENAI_API_KEY=sk-test-not-real GITHUB_TOKEN=ghp-test-not-real; sbx env plan dhi-mixin` — the lesson exports the learner's real keys first (a no-test block); the test exports dummy values, so the sandbox is created with sandbox-scoped dummy secrets and Codex is never called.

```text

ENVIRONMENT
  Name:  codex-dhi-demo
  File:  /Users/you/docker-sandboxes-301/docker-cloud-sandboxes-demo/agent-cli/codex-dhi/dhi-mixin/sbxenv.yaml

SANDBOX
  + codex-dhi-demo
      agent: codex
      sandboxOptions.memory: 2g
      sandboxOptions.cpus: 1
      sandboxOptions.pullPolicy: always

KITS
  + sbx/codex:0.179.0
  + /Users/you/docker-sandboxes-301/docker-cloud-sandboxes-demo/agent-cli/codex-dhi/dhi-mixin

WORKSPACES
  ! /Users/you/docker-sandboxes-301/docker-cloud-sandboxes-demo/agent-cli/codex-dhi/dhi-mixin — present, not recorded as applied, needs your approval

SECRETS
  + github
      command: printf '%s' "${GITHUB_TOKEN:?export GITHUB_TOKEN first}"
      workdir: fresh host temporary directory
  + openai
      command: printf '%s' "${OPENAI_API_KEY:?export OPENAI_API_KEY first}"
      workdir: fresh host temporary directory

BINDINGS
  ! github — present, not recorded as applied, needs your approval
      apiKey.domains: api.github.com, github.com
  ! openai — present, not recorded as applied, needs your approval
      apiKey.domains: api.openai.com, openai.com
      oauth.domains: auth.openai.com, chatgpt.com
  ! kept domains — approved by these bindings and not declared by this environment
      openai.apiKey: openai.com
      openai.oauth: auth.openai.com, chatgpt.com
      applying a binding adds domains and removes none; withdraw one by editing credentials.yaml

  5 to add · 0 to change · 0 to destroy · 3 need approval
  ! this plan runs commands on this machine, outside the sandbox, with your own privileges
  ○ not approved yet — applying asks once
```
**PASS**

```bash
sbx env run dhi-mixin
```

**Ran instead (reviewed):** `sbx env create --force dhi-mixin` — env run asks for approval and attaches the agent; env create --force applies the same file without attaching.

```text

ENVIRONMENT
  Name:  codex-dhi-demo
  File:  /Users/you/docker-sandboxes-301/docker-cloud-sandboxes-demo/agent-cli/codex-dhi/dhi-mixin/sbxenv.yaml

SANDBOX
  + codex-dhi-demo
      agent: codex
      sandboxOptions.memory: 2g
      sandboxOptions.cpus: 1
      sandboxOptions.pullPolicy: always

KITS
  + sbx/codex:0.179.0
  + /Users/you/docker-sandboxes-301/docker-cloud-sandboxes-demo/agent-cli/codex-dhi/dhi-mixin

WORKSPACES
  ! /Users/you/docker-sandboxes-301/docker-cloud-sandboxes-demo/agent-cli/codex-dhi/dhi-mixin — present, not recorded as applied, needs your approval

SECRETS
  + github
      command: printf '%s' "${GITHUB_TOKEN:?export GITHUB_TOKEN first}"
      workdir: fresh host temporary directory
  + openai
      command: printf '%s' "${OPENAI_API_KEY:?export OPENAI_API_KEY first}"
      workdir: fresh host temporary directory

BINDINGS
  ! github — present, not recorded as applied, needs your approval
      apiKey.domains: api.github.com, github.com
  ! openai — present, not recorded as applied, needs your approval
      apiKey.domains: api.openai.com, openai.com
      oauth.domains: auth.openai.com, chatgpt.com
  ! kept domains — approved by these bindings and not declared by this environment
      openai.apiKey: openai.com
      openai.oauth: auth.openai.com, chatgpt.com
      applying a binding adds domains and removes none; withdraw one by editing credentials.yaml

  5 to add · 0 to change · 0 to destroy · 3 need approval
  ! this plan runs commands on this machine, outside the sandbox, with your own privileges

PROVISION
  Scope:  codex-dhi-demo
  ✓ github — secret · command
  ✓ openai — secret · command
  ✓ environment — provisioned

SANDBOX
  Name:       codex-dhi-demo
  Agent:      codex
  Kits:       sbx/codex:0.179.0
              /Users/you/docker-sandboxes-301/docker-cloud-sandboxes-demo/agent-cli/codex-dhi/dhi-mixin
  Workspace:  /Users/you/docker-sandboxes-301/docker-cloud-sandboxes-demo/agent-cli/codex-dhi/dhi-mixin (rw)
              /Users/you/docker-sandboxes-301/docker-cloud-sandboxes-demo/agent-cli/codex-dhi/dhi-mixin/sbxenv.yaml (ro)
  Skills:     9 entries · read-only
    Source:   /Users/you/Library/Application Support/com.docker.sandboxes/sandboxes/agent-skills
    Target:   /home/agent/.agents/skills
  Image:      docker.io/sbx/codex@sha256:53110f994db3cf51591726d5f3381bc7c0d8d2c456cad4e805aa13280e2c3e05
  CPU:        1
  Memory:     2g

IMAGE
  ○ image — pulling…
      53110f994db3 already present
      e9b1a0fa08d0 already present
      3229b5ee6fb9 already present
      d12cb64179fd already present
      a67e76adfef9 already present
      7cd9c5a7a19b already present
      ea506712b8e4 already present
  ✓ image — ready · 386.8 MB

AGENT
    assembling kit image from 2 kits
    loading kit image docker.io/sbx/codex:0.179.0
    loading kit image /Users/you/docker-sandboxes-301/docker-cloud-sandboxes-demo/agent-cli/codex-dhi/dhi-mixin
  ✓ assembled kit image (4 layers)
    setting 4 environment variables
      +CODEX_MODEL +CODEX_REASONING_EFFORT +DHI_MCP_URL (+1 more)
    running 2 install commands
      $ Derive a stable per-sandbox /etc/machine-id from SANDBOX_ID (kit=codex, user=0)
      ✓ Derive a stable per-sandbox /etc/machine-id from SANDBOX_ID (kit=codex, user=0, 8ms)
      $ Seed Codex config/auth from SBX_CRED_OPENAI_MODE (kit=codex, user=agent)
      ✓ Seed Codex config/auth from SBX_CRED_OPENAI_MODE (kit=codex, user=agent, 6ms)
      view install logs in the sandbox: ls /var/log/sbx-kits
    writing 1 init file
    registering 3 startup commands, run on every container start
      ○ Register the sandbox MCP gateway in ~/.codex/config.toml (kit=codex, user=agent)
      ○ Relaunch the clipboard bridge codex reads images through (kit=codex, background, user=0)
      ○ Register the DHI MCP server with codex/claude (best-effort;… (kit=dhi-mixin, user=1000)
      view startup log in the sandbox: cat /var/log/sbx-kit-startup.log

  ✓ Created sandbox codex-dhi-demo

KITS
  ○ /Users/you/docker-sandboxes-301/docker-cloud-sandboxes-demo/agent-cli/codex-dhi/dhi-mixin — building…
  ✓ /Users/you/docker-sandboxes-301/docker-cloud-sandboxes-demo/agent-cli/codex-dhi/dhi-mixin — built (2s)
      sbx-kit-src:dhi-mixin-1cc9ceb7a0ed
```
**PASS**

```bash
sbx policy ls codex-dhi-demo
```

```text
  Policy for sandbox:  codex-dhi-demo

NETWORK
  • allow 206 hosts from 8b5c7ff3-2d78-47d6-88a9-35e4577f146d, local-policy
  • deny 7 hosts from 8b5c7ff3-2d78-47d6-88a9-35e4577f146d
  • fallback: deny when no rule decides from default-deny-all

FILESYSTEM
  • read allow all paths from local-policy
  • write allow all paths from local-policy
```
**PASS**

## The Docker Agentic Platform & clean up

```bash
docker model run ai/smollm2 "Hi"
```

```text
Hello, I'm happy to help you with any question or task you have. How can I assist you today?
```
**PASS**

```bash
docker agent run agentcatalog/pirate --model dmr/ai/smollm2 --exec "Say hi in one short sentence."
```

```text
Arr matey! 'By the spindly bit o' me leg, I'm here to tell ye!
```
**PASS**

```bash
sbx rm --force codex-dhi-demo --cloud
```

```text
Removed sandbox codex-dhi-demo
  ○ removing sandbox codex-dhi-demo
```
**PASS**

```bash
sbx env rm --force dhi-mixin
```

```text

SANDBOX
  - codex-dhi-demo
      agent: codex
      sandboxOptions.memory: 2g
      sandboxOptions.cpus: 1
      sandboxOptions.pullPolicy: always

SECRETS
  - github
      command: printf '%s' "${GITHUB_TOKEN:?export GITHUB_TOKEN first}"
      workdir: fresh host temporary directory
  - openai
      command: printf '%s' "${OPENAI_API_KEY:?export OPENAI_API_KEY first}"
      workdir: fresh host temporary directory

  0 to add · 0 to change · 3 to destroy
Removed sandbox codex-dhi-demo
Removed secrets scoped to codex-dhi-demo
```
**PASS**

```bash
sbx rm --force my-project
```

```text
Removed sandbox my-project
```
**PASS**

```bash
sbx ls --cloud
```

```text
No sandboxes found
```
**PASS**

