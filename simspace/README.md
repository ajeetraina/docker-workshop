# Simspace: simulated Docker labs

Simspace is the browser-based half of DockerWorkshop.com. Learners run Docker
commands in a **simulated** terminal, with nothing to install. It is published
at `/simspace/` next to the existing MkDocs workshop (**Labspace**).

It is built on [Simspace](https://github.com/dockersamples/simspace) using the
layout from [simspace-starter](https://github.com/dockersamples/simspace-starter).
Nothing here runs real Docker. Every command and its output is scripted.

## Layout

```text
simspace/
  labs/<id>/              one directory per lab (the directory name is its URL id)
    labspace.yaml         title, catalog card, terminal, sections, steps
    simulator.yaml        what each command does (scenarios)
    NN-*.md               one Markdown file per section
  tests/run-scenarios.ts  tests every supported command against the real engine
  compose.yaml            live preview + validate with Docker
  dist/                   GENERATED static app. Do not edit. Committed for Vercel.
scripts/build-simspace.sh builds simspace/dist/
hooks/simspace.py         MkDocs hook: copies simspace/dist/ to site/simspace/
```

## Add a lab

1. Copy an existing lab: `cp -r simspace/labs/container-lifecycle simspace/labs/<new-id>`.
2. Edit `labspace.yaml`:
   - `title` ends with `(Simulated)`, and `catalog.tags` includes `Simulated`.
   - Give every hands-on section `steps:` (milestones).
   - Set `catalog.order` to place the card. Only add `catalog.estimatedMinutes`
     once you have timed the lab with real learners.
3. Edit `simulator.yaml`:
   - One scenario per supported command and state. First match wins, so put
     specific cases before general ones.
   - Tag the scenario that proves a step with `completes: <step-id>`.
   - Make unsupported input fail. Keep a `defaults.unmatched` block with a
     non-zero `exit`, and add catch-all scenarios (such as `command: docker`)
     that print a clear message and exit non-zero.
4. Write the Markdown sections. Start with the "This is a simulation" note, and
   end with a **Next steps** page linking the matching Labspace page using a
   relative link such as `../lab1/overview/` (it resolves from `/simspace/`).
5. Add test cases for the lab to `simspace/tests/run-scenarios.ts`. The test
   fails if any scenario is never exercised or any step can't be completed.

Watch for one parser rule: a flag takes the next token as its value unless that
token is another flag. `docker run -d nginx` sets `d=nginx` with no positional
image. Write commands as `docker run -d --name web nginx`, and match
`docker rm -f web` with `args: { f: "web" }`.

The format reference is the Simspace spec:
[simulator.md](https://github.com/dockersamples/simspace/blob/main/spec/simulator.md),
[labspace.md](https://github.com/dockersamples/simspace/blob/main/spec/labspace.md),
[catalog.md](https://github.com/dockersamples/simspace/blob/main/spec/catalog.md).

## Preview and check

```bash
cd simspace
docker compose up dev                 # http://localhost:5173, refresh after edits
docker compose run --rm validate      # must show 0 errors
```

No Docker? Build and test from source (Node 20+):

```bash
scripts/build-simspace.sh --test      # validate + scenario tests + build
```

## Publish

```bash
scripts/build-simspace.sh             # Docker mode; or --source / --test
mkdocs build                          # copies simspace/dist/ into site/simspace/
git add simspace site && git commit
```

Vercel serves the committed `site/` directory, so `/simspace/` goes live with
the next deploy. `vercel.json` only adds a redirect from `/simspace` to
`/simspace/`. The **Simspace** workflow in `.github/workflows/simspace.yml`
validates labs, runs the scenario tests, and fails if `simspace/dist/` or
`site/simspace/` is out of date.

The app uses hash routes (`/simspace/#/labs/<id>/`) and relative asset paths,
so no server rewrite rules are needed on Vercel, Netlify or GitHub Pages.
