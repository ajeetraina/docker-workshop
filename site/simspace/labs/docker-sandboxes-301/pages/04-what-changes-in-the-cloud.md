<!-- Generated from labspaces/sbx/docker-sandboxes-301/labspace/04-what-changes-in-the-cloud.md by simspace/generator/generate.ts. Edit the lesson, not this file. -->

# What changes in the cloud

> ⏱️ ~5 min · Slides: 301, steps 10 and 11. The YAML is the same. Some lines work
> differently.

This is the `my-playwright` kit you read in 201. A copy is in the `project` folder:

```bash
cat -n my-playwright/my-playwright.yaml
```

| In our Playwright kit | On your machine | In the cloud |
|---|---|---|
| site rule (line 31) | Works | Works |
| methods and paths (33 to 34) | Works | Not checked. The whole host is open. |
| setup sites (24 to 28) | Close after setup | Stay open |
| install hook (39 to 46) | Works | Works |
| settings file (47 to 53) | Works | Works |
| report token (55 to 67) | Works | Works |
| screenshot skill (69 to 73) | Works | Not supported, so it is skipped |
| agent context (75 to 77) | Works | Works |

Source: [kit capability support](https://docs.docker.com/sandboxes/kits/author/capabilities/).

## The one to remember

In 201 the agent could only `POST` to `/v1/reports`. In the cloud, the method and the path
are not checked, so the kit does not stop other requests to that host. For cloud work:

- use a token that can only send reports, so the service itself says no to the rest;
- put sites you never want in a `deny` rule, because deny works in both places;
- do not count on the setup phase to close a site.

## Why the skill is optional

| Lines | Part | What it does |
|---|---|---|
| 69 | `agent-skill` | The cloud cannot use skills from a kit yet. |
| 70 | `optional` | Use it if you can, or go on without it. Without this line, creation would fail. |
| 71 to 73 | the skill | Still works on your own machine. |
| 75 to 77 | `agent-context` | Works in both places, so the agent still knows about Playwright. |

If a kit needs something the cloud does not have, the sandbox is not created.
`optional: true` means: use it if you can, or go on without it. The report token on line 56
is optional too, so the sandbox starts even if the token is not in the cloud.

----

**You know what to check.** Next: join your kits into one. →
