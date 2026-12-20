# List containers

`docker ps` lists the containers that are **running right now**:

```bash terminal-id=host
docker ps
```

The list is empty — but you just ran a container! That's because `hello-world`
exited as soon as it printed its message. A stopped container is not deleted;
it is kept until you remove it.

Add `-a` (short for `--all`) to include stopped containers:

```bash terminal-id=host
docker ps -a
```

Now you can see every container you created, each with:

- **CONTAINER ID** — a unique ID (yours will differ on a real machine).
- **IMAGE** — the image the container was created from.
- **STATUS** — `Exited (0)` means the main process finished successfully.
- **NAMES** — Docker generates a random name when you don't pass `--name`.

Every `docker run` created a **new**, independent container from the same
image. You'll explore that idea further in *Understanding Images and
Containers*.
