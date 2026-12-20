# Welcome

> [!IMPORTANT]
> **This is a simulation.** The terminal on the right is a scripted, in-browser
> simulator — it does **not** run Docker or PostgreSQL. Outputs are modelled on
> real Docker Engine output, but IDs and timestamps are illustrative.

## Learning objective

By the end of this lab you will be able to walk a container through its whole
lifecycle and explain each state:

```mermaid no-run-button
stateDiagram-v2
    direction LR
    [*] --> Created: docker create
    Created --> Running: docker start
    Running --> Exited: docker stop
    Exited --> Running: docker start
    Exited --> [*]: docker rm
    Created --> [*]: docker rm
```

You will also see that `docker run` is simply **create + start** in one
command.

## Setup

The `postgres:13` image is already on this simulated machine. Check it:

```bash terminal-id=host
docker images
```

The lab uses a single container named **`db`**. Type `help` in the terminal to
see every supported command.

## Want the real thing?

This lab is the simulated companion to the hands-on Labspace chapters
[Running Postgres Containers](https://www.dockerworkshop.com/lab1/postgres/) and
[What is a container](https://www.dockerworkshop.com/lab1/what-is-a-container/).
