# Labspace test report: docker-101

Run on 2026-12-20 10:49 IST with `labspaces/test.py`, using the Labspace runtime oci://dockersamples/labspace + this Labspace's compose.override.yaml, local content.

## Interface

- Interface on http://localhost:3030: OK
- Section pages and images served: 5/5

## Commands (Run buttons, in page order)

| # | Page | Command | Result |
| --- | --- | --- | --- |
| 1 | What is a container | `docker run -i -t ubuntu /bin/bash` | ✅ PASS (0s) |
| 2 | Running Postgres Containers | `docker run -d --name postgres1 -e POSTGRES_PASSWORD=dev -p 5` | ✅ PASS (2s) |
| 3 | Running Postgres Containers | `docker run -d --name postgres2 -e POSTGRES_PASSWORD=dev -p 5` | ✅ PASS (2s) |
| 4 | Running Postgres Containers | `docker run -d --name postgres3 -e POSTGRES_PASSWORD=dev -p 5` | ✅ PASS (2s) |

**Result: PASS** (4 commands)

## Output

### 1. What is a container

```bash
docker run -i -t ubuntu /bin/bash
```

<details><summary>Output</summary>

```text
exit
exit
]0;root@ea3e57016fdd: /root@ea3e57016fdd:/# exit

exit
```

</details>

### 2. Running Postgres Containers

```bash
docker run -d --name postgres1 -e POSTGRES_PASSWORD=dev -p 5432:5432 postgres:latest
```

<details><summary>Output</summary>

```text
exit
790792fcd44c53c30800620953460751d54eb970b6d7eaf00f1e00104bea5468
```

</details>

### 3. Running Postgres Containers

```bash
docker run -d --name postgres2 -e POSTGRES_PASSWORD=dev -p 5433:5432 postgres:13
```

<details><summary>Output</summary>

```text
exit
603902f55339190f915863b59d620ae8a0cc5d2edb261cd06883ee8ed5b9b2d4
```

</details>

### 4. Running Postgres Containers

```bash
docker run -d --name postgres3 -e POSTGRES_PASSWORD=dev -p 5434:5432 postgres:12
```

<details><summary>Output</summary>

```text
exit
967a24726ddb1db6a78334772a916b3405374b262200a14dcefae41b19406497
```

</details>

