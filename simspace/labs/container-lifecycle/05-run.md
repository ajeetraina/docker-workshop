# Create and start in one step

Most of the time you don't call `create` and `start` separately: `docker run`
does both. Add `-d` to run it in the background:

```bash terminal-id=host
docker run -d --name db -e POSTGRES_PASSWORD=dev -p 5432:5432 postgres:13
```

It goes straight to `Up`. Notice the new container ID: this is a brand-new
container, not the one you removed:

```bash terminal-id=host
docker ps
```

> [!NOTE]
> The name `db` could be reused only because you removed the old container.
> If it still existed, `docker run` would fail with a `Conflict` error.
