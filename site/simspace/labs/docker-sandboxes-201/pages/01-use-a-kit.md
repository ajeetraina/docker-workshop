<!-- Generated from labspaces/sbx/docker-sandboxes-201/labspace/01-use-a-kit.md by simspace/generator/generate.ts. Edit the lesson, not this file. -->

> [!IMPORTANT]
> **This lab follows the [Docker Sandboxes 201](https://www.dockerworkshop.com/labspace/docker-sandboxes-201/) Labspace track.** Commands run in the browser, not on your machine, and print the output shown in the workshop instructions. To run them on your own machine, follow the Labspace track. Prefer pictures? See the [visual guide](https://www.dockerworkshop.com/lab8/slides/201/).

# Use your first kit

![sbx run with a kit creates a new sandbox with a browser inside. The same name again gives an error](/lab8/slides/images/slide-33.webp)

> In 101 you ran agents in plain sandboxes. Here you add a ready-made **kit**,
> before you build your own in the next lesson. Slides: "Add tools with a kit".

A bare sandbox has the agent and your project. Real work needs more: a runtime, a
linter, a test runner, maybe one extra host. **Kits** add those. A kit is a
reusable bundle of tools, config, and the network rules that go with them.

> **How this lab works.** This is a simulated lab. Press **Run** on a command to see it in the
> terminal. Nothing runs on your machine.

## Give the agent a browser

In 101 the agent wrote a web page, `hello.html`, but it could not see it. `sbx/playwright` fixes that. It adds
[Playwright](https://playwright.dev), a tool for testing web pages, and a Chromium browser
that runs without a window. Create a sandbox with the kit:

```bash
sbx run claude ./project --name claude-playwright --kit sbx/playwright
```

The first run takes a little longer, because the kit installs the browser while the sandbox
is being created. The network rules for that come *with* the kit, so you don't add them one
by one.

Exit the agent (or switch to **Terminal 2**) and check that the tool is in the box:

```bash
sbx exec claude-playwright bash -lc "playwright --version"
```

## Take a screenshot

The `project` folder of this lab has a small page with the same name. Open it in the browser inside the
sandbox and save a picture:

```bash
sbx exec claude-playwright bash -lc 'playwright screenshot "file://$PWD/hello.html" hello.png'
```

The project folder is shared, so the picture is on your machine too:

```bash
ls -l project/hello.png
```

Open `project/hello.png` to see it. You did not install a browser tool on your machine.

You can also ask the agent: *"Change the heading in hello.html, take a screenshot with
Playwright, and check that it looks right."*

> The kit has Chromium only, not Firefox or WebKit. To test a site on the internet, allow
> that site first, as you did in 101.

## A kit is added only at the start

A kit is added when a sandbox is **created**. Using the same name again with `--kit` fails,
because the sandbox already exists:

```bash
sbx run claude ./project --name claude-playwright --kit sbx/playwright
```

## What a kit bundles

| A kit can carry | Example |
|---|---|
| **Tools** | a browser, Python, Node, a database client |
| **The agent itself** | swap Claude Code for Codex, Copilot, or OpenCode |
| **Config** | editor settings, pre-run setup scripts |
| **Network rules** | the hosts those tools need |

A kit has an address (`org/name:tag`), so you can share it and version it, the same
way you do with an image. Your teammate runs the same kit and gets the same box.

----

You added tools to a sandbox without writing a Dockerfile. Next: build your own
kit. →
