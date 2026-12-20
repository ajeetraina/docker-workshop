# Add tools and runtimes

> ⏱️ ~20 min · Put a real language runtime — Go — in the box, and see the three
> phases where a kit gets to act.

A tool kit isn't just "copy a binary in". A good runtime kit installs the
toolchain, prepares per-project state (download modules), sets sensible defaults,
and tells the agent how to use it — each at the **right phase**:

```mermaid
flowchart LR
  A["🏗️ Image build<br/>Dockerfile installs<br/>the Go toolchain"] --> B["🧰 Sandbox creation<br/>install hooks run once<br/>(go mod download)"]
  B --> C["🤖 Runtime<br/>agent starts<br/>install-phase network closes"]
```

The split matters for security: a kit can open a host **only during install** and
close it before the agent runs.

## The kit: `go-toolchain`

The descriptor declares an `install`/`runtime` network split, a `lifecycle`
install hook, and pins what it provides:

```bash no-run-button
cat go-toolchain/go-toolchain.yaml
```

Its Dockerfile is multi-stage and **verifies the version it claims** — the build
fails if the downloaded `go` doesn't report the pinned version:

```bash no-run-button
cat go-toolchain/go-toolchain.dockerfile
```

`provides: ["go@1.27.1"]` pins the claim in the descriptor, so two kits can't
silently install conflicting Go versions.

## 1. Build the Go toolchain kit

```bash no-run-button
docker buildx build -f go-toolchain/go-toolchain.yaml go-toolchain/
```

## 2. Run a sandbox that has Go

```bash no-run-button
sbx run sbx/shell:1.1.0 --name hello-go --kit ./go-toolchain
```

Watch the phases in the output: the install hook (*Download the workspace's Go
modules*) runs once — a no-op here, there's no `go.mod` — then you land in a
shell. Check the toolchain and its defaults:

```bash no-run-button sandbox=hello-go
go version
go env GOTOOLCHAIN GOPROXY
```

`GOTOOLCHAIN=local` and a proxy-only `GOPROXY` mean the agent can't be tricked
into fetching a different toolchain or a module off some random Git host.

Every kit composed into the box leaves its sources under `/usr/share/sandbox/kit/` —
here the `shell` workload and your `go-toolchain` mixin:

```bash no-run-button sandbox=hello-go
ls /usr/share/sandbox/kit/
```

Type `exit` to leave the sandbox.

----

**The box now has a runtime.** Next: give the agent reusable *skills* — your
team's know-how, packaged. →
