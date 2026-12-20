# syntax=docker/dockerfile:1
FROM scratch
COPY --chmod=0755 ./req-echo.sh /usr/local/bin/req-echo
