# Create a container

`docker create` builds a container from an image and applies its configuration
(name, environment, ports), but it does **not** start it:

```bash terminal-id=host
docker create --name db -e POSTGRES_PASSWORD=dev -p 5432:5432 postgres:13
```

Docker prints the full container ID. Is it running?

```bash terminal-id=host
docker ps
```

No — `docker ps` only shows running containers. Include all containers:

```bash terminal-id=host
docker ps -a
```

The **STATUS** is `Created`: the container exists, with its own writable layer
and configuration, but its process has never run. The **PORTS** column is empty
because ports are only published while a container is running.
