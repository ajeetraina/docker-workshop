# Run your first container

`docker run` creates a container from an **image** and starts it. Run the
classic first container:

```bash terminal-id=host
docker run hello-world
```

Read the output from top to bottom — it narrates exactly what happened:

1. The client contacted the daemon.
2. The daemon did not have the `hello-world` image locally, so it **pulled** it
   from Docker Hub (the default **registry**).
3. The daemon **created a new container** from that image.
4. The container ran its program, which printed the message, and the daemon
   streamed that output back to your terminal.

Run the same command again. This time there is no download: the image is
already on the (simulated) machine, so Docker creates another container straight
away.

> [!NOTE]
> The `hello-world` program prints its message and then **exits**. The container
> stops as soon as its main process finishes — keep that in mind for the next
> page.
