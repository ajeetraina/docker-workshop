<!-- Generated from docs/narwhal/terminal.md by simspace/generator/generate.ts. Edit the docs page, not this file. -->

# Drive Narwhal from Terminal

The `narwhal` command lets scripts and terminals start sessions and open pages in the app.

> [!NOTE]
> **Requires Narwhal.app running on macOS**
>
> `narwhal` is not a standalone CLI. It is a small shell script shipped inside the app (`/Applications/Narwhal.app/Contents/Resources/bin/narwhal`) that passes your arguments to Narwhal over AppleScript. It only works on a Mac with Narwhal installed, and it opens the app if it isn't already running.


---

## Step 1: Install the command

In Narwhal, open **Settings → Keyboard → Command-line tool** and choose **Install**. It goes to `/usr/local/bin`, or to `~/.local/bin` if that is not writable - make sure the folder is on your `PATH`.

```bash
narwhal help
```

```text no-run-button
usage: narwhal new [--prompt TEXT] [--sandbox NAME] [--file PATH ...]
       narwhal start --sandbox NAME [--folder PATH] [--prompt TEXT] [-y]
       narwhal open --sandbox NAME [--session ID]
       narwhal search [QUERY]
       narwhal settings [PAGE]
       narwhal artifacts
       narwhal quick-panel
       narwhal sandboxes
       narwhal project [NAME] [--sandbox NAME]
       narwhal projects
```

> [!NOTE]
> **macOS asks once**
>
> The command talks to the app through AppleScript. The first time, macOS asks whether your terminal may control Narwhal.


---

## Step 2: List sandboxes

```bash
narwhal sandboxes
```

This lists your sandboxes, one per line. The four tab-separated columns are the name, the agent, the state (`running` or `stopped`), and `prompt` or `no-prompt`. Here is the output with the `narwhal-lab-demo` sandbox from [Sandboxes as Code](https://www.dockerworkshop.com/narwhal/sbxenv/) running:

```text no-run-button
narwhal-lab-demo	Shell	running	no-prompt
```

The list also shows any other sandboxes you have, running or stopped. If you removed `narwhal-lab-demo` with `sbx env rm` at the end of that lab, it no longer appears.

---

## Step 3: Start a session

Sessions can only start in a sandbox that is **already running**. Use a sandbox name from the list above:

```bash
narwhal start --sandbox web --prompt "Find why the import is slow"
```

`start` asks for confirmation first (`-y` skips it) and prints the session ID. `--folder` takes a path on your Mac to start in one of the sandbox's folders.

<!-- TODO: capture real output of `narwhal start` -->

Exit statuses: **0** success, **2** you cancelled, **1** any other failure.

---

## Other commands

| Command | Does |
|---|---|
| `narwhal new --prompt TEXT` | Opens the New session page with the text filled in. Nothing is sent. |
| `narwhal open --sandbox NAME` | Opens the sandbox's page |
| `narwhal search QUERY` | Opens search |
| `narwhal settings PAGE` | Opens Settings at that page |

The same actions are available as links - a `start` link always asks for confirmation:

```text no-run-button
narwhal://new?prompt=Find%20why%20the%20import%20is%20slow
narwhal://start?sandbox=web&prompt=Find%20why%20the%20import%20is%20slow
```

and as AppleScript / Shortcuts actions: New Session, Start Session, Open Sandbox, List Sandboxes, Open Project, List Projects.

---

## ✅ Checkpoint

- [ ] The `narwhal` command is installed and on your `PATH`
- [ ] `narwhal sandboxes` lists your sandboxes
- [ ] `narwhal start` starts a session in a running sandbox
