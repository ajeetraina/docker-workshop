# Start Claude Code with Playwright in the cloud

> ⏱️ ~15 min · Slides: 301, steps 4 to 6 and 8. Store the key, start the sandbox, take a
> screenshot, and copy it back.

## 1. Store the key before you create

A cloud sandbox gets its secrets when it is created. The cloud has its own secret store, so
the key you saved in 101 is not there. Look first:

```bash no-run-button
sbx secret ls --cloud
```

No `anthropic` row? Store your key. It asks for the value:

```bash no-run-button no-test
sbx secret set anthropic --cloud
```

The sandbox sees a placeholder, the same as on your machine.

## 2. Start it

```bash no-run-button
sbx --cloud run -d claude --name web-demo --ttl 4h --kit sbx/playwright
```

`-d` keeps it running without your terminal. `--ttl 4h` is a time limit of 4 hours. You can
close your laptop now, and the agent keeps going.

```bash no-run-button
sbx ls --cloud
```

```bash no-run-button
sbx --cloud exec web-demo playwright --version
```

## 3. Copy the page in

The cloud cannot see your folder. Use `sbx cp` in both directions. Sandbox paths must be
full paths:

```bash no-run-button
sbx --cloud cp ./hello.html web-demo:/home/agent/workspace/hello.html
```

## 4. Take a screenshot and copy it back

```bash no-run-button
sbx --cloud exec web-demo bash -lc "playwright screenshot file:///home/agent/workspace/hello.html /home/agent/workspace/hello.png"
```

```bash no-run-button
sbx --cloud cp web-demo:/home/agent/workspace/hello.png ./hello.png
ls -l hello.png
```

Open `hello.png`. A browser in the cloud took this picture.

## 5. Join the agent, and leave

```bash no-run-button
sbx attach web-demo --cloud
```

Ask it: *"Take a screenshot of hello.html with Playwright and tell me how it looks."* Then
press **Ctrl+\\** to leave. The agent keeps running, and so does the cost.

Keep `web-demo` for the next lesson.

----

**An agent with a browser runs in the cloud.** Next: decide which sites it can open. →
