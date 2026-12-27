# Clean up and next steps

## Clean up

Remove the environment's sandbox — `sbx env rm` also deletes any secrets the file
provisioned:

```bash no-run-button
sbx env rm --force
```

Then the two sandboxes you made by hand:

```bash no-run-button
sbx rm --force claude-project codex-project
```

```bash no-run-button
sbx ls
```

Your project folder is untouched — removing a sandbox never removes the files you
mounted into it.

## Optional: driving sandboxes from apps

Everything so far used the `sbx` CLI — the foundation, but not the only way in.

**From the desktop.** If you use Docker Desktop, the `docker sandbox` subcommand
surfaces the same box, guard, and pretend key inside an app you already have open.

**From your own code.** A sandbox is a resource your application can create, drive,
and tear down. That's what lets you build a product that runs *user-supplied* or
*agent-generated* code safely — a coding assistant that executes what it writes, a
CI step that runs an agent on a PR in a disposable box, a platform where each
customer's agent gets its own kernel, proxy, and keys. See the **Sandboxes API and
SDK** in the docs.

## 🎉 You finished Docker Sandboxes 101

✅ You can now:

- explain the **box / guard / pretend key** model and *why* an agent needs
  a boundary a container doesn't give;
- `login` → `secret set` → `run` an agent in a real sandbox;
- show that two sandboxes **can't talk to each other** by default, and open one
  path between them;
- control what it can reach with a **network rule**, and see the **proxy** swap a
  placeholder for a key;
- capture the environment in **`sbxenv.yaml`** and reproduce it with `sbx env run`;
- open a sandbox from your terminal or editor with **SSH**.

## Where to go next

- **Docker Sandboxes 201 — Kits:** use a kit, then build your own — tools and runtimes,
  reusable agent skills, credentials without exposure, configurable kits — and
  publish them.
- **Docker Sandboxes 301 — Cloud & the Agentic Platform:** take the same sandbox
  to Docker's cloud, enforce network policy at the edge, give agents MCP tools,
  and run declarative cloud environments.

Official docs: [docs.docker.com/ai/sandboxes](https://docs.docker.com/ai/sandboxes/).

🎉 Well done! Press **Ctrl+C** in the terminal where you ran `start-labspace.sh` to
stop the Labspace.
