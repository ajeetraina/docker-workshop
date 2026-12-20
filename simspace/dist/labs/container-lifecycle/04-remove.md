# Remove it

The container is running. Try to remove it:

```bash
docker rm web
```

Docker refuses. Removing a running container would kill its process without
warning, so Docker asks you to stop it first.

Stop it, then remove it:

```bash
docker stop web
```

```bash
docker rm web
```

Check that it is gone:

```bash
docker ps -a
```

The list is empty. The container and its writable layer are deleted. The
`nginx` image is still on your machine, ready for the next container.

> [!WARNING]
> `docker rm -f web` stops and removes a running container in one step. It is
> handy, but it skips the clean shutdown. Use it with care on real systems.
