<!-- Generated from labspaces/sbx/docker-sandboxes-101/labspace/06-network-proxy.md by simspace/generator/generate.ts. Edit the lesson, not this file. -->

# See the network proxy at work

![The agent holds a placeholder and the host proxy swaps it for the real key](/lab8/slides/images/slide-25.webp)

The last lesson was about the **policy**: the rules that say what can go out. This
one is about the **proxy**: the program on your machine that all outbound TCP
traffic goes through. It applies your rules. It also swaps a placeholder for your
real key on the way out, so the agent never holds the key.

You can watch that happen with a fake key and [httpbin.org](https://httpbin.org), a
public test site that sends back whatever it receives.

```text no-run-button
  claude-project            proxy on your host              httpbin.org
  sends the placeholder ──▶ 1. checks your policy    ──▶   receives the
  demo-placeholder          2. swaps in the key            fake "real" key
```

> ⚠️ Never use a real key here. httpbin.org is a public site, and it sees the key.

## 1. Find the proxy from inside the box

```bash
sbx exec claude-project sh -c 'env | grep -i _proxy'
```

`HTTP_PROXY` and `HTTPS_PROXY` point to the proxy on your host. Traffic that ignores
these settings still goes through a proxy on your host, so it can't get around your
rules.

## 2. Give the proxy a fake key

Run this on your machine, not in the box. It says: when `claude-project` sends
`demo-placeholder` to `httpbin.org` in the `Authorization` header, replace it with
`my-fake-key-123`:

```bash
printf '%s' 'my-fake-key-123' | sbx secret set-custom --sandbox claude-project --host httpbin.org --placeholder demo-placeholder --header Authorization --value-stdin
```

`set-custom` is still experimental, so its options may change.

## 3. The policy still comes first

Having a key for a site doesn't open the door to it. Try the call:

```bash
sbx exec claude-project curl -sS -o /dev/null -w '%{http_code}\n' -H 'Authorization: Bearer demo-placeholder' https://httpbin.org/headers
```

**`403`**. No rule allows `httpbin.org` yet. Allow it for this one sandbox:

```bash
sbx policy allow network --sandbox claude-project httpbin.org
```

## 4. Watch the key change on the way out

Send the placeholder again, and this time read the answer:

```bash
sbx exec claude-project curl -sS -H 'Authorization: Bearer demo-placeholder' https://httpbin.org/headers
```

Look at the `Authorization` line. The box sent `demo-placeholder`, but httpbin.org
received `my-fake-key-123`. The proxy made the swap on your machine.

This site shows the key only because it repeats everything back. A normal API
doesn't do that, so the agent can use the key without seeing it.

## 5. Read the proxy's log

```bash
sbx policy log claude-project | grep -E 'PROXY|httpbin.org'
```

You should see the blocked call from step 3 and the allowed call from step 4.

> **Behind a company proxy?** That's a different proxy, called an *upstream proxy*.
> By default, `sbx` follows your computer's own proxy settings, so you often don't
> need to do anything. See
> [Configure an upstream proxy](https://docs.docker.com/sandboxes-cli/configuration/upstream-proxy/).

## Clean up this example

```bash
sbx secret rm --sandbox claude-project --placeholder demo-placeholder --force
sbx policy rm network --force --sandbox claude-project --resource httpbin.org
```

----

The policy decides **what** can go out. The proxy applies it and keeps your keys on
your side. Next: where allowed traffic goes after the proxy. →
