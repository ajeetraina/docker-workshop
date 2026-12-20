# Labspace test report: container-security

Run on 2026-12-20 11:21 IST with `labspaces/test.py`, using the published Labspace `oci://ajeetraina777/labspace-dockerworkshop-container-security` (content cloned from GitHub), exactly as a learner launches it.

## Interface

- Interface on http://localhost:3030: OK
- Section pages and images served: 8/8

## Commands (Run buttons, in page order)

| # | Page | Command | Result |
| --- | --- | --- | --- |
| 1 | Setup | `docker login` | ✅ PASS (2s) |
| 2 | Setup | `docker login dhi.io` | ✅ PASS (3s) |
| 3 | Setup | `docker scout config organization ajeetraina777` | ✅ PASS (2s) |
| 4 | Setup | `git clone https://github.com/dockersamples/catalog-service-n` | ✅ PASS (17s) |
| 5 | Setup | `docker rm $(docker ps -a -q) -f` | ✅ PASS (expected failure, as documented: “requires at least 1 argument”) |
| 6 | Setup | `npm install` | ✅ PASS (2s) |
| 7 | Setup | `docker build -t catalog-service --sbom=true --provenance=mod` | ✅ PASS (4s) |
| 8 | Surface the Problem | `docker scout quickview catalog-service --org ajeetraina777` | ✅ PASS (30s) |
| 9 | Surface the Problem | `docker scout policy catalog-service --org ajeetraina777` | ✅ PASS (8s) |
| 10 | BP#1: Minimal Base Images | `docker build -t catalog-service:slim --sbom=true --provenanc` | ✅ PASS (3s) |
| 11 | BP#1: Minimal Base Images | `docker images catalog-service` | ✅ PASS (2s) |
| 12 | BP#1: Minimal Base Images | `docker scout quickview catalog-service:slim --org ajeetraina` | ✅ PASS (30s) |
| 13 | BP#2: Multi-Stage Builds | `docker build -t catalog-service:dev --target dev .` | ✅ PASS (2s) |
| 14 | BP#2: Multi-Stage Builds | `docker build -t catalog-service:prod --target final .` | ✅ PASS (2s) |
| 15 | BP#2: Multi-Stage Builds | `docker images catalog-service` | ✅ PASS (2s) |
| 16 | BP#2: Multi-Stage Builds | `docker scout cves catalog-service:prod --only-severity criti` | ✅ PASS (38s) |
| 17 | BP#3: Non-Root User | `docker run --rm --user 1000:1000 catalog-service:slim \` | ✅ PASS (2s) |
| 18 | BP#3: Non-Root User | `docker run --rm catalog-service:slim whoami` | ✅ PASS (2s) |
| 19 | BP#3: Non-Root User | `docker scout quickview catalog-service:slim --org ajeetraina` | ✅ PASS (11s) |
| 20 | BP#4: Read-Only + Drop Capabilities | `docker rm -f catalog-hardened catalog-hardened-tmpfs 2>/dev/` | ✅ PASS (2s) |
| 21 | BP#4: Read-Only + Drop Capabilities | `docker run \` | ✅ PASS (2s) |
| 22 | BP#4: Read-Only + Drop Capabilities | `docker ps --filter name=catalog-hardened` | ✅ PASS (2s) |
| 23 | BP#4: Read-Only + Drop Capabilities | `curl http://localhost:3100` | ✅ PASS (2s) |
| 24 | BP#4: Read-Only + Drop Capabilities | `docker exec catalog-hardened sh -c "echo test > /tmp/test.tx` | ✅ PASS (expected failure, as documented: “Read-only file system”) |
| 25 | BP#4: Read-Only + Drop Capabilities | `docker inspect catalog-hardened \` | ✅ PASS (2s) |
| 26 | BP#4: Read-Only + Drop Capabilities | `docker run \` | ✅ PASS (2s) |
| 27 | BP#4: Read-Only + Drop Capabilities | `docker exec catalog-hardened-tmpfs sh -c "echo test > /tmp/t` | ✅ PASS (2s) |
| 28 | BP#4: Read-Only + Drop Capabilities | `docker rm -f catalog-hardened catalog-hardened-tmpfs` | ✅ PASS (2s) |
| 29 | BP#6, #7, #8: Secrets and Limiting Tools | `docker history catalog-service:slim` | ✅ PASS (2s) |
| 30 | BP#6, #7, #8: Secrets and Limiting Tools | `docker run --rm catalog-service:slim which npm   \|\| echo "np` | ✅ PASS (2s) |
| 31 | BP#6, #7, #8: Secrets and Limiting Tools | `docker run --rm catalog-service:slim which yarn  \|\| echo "ya` | ✅ PASS (2s) |
| 32 | BP#6, #7, #8: Secrets and Limiting Tools | `docker run --rm catalog-service:slim which git   \|\| echo "gi` | ✅ PASS (2s) |
| 33 | BP#6, #7, #8: Secrets and Limiting Tools | `docker run --rm catalog-service:slim which curl    \|\| echo "` | ✅ PASS (2s) |
| 34 | BP#6, #7, #8: Secrets and Limiting Tools | `docker run --rm catalog-service:slim which wget    \|\| echo "` | ✅ PASS (2s) |
| 35 | BP#6, #7, #8: Secrets and Limiting Tools | `docker run --rm catalog-service:slim which apt-get \|\| echo "` | ✅ PASS (2s) |
| 36 | BP#6, #7, #8: Secrets and Limiting Tools | `docker run --rm catalog-service:slim which sudo    \|\| echo "` | ✅ PASS (2s) |
| 37 | BP#6, #7, #8: Secrets and Limiting Tools | `docker scout cves catalog-service:slim --format only-package` | ✅ PASS (4s) |

**Result: PASS** (37 commands)

## Output

### 1. Setup

```bash
docker login
```

<details><summary>Output</summary>

```text
exit
Authenticating with existing credentials... [Username: ajeetraina777]

i Info → To login with a different account, run 'docker logout' followed by 'docker login'


Login Succeeded
```

</details>

### 2. Setup

```bash
docker login dhi.io
```

<details><summary>Output</summary>

```text
exit
Authenticating with existing credentials... [Username: ajeetraina777]

i Info → To login with a different account, run 'docker logout' followed by 'docker login'



WARNING! Your credentials are stored unencrypted in '/home/coder/.docker/config.json'.
Configure a credential helper to remove this warning. See
https://docs.docker.com/go/credential-store/

Login Succeeded
```

</details>

### 3. Setup

```bash
docker scout config organization ajeetraina777
```

<details><summary>Output</summary>

```text
exit
    ✓ Successfully set organization to ajeetraina777
```

</details>

### 4. Setup

```bash
git clone https://github.com/dockersamples/catalog-service-node
cd catalog-service-node
./demo/sdlc-e2e/setup.sh
```

<details><summary>Output</summary>

```text

 ⠼ Image postgres:17.9                Pulling                               3.5s







 ⠴ Image postgres:17.9                Pulling                               3.6s







 ⠦ Image postgres:17.9                Pulling                               3.7s







 ⠧ Image postgres:17.9                Pulling                               3.8s
[+] pull 7/7






 ✔ Image postgres:17.9                Pulled                                3.8s
==> Deleting postgres:17.2 container image
Error response from daemon: No such image: postgres:17.2
==> Configuring DBC (if this fails, ask to be added to the dockerdevrel organization)
cloud-dockerdevrel-demo-builder
==> Configuring Scout
    ✓ Successfully set organization to dockerdevrel
```

</details>

### 5. Setup

```bash
docker rm $(docker ps -a -q) -f
```

<details><summary>Output</summary>

```text
exit
docker: 'docker rm' requires at least 1 argument

Usage:  docker rm [OPTIONS] CONTAINER [CONTAINER...]

See 'docker rm --help' for more information
```

</details>

### 6. Setup

```bash
npm install
```

<details><summary>Output</summary>

```text
exit
⠙⠹⠸⠼⠴⠦⠧
> container-supported-development@1.0.0 prepare
> husky install

⠧husky - Git hooks installed
⠙
up to date, audited 678 packages in 840ms
⠙
⠙105 packages are looking for funding
⠙  run `npm fund` for details
⠙
48 vulnerabilities (2 low, 34 moderate, 9 high, 3 critical)

To address issues that do not require attention, run:
  npm audit fix

To address all issues (including breaking changes), run:
  npm audit fix --force

Run `npm audit` for details.
⠙npm warn install-scripts 2 packages have install scripts not yet covered by allowScripts:
npm warn install-scripts   protobufjs@7.5.4 (postinstall: node scripts/postinstall)
npm warn install-scripts   ssh2@1.17.0 (install: node install.js)
npm warn install-scripts
npm warn install-scripts Run `npm install-scripts ls` to review, or `npm install-scripts approve <pkg>` to allow.
⠙
```

</details>

### 7. Setup

```bash
docker build -t catalog-service --sbom=true --provenance=mode=max .
```

<details><summary>Output</summary>

```text
 => CACHED [final 1/2] RUN npm ci --production --ignore-scripts && npm ca  0.0s
 => CACHED [final 2/2] COPY ./src ./src                                    0.0s
 => CACHED [linux/arm64] generating sbom using docker.io/docker/buildkit-  0.0s
 => exporting to image                                                     0.5s
 => => exporting layers                                                    0.0s
 => => exporting manifest sha256:320d1d9345ab69519910b0a6c06e542c6b0c9ad5  0.0s
 => => exporting config sha256:f628c61c522a3bff6014042d4849cb308de5dd575e  0.0s
 => => exporting attestation manifest sha256:3580cdbc5cd72c19066df2c6b2ac  0.0s
[+] Building 4.2s (16/16) FINISHED                               docker:default
 => [internal] load build definition from Dockerfile                       0.0s
 => => transferring dockerfile: 1.41kB                                     0.0s
 => resolve image config for docker-image://docker.io/docker/buildkit-syf  1.7s
 => [auth] docker/buildkit-syft-scanner:pull token for registry-1.docker.  0.0s
 => [internal] load metadata for docker.io/library/node:18                 1.6s
 => [auth] library/node:pull token for registry-1.docker.io                0.0s
 => [internal] load .dockerignore                                          0.0s
 => => transferring context: 2B                                            0.0s
 => docker-image://docker.io/docker/buildkit-syft-scanner:stable-1         0.3s
 => => resolve docker.io/docker/buildkit-syft-scanner:stable-1             0.3s
 => [base 1/4] FROM docker.io/library/node:18@sha256:c6ae79e38498325db671  0.0s
 => => resolve docker.io/library/node:18@sha256:c6ae79e38498325db67193d39  0.0s
 => [internal] load build context                                          0.0s
 => => transferring context: 343.65kB                                      0.0s
 => CACHED [base 2/4] WORKDIR /usr/local/app                               0.0s
 => CACHED [base 3/4] RUN useradd -m appuser && chown -R appuser /usr/loc  0.0s
 => CACHED [base 4/4] COPY --chown=appuser:appuser package.json package-l  0.0s
 => CACHED [final 1/2] RUN npm ci --production --ignore-scripts && npm ca  0.0s
 => CACHED [final 2/2] COPY ./src ./src                                    0.0s
 => CACHED [linux/arm64] generating sbom using docker.io/docker/buildkit-  0.0s
 => exporting to image                                                     0.5s
 => => exporting layers                                                    0.0s
 => => exporting manifest sha256:320d1d9345ab69519910b0a6c06e542c6b0c9ad5  0.0s
 => => exporting config sha256:f628c61c522a3bff6014042d4849cb308de5dd575e  0.0s
 => => exporting attestation manifest sha256:3580cdbc5cd72c19066df2c6b2ac  0.0s
 => => exporting manifest list sha256:a0d8401abb481f677988855cec4034affe4  0.0s
 => => naming to docker.io/library/catalog-service:latest                  0.0s
 => => unpacking to docker.io/library/catalog-service:latest               0.0s

 1 warning found (use docker --debug to expand):
 - LegacyKeyValueFormat: "ENV key=value" should be used instead of legacy "ENV key value" format (line 38)
```

</details>

### 8. Surface the Problem

```bash
docker scout quickview catalog-service --org ajeetraina777
```

<details><summary>Output</summary>

```text
exit
    ...Storing image for indexing
    ✓ Image stored for indexing
    ✓ SBOM obtained from attestation, 803 packages found
    ✓ Provenance obtained from attestation
    ...Pulling
    ✓ Pulled
    ...Evaluating policies
    ✓ Policy evaluation completed

 Target             │  catalog-service:latest  │   92C   1065H   3018M   1723L   329?  
   digest           │  320d1d9345ab            │                                       
 Base image         │  node:18                 │   24C   302H   420M   345L    36?     
 Updated base image │  node:26-slim            │    2C    23H    11M    27L            
                    │                          │   -22   -279   -409   -318    -36     

Policy status  FAILED  (4/7 policies met)
Health score  D  (50%)

 Status │                     Policy                     │           Results           
────────┼────────────────────────────────────────────────┼─────────────────────────────
 ✓      │ Default non-root user                          │                             
 !      │ Copyleft licensed packages found               │    851 packages             
 !      │ Fixable critical or high vulnerabilities found │   84C   853H     0M     0L  
 !      │ High-profile vulnerabilities found             │    0C     2H     0M     3L  
 ✓      │ No outdated base images                        │                             
 ✓      │ No unapproved base images                      │    0 deviations             
 ✓      │ Supply chain attestations                      │    0 deviations             

What's next:
    View policy violations → docker scout policy catalog-service --org ajeetraina777
    View vulnerabilities → docker scout cves catalog-service
    View base image update recommendations → docker scout recommendations catalog-service
    Compare with the latest in the registry → docker scout compare --to-latest catalog-service --org ajeetraina777
```

</details>

### 9. Surface the Problem

```bash
docker scout policy catalog-service --org ajeetraina777
```

<details><summary>Output</summary>

```text
 CVE-2026-48815  │    HIGH    │ pkg:npm/sigstore@2.3.1                                                                                                            │ 4.1.1                         
 CVE-2026-140240 │    HIGH    │ pkg:npm/tar@6.2.1                                                                                                                 │ 8.0.2                         
 CVE-2026-140234 │    HIGH    │ pkg:npm/tar@6.2.1                                                                                                                 │ 8.0.0                         
 CVE-2026-140231 │    HIGH    │ pkg:npm/tar@6.2.1                                                                                                                 │ 8.0.0                         
 CVE-2026-140236 │    HIGH    │ pkg:npm/tar@6.2.1                                                                                                                 │ 8.0.0                         
 CVE-2026-140238 │    HIGH    │ pkg:npm/tar@6.2.1                                                                                                                 │ 8.0.0                         
 CVE-2026-140239 │    HIGH    │ pkg:npm/tar@6.2.1                                                                                                                 │ 8.0.0                         
 CVE-2026-140244 │    HIGH    │ pkg:npm/tar@6.2.1                                                                                                                 │ 8.0.0                         
 CVE-2026-140246 │    HIGH    │ pkg:npm/tar@6.2.1                                                                                                                 │ 8.0.0                         
 CVE-2026-140118 │    HIGH    │ pkg:npm/tar@6.2.1                                                                                                                 │ 8.0.0                         
 CVE-2026-140119 │    HIGH    │ pkg:npm/tar@6.2.1                                                                                                                 │ 8.0.0                         
 CVE-2026-140229 │    HIGH    │ pkg:npm/tar@6.2.1                                                                                                                 │ 8.0.0                         
 CVE-2026-140230 │    HIGH    │ pkg:npm/tar@6.2.1                                                                                                                 │ 8.0.0                         
 CVE-2026-140247 │    HIGH    │ pkg:npm/tar@6.2.1                                                                                                                 │ 8.0.0                         
 CVE-2026-26960  │    HIGH    │ pkg:npm/tar@6.2.1                                                                                                                 │ 7.5.8                         
 CVE-2026-24842  │    HIGH    │ pkg:npm/tar@6.2.1                                                                                                                 │ 7.5.7                         
 CVE-2026-23950  │    HIGH    │ pkg:npm/tar@6.2.1                                                                                                                 │ 7.5.4                         
 CVE-2026-23745  │    HIGH    │ pkg:npm/tar@6.2.1                                                                                                                 │ 7.5.3                         
 CVE-2026-73566  │    HIGH    │ pkg:npm/tar@6.2.1                                                                                                                 │ 7.5.21                        
 CVE-2026-59874  │    HIGH    │ pkg:npm/tar@6.2.1                                                                                                                 │ 7.5.18                        
 CVE-2026-31802  │    HIGH    │ pkg:npm/tar@6.2.1                                                                                                                 │ 7.5.11                        
 CVE-2026-29786  │    HIGH    │ pkg:npm/tar@6.2.1                                                                                                                 │ 7.5.10                        


## "No high-profile vulnerabilities" policy evaluation results
Checks for a curated list of well-known, high-impact CVEs.

  Vulnerability  │  Severity  │                                       Current package version                                       │    Fix version     
─────────────────┼────────────┼─────────────────────────────────────────────────────────────────────────────────────────────────────┼────────────────────
 CVE-2025-48384  │    HIGH    │ pkg:deb/debian/git-man@1%3A2.39.5-0%2Bdeb12u2?arch=all&distro=debian-12.11&upstream=git             │ 1:2.39.5-0+deb12u3 
 CVE-2025-48384  │    HIGH    │ pkg:deb/debian/git@1%3A2.39.5-0%2Bdeb12u2?arch=arm64&distro=debian-12.11                            │ 1:2.39.5-0+deb12u3 
 CVE-2026-111497 │    LOW     │ pkg:deb/debian/libbrotli-dev@1.0.9-2%2Bb6?arch=arm64&distro=debian-12.11&upstream=brotli%401.0.9-2  │ 1.0.9-2+deb12u1    
 CVE-2026-111497 │    LOW     │ pkg:deb/debian/libbrotli1@1.0.9-2%2Bb6?arch=arm64&distro=debian-12.11&upstream=brotli%401.0.9-2     │ 1.0.9-2+deb12u1    
 CVE-2026-123158 │    LOW     │ pkg:deb/debian/openssh-client@1%3A9.2p1-2%2Bdeb12u6?arch=arm64&distro=debian-12.11&upstream=openssh │                    


What's next:
    View vulnerabilities → docker scout cves catalog-service
    View base image update recommendations → docker scout recommendations catalog-service
    Compare with the latest in the registry → docker scout compare --to-latest catalog-service --org ajeetraina777
```

</details>

### 10. BP#1: Minimal Base Images

```bash
docker build -t catalog-service:slim --sbom=true --provenance=mode=max .
```

<details><summary>Output</summary>

```text
 => => exporting config sha256:f628c61c522a3bff6014042d4849cb308de5dd575e  0.0s
[+] Building 2.7s (13/14)                                        docker:default
 => CACHED [final 1/2] RUN npm ci --production --ignore-scripts && npm ca  0.0s
 => CACHED [final 2/2] COPY ./src ./src                                    0.0s
 => CACHED [linux/arm64] generating sbom using docker.io/docker/buildkit-  0.0s
 => exporting to image                                                     0.5s
 => => exporting layers                                                    0.0s
 => => exporting manifest sha256:320d1d9345ab69519910b0a6c06e542c6b0c9ad5  0.0s
 => => exporting config sha256:f628c61c522a3bff6014042d4849cb308de5dd575e  0.0s
 => => exporting attestation manifest sha256:4f39eb42be4d4cc1a3b8a73dd249  0.0s
[+] Building 2.7s (14/14) FINISHED                               docker:default
 => [internal] load build definition from Dockerfile                       0.0s
 => => transferring dockerfile: 1.41kB                                     0.0s
 => resolve image config for docker-image://docker.io/docker/buildkit-syf  1.0s
 => [internal] load metadata for docker.io/library/node:18                 0.8s
 => [internal] load .dockerignore                                          0.0s
 => => transferring context: 2B                                            0.0s
 => [base 1/4] FROM docker.io/library/node:18@sha256:c6ae79e38498325db671  0.0s
 => => resolve docker.io/library/node:18@sha256:c6ae79e38498325db67193d39  0.0s
 => [internal] load build context                                          0.0s
 => => transferring context: 363B                                          0.0s
 => docker-image://docker.io/docker/buildkit-syft-scanner:stable-1         0.3s
 => => resolve docker.io/docker/buildkit-syft-scanner:stable-1             0.3s
 => CACHED [base 2/4] WORKDIR /usr/local/app                               0.0s
 => CACHED [base 3/4] RUN useradd -m appuser && chown -R appuser /usr/loc  0.0s
 => CACHED [base 4/4] COPY --chown=appuser:appuser package.json package-l  0.0s
 => CACHED [final 1/2] RUN npm ci --production --ignore-scripts && npm ca  0.0s
 => CACHED [final 2/2] COPY ./src ./src                                    0.0s
 => CACHED [linux/arm64] generating sbom using docker.io/docker/buildkit-  0.0s
 => exporting to image                                                     0.5s
 => => exporting layers                                                    0.0s
 => => exporting manifest sha256:320d1d9345ab69519910b0a6c06e542c6b0c9ad5  0.0s
 => => exporting config sha256:f628c61c522a3bff6014042d4849cb308de5dd575e  0.0s
 => => exporting attestation manifest sha256:4f39eb42be4d4cc1a3b8a73dd249  0.0s
 => => exporting manifest list sha256:4b98fbd690202e106d3a08a97b22595a4e0  0.0s
 => => naming to docker.io/library/catalog-service:slim                    0.0s
 => => unpacking to docker.io/library/catalog-service:slim                 0.0s

 1 warning found (use docker --debug to expand):
 - LegacyKeyValueFormat: "ENV key=value" should be used instead of legacy "ENV key value" format (line 38)
```

</details>

### 11. BP#1: Minimal Base Images

```bash
docker images catalog-service
```

<details><summary>Output</summary>

```text
exit
IMAGE               
catalog-service:dev 
catalog-service:latest
                    
catalog-service:prod
catalog-service:slim
```

</details>

### 12. BP#1: Minimal Base Images

```bash
docker scout quickview catalog-service:slim --org ajeetraina777
```

<details><summary>Output</summary>

```text
exit
    ...Storing image for indexing
    ✓ Image stored for indexing
    ✓ SBOM obtained from attestation, 803 packages found
    ✓ Provenance obtained from attestation
    ...Pulling
    ✓ Pulled
    ...Evaluating policies
    ✓ Policy evaluation completed

 Target             │  catalog-service:slim  │   92C   1065H   3018M   1723L   329?  
   digest           │  320d1d9345ab          │                                       
 Base image         │  node:18               │   24C   302H   420M   345L    36?     
 Updated base image │  node:26-slim          │    2C    23H    11M    27L            
                    │                        │   -22   -279   -409   -318    -36     

Policy status  FAILED  (4/7 policies met)
Health score  D  (50%)

 Status │                     Policy                     │           Results           
────────┼────────────────────────────────────────────────┼─────────────────────────────
 ✓      │ Default non-root user                          │                             
 !      │ Copyleft licensed packages found               │    851 packages             
 !      │ Fixable critical or high vulnerabilities found │   84C   853H     0M     0L  
 !      │ High-profile vulnerabilities found             │    0C     2H     0M     3L  
 ✓      │ No outdated base images                        │                             
 ✓      │ No unapproved base images                      │    0 deviations             
 ✓      │ Supply chain attestations                      │    0 deviations             

What's next:
    View policy violations → docker scout policy catalog-service:slim --org ajeetraina777
    View vulnerabilities → docker scout cves catalog-service:slim
    View base image update recommendations → docker scout recommendations catalog-service:slim
    Compare with the latest in the registry → docker scout compare --to-latest catalog-service:slim --org ajeetraina777
```

</details>

### 13. BP#2: Multi-Stage Builds

```bash
docker build -t catalog-service:dev --target dev .
```

<details><summary>Output</summary>

```text
 => [internal] load build definition from Dockerfile                       0.0s
 => => transferring dockerfile: 1.41kB                                     0.0s
 => [internal] load metadata for docker.io/library/node:18                 0.5s
[+] Building 0.6s (1/2)                                          docker:default
 => [internal] load build definition from Dockerfile                       0.0s
 => => transferring dockerfile: 1.41kB                                     0.0s
 => [internal] load metadata for docker.io/library/node:18                 0.6s
[+] Building 0.8s (1/2)                                          docker:default
 => [internal] load build definition from Dockerfile                       0.0s
 => => transferring dockerfile: 1.41kB                                     0.0s
 => [internal] load metadata for docker.io/library/node:18                 0.8s
[+] Building 0.8s (2/2)                                          docker:default
 => [internal] load build definition from Dockerfile                       0.0s
 => => transferring dockerfile: 1.41kB                                     0.0s
 => [internal] load metadata for docker.io/library/node:18                 0.8s
[+] Building 0.9s (10/10) FINISHED                               docker:default
 => [internal] load build definition from Dockerfile                       0.0s
 => => transferring dockerfile: 1.41kB                                     0.0s
 => [internal] load metadata for docker.io/library/node:18                 0.8s
 => [internal] load .dockerignore                                          0.0s
 => => transferring context: 2B                                            0.0s
 => [base 1/4] FROM docker.io/library/node:18@sha256:c6ae79e38498325db671  0.0s
 => => resolve docker.io/library/node:18@sha256:c6ae79e38498325db67193d39  0.0s
 => [internal] load build context                                          0.0s
 => => transferring context: 72B                                           0.0s
 => CACHED [base 2/4] WORKDIR /usr/local/app                               0.0s
 => CACHED [base 3/4] RUN useradd -m appuser && chown -R appuser /usr/loc  0.0s
 => CACHED [base 4/4] COPY --chown=appuser:appuser package.json package-l  0.0s
 => CACHED [dev 1/1] RUN npm install                                       0.0s
 => exporting to image                                                     0.0s
 => => exporting layers                                                    0.0s
 => => exporting manifest sha256:1959ec064bb5d3edec28cdd7dfb2043511fc59bd  0.0s
 => => exporting config sha256:1fe633e71d048b04a5c50c470fb1e18c9999381adf  0.0s
 => => exporting attestation manifest sha256:e3d5f5c4aac2841866af53937240  0.0s
 => => exporting manifest list sha256:9737926b1145b476ba9b8bf210f78e90b29  0.0s
 => => naming to docker.io/library/catalog-service:dev                     0.0s
 => => unpacking to docker.io/library/catalog-service:dev                  0.0s

 1 warning found (use docker --debug to expand):
 - LegacyKeyValueFormat: "ENV key=value" should be used instead of legacy "ENV key value" format (line 26)
```

</details>

### 14. BP#2: Multi-Stage Builds

```bash
docker build -t catalog-service:prod --target final .
```

<details><summary>Output</summary>

```text
exit
[+] Building 0.0s (0/1)                                          docker:default
[+] Building 0.2s (1/2)                                          docker:default
 => [internal] load build definition from Dockerfile                       0.0s
 => => transferring dockerfile: 1.41kB                                     0.0s
 => [internal] load metadata for docker.io/library/node:18                 0.2s
[+] Building 0.3s (1/2)                                          docker:default
 => [internal] load build definition from Dockerfile                       0.0s
 => => transferring dockerfile: 1.41kB                                     0.0s
 => [internal] load metadata for docker.io/library/node:18                 0.3s
[+] Building 0.3s (2/2)                                          docker:default
 => [internal] load build definition from Dockerfile                       0.0s
 => => transferring dockerfile: 1.41kB                                     0.0s
 => [internal] load metadata for docker.io/library/node:18                 0.3s
[+] Building 0.4s (11/11) FINISHED                               docker:default
 => [internal] load build definition from Dockerfile                       0.0s
 => => transferring dockerfile: 1.41kB                                     0.0s
 => [internal] load metadata for docker.io/library/node:18                 0.3s
 => [internal] load .dockerignore                                          0.0s
 => => transferring context: 2B                                            0.0s
 => [base 1/4] FROM docker.io/library/node:18@sha256:c6ae79e38498325db671  0.0s
 => => resolve docker.io/library/node:18@sha256:c6ae79e38498325db67193d39  0.0s
 => [internal] load build context                                          0.0s
 => => transferring context: 7.26kB                                        0.0s
 => CACHED [base 2/4] WORKDIR /usr/local/app                               0.0s
 => CACHED [base 3/4] RUN useradd -m appuser && chown -R appuser /usr/loc  0.0s
 => CACHED [base 4/4] COPY --chown=appuser:appuser package.json package-l  0.0s
 => CACHED [final 1/2] RUN npm ci --production --ignore-scripts && npm ca  0.0s
 => CACHED [final 2/2] COPY ./src ./src                                    0.0s
 => exporting to image                                                     0.0s
 => => exporting layers                                                    0.0s
 => => exporting manifest sha256:320d1d9345ab69519910b0a6c06e542c6b0c9ad5  0.0s
 => => exporting config sha256:f628c61c522a3bff6014042d4849cb308de5dd575e  0.0s
 => => exporting attestation manifest sha256:c022573596209192f5f1e6dae6d1  0.0s
 => => exporting manifest list sha256:88b7c156489e3e0e0182288a3f6acd9eba7  0.0s
 => => naming to docker.io/library/catalog-service:prod                    0.0s
 => => unpacking to docker.io/library/catalog-service:prod                 0.0s

 1 warning found (use docker --debug to expand):
 - LegacyKeyValueFormat: "ENV key=value" should be used instead of legacy "ENV key value" format (line 38)
```

</details>

### 15. BP#2: Multi-Stage Builds

```bash
docker images catalog-service
```

<details><summary>Output</summary>

```text
exit
IMAGE               
catalog-service:dev 
catalog-service:latest
                    
catalog-service:prod
catalog-service:slim
```

</details>

### 16. BP#2: Multi-Stage Builds

```bash
docker scout cves catalog-service:prod --only-severity critical,high --org ajeetraina777
```

<details><summary>Output</summary>

```text
    ✗ HIGH CVE-2026-9496 — GitHub [Inefficient Regular Expression Complexity]
      Advisory: GHSA-w4pp-8pjf-rmxw
      https://scout.docker.com/v/CVE-2026-9496?s=github&n=pacote&t=npm&vr=%3E%3D11.2.7%2C%3C21.5.1
      Affected range : >=11.2.7                                                            
                     : <21.5.1                                                             
      Fixed version  : 21.5.1                                                              
      CVSS Score     : 7.7                                                                 
      CVSS Vector    : CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N/E:P 
    

   0C     1H     0M     0L  djvulibre 3.5.28-2
pkg:deb/debian/djvulibre@3.5.28-2?os_distro=bookworm&os_name=debian&os_version=12

    ✗ HIGH CVE-2025-53367 — Debian
      Advisory: CVE-2025-53367
      https://scout.docker.com/v/CVE-2025-53367?s=debian&n=djvulibre&ns=debian&t=deb&osn=debian&osv=12&vr=%3C3.5.28-2.1%7Edeb12u1
      Affected range : <3.5.28-2.1~deb12u1 
      Fixed version  : 3.5.28-2.1~deb12u1  
    

   0C     1H     0M     0L  nghttp2 1.52.0-1+deb12u2
pkg:deb/debian/nghttp2@1.52.0-1%2Bdeb12u2?os_distro=bookworm&os_name=debian&os_version=12

    ✗ HIGH CVE-2026-27135 — Debian
      Advisory: CVE-2026-27135
      https://scout.docker.com/v/CVE-2026-27135?s=debian&n=nghttp2&ns=debian&t=deb&osn=debian&osv=12&vr=%3C1.52.0-1%2Bdeb12u3
      Affected range : <1.52.0-1+deb12u3 
      Fixed version  : 1.52.0-1+deb12u3  
    


333 vulnerabilities found in 55 packages
  CRITICAL  25  
  HIGH      308 
  MEDIUM    0   
  LOW       0   


What's next:
    View base image update recommendations → docker scout recommendations catalog-service:prod
```

</details>

### 17. BP#3: Non-Root User

```bash
docker run --rm --user 1000:1000 catalog-service:slim \
    node -e "console.log(process.getuid())"
```

<details><summary>Output</summary>

```text
exit
1000
```

</details>

### 18. BP#3: Non-Root User

```bash
docker run --rm catalog-service:slim whoami
```

<details><summary>Output</summary>

```text
exit
appuser
```

</details>

### 19. BP#3: Non-Root User

```bash
docker scout quickview catalog-service:slim --org ajeetraina777
```

<details><summary>Output</summary>

```text
exit
    ✓ SBOM of image already cached, 803 packages indexed
    ...Evaluating policies
    ✓ Policy evaluation completed

 Target             │  catalog-service:slim  │   92C   1065H   3018M   1723L   329?  
   digest           │  320d1d9345ab          │                                       
 Base image         │  node:18               │   24C   302H   420M   345L    36?     
 Updated base image │  node:26-slim          │    2C    23H    11M    27L            
                    │                        │   -22   -279   -409   -318    -36     

Policy status  FAILED  (4/7 policies met)
Health score  D  (50%)

 Status │                     Policy                     │           Results           
────────┼────────────────────────────────────────────────┼─────────────────────────────
 ✓      │ Default non-root user                          │                             
 !      │ Copyleft licensed packages found               │    851 packages             
 !      │ Fixable critical or high vulnerabilities found │   84C   853H     0M     0L  
 !      │ High-profile vulnerabilities found             │    0C     2H     0M     3L  
 ✓      │ No outdated base images                        │                             
 ✓      │ No unapproved base images                      │    0 deviations             
 ✓      │ Supply chain attestations                      │    0 deviations             

What's next:
    View policy violations → docker scout policy catalog-service:slim --org ajeetraina777
    View vulnerabilities → docker scout cves catalog-service:slim
    View base image update recommendations → docker scout recommendations catalog-service:slim
    Compare with the latest in the registry → docker scout compare --to-latest catalog-service:slim --org ajeetraina777
```

</details>

### 20. BP#4: Read-Only + Drop Capabilities

```bash
docker rm -f catalog-hardened catalog-hardened-tmpfs 2>/dev/null
```

<details><summary>Output</summary>

```text
exit
```

</details>

### 21. BP#4: Read-Only + Drop Capabilities

```bash
docker run \
    -d \
    -p 3100:3000 \
    --read-only \
    --cap-drop=ALL \
    --user=65532 \
    --name catalog-hardened \
    catalog-service:slim
```

<details><summary>Output</summary>

```text
exit
47a82cc1932d2fd4f4f1f73818ba97d051e61da06609d39b6e48e56961417797
```

</details>

### 22. BP#4: Read-Only + Drop Capabilities

```bash
docker ps --filter name=catalog-hardened
```

<details><summary>Output</summary>

```text
exit
CONTAINER ID   IMAGE                  COMMAND                  CREATED         STATUS         PORTS                                         NAMES
47a82cc1932d   catalog-service:slim   "docker-entrypoint.s…"   2 seconds ago   Up 2 seconds   0.0.0.0:3100->3000/tcp, [::]:3100->3000/tcp   catalog-hardened
```

</details>

### 23. BP#4: Read-Only + Drop Capabilities

```bash
curl http://localhost:3100
```

<details><summary>Output</summary>

```text
exit
Hello World!!!
```

</details>

### 24. BP#4: Read-Only + Drop Capabilities

```bash
docker exec catalog-hardened sh -c "echo test > /tmp/test.txt"
```

<details><summary>Output</summary>

```text
exit
sh: 1: cannot create /tmp/test.txt: Read-only file system
```

</details>

### 25. BP#4: Read-Only + Drop Capabilities

```bash
docker inspect catalog-hardened \
    --format 'ReadonlyRootfs={{.HostConfig.ReadonlyRootfs}} CapDrop={{.HostConfig.CapDrop}}'
```

<details><summary>Output</summary>

```text
exit
ReadonlyRootfs=true CapDrop=[ALL]
```

</details>

### 26. BP#4: Read-Only + Drop Capabilities

```bash
docker run \
    -d \
    -p 3101:3000 \
    --read-only \
    --tmpfs /tmp:noexec,nosuid,size=64m \
    --cap-drop=ALL \
    --user=65532 \
    --name catalog-hardened-tmpfs \
    catalog-service:slim
```

<details><summary>Output</summary>

```text
exit
b8f13a9b6004d4c5882e0aeb6ac28cf3c6cea2d535aed9f0e75027d484a75abd
```

</details>

### 27. BP#4: Read-Only + Drop Capabilities

```bash
docker exec catalog-hardened-tmpfs sh -c "echo test > /tmp/test.txt && cat /tmp/test.txt"
```

<details><summary>Output</summary>

```text
exit
test
```

</details>

### 28. BP#4: Read-Only + Drop Capabilities

```bash
docker rm -f catalog-hardened catalog-hardened-tmpfs
```

<details><summary>Output</summary>

```text
exit
catalog-hardened
catalog-hardened-tmpfs
```

</details>

### 29. BP#6, #7, #8: Secrets and Limiting Tools

```bash
docker history catalog-service:slim
```

<details><summary>Output</summary>

```text
exit
IMAGE          CREATED             CREATED BY                                      SIZE      COMMENT
4b98fbd69020   About an hour ago   CMD ["node" "src/index.js"]                     0B        buildkit.dockerfile.v0
<missing>      About an hour ago   EXPOSE [3000/tcp]                               0B        buildkit.dockerfile.v0
<missing>      About an hour ago   COPY ./src ./src # buildkit                     45.1kB    buildkit.dockerfile.v0
<missing>      About an hour ago   RUN /bin/sh -c npm ci --production --ignore-…   34.9MB    buildkit.dockerfile.v0
<missing>      About an hour ago   ENV NODE_ENV=production                         0B        buildkit.dockerfile.v0
<missing>      About an hour ago   COPY --chown=appuser:appuser package.json pa…   356kB     buildkit.dockerfile.v0
<missing>      About an hour ago   USER appuser                                    0B        buildkit.dockerfile.v0
<missing>      About an hour ago   RUN /bin/sh -c useradd -m appuser && chown -…   90.1kB    buildkit.dockerfile.v0
<missing>      About an hour ago   WORKDIR /usr/local/app                          16.4kB    buildkit.dockerfile.v0
<missing>      21 months ago       CMD ["node"]                                    0B        buildkit.dockerfile.v0
<missing>      21 months ago       ENTRYPOINT ["docker-entrypoint.sh"]             0B        buildkit.dockerfile.v0
<missing>      21 months ago       COPY docker-entrypoint.sh /usr/local/bin/ # …   20.5kB    buildkit.dockerfile.v0
<missing>      21 months ago       RUN /bin/sh -c set -ex   && export GNUPGHOME…   5.41MB    buildkit.dockerfile.v0
<missing>      21 months ago       ENV YARN_VERSION=1.22.22                        0B        buildkit.dockerfile.v0
<missing>      21 months ago       RUN /bin/sh -c ARCH= && dpkgArch="$(dpkg --p…   168MB     buildkit.dockerfile.v0
<missing>      21 months ago       ENV NODE_VERSION=18.20.8                        0B        buildkit.dockerfile.v0
<missing>      21 months ago       RUN /bin/sh -c groupadd --gid 1000 node   &&…   69.6kB    buildkit.dockerfile.v0
<missing>      2 years ago         RUN /bin/sh -c set -ex;  apt-get update;  ap…   591MB     buildkit.dockerfile.v0
<missing>      2 years ago         RUN /bin/sh -c set -eux;  apt-get update;  a…   200MB     buildkit.dockerfile.v0
<missing>      3 years ago         RUN /bin/sh -c set -eux;  apt-get update;  a…   52.3MB    buildkit.dockerfile.v0
<missing>      3 years ago         # debian.sh --arch 'arm64' out/ 'bookworm' '…   155MB     debuerreotype 0.15
```

</details>

### 30. BP#6, #7, #8: Secrets and Limiting Tools

```bash
docker run --rm catalog-service:slim which npm   || echo "npm not found - good"
```

<details><summary>Output</summary>

```text
exit
/usr/local/bin/npm
```

</details>

### 31. BP#6, #7, #8: Secrets and Limiting Tools

```bash
docker run --rm catalog-service:slim which yarn  || echo "yarn not found - good"
```

<details><summary>Output</summary>

```text
exit
/usr/local/bin/yarn
```

</details>

### 32. BP#6, #7, #8: Secrets and Limiting Tools

```bash
docker run --rm catalog-service:slim which git   || echo "git not found - good"
```

<details><summary>Output</summary>

```text
exit
/usr/bin/git
```

</details>

### 33. BP#6, #7, #8: Secrets and Limiting Tools

```bash
docker run --rm catalog-service:slim which curl    || echo "curl not found - good"
```

<details><summary>Output</summary>

```text
exit
/usr/bin/curl
```

</details>

### 34. BP#6, #7, #8: Secrets and Limiting Tools

```bash
docker run --rm catalog-service:slim which wget    || echo "wget not found - good"
```

<details><summary>Output</summary>

```text
exit
/usr/bin/wget
```

</details>

### 35. BP#6, #7, #8: Secrets and Limiting Tools

```bash
docker run --rm catalog-service:slim which apt-get || echo "apt-get not found - good"
```

<details><summary>Output</summary>

```text
exit
/usr/bin/apt-get
```

</details>

### 36. BP#6, #7, #8: Secrets and Limiting Tools

```bash
docker run --rm catalog-service:slim which sudo    || echo "sudo not found - good"
```

<details><summary>Output</summary>

```text
exit
sudo not found - good
```

</details>

### 37. BP#6, #7, #8: Secrets and Limiting Tools

```bash
docker scout cves catalog-service:slim --format only-packages --org ajeetraina777
```

<details><summary>Output</summary>

```text
 type-is                                   │ 1.6.18                         │ npm     │    0C     0H     0M     0L         
 typedarray                                │ 0.0.6                          │ npm     │    0C     0H     0M     0L         
 tzdata                                    │ 2025b-0+deb12u1                │ deb     │    0C     0H     0M     0L         
 ucf                                       │ 3.0043+nmu1+deb12u1            │ deb     │    0C     0H     0M     0L         
 unique-filename                           │ 3.0.0                          │ npm     │    0C     0H     0M     0L         
 unique-slug                               │ 4.0.0                          │ npm     │    0C     0H     0M     0L         
 unpipe                                    │ 1.0.0                          │ npm     │    0C     0H     0M     0L         
 unzip                                     │ 6.0-28                         │ deb     │    0C     0H     0M     1L         
 usr-is-merged                             │ 37~deb12u1                     │ deb     │    0C     0H     0M     0L         
 util-deprecate                            │ 1.0.2                          │ npm     │    0C     0H     0M     0L         
 util-linux                                │ 2.38.1-5+deb12u3               │ deb     │    0C     2H     2M     2L         
 util-linux-extra                          │ 2.38.1-5+deb12u3               │ deb     │    0C     2H     2M     2L         
 utils-merge                               │ 1.0.1                          │ npm     │    0C     0H     0M     0L         
 uuid-dev                                  │ 2.38.1-5+deb12u3               │ deb     │    0C     2H     2M     2L         
 validate-npm-package-license              │ 3.0.4                          │ npm     │    0C     0H     0M     0L         
 validate-npm-package-name                 │ 5.0.1                          │ npm     │    0C     0H     0M     0L         
 vary                                      │ 1.1.2                          │ npm     │    0C     0H     0M     0L         
 walk-up-path                              │ 3.0.1                          │ npm     │    0C     0H     0M     0L         
 webidl-conversions                        │ 3.0.1                          │ npm     │    0C     0H     0M     0L         
 wget                                      │ 1.21.3-1+deb12u1               │ deb     │    0C     0H     0M     1L         
 whatwg-url                                │ 5.0.0                          │ npm     │    0C     0H     0M     0L         
 which                                     │ 2.0.2                          │ npm     │    0C     0H     0M     0L         
 which                                     │ 4.0.0                          │ npm     │    0C     0H     0M     0L         
 wrap-ansi                                 │ 8.1.0                          │ npm     │    0C     0H     0M     0L         
 wrap-ansi                                 │ 7.0.0                          │ npm     │    0C     0H     0M     0L         
 write-file-atomic                         │ 5.0.1                          │ npm     │    0C     0H     0M     0L         
 x11-common                                │ 1:7.7+23                       │ deb     │    0C     0H     0M     0L         
 x11proto-core-dev                         │ 2022.1-1                       │ deb     │    0C     0H     0M     0L         
 x11proto-dev                              │ 2022.1-1                       │ deb     │    0C     0H     0M     0L         
 xorg-sgml-doctools                        │ 1:1.11-1.1                     │ deb     │    0C     0H     0M     0L         
 xtend                                     │ 4.0.2                          │ npm     │    0C     0H     0M     0L         
 xtrans-dev                                │ 1.4.0-1                        │ deb     │    0C     0H     0M     0L         
 xz-utils                                  │ 5.4.1-1                        │ deb     │    0C     0H     0M     1L         
 yallist                                   │ 4.0.0                          │ npm     │    0C     0H     0M     0L         
 yarn                                      │ 1.22.22                        │ npm     │    0C     0H     0M     0L         
 zlib1g                                    │ 1:1.2.13.dfsg-1                │ deb     │    0C     2H     0M     1L         
 zlib1g-dev                                │ 1:1.2.13.dfsg-1                │ deb     │    0C     2H     0M     1L         

What's next:
    View base image update recommendations → docker scout recommendations catalog-service:slim
```

</details>

