<!-- Generated from labspaces/sbx/docker-sandboxes-201/labspace/02-build-the-playwright-kit.md by simspace/generator/generate.ts. Edit the lesson, not this file. -->

# Read and build a Playwright kit

![The my-playwright folder has a YAML file, a Dockerfile and context.md, and becomes one container image](/lab8/slides/images/slide-35.webp)

![docker buildx build checks every field in the YAML before it makes the image](/lab8/slides/images/slide-48.webp)

> ⏱️ ~20 min · Slides: 201, steps 1 to 5 and 15. In the last lesson you *used* a kit. Now
> you read one from the top, and build it.

> **How this lab works.** This is a simulated lab. Press **Run** on a command to see it in the
> terminal. Nothing runs on your machine.

## Three kinds of kit

| Kind | What it is |
|---|---|
| **workload** | The base system and the command that starts the agent. One per sandbox. |
| **mixin** | Adds a tool, files or rules on top of a workload. Playwright is a mixin. |
| **set** | A list of published kits, joined into one kit. You make one in 301. |

```mermaid no-run-button
flowchart LR
  W["workload<br/>claude"] --> C{{"sbx create"}}
  M["mixin<br/>my-playwright"] --> C
  C --> B["Sandbox (microVM)<br/>Claude Code + Playwright + Chromium"]
```

## What is in the folder

The rest of 201 uses one kit, `my-playwright`. It is a small version of the ready-made
Playwright kit from the last lesson.

```bash
cd project
ls my-playwright
```

| File | What it does |
|---|---|
| `my-playwright.yaml` | The descriptor. It says what the kit asks for. |
| `my-playwright.dockerfile` | Installs Playwright and Chromium. It has the same name as the YAML file, and that is how the build finds it. |
| `context.md` | Tells the agent how to use the kit. |
| `take-screenshot/` | A skill: steps for one task. |

Together they become one normal container image.

## Read the first lines

```bash
cat -n my-playwright/my-playwright.yaml | sed -n '1,18p'
```

The numbers in the tables match the output of `cat -n`.

| Lines | Part | What it does |
|---|---|---|
| 1 | `syntax` | Picks the v3 kit builder. It must be the first line. |
| 2 to 3 | `schemaVersion, kind` | Format version "3", and this kit is a mixin. |
| 4 to 5 | labels | The name and description people see. |
| 6 | `version` | Used when the kit has no image tag, like a local folder. |
| 7 | `provides` | This kit brings Playwright 1.61.1. Only one kit in a sandbox can provide it. |

Lines 1 to 3 start every v3 mixin. Only `schemaVersion` and `kind` are required fields.

## Ask for the website to test

Every team tests a different website. With an **arg**, one kit works for all of them.

| Lines | Part | What it does |
|---|---|---|
| 9 | `args` | Values you set when you create the sandbox. |
| 10 | `site` | The name of the first value. |
| 11 | `required` | No default. Creation stops if it is missing. |
| 12 | `pattern` | Small letters, numbers, dots and dashes only. |
| 13 | `description` | Help text for the person who runs the kit. |

The pattern must match the whole value, so `Example.com` with a capital E is refused.

## Choose the screen size

| Lines | Part | What it does |
|---|---|---|
| 14 | `screen` | The name of the second value. |
| 15 | `default` | Desktop, when you do not set it. |
| 16 | `enum` | Only these two values are accepted. |
| 17 | `description` | Help text for the user. |
| 18 | `env` | Also set it as SCREEN inside the sandbox. |

Use `enum` for a fixed list and `pattern` for free text. You cannot use both on the same
value. Never pass a password as an arg, because args are plain text.

## Build it

The build reads the YAML, checks it, and then makes the image. The first build takes a
few minutes, because it downloads Chromium:

```bash
docker buildx build -f my-playwright/my-playwright.yaml -t my-playwright:dev my-playwright/
```

> **Try it.** Change `allow:` on line 24 to `alow:` and build again. The build stops,
> because `alow` is not a field in the v3 format. That is good: a rule with a spelling
> mistake would be a rule that is missing. Put `allow:` back before you go on.

----

**You can read the top of a kit file, and build it.** Next: create a sandbox with it. →
