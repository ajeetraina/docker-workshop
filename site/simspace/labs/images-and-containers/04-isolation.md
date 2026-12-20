# Each container has its own files

The image is read-only. When a container starts, Docker adds a thin
**writable layer** on top of the image for that container only.

Create a file inside `web1`:

```bash
docker exec web1 touch /tmp/hello.txt
```

`docker exec` runs a command inside a running container. Check that the file
exists in `web1`:

```bash
docker exec web1 ls /tmp
```

Now look in the same folder in `web2`:

```bash
docker exec web2 ls /tmp
```

The folder is empty. The file lives in `web1`'s writable layer. `web2` and the
`nginx` image itself are unchanged.

> [!IMPORTANT]
> When you remove a container, its writable layer is removed too. Data you want
> to keep belongs in a volume. The real Labspace exercises cover volumes.
