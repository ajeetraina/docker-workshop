<!-- Generated from labspaces/sbx/docker-sandboxes-101/labspace/04-connect-sandboxes.md by simspace/generator/generate.ts. Edit the lesson, not this file. -->

# Connect two sandboxes

![codex-project publishes port 3000 as 8080 on the host, and claude-project is allowed to reach localhost:8080](/lab8/slides/images/slide-21.webp)

One agent per box is the safe default. But what happens when you run **two**:
can one agent reach the other? By default, no. Each sandbox is its own microVM
behind its own proxy, and there's no network path between them. This section
shows that, then opens exactly **one** path, through your host, for **one**
sandbox.

```text no-run-button
  claude-project  ──▶  host.docker.internal:8080  ──▶  host  ──▶  codex-project:3000
  (allowed to call     (allowed for claude-project      (port 3000 published
   localhost:8080)      only)                            as 8080 on the host)
```

## 1. Start a second sandbox

From the `project` folder in **Terminal 2**, start a Codex sandbox *detached*:
no agent session, so you don't need an OpenAI credential for this exercise:

```bash
sbx run -d --name codex-project codex
```

`--name` sets the sandbox name, and `-d` keeps the sandbox running in the
background so the web server in the next step stays up. You should now see both boxes running:

```bash
sbx ls
```

## 2. Run a service in `codex-project`

Start a small web server on port 3000 inside the Codex box:

```bash
sbx exec codex-project sh -c 'mkdir -p /tmp/hello && echo "hello from codex-project" > /tmp/hello/index.html && (nohup python3 -m http.server 3000 --directory /tmp/hello >/tmp/hello.log 2>&1 &)'
```

From *inside* its own box, it answers:

```bash
sbx exec codex-project sh -c 'sleep 1; curl -sS http://localhost:3000/'
```

## 3. Can `claude-project` reach it?

Find the Codex box's address:

```bash
sbx exec codex-project sh -c 'ip -4 addr show eth0 | grep inet'
```

Try it straight from the Claude box. Use the address you just saw (here
`172.17.0.3`; yours may differ, and any address gives the same result):

```bash
sbx exec claude-project curl -sS -o /dev/null -w '%{http_code}\n' http://172.17.0.3:3000/
```

**`403`**. The request never leaves the Claude box's proxy. Going through your
host doesn't work either, because `localhost:8080` isn't on the Claude box's
allowlist:

```bash
sbx exec claude-project curl -sS -o /dev/null -w '%{http_code}\n' http://host.docker.internal:8080/
```

Also **`403`**. Two sandboxes can't talk to each other by default.

## 4. Connect them through your host

Two deliberate steps, one on each side.

**Publish** the Codex box's port 3000 as port 8080 on your host (bound to
`127.0.0.1` only):

```bash
sbx port publish codex-project 8080:3000
```

Your host can reach it now:

```bash
curl -sS http://localhost:8080/
```

**Allow** `localhost:8080` for `claude-project` only. `--sandbox` scopes the
rule to that one box instead of all of them:

```bash
sbx policy allow network --sandbox claude-project localhost:8080
```

Inside a sandbox, your host is `host.docker.internal`. Try again:

```bash
sbx exec claude-project curl -sS http://host.docker.internal:8080/
```

`hello from codex-project`. The Claude box reached the Codex box, but only
through the one port you published, and only because you allowed it.

## 5. The rule is per sandbox

The rule belongs to `claude-project`. The Codex box calling the same address is
still refused:

```bash
sbx exec codex-project curl -sS -o /dev/null -w '%{http_code}\n' http://host.docker.internal:8080/
```

And the direct path between the boxes is still closed:

```bash
sbx exec claude-project curl -sS -o /dev/null -w '%{http_code}\n' http://172.17.0.3:3000/
```

See both pieces you added:

```bash
sbx port ls codex-project
sbx policy ls claude-project --wide | grep -E 'RESOURCES|localhost:8080'
```

> **One more path to know about.** You started both boxes from the same `project`
> folder, so both mount it read-write. Files one agent writes there, the other
> can read. The network is closed, but a shared workspace is still a shared
> channel. Give agents separate folders when they shouldn't share.

## Close the path again

Undo both steps when you're done:

```bash
sbx port unpublish codex-project 8080:3000
sbx policy rm network --force --sandbox claude-project --resource localhost:8080
```

----

Networking between boxes is opt-in, per port and per sandbox. Next: control
what else a sandbox can reach. →
