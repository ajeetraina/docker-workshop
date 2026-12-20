# Simspace — simulated Docker labs

**Simspace** is the browser-based half of Docker Workshop: short labs with a
**simulated** terminal, so learners can practise Docker concepts with nothing
installed. It is served at **https://www.dockerworkshop.com/simspace/**.

**Labspace** is everything else on the site: the real, hands-on workshop
chapters you run on your own Docker installation (`docs/`, built by MkDocs).

> Simspace is **not** a Docker environment. Every command is matched against
> scripted scenarios and produces predefined output. Commands a lab doesn't
> define return an error; they never pretend to succeed.

It runs on the official [Simspace](https://github.com/dockersamples/simspace)
runtime, following the
[simspace-starter](https://github.com/dockersamples/simspace-starter) layout.
The app is a prebuilt image; this directory only holds content.

```
simspace/
  labs/<id>/            one directory per lab (the directory name is its id)
    labspace.yaml       title, catalog card, terminal, sections + milestone steps
    simulator.yaml      command behaviour: state + scenarios (when → then)
    NN-*.md             one markdown page per section
  tests/
    playthrough.ts      drives every lab through the real simulator engine
    <id>.yaml           scripted commands + expected results for each lab
  compose.yaml          dev preview, validate, test (only Docker needed)
  build.sh              builds the static app and publishes it to ../site/simspace/
```

## Current labs

| Lab | Real Labspace companion |
| --- | --- |
| `docker-101-first-commands`: Docker 101: First Docker Commands | [What is a container](https://www.dockerworkshop.com/lab1/what-is-a-container/) |
| `images-and-containers`: Understanding Images and Containers | [What is a container](https://www.dockerworkshop.com/lab1/what-is-a-container/), [Running Postgres Containers](https://www.dockerworkshop.com/lab1/postgres/) |
| `container-lifecycle`: Docker Container Lifecycle | [Running Postgres Containers](https://www.dockerworkshop.com/lab1/postgres/) |

## Authoring loop

From this directory (`cd simspace`):

```bash
docker compose up dev                # live preview: http://localhost:5173 (refresh to see edits)
docker compose run --rm validate     # official validator: must be 0 errors, 0 warnings
docker compose run --rm test         # play every scripted command through the engine
```

## Adding a lab

1. **Create `labs/<new-id>/labspace.yaml`.** Copy an existing lab. Keep the
   `(Simulated)` suffix in `title`, the `Simulated` tag and the
   `Simulated terminal` tab title, so learners always know it isn't real
   Docker. `catalog:` sets the landing-page card: `title`, `description`,
   `icon` (a [Material Symbols](https://fonts.google.com/icons) name), `tags`
   (put the difficulty here, e.g. `Beginner`) and `order`. Only add
   `estimatedMinutes` once you've timed real learners. Bump `version` whenever
   you change steps.
2. **Write the sections** (`NN-*.md`). Start with a welcome page that has a
   `> [!IMPORTANT]` simulation notice, the learning objective, and a link to the
   matching real Labspace chapter. End with a wrap-up that links to it again.
   Shell blocks written as ` ```bash terminal-id=host ` get a **Run** button.
   Every such block must be handled by a scenario (the validator checks this).
   Use `no-run-button` on non-shell blocks such as `mermaid`.
3. **Give every hands-on section `steps:`** (milestones). The lab is complete
   when all steps are done; each step id must be completed by a scenario.
4. **Write `simulator.yaml`.** Scenarios are matched top to bottom, and the
   first match wins, so put specific cases before general ones. Use `state:` to
   model what has happened (pulled, created, running...), and add
   `completes: <step-id>` to the scenario that proves a step was done. Finish
   with catch-alls that **fail** with a helpful message (non-zero `exit`), plus
   a `defaults.unmatched` error and a `help` scenario that lists the
   supported commands.
5. **Write `tests/<new-id>.yaml`.** Cover the happy path (`completesLab: true`)
   and the unsupported commands. The test fails if any scenario is never
   exercised.
6. **Build and publish**, then commit `simspace/` **and** `site/simspace/`
   together:

   ```bash
   simspace/build.sh        # validate + test + assemble + copy into site/simspace/
   ```

Format reference: `spec/labspace.md` and `spec/simulator.md` in
[dockersamples/simspace](https://github.com/dockersamples/simspace/tree/main/spec).

### Simulator gotchas

- **A flag consumes the next non-flag token as its value.** The engine reads
  `docker run -d nginx` as `-d=nginx` with no image. Write taught commands so
  every boolean flag is followed by another flag (`docker run -d --name web ... nginx`),
  and add an explicit error scenario for forms like `docker rm -f db`.
- `command:` matches a **prefix**, so `docker ps` also matches `docker ps -a`.
  Put the `-a` scenario first.
- Arg matchers: `"value"` (equals), `true`/`false` (present/absent),
  `{ any: true }`, `{ oneOf: [...] }`. Flags are templated without dashes:
  `--name` becomes `{{ args.name }}`.
- Base outputs on real captured Docker output wherever possible.

## How it is deployed

The site is hosted on **Vercel**, which serves the committed `site/` directory
for both the MkDocs docs and Simspace. No routing rules are needed: the Simspace
runtime uses relative asset paths and hash-based routes (`/simspace/#/labs/<id>/`),
so it works from the `/simspace/` subfolder.

- `simspace/build.sh` does what the official reusable workflow
  (`dockersamples/simspace/.github/workflows/deploy-lab.yml`) does: validate,
  copy the runtime image's static files, swap in these labs, generate
  `labs.json`, write `config.json` (site title, analytics tracking off). The
  output goes to `simspace/dist/` (gitignored) and `site/simspace/`. Images are
  pinned by digest. To upgrade, update both digests in `build.sh` and in
  `.github/workflows/simspace.yml`.
- `mkdocs build` normally deletes `site/`. The hook in `hooks/simspace.py`
  copies the Simspace app back into `site/simspace/` on every MkDocs build (and
  under `mkdocs serve`), so rebuilding the docs never drops Simspace.
- CI (`.github/workflows/simspace.yml`) validates the labs, runs the playthrough
  tests, and checks that `site/simspace/labs` matches `simspace/labs`.
