<!-- Generated from labspaces/sbx/docker-sandboxes-301/labspace/03-network-policy.md by simspace/generator/generate.ts. Edit the lesson, not this file. -->

# Deny beats allow

![The network policy checks deny first. staging.example.com is allowed and shop.example.com is denied](/lab8/slides/images/slide-65.webp)

> ⏱️ ~10 min · Slides: 301, step 9. Let the agent test your staging site, never the live
> shop.

You can tell the agent to stay away from the live shop. It may still open it by mistake. A
**deny** rule makes that impossible:

- **Instructions** are a suggestion. The agent can ignore them.
- **Rules** are checked by the network policy. The agent cannot change them.

```mermaid no-run-button
flowchart LR
  A["Agent<br/>opens a page in Chromium"] --> P{"Network policy<br/>checks deny first,<br/>then allow"}
  P -->|"allow"| S["staging.example.com"]
  P -.->|"deny"| X["shop.example.com<br/>blocked, even if a rule allows it"]
```

## 1. Allow a site

```bash
sbx --cloud policy allow network --sandbox web-demo example.com
```

```bash
sbx --cloud exec web-demo bash -lc "playwright screenshot https://example.com /tmp/page.png"
```

> A cloud sandbox can take a few minutes to pick up a new rule. If a result is not what you
> expect, wait a little and run the command again.

## 2. Deny the same site

```bash
sbx --cloud policy deny network --sandbox web-demo example.com
```

Try again. `|| true` is there because this command should fail:

```bash
sbx --cloud exec web-demo bash -lc "playwright screenshot --timeout 15000 https://example.com /tmp/page.png" || true
```

The allow rule is still there, but the page does not load. **Deny always wins.**

## 3. Protect the live shop

This is the rule you would use at work. The name is made up:

```bash
sbx --cloud policy deny network --sandbox web-demo shop.example.com
```

A rule for `example.com` does not cover `shop.example.com`, so write the full name.

> Using a `*`? Keep the quotes: `'*.example.com'`. In zsh, the default shell on macOS, the
> command fails without them.

## 4. See the rules and the decisions

```bash
sbx policy ls web-demo --cloud
```

```bash
sbx --cloud policy log web-demo
```

## 5. Remove the sandbox

```bash
sbx rm --force web-demo --cloud
```

----

**The rule holds, whatever the agent decides.** Next: which parts of your kit work
differently in the cloud. →
