<!-- Generated from labspaces/sbx/docker-sandboxes-301/labspace/05-kit-sets.md by simspace/generator/generate.ts. Edit the lesson, not this file. -->

# One kit for the whole team

![buildx pulls each kit, checks them and joins them into one published kit](/lab8/slides/images/slide-71.webp)

> ⏱️ ~20 min · Slides: 301, steps 12 to 15. Join Claude Code and your Playwright kit into
> one kit with one name.

A cloud sandbox takes a mixin only from a registry, not from a folder on your disk. So
first you publish the mixin. Then you join it with Claude Code in a **kit set**.

Set your Docker Hub name and sign in:

```bash
export DOCKERHUB_USER=your-dockerhub-username
docker login
```

## 1. Publish the Playwright kit

Already did this in 201? Then skip this step.

```bash
docker buildx build my-playwright -f my-playwright/my-playwright.yaml --platform linux/amd64,linux/arm64 -t $DOCKERHUB_USER/my-playwright:1.0.0 --push
```

The tag must stay the same once people use it. For a change, publish `1.0.1`.

## 2. Read the set: the first lines

```bash
cat -n web-tester/web-tester.yaml
```

| Lines | Part | What it does |
|---|---|---|
| 1 to 3 | `kind: set` | Join published kits into one kit. |
| 4 to 5 | labels | The name and version of the set. |
| 7 to 9 | `namespace` | Your Docker Hub name. You must give it. |
| 10 to 11 | `pattern` | Which characters a name can have. |
| 12 | `buildArg` | Use it at build time. After that it is fixed. |

In 201, args were used when the sandbox was created. `buildArg` is different. The value is
used when you build, and it is written into the published kit.

## 3. Read the set: Claude Code and Playwright

| Lines | Part | What it does |
|---|---|---|
| 13 to 16 | `site` | Your team still chooses the website to test. |
| 18 to 19 | `kits, ref` | The workload: Claude Code, at one exact version. |
| 20 | `ref` | Your Playwright kit, from Docker Hub. |
| 21 to 22 | `args, site` | Pass the site from the set to the kit. |
| 23 | `screen` | Fixed to desktop. Users cannot change it. |

Three rules for sets:

- Every `ref` must be in a registry. A local folder is not accepted.
- The set must repeat the same `pattern` for `site`, or the build stops.
- `screen` has an `env` line in the kit, so a set must give it a fixed value.

The order of the list does not matter.

## 4. Publish the set

```bash
docker buildx build web-tester -f web-tester/web-tester.yaml --platform linux/amd64,linux/arm64 --build-arg namespace=$DOCKERHUB_USER -t $DOCKERHUB_USER/web-tester:1.0.0 --push
```

The build pulls both kits, checks that they fit together, and joins them. The published kit
says `kind: workload`, because the set has a workload in it.

## 5. Look at the result

```bash
sbx kit inspect docker.io/$DOCKERHUB_USER/web-tester:1.0.0
```

Your team can now start it with one name, with no `--kit` flag:

```bash
sbx run $DOCKERHUB_USER/web-tester:1.0.0 --name team-test --kit-arg site=example.com
```

Remove it when you are done, with `sbx rm --force team-test`.

> A new version of the Playwright kit does not change the set. Publish the kit with a new
> tag, change line 20, change the version of the set, and publish the set again.

----

**Your team can use one name.** Next: run it in the cloud from one file. →
