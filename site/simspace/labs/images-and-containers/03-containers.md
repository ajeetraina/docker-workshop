# One image, many containers

Start a PostgreSQL container from the image:

```bash terminal-id=host
docker run -d --name postgres1 -e POSTGRES_PASSWORD=dev -p 5432:5432 postgres:13
```

What each part does:

| Flag | Meaning |
| --- | --- |
| `-d` | Run in the background (*detached*) and print the container ID |
| `--name postgres1` | Give the container a name instead of a random one |
| `-e POSTGRES_PASSWORD=dev` | Set an environment variable inside the container |
| `-p 5432:5432` | Publish container port 5432 on host port 5432 |

Now start a **second** container from the **same image**. It needs a different
name, and a different host port because host port 5432 is already taken:

```bash terminal-id=host
docker run -d --name postgres2 -e POSTGRES_PASSWORD=dev -p 5433:5432 postgres:13
```

List the running containers:

```bash terminal-id=host
docker ps
```

Two containers, one image. Each has its own ID, name, port mapping and its own
writable layer, so a change inside `postgres1` never shows up in `postgres2`.

## Names are unique

Try to start another container called `postgres1`:

```bash terminal-id=host
docker run -d --name postgres1 -e POSTGRES_PASSWORD=dev -p 5434:5432 postgres:13
```

Docker refuses with a `Conflict` error. Container names identify containers, so
two can't share one. You would first have to remove the old container. You'll
do that in the *Docker Container Lifecycle* lab.
