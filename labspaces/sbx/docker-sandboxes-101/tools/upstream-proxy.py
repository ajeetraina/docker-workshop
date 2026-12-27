#!/usr/bin/env python3
"""A tiny logging HTTP proxy that stands in for a company proxy in the lab.

It forwards HTTPS (CONNECT) and plain HTTP requests and prints one line per
request, so you can see which destinations reach the upstream proxy. HTTPS stays
encrypted end to end: the proxy only ever sees the host name and port.

Usage: python3 tools/upstream-proxy.py [PORT]   (default 3128, listens on 127.0.0.1)
"""
import select
import socket
import sys
import threading
import time
from urllib.parse import urlsplit

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 3128


def log(msg):
    print(time.strftime("%H:%M:%S"), msg, flush=True)


def pipe(a, b):
    socks = [a, b]
    try:
        while True:
            ready, _, _ = select.select(socks, [], [], 60)
            if not ready:
                return
            for s in ready:
                data = s.recv(65536)
                if not data:
                    return
                (b if s is a else a).sendall(data)
    except OSError:
        return


def handle(client):
    try:
        head = b""
        while b"\r\n\r\n" not in head:
            chunk = client.recv(65536)
            if not chunk:
                return
            head += chunk
        line = head.split(b"\r\n", 1)[0].decode("latin-1")
        method, target, _ = line.split(" ", 2)
        if method == "CONNECT":
            host, port = target.rsplit(":", 1)
            log(f"CONNECT {target}")
            upstream = socket.create_connection((host, int(port)), timeout=15)
            client.sendall(b"HTTP/1.1 200 Connection established\r\n\r\n")
            rest = head.split(b"\r\n\r\n", 1)[1]
            if rest:
                upstream.sendall(rest)
        else:
            url = urlsplit(target)
            log(f"{method} {target}")
            upstream = socket.create_connection((url.hostname, url.port or 80), timeout=15)
            path = (url.path or "/") + (f"?{url.query}" if url.query else "")
            upstream.sendall(head.replace(target.encode(), path.encode(), 1))
        pipe(client, upstream)
        upstream.close()
    except Exception as e:  # keep the demo proxy running whatever a client sends
        log(f"error: {e}")
    finally:
        client.close()


def main():
    srv = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    srv.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    srv.bind(("127.0.0.1", PORT))
    srv.listen(64)
    log(f"upstream proxy listening on 127.0.0.1:{PORT}")
    while True:
        conn, _ = srv.accept()
        threading.Thread(target=handle, args=(conn,), daemon=True).start()


if __name__ == "__main__":
    main()
