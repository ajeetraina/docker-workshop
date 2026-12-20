<!-- Generated from docs/narwhal/install.md by simspace/generator/generate.ts. Edit the docs page, not this file. -->

# Install & Set Up

Narwhal's guided setup takes about five minutes. It installs Docker Sandboxes, signs you in, and sets the network rule. This module walks through it, then shows the `sbx` commands that do the same thing by hand.

---

## Step 1: Install Narwhal

1. Download Narwhal from the [releases page](https://github.com/docker-studio/narwhal/releases/latest).
2. Open the disk image and drag **Narwhal** into **Applications**.
3. Open Narwhal and choose **Set it up**.

<!-- TODO screenshot: the Narwhal welcome screen with "Set it up" -->

---

## Step 2: The guided setup

Narwhal walks you through these steps in order:

| # | Step | What to choose |
|---|---|---|
| 1 | Install Docker Sandboxes | With Homebrew, **Install it for me**. Otherwise **Download** and follow the card. |
| 2 | Sign in to Docker | Your browser opens. |
| 3 | Network rule | **Balanced** (the default). The others are **Allow all** and **Block all**. |
| 4 | Agent account | Pick the agent you have an account for. With none, setup starts you on **OpenCode**. |
| 5 | Extras (optional) | Show in the notch, Notify when agents finish, Open at login |
| 6 | Name your project | Any name |
| 7 | Add a folder | Add one, or choose **Try a sample** |
| 8 | Make the sandbox | **The name cannot be changed later.** |
| 9 | Start your first session | Continue in [Your First Session](https://www.dockerworkshop.com/narwhal/first-session/) |

<!-- TODO screenshot: the network rule step (Allow all / Balanced / Block all) -->

> [!NOTE]
> **What the network rules mean**
>
> - **Balanced** - common developer sites are allowed; other sites ask you first.
> - **Allow all** - any site is allowed without asking.
> - **Block all** - every site asks first.


---

## Step 3: The same setup by hand

The guided setup runs Docker Sandboxes commands for you. If setup fails, or you prefer the terminal, these are the equivalents from the Narwhal troubleshooting page:

```bash
brew install --cask docker/tap/sbx    # Docker Sandboxes
sbx login                             # opens your browser
sbx policy init balanced              # what sandboxes may reach online
```

Store agent keys only if you use Claude Code or Codex (OpenCode needs none):

```bash
sbx secret set anthropic              # asks for the key, and keeps it
sbx secret set openai
```

> [!WARNING]
> **`sbx policy init` is one-time**
>
> Initialization is a one-time setup. If you already initialized a policy in the Docker Sandboxes lab, skip it. `sbx policy reset` clears **all** your policies and starts over.


Confirm the CLI is installed:

```bash
sbx version
```

```text no-run-button
sbx version v0.57.0 9d19048e5ee8fb0caeefbb564ec858260a6ce6dc (build 49776327632.1)
```

> [!TIP]
> **Updating Docker Sandboxes**
>
> Updates to Narwhal, Docker Sandboxes, and the marsh engine are shown in **Settings → Diagnostics**. Updating Docker Sandboxes stops running sandboxes.


---

## Troubleshooting

- **Logs:** **Settings → Diagnostics** has **Show logs** and **Copy diagnostics**. **Help → Report a Problem** gathers both.
- **Health check:** `sbx diagnose` checks the installation, the daemon, virtualization, and storage.

---

## ✅ Checkpoint

- [ ] Narwhal is installed and the guided setup is finished
- [ ] You are signed in to Docker and a network rule is set
- [ ] You know the `sbx` commands behind the setup
