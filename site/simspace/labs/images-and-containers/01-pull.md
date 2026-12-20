# Pull an image

Images are stored in a **registry**. Docker Hub is the default registry. Pull
the official `nginx` web server image:

```bash
docker pull nginx
```

You did not give a tag, so Docker used `latest`. Each `Pull complete` line is
one **layer** of the image being downloaded.

Now list the images on your machine:

```bash
docker images
```

`nginx` is stored locally. Docker can now start containers from it without
downloading it again.
