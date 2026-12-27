<!-- Generated from labspaces/sbx/docker-sandboxes-301/labspace/06-cloud-from-one-file.md by simspace/generator/generate.ts. Edit the lesson, not this file. -->

# Run it in the cloud from one file

![Plan shows what will happen. Create builds the cloud sandbox](/lab8/slides/images/slide-73.webp)

> ⏱️ ~15 min · Slides: 301, steps 16 to 18. One `sbxenv.yaml`, one command, one cloud
> sandbox that tests a website.

> `sbx env` is still experimental. The commands and the file format can change.

## 1. Read the file, line by line

```bash
cat -n cloud/sbxenv.yaml
```

| Lines | Part | What it does |
|---|---|---|
| 1 to 3 | `version, name, agent` | agent is the last part of the kit name: web-tester. |
| 4 to 7 | `args` | Ask for your Docker Hub name. |
| 8 to 9 | `kits, source` | The set you published. Note env.args here, not kit.args. |
| 10 to 11 | `args, site` | The website to test. |
| 12 to 14 | `sandboxOptions` | 2 CPUs and 4 GB, the small size. |

There is no `workspace` line, because the cloud cannot share your folder. In a kit file you
write `${{ kit.args.name }}`. In an environment file you write `${{ env.args.name }}`.

## 2. Preview

```bash
sbx --cloud env plan --env-arg namespace=$DOCKERHUB_USER cloud/sbxenv.yaml
```

Nothing is created yet.

## 3. Create

> 💸 This starts a cloud sandbox, which costs money while it runs. The time limit below
> removes it after one hour if you forget.

```bash
sbx --cloud env create --env-arg namespace=$DOCKERHUB_USER --ttl 1h --on-timeout delete cloud/sbxenv.yaml
```

Approve the plan when asked. Check the rules. You should see `example.com`, and nobody
typed that rule. It came with the kit:

```bash
sbx policy ls web-cloud --cloud
```

## 4. Test a website from the cloud

This is the same command as in 201, with `--cloud` added:

```bash
sbx --cloud exec web-cloud bash -lc "playwright screenshot https://example.com /tmp/page.png"
```

```bash
sbx --cloud cp web-cloud:/tmp/page.png ./page.png
ls -l page.png
```

Open `page.png`. If the page did not load, look for the rule that blocked it:

```bash
sbx --cloud policy log web-cloud
```

## 5. Remove it

Copy your screenshots first, because they are deleted with the sandbox:

```bash
sbx --cloud env rm --env-arg namespace=$DOCKERHUB_USER cloud/sbxenv.yaml
```

----

**One file, and your team gets the same cloud sandbox.** Last stop: the platform, and
cleaning up. →
