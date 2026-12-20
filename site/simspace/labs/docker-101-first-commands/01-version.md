# Talk to the Docker daemon

Docker uses a **client-server architecture**. The `docker` command you type is
the **client**. It sends requests over a REST API to the **Docker daemon**
(`dockerd`), which does the heavy lifting: building, running and distributing
containers.

`docker version` asks both sides to report in:

```bash terminal-id=host
docker version
```

Look at the output:

- The **Client** section describes the `docker` CLI.
- The **Server** section is reported by the daemon. If the client could not
  reach the daemon, this section would be replaced by an error such as
  *Cannot connect to the Docker daemon*.

Seeing both sections means the client and the daemon are talking. You are ready
to run a container.
