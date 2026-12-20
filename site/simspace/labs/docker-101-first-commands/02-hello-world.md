# Run your first container

`hello-world` is a tiny image that prints a message and exits. Run it:

```bash
docker run hello-world
```

Read the output from top to bottom. Docker:

1. Looked for the `hello-world` image on your machine and did not find it.
2. Pulled the image from Docker Hub.
3. Created a new container from the image.
4. Started the container, which printed the message and then exited.

Run the same command a second time:

```bash
docker run hello-world
```

This time there is no download. The image is already on your machine, so Docker
creates a second container from it straight away.
