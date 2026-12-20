# Start it and read its logs

Start the container:

```bash terminal-id=host
docker start db
```

Now it shows up in the list of running containers, with its port published:

```bash terminal-id=host
docker ps
```

A container's main process writes to standard output, and Docker keeps that
output. Read it:

```bash terminal-id=host
docker logs db
```

On first start the PostgreSQL image initializes a new database, restarts the
server, and ends with
`database system is ready to accept connections`. Reading the logs is usually
the first thing to do when a container doesn't behave as expected.
