# Stop and restart it

Stop the container:

```bash
docker stop web
```

`docker stop` asks the main process to shut down cleanly. If it does not exit
within 10 seconds, Docker kills it.

Check the state:

```bash
docker ps -a
```

The status is now `Exited`. The container still exists, with its writable layer
and settings. Nothing is lost yet.

Because it still exists, you can start it again:

```bash
docker start web
```

```bash
docker ps
```

It is back to `Up`. A stopped container can be started as many times as you
like.

> [!TIP]
> `docker restart web` does a stop and a start in one command. It is also
> supported in this simulation.
