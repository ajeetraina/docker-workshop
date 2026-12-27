<!-- Generated from labspaces/sbx/docker-sandboxes-201/labspace/05-send-a-report.md by simspace/generator/generate.ts. Edit the lesson, not this file. -->

# Send a report, keep the token safe

![The host proxy adds the real token to an allowed POST and blocks a GET with a 403](/lab8/slides/images/slide-44.webp)

> ⏱️ ~20 min · Slides: 201, steps 11 to 13. After a test, the agent sends a report to the
> team. It uses your token and never sees it.

This is the pretend key from 101, now for your own service. You need two parts:

- the **network rule** says where the agent can go (you read it in the last lesson);
- the **credential** says which secret the proxy adds.

```mermaid no-run-button
flowchart LR
  A["Agent<br/>REPORT_TOKEN = proxy-managed"] --> P["Host proxy<br/>checks the rule,<br/>adds the real token"]
  K["Your OS keychain<br/>test-reports"] -.-> P
  P -->|"POST /v1/reports"| R["reports.example.com"]
  P -.->|"GET: 403"| X["blocked"]
```

## Ask for the token

```bash
cat -n my-playwright/my-playwright.yaml | sed -n '55,67p'
```

| Lines | Part | What it does |
|---|---|---|
| 55 to 57 | `optional` | If you have no token, skip this part and go on. |
| 58 to 59 | `service` | The name you used in sbx secret set. |
| 60 | `phase` | Use it while the agent is working. |
| 61 to 62 | `name` | The variable the agent sees. |
| 63 | `proxyManaged` | Keep the real value on the host. The variable holds a placeholder. |

You can take screenshots without a token, so this part is optional. That is why `web-test`
worked without one.

## Where the token goes

| Lines | Part | What it does |
|---|---|---|
| 64 | `inject` | How the proxy adds the real token. |
| 65 | `domain` | Only for this site. It must also be in the allow list. |
| 66 | `header` | Put the token in the Authorization header. |
| 67 | `format` | %s is replaced by the token, so the site gets: Bearer and your token. |

The site on line 65 is the same as on line 32. If it is not in the allow list, the build
stops, so a kit cannot send your token to a site it did not ask to open.

> **Try it.** Change `reports.example.com` on line 65 to `other.example.com` and build the
> kit again. Read the error, then put the line back.

## 1. Store the token on your machine

Type any demo value when asked. Do not use a real token:

```bash
sbx secret set test-reports
```

## 2. Create a sandbox that can use it

A sandbox gets its credentials when it is created, so make a new one:

```bash
sbx create claude . --name web-report --kit ./my-playwright --kit-arg site=example.com
```

`sbx` asks about the token again. This time it says `(stored)`, not `(not set)`:

```text no-copy-button no-run-button
  This kit wants to use these credentials:
    test-reports:  API key sent to reports.example.com (stored)

  Approve these credentials?
    1. Approve all
    2. Review each
    3. No   start without them
  Choice [1-3, default 3]:
```

Choose **1**. Your answer is saved. If you already chose 1 in lesson 3, `sbx` may not ask
again.

## 3. What does the agent hold?

```bash
sbx exec web-report printenv REPORT_TOKEN
```

`proxy-managed`. That is a placeholder, not your token. Send a report with it:

```bash
sbx exec web-report sh -c 'curl -sS -o /dev/null -w "%{http_code}\n" -X POST -H "Authorization: Bearer $REPORT_TOKEN" https://reports.example.com/v1/reports'
```

You should see `502`, because no server is there. With a real address, the proxy would put
your token in the `Authorization` header on the way out.

----

**The agent can use the token, but not read it.** Next: teach the agent to use Playwright. →
