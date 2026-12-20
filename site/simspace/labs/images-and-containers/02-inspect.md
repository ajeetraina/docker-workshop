# Look inside the image

List the images stored on the (simulated) machine:

```bash terminal-id=host
docker images
```

Recent Docker versions show:

- **IMAGE** — the `name:tag` reference.
- **ID** — a short form of the image ID.
- **DISK USAGE** — space the unpacked image takes up locally.
- **CONTENT SIZE** — size of the compressed layers that were downloaded.
- **EXTRA** — markers such as `U` (*in use* by a container).

Now look at the **layers** that make up the image:

```bash terminal-id=host
docker image history postgres:13
```

Read it from the **bottom up**. The bottom row is the Debian base image, and
each row above it is one instruction from the image's Dockerfile: `RUN` steps
add files (and size), while `ENV`, `EXPOSE`, `CMD` and the like only add
metadata (`0B`).

These layers are **read-only**. Docker reuses them between images and
containers, and when a Dockerfile changes, only the layers that changed are
rebuilt. That is a big part of why images are fast to build and share.
