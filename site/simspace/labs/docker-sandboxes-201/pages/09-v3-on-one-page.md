<!-- Generated from labspaces/sbx/docker-sandboxes-201/labspace/09-v3-on-one-page.md by simspace/generator/generate.ts. Edit the lesson, not this file. -->

# The v3 kit file on one page

> ⏱️ ~10 min · Slides: "201 on one page". Every top-level field you can use, and one exercise to check that you can
> read a kit without help.

## Top-level fields

| Field | Needed? | What it does |
|---|---|---|
| `# syntax=docker/sandbox-kit:3` | Yes, line 1 | Picks the v3 kit builder |
| `schemaVersion` | Yes | The format version. Always `"3"` |
| `kind` | Yes | `workload`, `mixin` or `set` |
| `displayName`, `description`, `author` | No | Labels for people |
| `sourceUrl`, `iconUrl`, `licenses` | No | Where the source is, an image, and the licenses |
| `version` | No | Used when the kit has no image tag, for example a local folder |
| `provides` | No | What this kit brings, for example `playwright@1.61.1` |
| `requires` | No | What another kit must bring |
| `integrates` | No | Works with this if it is there |
| `conflicts` | No | Must not be used with this |
| `args` | No | Values the user can set |
| `capabilities` | No | What the kit asks the sandbox for |
| `dockerfile`, `build` or `kits` | No | Where the content comes from. Use only one |

A workload can also use `providesFrom` and `providesCommands`.

There is no field for the name of the kit. A kit is known by its image reference.

## The capabilities you used

| Capability | Lines in `my-playwright.yaml` | What it does |
|---|---|---|
| `network-policy@2` | 21 to 34 | Opens or closes sites. Can also check the method and the path |
| `lifecycle@1` | 36 to 53 | Runs setup commands and writes files |
| `credential@1` | 55 to 67 | The proxy adds a secret to a request |
| `agent-skill@1` | 69 to 73 | Steps the agent follows for one task |
| `agent-context@1` | 75 to 77 | Facts the agent can always look up |

The exercise below uses `network-policy@1`, the simpler version. It opens or closes whole
sites only.

All names start with `com.docker.sandbox/`. The
[spec](https://github.com/docker/sandbox-kit-spec/blob/main/docs/spec/SPEC-v3.md#72-well-known-types)
lists the rest, and the
[support page](https://docs.docker.com/sandboxes/kits/author/capabilities/) shows which
`sbx` version you need.

## Exercise: write a kit without help

Make a mixin that opens one more site. Create the folder and the file:

```bash
mkdir -p my-first-kit
cat > my-first-kit/my-first-kit.yaml <<'EOF'
# syntax=docker/sandbox-kit:3
schemaVersion: "3"
kind: mixin
displayName: My first kit
description: Opens example.com for the agent

capabilities:
  - type: com.docker.sandbox/network-policy@1
    config:
      runtime:
        allow:
          - example.com
EOF
```

This kit has no Dockerfile. That is fine: a mixin can carry only rules. Build it:

```bash
docker buildx build -f my-first-kit/my-first-kit.yaml -t my-first-kit:dev my-first-kit/
```

Now make three mistakes, one at a time. Build after each one, read the error, and fix it:

1. Change `"3"` to `"4"`.
2. Change `mixin` to `plugin`.
3. Change `allow` to `alow`.

Then answer these without looking back:

1. Which line changes if you want this rule only during setup?
2. What do you add if the agent must also know why the site is open?
3. Can this kit open `api.example.com`?

<details>
<summary>Answers</summary>

1. The `runtime:` line. Change it to `install:`.
2. An `agent-context@1` entry with a short `content` text.
3. No. `example.com` does not cover `api.example.com`. Add it, or add `"*.example.com"`.

</details>

----

**You can read and write a v3 kit.** Last: clean up. →
