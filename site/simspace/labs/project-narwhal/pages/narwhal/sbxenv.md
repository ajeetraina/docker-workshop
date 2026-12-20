<!-- Generated from docs/narwhal/sbxenv.md by simspace/generator/generate.ts. Edit the docs page, not this file. -->

# Sandboxes as Code (sbxenv)

Narwhal can save a sandbox's setup as an **sbxenv** - an environment file in Docker Sandboxes' format. On a sandbox's page, **Share setup** produces one (without keys, folders, or sandbox files). You can also write one by hand and drive it with `sbx env`.

In this module you write an `sbxenv.yaml` with one kit, preview it, create the sandbox, check it, and remove it. It uses the `shell` agent, so no API key is needed.

> [!WARNING]
> **Experimental**
>
> `sbx env` and `sbx kit` are marked **experimental** in sbx v0.57.0 and may change.


---

## Step 1: Write the environment file

```bash
mkdir -p ~/narwhal-lab-demo && cd ~/narwhal-lab-demo
echo 'hello from the host' > README.md
```

Create `sbxenv.yaml`:

```yaml no-run-button
schemaVersion: "1"
name: narwhal-lab-demo

agent: shell
kits:
  - sbx/github-ssh:1.1.0

workspace: .

env:
  APP_ENV: workshop
```

| Key | Meaning |
|---|---|
| `agent` | Exactly one agent |
| `kits` | Any number of kits |
| `workspace` | The work: this folder. Use `path: .` with `clone: true` to work on a clone instead. |
| `env` | Environment variables set inside the sandbox |

Other keys: `additionalWorkspaces` (optionally `readOnly`), `secrets`, `bindings` (keys you approve, and the domains they may be used on), `mcp`, `ports`, and `sandboxOptions` (CPUs, memory). Your own defaults can go in `~/.sbxenv.yaml`.

> [!NOTE]
> **Secrets and bindings are fixed at creation**
>
> Changes to `secrets` or `bindings` only apply when the sandbox is created again.


---

## Step 2: Look at the kit

```bash
sbx kit inspect sbx/github-ssh:1.1.0
```

```text no-run-button

  Name:         github-ssh
  Kind:         mixin
  Schema:       v3
  Display:      GitHub SSH
  Description:  Pre-populates GitHub host keys so SSH operations work without interactive host verification prompts.
  Template:     docker.io/sbx/github-ssh@sha256:935717200f2a1867823d730b4377990989416679a4fbd2e053c60821999a271f
  Policies:
    Network:    1 allow, 0 deny
    Commands:   1 install, 0 startup, 0 init files
```

A kit's `kind` is either **workload** (the agent - exactly one per sandbox) or **mixin** (any number). This one is a mixin that adds one network rule and one install command.

---

## Step 3: Preview with `sbx env plan`

`plan` shows what the sandbox would be allowed to do and **changes nothing**:

```bash
sbx env plan
```

```text no-run-button
ENVIRONMENT
  Name:  narwhal-lab-demo
  File:  /Users/you/narwhal-lab-demo/sbxenv.yaml

SANDBOX
  + narwhal-lab-demo
      agent: shell

KITS
  + sbx/github-ssh:1.1.0

WORKSPACES
  ! /Users/you/narwhal-lab-demo — present, not recorded as applied, needs your approval

ENV
  + APP_ENV
      value: workshop

  3 to add · 0 to change · 0 to destroy · 1 needs approval
  ○ not approved yet — applying asks once
```

The workspace is marked `!`: mounting a host folder needs your approval, which `create` asks for once.

---

## Step 4: Create the sandbox

```bash
sbx env create
```

Approve when asked (`--force` skips the prompt). The output, after the plan, ends like this:

```text no-run-button
SANDBOX
  Name:       narwhal-lab-demo
  Agent:      shell
  Kits:       docker.io/sbx/shell@sha256:f75a445b85f15e0713b935c684c37b90acfa25569b0c1e095d28a9b6612adbe6
              sbx/github-ssh:1.1.0
  Workspace:  /Users/you/narwhal-lab-demo (rw)
              /Users/you/narwhal-lab-demo/sbxenv.yaml (ro)
  Image:      docker.io/sbx/shell@sha256:f75a445b85f15e0713b935c684c37b90acfa25569b0c1e095d28a9b6612adbe6
  CPU:        18
  Memory:     18 GiB

IMAGE
  ○ image — checking…
  ✓ image — ready · 218.0 MB

AGENT
    assembling kit image from 2 kits
    loading kit image docker.io/sbx/shell@sha256:f75a445b85f15e0713b935c684c37b90acfa25569b0c1e095d28a9b6612adbe6
    loading kit image docker.io/sbx/github-ssh:1.1.0
  ✓ assembled kit image (4 layers)
    running 2 install commands
      $ Derive a stable per-sandbox /etc/machine-id from SANDBOX_ID (kit=shell, user=0)
      ✓ Derive a stable per-sandbox /etc/machine-id from SANDBOX_ID (kit=shell, user=0, 10ms)
      $ Fetch and install GitHub host keys from api.github.com/meta (kit=github-ssh, user=0)
      ✓ Fetch and install GitHub host keys from api.github.com/meta (kit=github-ssh, user=0, 585ms)
      view install logs in the sandbox: ls /var/log/sbx-kits

  ✓ Created sandbox narwhal-lab-demo
```

CPU and memory default to your Mac's size; set `sandboxOptions` to change them. Note the environment file itself is mounted **read-only** (`ro`), so the agent cannot change what future runs do on your host.

---

## Step 5: Check the file drove everything

```bash
sbx env exec -- sh -c 'echo "APP_ENV=$APP_ENV"; cat README.md; grep -c github.com ~/.ssh/known_hosts'
```

```text no-run-button
APP_ENV=workshop
hello from the host
3
```

The variable came from `env:`, the file from the workspace mount, and the GitHub host keys from the kit's install command.

The sandbox is an ordinary sandbox - it shows up in `sbx ls`, and in Narwhal's sidebar. Run `sbx env run` to attach to its shell.

---

## Step 6: Remove it

`sbx env exec` started the sandbox, and `sbx env rm` won't remove a running sandbox, so stop it first:

```bash
sbx stop narwhal-lab-demo
```

```text no-run-button
Stopped sandbox narwhal-lab-demo
```

Then remove it:

```bash
sbx env rm
```

Approve when asked (`--force` skips the prompt and also removes a running sandbox). After the plan, the output ends with:

```text no-run-button
SANDBOX
  - narwhal-lab-demo
      agent: shell

  0 to add · 0 to change · 1 to destroy

Approve this plan? (y/N) y

Removed sandbox narwhal-lab-demo
```

`rm` also deletes the secrets this environment provisioned. Bindings are kept unless you pass `--prune-bindings`.

---

## ✅ Checkpoint

- [ ] `sbxenv.yaml` declares the agent, kits, workspace, and env
- [ ] `sbx env plan` previews and changes nothing
- [ ] `sbx env create` builds the sandbox from the file, running each kit's install commands
- [ ] `sbx env rm` removes it
