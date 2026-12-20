# Bring up an agent in the cloud

> ⏱️ ~15 min · The `launch.sh` → `attach` → `teardown.sh` loop, by hand.

Clone the demo repo and move into its Codex demo:

```bash no-run-button
git clone https://github.com/ajeetraina/docker-cloud-sandboxes-demo
cd docker-cloud-sandboxes-demo/agent-cli/codex
```

`launch.sh` is only a thin wrapper. Its core is one `sbx --cloud run` plus a
precondition check. Read it:

```bash no-run-button
cat launch.sh
```

The one rule that bites people: **store secrets *before* you create the box.** A
cloud secret only reaches sandboxes created *after* it's stored — the proxy wires
it in at creation.

## 1. Store the agent credential (before create)

The real key goes to the cloud secrets proxy, not into the box. Check what's
already stored in the cloud:

```bash no-run-button
sbx secret ls --cloud
```

No `openai` row? Store your OpenAI key (it asks for the value):

```bash no-run-button no-test
sbx secret set openai --cloud
```

> `--cloud` is a global flag, so `sbx --cloud secret set openai` and
> `sbx secret set openai --cloud` are identical. `launch.sh` does it as
> `echo "$OPENAI_API_KEY" | sbx --cloud secret set openai`, so nothing is typed
> interactively. Claude uses `anthropic` instead.

## 2. Bring up the cloud sandbox, detached

```bash no-run-button
sbx run -d --name codex-demo --cpus 1 --memory 2g --ttl 4h codex --cloud
```

`-d` detaches (it keeps running without your terminal). `--ttl 4h` sets the
lifetime; `--cpus/--memory` pick the size.

## 3. Attach, list, and tear down

Attach whenever — the session was running the whole time. Detach again with
**Ctrl+\\** (the sandbox keeps running):

```bash no-run-button
sbx attach codex-demo --cloud
```

You can also run a one-off command inside the cloud box:

```bash no-run-button
sbx exec codex-demo codex --version --cloud
```

```bash no-run-button
sbx ls --cloud
```

When you're done, **always tear it down** — a running box bills, and that's the
whole job of `teardown.sh`:

```bash no-run-button
cat teardown.sh
```

```bash no-run-button
sbx rm --force codex-demo --cloud
```

`teardown.sh` is literally `sbx --cloud rm --force "$NAME"` — `launch.sh` and
`teardown.sh` are mirror images.

----

**An agent ran in the cloud, and you killed it from one line.** Next: make sure
it can only reach what you allow. →
