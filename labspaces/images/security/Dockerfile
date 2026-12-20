# Workspace for the Container Security / Scout / DHI Labspace: Docker's Labspace
# workspace (same version the Labspace runtime uses) plus the two scanners the
# DHI chapter runs (`grype ... --vex`, `trivy image --vex ...`).
FROM dockersamples/labspace-workspace-node:v0.34.0
USER root
RUN curl -sSfL https://get.anchore.io/grype | sh -s -- -b /usr/local/bin v0.124.0 \
 && curl -sSfL https://raw.githubusercontent.com/aquasecurity/trivy/main/contrib/install.sh | sh -s -- -b /usr/local/bin v0.77.0 \
 && grype version | head -3 && trivy --version
USER coder
