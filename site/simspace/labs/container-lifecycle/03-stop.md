# Stop it

First, try to remove the container while it is still running:

```bash terminal-id=host
docker rm db
```

Docker refuses: a running container can't be removed. This protects you from
deleting a container (and anything in its writable layer) while it is in use.

Stop it properly instead:

```bash terminal-id=host
docker stop db
```

`docker stop` sends the container's stop signal (`SIGINT` for this image),
which gives PostgreSQL a chance to shut down cleanly. Docker only kills the
process if it doesn't exit within a timeout. Check the state:

```bash terminal-id=host
docker ps -a
```

The status is now `Exited (0)`. The container still exists, and so does its
data. Read the logs again and you'll see PostgreSQL's clean shutdown at the end:

```bash terminal-id=host
docker logs db
```

> [!TIP]
> Want to see a restart? Run `docker start db` and then `docker logs db`.
> PostgreSQL finds its existing database and **skips initialization**, because a
> stopped container keeps its data. Stop it again before the next page.
