<!-- Generated from labspaces/sbx/docker-sandboxes-101/labspace/07-upstream-proxy.md by simspace/generator/generate.ts. Edit the lesson, not this file. -->

# Network proxy: how it goes out

![The host proxy applies your policy, adds the real key, then goes direct or through your company proxy](/lab8/slides/images/slide-23.webp)

**Policy decides what can go out. The proxy decides how it gets there.**

The last lesson followed a request into the proxy on your host: it checks your
policy and adds your real key. This one follows it *out*. From the host proxy,
allowed traffic goes either **directly** to the site or through an **upstream
proxy**, such as your company's proxy.

```text no-run-button
                                       ┌──▶ Direct          (no company proxy)
  agent in      ──▶   host proxy   ────┤
  claude-project      policy + key     └──▶ Upstream proxy  (company proxy, then the site)
```

- **Default:** `sbx` follows your OS proxy settings (or `HTTP(S)_PROXY` if set).
  With no proxy configured, traffic goes direct.
- **API keys:** stay on your host. The upstream proxy is outside the box too.
- **Upstream proxy settings:** still experimental and may change.

## 1. Where does your sandbox traffic go today?

```bash
sbx settings ls | grep -E '^(KEY|proxy|no_proxy)'
```

An empty `proxy` means **automatic**: `HTTP_PROXY`/`HTTPS_PROXY` if set,
otherwise your OS proxy, otherwise direct. `proxy` covers sandbox traffic *and*
`sbx`'s own traffic (sign-in, image pulls). `proxy.sandbox` overrides it for
sandbox traffic only.

## 2. Start a stand-in company proxy

You probably don't have a company proxy handy, so run a tiny one on your host.
It forwards traffic and prints one line per request it sees:

```bash
nohup python3 ../tools/upstream-proxy.py 3128 > /tmp/upstream-proxy.log 2>&1 &
echo $! > /tmp/upstream-proxy.pid
sleep 1; cat /tmp/upstream-proxy.log
```

You should see `upstream proxy listening on 127.0.0.1:3128`. (If port 3128 is
taken, pick another port here and below.)

## 3. Send sandbox traffic through it

At work this would be `sbx settings set proxy http://proxy.corp:3128`. Here, set
it for **sandbox traffic only**, so `sbx` sign-in and image pulls stay as they are:

```bash
sbx settings set proxy.sandbox http://127.0.0.1:3128
```

Note the warning: **new** sandboxes use the setting right away; existing ones
keep their proxy until `sbx daemon restart`. Instead of restarting (which would
disturb your running agent), start a fresh box, a plain shell with no agent:

```bash
sbx run shell -d --name proxy-demo
```

## 4. Watch what goes out

Call an allowed host from the new box:

```bash
sbx exec proxy-demo curl -sS -o /dev/null -w '%{http_code}\n' https://api.anthropic.com/
```

Any HTTP status means it got there (`404` here, since `/` isn't an API path). It
went through your upstream proxy:

```bash
cat /tmp/upstream-proxy.log
```

```text no-run-button
18:00:28 CONNECT api.anthropic.com:443
```

Now a host the policy doesn't allow:

```bash
sbx exec proxy-demo curl -sS -o /dev/null -w '%{http_code}\n' https://example.org/
```

**`403`**, and check the log again: **no** `example.org` line.

```bash
cat /tmp/upstream-proxy.log
```

The host proxy refused it before it went anywhere. Policy decides *what*; only
allowed traffic ever reaches the upstream proxy. The policy log shows both sides:

```bash
sbx policy log proxy-demo
```

## 5. Existing sandboxes keep their proxy

`claude-project` was created before you changed the setting. Its allowed traffic
still goes out the old way:

```bash
sbx exec claude-project curl -sS -o /dev/null -w '%{http_code}\n' https://pypi.org/
grep -c pypi.org /tmp/upstream-proxy.log || true
```

`200`, and `0` matching lines in the log. To move existing sandboxes onto a new
proxy, run `sbx daemon restart`.

## 6. What the upstream proxy can see

Look at the log line again: `CONNECT api.anthropic.com:443`. That's all your
company proxy learns: a host name and a port. The request itself, including the
API key the host proxy added, travels inside an encrypted TLS tunnel. And the
agent never had the key in the first place.

## Using a real company proxy

```bash
sbx settings set proxy http://user:pass@proxy.corp:3128   # auth goes in the URL
sbx settings set no_proxy "*.internal.corp,10.0.0.0/8"    # skip the proxy for these
sbx daemon restart                                         # apply to existing sandboxes and sbx itself
```

`proxy` also accepts `socks5://…`, a PAC file (`pac+https://…`), `system`, or
`direct`. `no_proxy` only skips the upstream proxy; it never grants access, so
policy still applies. If your company proxy inspects TLS, sandboxes also need its
root CA. See [Upstream proxy](https://docs.docker.com/sandboxes-cli/configuration/upstream-proxy/).

## Put it back

```bash
sbx settings unset proxy.sandbox
sbx rm --force proxy-demo
kill "$(cat /tmp/upstream-proxy.pid)"
```

----

Policy decides what goes out, the proxy decides the route, and your keys never
enter the box. Next: capture your setup in a file anyone can run. →
