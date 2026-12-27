# Host test report: Docker Sandboxes 201 — Kits

> **Older version.** This report is from before the lessons moved to the Playwright
> example. Run the host test again to refresh it.

- Date: 2026-12-20
- `sbx version v0.57.0 9d19048e5ee8fb0caeefbb564ec858260a6ce6dc (build 49776327632.1)`
- Host: Darwin arm64
- Every block below ran for real, in order, in one shell session started in a fresh copy of the repo.
**Result: PASS** (41 blocks)


## Build your first kit

```bash
cd project
ls
```

```text
acme-api
acme-skills
go-toolchain
req-echo
sbxenv.yaml
```
**PASS**

```bash
cat req-echo/req-echo.yaml
```

```text
# syntax=docker/sandbox-kit:3
schemaVersion: "3"
kind: mixin
displayName: req-echo
description: Echo an HTTP request through httpbin.org to see what a client sent

capabilities:
  - type: com.docker.sandbox/network-policy@1
    config:
      runtime:
        allow:
          - httpbin.org

  - type: com.docker.sandbox/agent-context@1
    config:
      content: |
        # req-echo
        `req-echo <path> [curl options]` sends a request to
        https://httpbin.org/anything/<path> and prints what the server received.
```
**PASS**

```bash
docker buildx build -f req-echo/req-echo.yaml -t req-echo:dev req-echo/
```

```text
#0 building with "desktop-linux" instance using docker driver

#1 [internal] load build definition from req-echo.yaml
#1 transferring dockerfile: 567B done
#1 DONE 0.0s

#2 [auth] docker/sandbox-kit:pull token for registry-1.docker.io
#2 DONE 0.0s

#3 resolve image config for docker-image://docker.io/docker/sandbox-kit:3
#3 DONE 1.3s

#4 docker-image://docker.io/docker/sandbox-kit:3@sha256:fcd2684c83ae7b17dd4b757d8ff1ab207908453cd457e013c21cc574fd6e20cd
#4 resolve docker.io/docker/sandbox-kit:3@sha256:fcd2684c83ae7b17dd4b757d8ff1ab207908453cd457e013c21cc574fd6e20cd done
#4 CACHED

#5 [internal] load kit source req-echo.yaml · sandbox-kit 3.0.0-m.14 (7c8b7cd5)
#5 transferring dockerfile: 713B done
#5 DONE 0.0s

#6 [internal] load build definition from req-echo.dockerfile
#6 transferring dockerfile: 144B done
#6 DONE 0.0s

#7 [auth] docker/dockerfile:pull token for registry-1.docker.io
#7 DONE 0.0s

#8 resolve image config for docker-image://docker.io/docker/dockerfile:1
#8 DONE 1.2s

#9 docker-image://docker.io/docker/dockerfile:1@sha256:572cebbc2b15e6f84c077742952674889cb63cd5e9b80abdffcbe587b6f19183
#9 resolve docker.io/docker/dockerfile:1@sha256:572cebbc2b15e6f84c077742952674889cb63cd5e9b80abdffcbe587b6f19183 done
#9 CACHED

#10 [internal] load .dockerignore
#10 transferring context: 2B done
#10 DONE 0.0s

#11 [internal] load build context
#11 transferring context: 33B done
#11 DONE 0.0s

#12 [1/1] COPY --chmod=0755 ./req-echo.sh /usr/local/bin/req-echo
#12 CACHED

#13 [kit] stage sources /usr/share/sandbox/kit/req-echo
#13 CACHED

#14 exporting to image
#14 exporting layers done
#14 exporting manifest sha256:0a71ba24caf69c7b1cf3058fbc87bc432ccc699d5baab6a7add8b55cebc3688c done
#14 exporting config sha256:e2528f4ca7dd75fd61de381e72b7e75ebb2ce297348eb0650ec62b2418285956 done
#14 exporting attestation manifest sha256:47d5635d56bf5be36b7e42d2ff0fa96412c63a26c32a01b1bcd40d18c97bf2c6
#14 exporting attestation manifest sha256:47d5635d56bf5be36b7e42d2ff0fa96412c63a26c32a01b1bcd40d18c97bf2c6 done
#14 exporting manifest list sha256:149cacffc992bd09bbf329ad02a9dbd5ec0758ee6dd525864fcf562a2c7ad8f5 done
#14 naming to docker.io/library/req-echo:dev done
#14 unpacking to docker.io/library/req-echo:dev done
#14 DONE 0.0s

View build details: docker-desktop://dashboard/build/desktop-linux/desktop-linux/14ed04uglqt1m4rzqewe0mgam
```
**PASS**

```bash
sbx run sbx/shell:1.1.0 --name req-echo-test --kit ./req-echo
```

**Ran instead (reviewed):** `sbx create sbx/shell:1.1.0 . --name req-echo-test --kit ./req-echo` — sbx run attaches an interactive shell; sbx create makes the same sandbox, and the in-sandbox steps run via sbx exec.

```text

SANDBOX
  Name:       req-echo-test
  Agent:      shell
  Kits:       docker.io/sbx/shell@sha256:f75a445b85f15e0713b935c684c37b90acfa25569b0c1e095d28a9b6612adbe6
              ./req-echo
  Workspace:  /Users/you/docker-sandboxes-201/project (rw)
  Image:      docker.io/sbx/shell@sha256:f75a445b85f15e0713b935c684c37b90acfa25569b0c1e095d28a9b6612adbe6
  CPU:        18
  Memory:     18 GiB

IMAGE
  ○ image — checking…
  ✓ image — ready · 218.0 MB

AGENT
    assembling kit image from 2 kits
    loading kit image docker.io/sbx/shell@sha256:f75a445b85f15e0713b935c684c37b90acfa25569b0c1e095d28a9b6612adbe6
    loading kit image /Users/you/docker-sandboxes-201/project/req-echo
  ✓ assembled kit image (4 layers)
    running 1 install command
      $ Derive a stable per-sandbox /etc/machine-id from SANDBOX_ID (kit=shell, user=0)
      ✓ Derive a stable per-sandbox /etc/machine-id from SANDBOX_ID (kit=shell, user=0, 7ms)
      view install logs in the sandbox: ls /var/log/sbx-kits

  ✓ Created sandbox req-echo-test

KITS
  ✓ ./req-echo — cached
      sbx-kit-src:req-echo-1be6ebe80296
```
**PASS**

```bash
req-echo 'orders?status=open'
```

*Typed inside sandbox `req-echo-test`; the test runs it with `sbx exec req-echo-test`.*

```text
{
  "args": {
    "status": "open"
  },
  "headers": {
    "Accept": "*/*",
    "Host": "httpbin.org",
    "User-Agent": "curl/8.14.1"
  },
  "method": "GET",
  "origin": "<your public IP>",
  "url": "https://httpbin.org/anything/orders?status=open",
  "data": "",
  "files": {},
  "form": {},
  "json": null
}
```
**PASS**

```bash
curl -sS https://postman-echo.com/get
```

*Typed inside sandbox `req-echo-test`; the test runs it with `sbx exec req-echo-test`.*

```text
Approval required for postman-echo.com:443.

Review and respond with:
  sbx policy approval ls
```
**PASS**

## Add tools and runtimes

```bash
cat go-toolchain/go-toolchain.yaml
```

```text
# syntax=docker/sandbox-kit:3
schemaVersion: "3"
kind: mixin
displayName: Go toolchain
description: Go from the official release archive, modules prepared per sandbox
provides: ["go@1.27.1"]

capabilities:
  - type: com.docker.sandbox/network-policy@1
    config:
      install:
        allow: [proxy.golang.org, sum.golang.org, storage.googleapis.com]
      runtime:
        allow: [proxy.golang.org, sum.golang.org, storage.googleapis.com]
  - type: com.docker.sandbox/lifecycle@1
    config:
      install:
        - command: |
            set -eu
            cd "$WORKSPACE_DIR"
            [ -f go.mod ] || exit 0
            HOME=/home/agent go mod download
          user: "1000"
          env: [WORKSPACE_DIR]
          description: Download the workspace's Go modules
```
**PASS**

```bash
cat go-toolchain/go-toolchain.dockerfile
```

```text
# syntax=docker/dockerfile:1
FROM debian:trixie-slim AS build
ARG GO_VERSION=1.27.1
ARG TARGETARCH
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl \
 && rm -rf /var/lib/apt/lists/*
RUN set -eu; mkdir -p /out/usr/local; \
    curl -fsSL "https://go.dev/dl/go${GO_VERSION}.linux-${TARGETARCH}.tar.gz" \
      | tar -xz -C /out/usr/local; \
    /out/usr/local/go/bin/go version | grep -q "go${GO_VERSION} "   # fail build on a wrong pin

FROM scratch
COPY --from=build /out/ /
ENV PATH="/usr/local/go/bin:${PATH}" \
    GOTOOLCHAIN=local \
    GOPROXY=https://proxy.golang.org
```
**PASS**

```bash
docker buildx build -f go-toolchain/go-toolchain.yaml go-toolchain/
```

```text
#0 building with "desktop-linux" instance using docker driver

#1 [internal] load build definition from go-toolchain.yaml
#1 transferring dockerfile: 823B done
#1 DONE 0.0s

#2 resolve image config for docker-image://docker.io/docker/sandbox-kit:3
#2 DONE 0.3s

#3 docker-image://docker.io/docker/sandbox-kit:3@sha256:fcd2684c83ae7b17dd4b757d8ff1ab207908453cd457e013c21cc574fd6e20cd
#3 resolve docker.io/docker/sandbox-kit:3@sha256:fcd2684c83ae7b17dd4b757d8ff1ab207908453cd457e013c21cc574fd6e20cd done
#3 CACHED

#4 [internal] load kit source go-toolchain.yaml · sandbox-kit 3.0.0-m.14 (7c8b7cd5)
#4 transferring dockerfile: 1.49kB done
#4 DONE 0.0s

#5 [internal] load build definition from go-toolchain.dockerfile
#5 transferring dockerfile: 664B done
#5 DONE 0.0s

#6 resolve image config for docker-image://docker.io/docker/dockerfile:1
#6 DONE 0.3s

#7 docker-image://docker.io/docker/dockerfile:1@sha256:572cebbc2b15e6f84c077742952674889cb63cd5e9b80abdffcbe587b6f19183
#7 resolve docker.io/docker/dockerfile:1@sha256:572cebbc2b15e6f84c077742952674889cb63cd5e9b80abdffcbe587b6f19183 done
#7 CACHED

#8 [auth] library/debian:pull token for registry-1.docker.io
#8 DONE 0.0s

#9 [internal] load metadata for docker.io/library/debian:trixie-slim
#9 DONE 1.1s

#10 [internal] load .dockerignore
#10 transferring context: 2B done
#10 DONE 0.0s

#11 [build 1/3] FROM docker.io/library/debian:trixie-slim@sha256:353279db7fe205451ab3aaf24621c31ce51c344b72fc8a1e9e8003dc03833747
#11 resolve docker.io/library/debian:trixie-slim@sha256:353279db7fe205451ab3aaf24621c31ce51c344b72fc8a1e9e8003dc03833747 done
#11 DONE 0.0s

#12 [build 2/3] RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl  && rm -rf /var/lib/apt/lists/*
#12 CACHED

#13 [build 3/3] RUN set -eu; mkdir -p /out/usr/local;     curl -fsSL "https://go.dev/dl/go1.27.1.linux-arm64.tar.gz"       | tar -xz -C /out/usr/local;     /out/usr/local/go/bin/go version | grep -q "go1.27.1 "   # fail build on a wrong pin
#13 CACHED

#14 [stage-1 1/1] COPY --from=build /out/ /
#14 CACHED

#15 [kit] stage sources /usr/share/sandbox/kit/go-toolchain
#15 CACHED

#16 exporting to image
#16 exporting layers done
#16 exporting manifest sha256:ca8f7bbe1d0052294eeccdca95a49200a6cc72d75760bea73755f311a33d0a20 done
#16 exporting config sha256:34d3a036aff1ef68fa93483d1cbe80e6df7ebc2b657f2415a9da0cc64008a5fd done
#16 exporting attestation manifest sha256:1dc920a3a93bf911d67e941c9555b43179d39d42b84211d91600130b35af5d40 done
#16 exporting manifest list sha256:6e5e8c5a76a8df7711c64d0f8cce5c1dcb31256591244e1e1098c6fa7e2db3b8 done
#16 naming to moby-dangling@sha256:6e5e8c5a76a8df7711c64d0f8cce5c1dcb31256591244e1e1098c6fa7e2db3b8 done
#16 unpacking to moby-dangling@sha256:6e5e8c5a76a8df7711c64d0f8cce5c1dcb31256591244e1e1098c6fa7e2db3b8 done
#16 DONE 0.0s

View build details: docker-desktop://dashboard/build/desktop-linux/desktop-linux/lyzli4xnxkyq89euktc1bays2
```
**PASS**

```bash
sbx run sbx/shell:1.1.0 --name hello-go --kit ./go-toolchain
```

**Ran instead (reviewed):** `sbx create sbx/shell:1.1.0 . --name hello-go --kit ./go-toolchain` — sbx run attaches an interactive shell; sbx create makes the same sandbox, and the in-sandbox steps run via sbx exec.

```text

SANDBOX
  Name:       hello-go
  Agent:      shell
  Kits:       docker.io/sbx/shell@sha256:f75a445b85f15e0713b935c684c37b90acfa25569b0c1e095d28a9b6612adbe6
              ./go-toolchain
  Workspace:  /Users/you/docker-sandboxes-201/project (rw)
  Image:      docker.io/sbx/shell@sha256:f75a445b85f15e0713b935c684c37b90acfa25569b0c1e095d28a9b6612adbe6
  CPU:        18
  Memory:     18 GiB

IMAGE
  ○ image — checking…
  ✓ image — ready · 218.0 MB

AGENT
    assembling kit image from 2 kits
    loading kit image docker.io/sbx/shell@sha256:f75a445b85f15e0713b935c684c37b90acfa25569b0c1e095d28a9b6612adbe6
    loading kit image /Users/you/docker-sandboxes-201/project/go-toolchain
  ✓ assembled kit image (4 layers)
    running 2 install commands
      $ Derive a stable per-sandbox /etc/machine-id from SANDBOX_ID (kit=shell, user=0)
      ✓ Derive a stable per-sandbox /etc/machine-id from SANDBOX_ID (kit=shell, user=0, 7ms)
      $ Download the workspace's Go modules (kit=go-toolchain, user=1000)
      ✓ Download the workspace's Go modules (kit=go-toolchain, user=1000, 6ms)
      view install logs in the sandbox: ls /var/log/sbx-kits

  ✓ Created sandbox hello-go

KITS
  ✓ ./go-toolchain — cached
      sbx-kit-src:go-toolchain-bca37acbf0f3
```
**PASS**

```bash
go version
go env GOTOOLCHAIN GOPROXY
```

*Typed inside sandbox `hello-go`; the test runs it with `sbx exec hello-go`.*

```text
go version go1.27.1 linux/arm64
local
https://proxy.golang.org
```
**PASS**

```bash
ls /usr/share/sandbox/kit/
```

*Typed inside sandbox `hello-go`; the test runs it with `sbx exec hello-go`.*

```text
go-toolchain
shell
```
**PASS**

## Give your agents reusable skills

```bash
cat acme-skills/acme-skills.yaml
```

```text
# syntax=docker/sandbox-kit:3
schemaVersion: "3"
kind: mixin
displayName: Acme team skills
description: Acme's engineering conventions, packaged as agent skills.
version: "1.0.0"

capabilities:
  - type: com.docker.sandbox/agent-skill@1
    name: Changelog entry
    config:
      path: /usr/share/acme-skills/changelog-entry
  - type: com.docker.sandbox/agent-context@1
    config:
      contentFile: ./context.md
```
**PASS**

```bash
cat acme-skills/changelog-entry/SKILL.md
```

```text
---
name: changelog-entry
description: Write a CHANGELOG.md entry for a change, in Acme's format. Use when a change is ready to merge or the user asks for a changelog entry.
---

# Changelog entry

1. Find the change: read the staged diff (`git diff --cached`), or the commits since
   the last release tag if nothing is staged.
2. Pick exactly one category: **Added**, **Changed**, **Fixed**, **Removed**, or **Security**.
3. Write one line per user-visible change, in the imperative mood, ending with the
   ticket ID in brackets — see [references/format.md](references/format.md).
4. Insert the lines under `## [Unreleased]` in `CHANGELOG.md`, below the matching
   `### <Category>` heading (create the heading if it is missing).
5. Show the user the lines you added. Do not commit.
```
**PASS**

```bash
docker buildx build -f acme-skills/acme-skills.yaml -t acme-skills:dev acme-skills/
```

```text
#0 building with "desktop-linux" instance using docker driver

#1 [internal] load build definition from acme-skills.yaml
#1 transferring dockerfile: 460B done
#1 DONE 0.0s

#2 resolve image config for docker-image://docker.io/docker/sandbox-kit:3
#2 DONE 0.3s

#3 docker-image://docker.io/docker/sandbox-kit:3@sha256:fcd2684c83ae7b17dd4b757d8ff1ab207908453cd457e013c21cc574fd6e20cd
#3 resolve docker.io/docker/sandbox-kit:3@sha256:fcd2684c83ae7b17dd4b757d8ff1ab207908453cd457e013c21cc574fd6e20cd done
#3 CACHED

#4 [internal] load kit source acme-skills.yaml · sandbox-kit 3.0.0-m.14 (7c8b7cd5)
#4 transferring dockerfile: 761B done
#4 DONE 0.0s

#5 [internal] load .dockerignore
#5 transferring context: 2B done
#5 DONE 0.0s

#6 [internal] load guidance context.md
#6 transferring context: 32B done
#6 DONE 0.0s

#7 [internal] load build definition from acme-skills.dockerfile
#7 transferring dockerfile: 299B done
#7 DONE 0.0s

#8 resolve image config for docker-image://docker.io/docker/dockerfile:1
#8 DONE 0.3s

#9 docker-image://docker.io/docker/dockerfile:1@sha256:572cebbc2b15e6f84c077742952674889cb63cd5e9b80abdffcbe587b6f19183
#9 resolve docker.io/docker/dockerfile:1@sha256:572cebbc2b15e6f84c077742952674889cb63cd5e9b80abdffcbe587b6f19183 done
#9 CACHED

#10 [internal] load build context
#10 transferring context: 183B done
#10 DONE 0.0s

#11 [1/1] COPY changelog-entry /usr/share/acme-skills/changelog-entry
#11 CACHED

#12 [kit] stage guidance /usr/share/sandbox/kit/acme-skills/context.md
#12 CACHED

#13 [kit] stage sources /usr/share/sandbox/kit/acme-skills
#13 CACHED

#14 exporting to image
#14 exporting layers done
#14 exporting manifest sha256:94373880aedef03c267d532195781ea2f11e4c336a538b5e8a634253fc611984 done
#14 exporting config sha256:786a3f8c06ca2c9a75d7bf7a4efd43e7142976424e1d4c0fdb8211bcbbbb5bed done
#14 exporting attestation manifest sha256:5d79c67104f2f47d6c086687e3cc9515f11323021854310e623969acfb39ecb6 done
#14 exporting manifest list sha256:a8cc12e777366887fc30e51b196b30dab96d7659a21cc041f79dababbbf8fce3 done
#14 naming to docker.io/library/acme-skills:dev done
#14 unpacking to docker.io/library/acme-skills:dev done
#14 DONE 0.0s

View build details: docker-desktop://dashboard/build/desktop-linux/desktop-linux/qai1ccl73y0xbylf05bo79aks
```
**PASS**

```bash
sbx run sbx/shell:1.1.0 --name acme-skills-demo --kit sbx/claude-mixin:2.1.329 --kit ./acme-skills
```

**Ran instead (reviewed):** `sbx create sbx/shell:1.1.0 . --name acme-skills-demo --kit sbx/claude-mixin:2.1.329 --kit ./acme-skills` — sbx run attaches an interactive shell; sbx create makes the same sandbox, and the in-sandbox steps run via sbx exec.

```text

SANDBOX
  Name:       acme-skills-demo
  Agent:      shell
  Kits:       docker.io/sbx/shell@sha256:f75a445b85f15e0713b935c684c37b90acfa25569b0c1e095d28a9b6612adbe6
              sbx/claude-mixin:2.1.329
              ./acme-skills
  Workspace:  /Users/you/docker-sandboxes-201/project (rw)
  Skills:     9 entries · read-only
    Source:   /Users/you/Library/Application Support/com.docker.sandboxes/sandboxes/agent-skills
    Target:   /home/agent/.claude/skills
  Image:      docker.io/sbx/shell@sha256:f75a445b85f15e0713b935c684c37b90acfa25569b0c1e095d28a9b6612adbe6
  CPU:        18
  Memory:     18 GiB

IMAGE
  ○ image — checking…
  ✓ image — ready · 218.0 MB

AGENT
    assembling kit image from 3 kits
    loading kit image docker.io/sbx/shell@sha256:f75a445b85f15e0713b935c684c37b90acfa25569b0c1e095d28a9b6612adbe6
    loading kit image /Users/you/docker-sandboxes-201/project/acme-skills
    loading kit image docker.io/sbx/claude-mixin:2.1.329
  ✓ assembled kit image (7 layers)
    setting 2 environment variables
      +CLAUDE_MODEL +CLAUDE_REASONING_EFFORT
    running 5 install commands
      $ Derive a stable per-sandbox /etc/machine-id from SANDBOX_ID (kit=shell, user=0)
      ✓ Derive a stable per-sandbox /etc/machine-id from SANDBOX_ID (kit=shell, user=0, 7ms)
      $ Seed Claude bypass and trust flags (kit=claude-mixin, user=0)
      ✓ Seed Claude bypass and trust flags (kit=claude-mixin, user=0, 11ms)
      $ Ensure ~/.claude is agent-owned before settings seed (kit=claude-mixin, user=0)
      ✓ Ensure ~/.claude is agent-owned before settings seed (kit=claude-mixin, user=0, 6ms)
      $ Seed Claude settings.json from the surfaced auth mode (kit=claude-mixin, user=agent)
      ✓ Seed Claude settings.json from the surfaced auth mode (kit=claude-mixin, user=agent, 7ms)
      $ Register the sandbox MCP gateway at install (kit=claude-mixin, user=agent)
      ✓ Register the sandbox MCP gateway at install (kit=claude-mixin, user=agent, 856ms)
      view install logs in the sandbox: ls /var/log/sbx-kits
    registering 1 startup command, run on every container start
      ○ Register the sandbox MCP gateway (startup fallback) (kit=claude-mixin, user=agent)
      view startup log in the sandbox: cat /var/log/sbx-kit-startup.log

  ✓ Created sandbox acme-skills-demo

KITS
  ✓ ./acme-skills — cached
      sbx-kit-src:acme-skills-56dd47430c60
```
**PASS**

```bash
ls /usr/share/sandbox/kit/
```

*Typed inside sandbox `acme-skills-demo`; the test runs it with `sbx exec acme-skills-demo`.*

```text
acme-skills
claude-mixin
shell
```
**PASS**

```bash
ls ~/.claude/skills/changelog-entry
```

*Typed inside sandbox `acme-skills-demo`; the test runs it with `sbx exec acme-skills-demo`.*

```text
SKILL.md
references
```
**PASS**

```bash
grep -i acme ~/.claude/CLAUDE.md
```

*Typed inside sandbox `acme-skills-demo`; the test runs it with `sbx exec acme-skills-demo`.*

```text
- **Acme team skills** (`acme-skills`) — Acme's engineering conventions, packaged as agent skills. See `/usr/share/sandbox/kit/acme-skills/context.md`.
```
**PASS**

## Connect to services without exposing credentials

```bash
cat acme-api/acme-api.yaml
```

```text
# syntax=docker/sandbox-kit:3
schemaVersion: "3"
kind: mixin
displayName: Acme deploy API
description: Read access to the Acme deploy API, with a proxy-managed token

args:
  team:
    required: true
    pattern: "^[a-z][a-z0-9-]*$"
    description: Team slug, as used in the Acme API (for example, payments)
  environment:
    default: staging
    enum: [staging, production]
    description: Which Acme API environment the agent may call
    env: ACME_ENV

capabilities:
  - type: com.docker.sandbox/network-policy@2
    config:
      runtime:
        allow:
          - hosts: [api.acme.example.com]
            methods: [GET, HEAD]
            paths: [/v1/**]
  - type: com.docker.sandbox/credential@1
    description: Acme deploy API token
    config:
      service: acme-deploy
      phase: runtime
      apiKey:
        name: ACME_API_TOKEN
        proxyManaged: true
        inject:
          - domain: api.acme.example.com
            header: Authorization
            format: "Bearer %s"
```
**PASS**

```bash
sbx secret set acme-deploy
```

**Ran instead (reviewed):** `echo acme-demo-token-not-real | sbx secret set acme-deploy -f` — the lesson asks the learner to type any demo value at the prompt.

```text
Saved secret acme-deploy (global)
Enter secret: Applied global secret to existing sandboxes
```
**PASS**

```bash
sbx run sbx/shell:1.1.0 --name acme-auth --kit ./acme-api --kit-arg team=payments
```

**Ran instead (reviewed):** `expect "$SBX_LABS/approve.exp" sbx create sbx/shell:1.1.0 . --name acme-auth --kit ./acme-api --kit-arg team=payments | perl -pe 's/\e\[[0-9;?]*[a-zA-Z]//g; s/\e\][^\a]*(\a|\e\\)//g'` — the binding approval is an interactive prompt; the test answers it with 1 (Approve all), as the lesson says.

```text
spawn sbx create sbx/shell:1.1.0 . --name acme-auth --kit ./acme-api --kit-arg team=payments

  This kit wants to use these credentials:
    acme-deploy:  API key sent to api.acme.example.com (stored)

  Approve these credentials?
    1. Approve all
    2. Review each
    3. No   start without them
  Choice [1-3, default 3]: 1

  ✓ Binding saved to /Users/you/.config/sbx/credentials.yaml
  SANDBOX
    Name:       acme-auth
    Agent:      shell
    Kits:       docker.io/sbx/shell@sha256:f75a445b85f15e0713b935c684c37b90acfa25569b0c1e095d28a9b6612adbe6
                ./acme-api
    Workspace:  /Users/you/docker-sandboxes-201/project (rw)
    Image:      docker.io/sbx/shell@sha256:f75a445b85f15e0713b935c684c37b90acfa25569b0c1e095d28a9b6612adbe6
    CPU:        18
    Memory:     18 GiB

  IMAGE
    ⠋ image — checking…

    ✓ image — ready · 218.0 MB

  AGENT
      assembling kit image from 2 kits
      loading kit image docker.io/sbx/shell@sha256:f75a445b85f15e0713b935c684c37b90acfa25569b0c1e095d28a9b6612adbe6
      loading kit image /Users/you/docker-sandboxes-201/project/acme-api
    ✓ assembled kit image (3 layers)
      setting 2 environment variables
        +ACME_API_TOKEN +ACME_ENV
      running 1 install command
        $ Derive a stable per-sandbox /etc/machine-id from SANDBOX_ID (kit=shell, user=0)

        ✓ Derive a stable per-sandbox /etc/machine-id from SANDBOX_ID (kit=shell, user=0, 7ms)
        view install logs in the sandbox: ls /var/log/sbx-kits

    ✓ Created sandbox acme-auth
        try: sbx run --name acme-auth
```
**PASS**

```bash
printenv ACME_API_TOKEN
```

*Typed inside sandbox `acme-auth`; the test runs it with `sbx exec acme-auth`.*

```text
proxy-managed
```
**PASS**

```bash
curl -sS -o /dev/null -w '%{http_code}\n' https://api.acme.example.com/v1/deployments
```

*Typed inside sandbox `acme-auth`; the test runs it with `sbx exec acme-auth`.*

```text
502
```
**PASS**

```bash
curl -sS -o /dev/null -w '%{http_code}\n' -X POST https://api.acme.example.com/v1/deployments/x/rollback
```

*Typed inside sandbox `acme-auth`; the test runs it with `sbx exec acme-auth`.*

```text
403
```
**PASS**

## Make your kits configurable

```bash
grep -A11 '^args:' acme-api/acme-api.yaml
```

```text
args:
  team:
    required: true
    pattern: "^[a-z][a-z0-9-]*$"
    description: Team slug, as used in the Acme API (for example, payments)
  environment:
    default: staging
    enum: [staging, production]
    description: Which Acme API environment the agent may call
    env: ACME_ENV

capabilities:
```
**PASS**

```bash
sbx create sbx/shell:1.1.0 --name acme-payments --kit ./acme-api
```

```text
error: kit "./acme-api" requires an argument: team (acme-api.yaml:8): Team slug, as used in the Acme API (for example, payments); supply it and re-run: --kit-arg team=<value>
```
**PASS (expected failure: the lesson shows creation refusing when the required team argument is missing.)**

```bash
sbx create sbx/shell:1.1.0 --name acme-payments --kit ./acme-api --kit-arg team=payments
```

```text

SANDBOX
  Name:       acme-payments
  Agent:      shell
  Kits:       docker.io/sbx/shell@sha256:f75a445b85f15e0713b935c684c37b90acfa25569b0c1e095d28a9b6612adbe6
              ./acme-api
  Workspace:  none · no workspace bind mount
  Image:      docker.io/sbx/shell@sha256:f75a445b85f15e0713b935c684c37b90acfa25569b0c1e095d28a9b6612adbe6
  CPU:        18
  Memory:     18 GiB

IMAGE
  ○ image — checking…
  ✓ image — ready · 218.0 MB

AGENT
  ✓ assembled kit image ready (cached)
    setting 2 environment variables
      +ACME_API_TOKEN +ACME_ENV
    running 1 install command
      $ Derive a stable per-sandbox /etc/machine-id from SANDBOX_ID (kit=shell, user=0)
      ✓ Derive a stable per-sandbox /etc/machine-id from SANDBOX_ID (kit=shell, user=0, 7ms)
      view install logs in the sandbox: ls /var/log/sbx-kits

  ✓ Created sandbox acme-payments
```
**PASS**

```bash
sbx exec acme-payments printenv ACME_ENV
```

```text
staging
```
**PASS**

```bash
cat sbxenv.yaml
```

```text
# A shareable environment: the kits + args a teammate needs, declared once.
schemaVersion: "1"
name: acme-dev
agent: shell
kits:
  - sbx/shell:1.1.0
  - source: ./acme-api
    args:
      team: payments
      environment: staging
workspace: .
```
**PASS**

```bash
sbx env plan
```

```text

ENVIRONMENT
  Name:  acme-dev
  File:  /Users/you/docker-sandboxes-201/project/sbxenv.yaml

SANDBOX
  + acme-dev
      agent: shell

KITS
  + sbx/shell:1.1.0
  + /Users/you/docker-sandboxes-201/project/acme-api
      args.environment: staging
      args.team: payments

WORKSPACES
  ! /Users/you/docker-sandboxes-201/project — present, not recorded as applied, needs your approval

  3 to add · 0 to change · 0 to destroy · 1 needs approval
  ○ not approved yet — applying asks once
```
**PASS**

```bash
sbx env run
```

**Ran instead (reviewed):** `sbx env create --force` — sbx env run asks for approval and attaches; env create --force applies the same file without attaching.

```text

ENVIRONMENT
  Name:  acme-dev
  File:  /Users/you/docker-sandboxes-201/project/sbxenv.yaml

SANDBOX
  + acme-dev
      agent: shell

KITS
  + sbx/shell:1.1.0
  + /Users/you/docker-sandboxes-201/project/acme-api
      args.environment: staging
      args.team: payments

WORKSPACES
  ! /Users/you/docker-sandboxes-201/project — present, not recorded as applied, needs your approval

  3 to add · 0 to change · 0 to destroy · 1 needs approval

SANDBOX
  Name:       acme-dev
  Agent:      shell
  Kits:       sbx/shell:1.1.0
              /Users/you/docker-sandboxes-201/project/acme-api
  Workspace:  /Users/you/docker-sandboxes-201/project (rw)
              /Users/you/docker-sandboxes-201/project/sbxenv.yaml (ro)
  Image:      docker.io/sbx/shell@sha256:f75a445b85f15e0713b935c684c37b90acfa25569b0c1e095d28a9b6612adbe6
  CPU:        18
  Memory:     18 GiB

IMAGE
  ○ image — checking…
  ✓ image — ready · 218.0 MB

AGENT
    assembling kit image from 2 kits
    loading kit image docker.io/sbx/shell:1.1.0
    loading kit image /Users/you/docker-sandboxes-201/project/acme-api
  ✓ assembled kit image (3 layers)
    setting 2 environment variables
      +ACME_API_TOKEN +ACME_ENV
    running 1 install command
      $ Derive a stable per-sandbox /etc/machine-id from SANDBOX_ID (kit=shell, user=0)
      ✓ Derive a stable per-sandbox /etc/machine-id from SANDBOX_ID (kit=shell, user=0, 10ms)
      view install logs in the sandbox: ls /var/log/sbx-kits

  ✓ Created sandbox acme-dev
```
**PASS**

```bash
sbx env exec -- printenv ACME_ENV
```

```text
staging
```
**PASS**

## Publish and share your kits

```bash
docker login
```

```text
Login Succeeded
Authenticating with existing credentials... [Username: ajeetraina777]

 Info -> To login with a different account, run 'docker logout' followed by 'docker login'
```
**PASS**

```bash
export DOCKERHUB_USER=your-dockerhub-username
```

**Ran instead (reviewed):** `export DOCKERHUB_USER=ajeetraina777` — the learner puts their own namespace here; the test pushes to the workshop's test namespace.

```text
(no output)
```
**PASS**

```bash
docker buildx build -f ./acme-api/acme-api.yaml --platform linux/amd64,linux/arm64 -t $DOCKERHUB_USER/acme-api:1.0.0 --push ./acme-api
```

```text
#0 building with "desktop-linux" instance using docker driver

#1 [internal] load build definition from acme-api.yaml
#1 transferring dockerfile: 1.04kB done
#1 DONE 0.0s

#2 resolve image config for docker-image://docker.io/docker/sandbox-kit:3
#2 DONE 0.9s

#3 docker-image://docker.io/docker/sandbox-kit:3@sha256:fcd2684c83ae7b17dd4b757d8ff1ab207908453cd457e013c21cc574fd6e20cd
#3 resolve docker.io/docker/sandbox-kit:3@sha256:fcd2684c83ae7b17dd4b757d8ff1ab207908453cd457e013c21cc574fd6e20cd done
#3 CACHED

#4 [internal] load kit source acme-api.yaml · sandbox-kit 3.0.0-m.14 (7c8b7cd5)
#4 transferring dockerfile: 1.04kB done
#4 DONE 0.0s

#5 [kit] stage sources /usr/share/sandbox/kit/acme-api
#5 CACHED

#6 exporting to image
#6 exporting layers done
#6 exporting manifest sha256:29ea3655f1a25fd9116d0fac235a749687e3c4f951e1d33e948b4e9fc8b8869c done
#6 exporting config sha256:12537324f6c84503cdd9c3fbba53009c89341d40de6db214650679f422de28df done
#6 exporting attestation manifest sha256:25cd1baaad40dd0aa52f42f847bcbfb6446ff6560c8897fe0bbc9ecd342cab12 done
#6 exporting manifest sha256:38bd27e767a74979df1a315abdbee740a934d59d34208a2f19d854094026cea7 done
#6 exporting config sha256:a90270e16a39b9c6459a329732616a572f6716e5d2652129105a6a26fce6102a done
#6 exporting attestation manifest sha256:16fd72e47f11111ba042f502d0e7aacacc6efe359804e4119ee7965068e08fb1 done
#6 exporting manifest list sha256:013a984ea9020a541663ae48d2260a3182b79959c47b13873d76b1e6578e4339 done
#6 naming to docker.io/ajeetraina777/acme-api:1.0.0 done
#6 pushing layers
#6 ...

#7 [auth] ajeetraina777/acme-api:pull,push token for registry-1.docker.io
#7 DONE 0.0s

#6 exporting to image
#6 pushing layers 3.1s done
#6 pushing manifest for docker.io/ajeetraina777/acme-api:1.0.0@sha256:013a984ea9020a541663ae48d2260a3182b79959c47b13873d76b1e6578e4339
#6 pushing manifest for docker.io/ajeetraina777/acme-api:1.0.0@sha256:013a984ea9020a541663ae48d2260a3182b79959c47b13873d76b1e6578e4339 4.2s done
#6 DONE 7.3s

View build details: docker-desktop://dashboard/build/desktop-linux/desktop-linux/738hgq9clzdn8xnindpnvj8h2
```
**PASS**

```bash
./kit-tck validate $DOCKERHUB_USER/acme-api:1.0.0
```

**Ran instead (reviewed):** `"$KIT_TCK" validate $DOCKERHUB_USER/acme-api:1.0.0` — kit-tck 3.0.0-m.14, downloaded from the sandbox-kit-spec releases as the lesson describes.

```text
kit-tck 3.0.0-m.14 (7c8b7cd5) · validate · ajeetraina777/acme-api:1.0.0

linux/amd64, linux/arm64
  19 checks · 19 passed

✓ conforms
```
**PASS**

## Clean up and next steps

```bash
sbx env rm --force
```

```text

SANDBOX
  - acme-dev
      agent: shell

  0 to add · 0 to change · 1 to destroy
Removed sandbox acme-dev
```
**PASS**

```bash
sbx rm --force req-echo-test hello-go acme-skills-demo acme-auth acme-payments
```

```text
Removed sandbox req-echo-test
Removed sandbox hello-go
Removed sandbox acme-skills-demo
Removed sandbox acme-auth
Removed sandbox acme-payments
```
**PASS**

```bash
sbx secret rm acme-deploy -f
```

```text
SCOPE      SERVICE       SECRET
(global)   acme-deploy   acme-d**************real
Removed secret acme-deploy (global)
```
**PASS**

```bash
sbx ls
```

```text
SANDBOX       AGENT    STATUS      PORTS   WORKSPACE                CREATED
```
**PASS**

