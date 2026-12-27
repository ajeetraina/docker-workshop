<!-- Generated from labspaces/sbx/docker-sandboxes-101/labspace/05-network-policy.md by simspace/generator/generate.ts. Edit the lesson, not this file. -->

# Control what your sandbox can reach

![A rule allows the destination or the call is blocked](/lab8/slides/images/slide-22.webp)

Every sandbox starts with a network policy: rules that decide which hosts the
agent can reach. You own the rules. The agent can't see or change them.

## Open a door, on purpose

Say your project talks to an internal service the Balanced policy doesn't know.
*You* allow it:

```bash
sbx policy allow network api.internal.example.com
```

**You** added that host — not the agent. The agent can now reach it but couldn't
have opened the door itself; it can't even see the allowlist. Check your rule is
there with the policy checker:

```bash
sbx policy check network api.internal.example.com
```

> ⚠️ Deny always beats allow. And `example.com` does **not** match
> `api.example.com` — wildcards (`*.example.com`) and the root are separate rules.
> Be explicit. Review what's allowed with `sbx policy ls` and what actually
> happened with `sbx policy log`.

This lab's host was only an example, so remove the rule again:

```bash
sbx policy rm network --resource api.internal.example.com --force
```

----

You changed what the box can reach, without touching the box itself. Next:
meet the proxy that applies these rules. →
