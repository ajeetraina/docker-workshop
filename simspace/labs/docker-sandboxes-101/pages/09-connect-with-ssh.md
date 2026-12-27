<!-- Generated from labspaces/sbx/docker-sandboxes-101/labspace/09-connect-with-ssh.md by simspace/generator/generate.ts. Edit the lesson, not this file. -->

# Connect with SSH

![SSH setup lets your terminal or code editor connect to the microVM](/lab8/slides/images/slide-28.webp)

So far you used `sbx exec` to run one command at a time inside a sandbox. With SSH
you can use the sandbox like a remote machine: open a shell, copy a file, or connect
your code editor.

```text no-run-button
  your terminal or editor  ──▶  claude-project.sbx  ──▶  shell inside the microVM
```

You connect **in** from your machine. The agent still can't see your SSH key, and it
still can't get out to your machine this way.

> You need an SSH client. macOS and most Linux distributions already have one. On
> Windows, install the OpenSSH client.

## 1. Set it up once

```bash
sbx setup ssh
```

This adds an entry for `*.sbx` names to your SSH config file (`~/.ssh/config`). It
doesn't connect you to anything yet. Run it again after you upgrade `sbx`.

You don't create or copy an SSH key. No network port is opened either: the connection
goes through `sbx` on your own machine.

## 2. Run a command over SSH

The host name is the sandbox name plus `.sbx`:

```bash
ssh claude-project.sbx -- uname -s
```

You should see `Linux`, even on a Mac or Windows machine. The command ran inside the
microVM, which has its own Linux kernel.

If the sandbox was stopped, connecting starts it again.

## 3. Open a shell

```bash
ssh claude-project.sbx
```

Look around, then type `exit` to come back to your machine.

## 4. Copy a file in

From the `project` folder:

```bash
scp app.py claude-project.sbx:/tmp/app.py
```

```bash
ssh claude-project.sbx -- ls -l /tmp/app.py
```

You don't need this for your project files, because that folder is already shared.
It helps with a file you don't want to put in the project.

## 5. Optional: connect your editor

VS Code and Cursor work the same way:

1. Install the **Remote - SSH** extension.
2. Open the Command Palette and choose **Remote-SSH: Connect to Host...**
3. Type `claude-project.sbx`.
4. Open your project folder. It has the same path as on your machine.

The editor window stays on your machine. Its terminal and extensions run inside the
sandbox. See [Editor and app integrations](https://docs.docker.com/ai/sandboxes/integrations/)
for other editors and apps.

## Undo the setup

To remove the SSH entry later, run this. Your sandboxes stay as they are:

```bash
sbx setup ssh remove
```

> The command reference marks `sbx setup ssh` as experimental, so its options may
> change.

----

You can now work inside a sandbox with the tools you already use. Last stop: clean up,
and where to go after 101. →
