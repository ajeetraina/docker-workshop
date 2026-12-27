<!-- Generated from labspaces/sbx/docker-sandboxes-201/labspace/04-network-and-setup.md by simspace/generator/generate.ts. Edit the lesson, not this file. -->

# Network rules and setup

![A kit can act at image build, at install and at startup](/lab8/slides/images/slide-41.webp)

> ⏱️ ~20 min · Slides: 201, steps 6 to 10. What the kit opens, when it opens it, and what
> it does while the sandbox is created.

## Three times a kit can act

| When | What our kit does |
|---|---|
| **Image build** | The Dockerfile installs Playwright and downloads Chromium. Done once. |
| **Install** | When the sandbox is created, a hook installs the libraries Chromium needs. |
| **Startup** | Runs at every start. Our kit has nothing to do here. |

Put slow work early, and keep network access short.

## Network rules for setup

```bash
cat -n my-playwright/my-playwright.yaml | sed -n '20,34p'
```

| Lines | Part | What it does |
|---|---|---|
| 20 | `capabilities` | The list of things this kit asks the sandbox for. |
| 21 | `type` | Ask for network access. @2 is the version of this capability. |
| 22 to 23 | `config, install` | These rules apply during setup only. |
| 24 to 28 | `allow` | The sites that apt reads from, to install what Chromium needs. |

A capability is a request. The kit asks and the sandbox gives. On your own machine, these
sites close again before the agent starts, unless your own network policy opens them.

## Network rules for testing

| Lines | Part | What it does |
|---|---|---|
| 29 to 30 | `runtime, allow` | These rules apply while the agent is working. |
| 31 | `site` | The website you chose. The kit fills in the value. |
| 32 | `hosts` | A second site, where test reports go. |
| 33 to 34 | `methods, paths` | There, the agent can only POST to one address. |

Line 31 opens a whole site. Lines 32 to 34 open one small part of a site. If you write
`paths`, you must write `methods` too.

See the rules on the sandbox you made:

```bash
sbx policy ls web-test --wide
```

Now test lines 32 to 34. `reports.example.com` is a made-up address. First a read, which
the kit did not ask for:

```bash
sbx exec web-test curl -sS -o /dev/null -w '%{http_code}\n' https://reports.example.com/v1/reports
```

**`403`**. The proxy blocked it. Now a `POST`, which is allowed:

```bash
sbx exec web-test curl -sS -o /dev/null -w '%{http_code}\n' -X POST https://reports.example.com/v1/reports
```

You should see **`502`**: the proxy let it through, but there is no server behind a made-up
address.

## The setup command

```bash
cat -n my-playwright/my-playwright.yaml | sed -n '36,53p'
```

| Lines | Part | What it does |
|---|---|---|
| 36 to 38 | `lifecycle, install` | Commands to run once, when the sandbox is created. |
| 39 to 43 | `command` | Install Node if it is missing, then what Chromium needs. |
| 44 | `user` | Run as root, because apt needs it. |
| 45 | `env` | The hook sees only the variables you list here. |
| 46 | `description` | The label you see on screen while it runs. |

Chromium needs system libraries. They are installed with `apt` in the sandbox itself, so
they cannot come with the image. If a hook fails, read its log:

```bash
sbx exec web-test ls /var/log/sbx-kits
```

## The settings file

| Lines | Part | What it does |
|---|---|---|
| 47 to 48 | `files, path` | The full path of the file to write. |
| 49 | `overwrite` | false keeps your own changes. |
| 50 | `description` | The label you see on screen. |
| 51 to 53 | `content` | The kit puts your site and screen size in the text. |

Use `files` when a setting depends on a value the user gives. The `${{ }}` form is for the
kit. A normal `$VAR` is left alone, because it belongs to the shell. See the result:

```bash
sbx exec web-test sh -c 'cat ~/.web-test/settings.json'
```

----

**The kit opens only what it needs.** Next: send a report without showing the token. →
