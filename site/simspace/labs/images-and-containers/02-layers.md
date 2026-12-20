# Look inside the image

An image is a stack of read-only layers. Each instruction in the image's
Dockerfile adds a layer. See them with:

```bash
docker image history nginx
```

Read the list from the bottom up. The bottom layer is the base operating
system. Each layer above adds something: packages, config files, the start
command.

Layers are shared. If two images use the same base layer, Docker stores it only
once. That is one reason images are small and fast to pull compared with
virtual machines.
