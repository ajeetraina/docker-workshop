# Docker Container Lifecycle

> [!NOTE]
> **This is a simulation.** The terminal on the right runs in your browser.
> It does not run Docker, and it only knows the commands used in this lab.
> Output is scripted so everyone sees the same result.

## Learning objective

By the end of this lab you will be able to:

- Name the states a container moves through: **created**, **running**,
  **exited** and **removed**
- Move a container between those states with `docker create`, `docker start`,
  `docker stop` and `docker rm`
- Explain why Docker will not remove a running container unless you force it

## The lifecycle

```text no-run-button no-copy-button
docker create      docker start       docker stop        docker rm
     │                  │                  │                  │
     ▼                  ▼                  ▼                  ▼
 [ created ] ──────► [ running ] ──────► [ exited ] ──────► (removed)
                         ▲                  │
                         └── docker start ──┘
```

You will use one container named `web`, built from the `nginx` image. Check its
state at any time with:

```bash
docker ps -a
```

Click **Next** to start.
