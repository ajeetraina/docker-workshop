# Remove it

With the container stopped, remove it:

```bash terminal-id=host
docker rm db
```

> [!NOTE]
> If Docker reports the container is running, you started it again on the
> previous page. Run `docker stop db` first.

The container is gone:

```bash terminal-id=host
docker ps -a
```

Removing a container deletes its writable layer: anything written inside it
that wasn't stored in a volume is lost. The **image** is untouched. Run
`docker images` and `postgres:13` is still there, ready to create new
containers.
