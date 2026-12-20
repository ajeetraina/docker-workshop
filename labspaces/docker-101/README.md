# Docker 101 — Docker Workshop Labspace

Core container concepts and a real-world sample app - inner vs outer loop, running Postgres, and the Product Catalog develop → test → build → secure flow.

The hands-on [Docker 101](https://www.dockerworkshop.com/labspace/) track of the Docker Workshop as a
[Labspace](https://github.com/dockersamples/labspace-infra): instructions on the
left, VS Code with a real terminal on the right. Nothing is simulated.

## Start the Labspace

Requires Docker Desktop (Mac, Windows or Linux) or Docker Engine with Compose.

```bash
docker compose -f oci://ajeetraina777/labspace-dockerworkshop-docker-101 up -d
```

Then open http://localhost:3030.

## Develop locally

```bash
CONTENT_PATH=$PWD docker compose up --watch
```

The content is generated from the Docker Workshop docs
(https://github.com/ajeetraina/docker-workshop, `labspaces/generate.py`). Edit the
workshop pages there, not the files here.
