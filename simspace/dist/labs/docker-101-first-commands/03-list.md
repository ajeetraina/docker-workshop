# List your containers

List the containers that are running right now:

```bash
docker ps
```

The list is empty. That is expected: `hello-world` printed its message and then
exited, so no container is running.

Add `-a` (short for `--all`) to include stopped containers:

```bash
docker ps -a
```

Now you can see every `hello-world` container you created. Their status is
**Exited (0)**. Exit code `0` means the program inside finished without errors.

You can also list the images stored on your machine:

```bash
docker images
```

> [!TIP]
> A container is not deleted when it stops. It stays on disk until you remove
> it. The **Docker Container Lifecycle** simulation covers that next step.
