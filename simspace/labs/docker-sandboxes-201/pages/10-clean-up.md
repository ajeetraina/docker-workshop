<!-- Generated from labspaces/sbx/docker-sandboxes-201/labspace/10-clean-up.md by simspace/generator/generate.ts. Edit the lesson, not this file. -->

# Clean up and next steps

![sbx rm deletes the microVMs. Your project folder and page.png stay](/lab8/slides/images/slide-54.webp)

## Clean up

Remove the environment's sandbox:

```bash
sbx env rm --force
```

Remove the sandboxes you made by hand:

```bash
sbx rm --force claude-playwright web-test web-report
```

The kit folder from the exercise, and the screenshots:

```bash
rm -r my-first-kit
rm -f hello.png page.png
```

And the demo token:

```bash
sbx secret rm test-reports -f
```

```bash
sbx ls
```

The **binding** you approved in lesson 5 stays in `~/.config/sbx/credentials.yaml`,
so you aren't asked again. Without the `test-reports` secret it does nothing; to
remove it too, delete the `test-reports:` entry under `bindings:` in that file.

The kit you pushed stays in your Docker Hub namespace — delete the `my-playwright`
repository there if you don't want to keep it. 301 uses it, so keep it if you go on.

## 🎉 You finished Docker Sandboxes 201

✅ You can now:

- add a ready-made **kit** to a sandbox;
- read every line of a v3 kit file, and build it with `docker buildx`;
- give an agent a **browser**, and take screenshots of web pages;
- open only the sites the kit needs, during setup and during testing;
- let an agent use a **token** it can never read;
- teach the agent with a **skill** and **context**;
- set values with **args**, and write them down in `sbxenv.yaml`;
- **publish**, check with `kit-tck`, and **sign** a kit.

## Where to go next

**[Docker Sandboxes 301](https://github.com/ajeetraina/labspace-docker-sandboxes-301):**
join your Playwright kit with Claude Code, share it with your team, and test web pages in
Docker's cloud.

Docs: [Kits](https://docs.docker.com/sandboxes/kits/) ·
[Kit authoring](https://docs.docker.com/sandboxes/kits/author/) ·
[sandbox-kit-spec](https://github.com/docker/sandbox-kit-spec).

🎉 Well done! 
