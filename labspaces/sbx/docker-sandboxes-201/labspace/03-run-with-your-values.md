# Create a sandbox with your values

> ⏱️ ~15 min · Slides: 201, steps 16 to 18. Give the kit a website, then take a screenshot
> of it.

## 1. Forget the website

`site` is required. Leave it out and see what happens:

```bash no-run-button
sbx create claude . --kit ./my-playwright --name web-test
```

`sbx` stops and tells you that `site` is missing. It checks the values **before** it creates
the sandbox. A value that does not match the pattern is refused too:

```bash no-run-button
sbx create claude . --name web-test --kit ./my-playwright --kit-arg site=Example.com
```

## 2. Create it

```bash no-run-button
sbx create claude . --name web-test --kit ./my-playwright --kit-arg site=example.com
```

`sbx` builds the kit, then asks about a token called `test-reports`:

```text no-copy-button
  This kit wants to use these credentials:
    test-reports:  API key sent to reports.example.com (not set)

  Approve these credentials?
    1. Approve all
    2. Review each
    3. No   start without them
  Choice [1-3, default 3]:
```

You do not need the token to take screenshots. Press **Enter** to start without it. You use
it in lesson 5.

You did not set `screen`, so it uses the default. Line 18 also makes it a variable in the
sandbox:

```bash no-run-button
sbx exec web-test printenv SCREEN
```

You should see `desktop`. For the phone size, you would add `--kit-arg screen=mobile`.

## 3. Check what is in the sandbox

```bash no-run-button
sbx exec web-test bash -lc "playwright --version"
```

Claude Code comes from the workload. Playwright and Chromium come from your kit. Use
`bash -lc`, because it loads the settings that tell Playwright where Chromium is.

## 4. Take a screenshot

The browser runs in the sandbox, and the picture lands in your project folder:

```bash no-run-button
sbx exec web-test bash -lc "playwright screenshot https://example.com page.png"
ls -l page.png
```

Open `page.png` to see it. Now your own page, in the size of a phone:

```bash no-run-button
sbx exec web-test bash -lc 'playwright screenshot --device "iPhone 13" "file://$PWD/hello.html" hello.png'
ls -l hello.png
```

## 5. Try another website

The kit opened `example.com` only. For other sites, your own network policy decides. With
Balanced, this one is blocked:

```bash no-run-button
sbx exec web-test curl -sS -o /dev/null -w '%{http_code}\n' https://example.org
```

**`403`**, from the proxy.

> A kit is added only when a sandbox is created. If you change the kit, create a sandbox
> with a new name, or remove the old one first.

----

**One kit, any website.** Next: read the rules that made this work. →
