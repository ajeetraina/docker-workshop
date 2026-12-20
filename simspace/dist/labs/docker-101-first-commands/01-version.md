# Check Docker is ready

Docker uses a client and server design. The `docker` command you type is the
**client**. It sends your request to the **Docker engine** (the daemon), which
does the real work of pulling images and running containers.

Ask both sides for their version:

```bash
docker version
```

You should see two blocks: **Client** and **Server**. If the server block is
missing on a real machine, the client cannot reach the engine. Usually that
means Docker Desktop is not running.

> [!TIP]
> `docker --version` prints only the client version. It is handy, but it does
> not prove the engine is running. `docker version` does.
