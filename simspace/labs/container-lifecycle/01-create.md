# Create a container

`docker run` does two things in one go: it creates a container and then starts
it. To see each state clearly, do the steps one at a time.

Create the container, but do not start it:

```bash
docker create --name web nginx
```

Docker pulls `nginx` if needed and prints the new container ID.

Running containers are listed by `docker ps`. A created container is not
running yet, so it does not appear:

```bash
docker ps
```

Add `-a` to see it:

```bash
docker ps -a
```

The **STATUS** column says `Created`.
