# Pull an image

Images live in **registries**. Docker Hub is the default one. An image
reference has the form `name:tag`. The **tag** picks a version: `postgres:13`
is PostgreSQL 13, and `postgres:latest` (or just `postgres`) is whatever the
newest release is.

Pinning a tag means everyone on your team gets the same version. Pull
PostgreSQL 13:

```bash terminal-id=host
docker pull postgres:13
```

Each `Pull complete` line is one **layer** of the image being downloaded. The
**digest** (`sha256:...`) uniquely identifies the exact image content, so it
stays the same wherever the image is pulled.

Run the command again. This time Docker already has every layer, so it only
checks the digest and reports `Image is up to date`.

> [!NOTE]
> This simulated registry only contains `postgres:13`. Pulling any other image
> returns an error rather than pretending to succeed.
