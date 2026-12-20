# One image, many containers

Start a container named `web1` from the `nginx` image. The `-d` flag runs it in
the background:

```bash
docker run -d --name web1 nginx
```

Docker prints the new container's ID. Now start a second container, `web2`,
from the **same** image:

```bash
docker run -d --name web2 nginx
```

Notice there was no download. Both containers use the image you already pulled.

List the running containers:

```bash
docker ps
```

Both rows show `nginx` in the **IMAGE** column. One image, two containers.

> [!TIP]
> In this simulation, use the names `web1` and `web2`. Put `-d` and `--name`
> before the image name, as shown above.
