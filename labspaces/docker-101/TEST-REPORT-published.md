# Labspace test report: docker-101

Run on 2026-12-20 11:20 IST with `labspaces/test.py`, using the published Labspace `oci://ajeetraina777/labspace-dockerworkshop-docker-101` (content cloned from GitHub), exactly as a learner launches it.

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
]0;root@8354a9c1bd42: /root@8354a9c1bd42:/# exit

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
509101ac39c603ce2683140a4561a581941086ff08fcec7c5a36b00cd1cf0da8
```

</details>

### 3. Running Postgres Containers

```bash
docker run -d --name postgres2 -e POSTGRES_PASSWORD=dev -p 5433:5432 postgres:13
```

<details><summary>Output</summary>

```text
exit
d4693ee32277e5b64e0932a0c7696cf0a5bf8b3bdf56474ac1e074d0f123d4db
```

</details>

### 4. Running Postgres Containers

```bash
docker run -d --name postgres3 -e POSTGRES_PASSWORD=dev -p 5434:5432 postgres:12
```

<details><summary>Output</summary>

```text
exit
1939beee03d348ddc2051a31b214a25755e4c504b89786aed94c3d1a47cc6dea
```

</details>

