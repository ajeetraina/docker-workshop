<!-- Generated from labspaces/sbx/docker-sandboxes-201/labspace/08-publish-and-share.md by simspace/generator/generate.ts. Edit the lesson, not this file. -->

# Publish and share your kits

![Build and push the kit, check it with kit-tck, then sign it](/lab8/slides/images/slide-53.webp)

> ⏱️ ~25 min · Slides: 201, step 20. A kit is just an OCI image. Push it, validate the published
> artifact, and sign it — then a whole team pulls it by name.

Because a kit is an ordinary image, you already know the tools: `docker buildx`
to build and push, a registry to host it, and tags to version it. The only new
pieces are a **conformance check** on the published artifact and **signing** so
consumers can trust it.

## 1. Log in to the registry

```bash
docker login
```

Set the Docker Hub namespace you can push to — **your username** (or an org):

```bash
export DOCKERHUB_USER=your-dockerhub-username
```

## 2. Build multi-platform and push

One command builds for both architectures and pushes the manifest list:

```bash
docker buildx build -f ./my-playwright/my-playwright.yaml --platform linux/amd64,linux/arm64 -t $DOCKERHUB_USER/my-playwright:1.0.0 --push ./my-playwright
```

> **Versioning rules:** bare versions (`1.0.0`, not `v1.0.0`), keep the YAML
> `version:` in sync, and never move an exact tag once published — consumers pin
> to it.

## 3. Validate the published kit

The build frontend validated the descriptor; **`kit-tck`** — the kit
conformance suite — validates what actually landed in the registry. Download it
for your platform from the
[sandbox-kit-spec releases](https://github.com/docker/sandbox-kit-spec/releases)
(on macOS with the GitHub CLI:
`gh release download -R docker/sandbox-kit-spec -p 'kit-tck_*_darwin_arm64.tar.gz' && tar -xzf kit-tck_*.tar.gz`), then:

```bash
./kit-tck validate $DOCKERHUB_USER/my-playwright:1.0.0
```

## 4. Sign it (and let consumers enforce the signature)

```bash
sbx kit sign $DOCKERHUB_USER/my-playwright:1.0.0
```

Signing is keyless by default: `sbx` opens a browser for an OIDC sign-in
(Sigstore Fulcio + Rekor), and the signing event is recorded in the **public**
transparency log. For a private kit, sign with a key instead and check it with
`sbx kit verify`:

```bash
sbx kit sign --key cosign.key --tlog-upload=false $DOCKERHUB_USER/my-playwright:1.0.0
sbx kit verify --key cosign.pub $DOCKERHUB_USER/my-playwright:1.0.0
```

A consumer then pins trust to your identity and requires signatures. **Don't run
this on your own machine** unless you mean it — `kit.requireSignature` makes `sbx`
refuse every kit not signed by a trusted signer:

```bash
# on the consumer's machine
sbx settings set kit.trustedSigners '[{"identity":"you@example.com","issuer":"https://github.com/login/oauth"}]'
sbx settings set kit.requireSignature true
```

## Ways to share, by stage

| Stage | How | Why |
|---|---|---|
| Early collaboration | **Git ref** (`--kit git+https://…#ref=…&dir=…`) | no registry needed; pin to a commit |
| Production | **Published image** (`org/name:1.0.0`) | signed, versioned, pinned by digest |
| A whole environment | **Kit set** (`kind: set`) + **`sbxenv.yaml`** | one reference pulls workload + mixins |

In CI, the pattern is: build + `kit-tck validate` on every pull request, and push
on a version tag (`v1.1.0` → image tags `1.1.0` and `1.1`).

----

**Your team can use your kit by name.** Keep it on Docker Hub, because 301 uses it. Next: the whole v3 file on
one page. →
