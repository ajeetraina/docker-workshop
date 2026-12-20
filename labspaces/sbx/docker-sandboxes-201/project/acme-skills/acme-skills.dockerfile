# syntax=docker/dockerfile:1
# Keep skill sources outside the agent's discovery directories: the runtime
# wires them into the agent's skills dir when the sandbox is created.
FROM scratch
COPY changelog-entry /usr/share/acme-skills/changelog-entry
