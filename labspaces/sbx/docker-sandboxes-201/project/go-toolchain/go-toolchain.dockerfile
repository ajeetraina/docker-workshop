# syntax=docker/dockerfile:1
FROM debian:trixie-slim AS build
ARG GO_VERSION=1.27.1
ARG TARGETARCH
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl \
 && rm -rf /var/lib/apt/lists/*
RUN set -eu; mkdir -p /out/usr/local; \
    curl -fsSL "https://go.dev/dl/go${GO_VERSION}.linux-${TARGETARCH}.tar.gz" \
      | tar -xz -C /out/usr/local; \
    /out/usr/local/go/bin/go version | grep -q "go${GO_VERSION} "   # fail build on a wrong pin

FROM scratch
COPY --from=build /out/ /
ENV PATH="/usr/local/go/bin:${PATH}" \
    GOTOOLCHAIN=local \
    GOPROXY=https://proxy.golang.org
