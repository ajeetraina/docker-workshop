# Simspace: the workshop in a simulated terminal

**Simspace** is the browser-based version of the Docker Workshop, served at
**https://www.dockerworkshop.com/simspace/**. It has one lab for every
**Labspace** track (the hands-on workshop in `../docs`, run on your own Docker
installation).

**Simspace is generated from the Labspace docs. It contains no content of its own.**

- Every page of a track becomes a section of its lab, with the same tested
  wording, commands and images.
- Every command block in the docs gets a **Run** button that types it into
  the simulated terminal.
- A command prints the output **shown in the docs**, verbatim: the output
  block that follows it, or the output in the same transcript block. When the
  docs show no output for a command, the terminal prints one line,
  `(simulated) ✓ Command accepted. The workshop instructions describe what to expect.`
  It never invents output.
- Nothing runs on the learner's machine. Every lab opens with a notice saying
  so and links to its Labspace track.

It runs on the official [Simspace](https://github.com/dockersamples/simspace)
runtime ([simspace-starter](https://github.com/dockersamples/simspace-starter)
layout).

```
simspace/
  tracks.yaml            the tracks: id, mkdocs nav group, card text, icon
                         (+ 3 reviewed command→output pairings)
  generator/
    generate.ts          docs → labs/ (runs in the Simspace authoring image)
    pairings.md          every command → documented-output pairing, for review
    report.tsv           per page: commands, and how many have documented output
    expected/<id>.json   what each Run block must print (used by the tests)
  labs/<id>/             GENERATED: labspace.yaml, simulator.yaml, pages/…
  tests/playthrough.ts   plays every lab through the real simulator engine
  compose.yaml           generate / validate / test / dev preview
  build.sh               generate → validate → test → publish to ../site/simspace/
```

## When the workshop docs change

Edit the Labspace page in `docs/`, never `simspace/labs/`, then run:

```bash
simspace/build.sh        # regenerate, validate, test, publish to site/simspace/
mkdocs build -d site     # as usual for Labspace
```

Commit `docs/`, `simspace/` and `site/` together. CI fails if `simspace/labs`
is out of date with `docs/`.

**Docker Sandboxes 101, 201 and 301** are built from the lab lessons in
`labspaces/sbx/<id>/labspace/`, so Simspace and Labspace have the same lessons.
If you edit a lab in its own GitHub repo, copy the change to `labspaces/sbx/<id>/`
too, then run `simspace/build.sh`. The lessons are unchanged except for the few
sentences about the real terminal on your machine (`forSimulator` in `generate.ts`). `labspaces/catalog.py` warns when they differ.

**Adding a track:** add it to `mkdocs.yml` `nav` as usual, then add an entry to
`tracks.yaml` (its `nav` path and the card text from its Labspace homepage
card).

Individual steps, from `simspace/`:

```bash
docker compose run --rm generate     # docs → labs/
docker compose run --rm validate     # official Simspace validator: must be 0 errors, 0 warnings
docker compose run --rm test         # playthrough tests (below)
docker compose up dev                # preview at http://localhost:5173
```

In the dev preview, images (which load from the Labspace site at `/<page>/images/`)
don't appear. They do in the published site, and when you serve `site/` locally.

## What the generator converts

Only MkDocs-specific syntax changes. The text does not.

| Labspace (MkDocs) | Simspace |
| --- | --- |
| `!!! note "Title"` / `??? tip` admonitions | GitHub alerts (`> [!NOTE]`) with the same text |
| `=== "Tab"` content tabs | a bold label followed by the tab's content |
| links to other pages (`../lab4/overview.md`) | absolute Labspace URLs |
| images | the same files, served by the Labspace site (`/lab4/images/…`) |
| `bash`/`sh`/`console`/`powershell`, and unlabeled blocks that start with a command | runnable (Run button) |
| a transcript block (command + output in one block, or mislabeled e.g. `json`) | split into the command (runnable) and its output (shown below it) |
| every other block (YAML, JSON, Dockerfile, output, mermaid) | shown, not runnable |

Each page with commands gets one milestone ("Run the commands on …"),
completed by its last command. A lab is complete when every page's milestone is
done.

## Tests (`docker compose run --rm test`)

For each lab, page by page, using the same markdown parser as the app:

1. **Every Run button:** the block must match a scenario, exit 0, and print
   exactly its expected output. That output must be either the simulated notice
   or text that appears verbatim in the source docs page.
2. **Re-runs:** every block is run again with the learner on that page, and
   must print the same output.
3. **Typed commands:** every line, and every `\`-continued command joined
   into one line, must be handled. Lines that are only part of a multi-line
   command (heredoc bodies, `--flag \` continuations) return an error pointing
   to the Run button.
4. **Completion:** every milestone completes. **Coverage:** every scenario is
   used. **Unknown commands** fail with exit 127.

## Deployment

Vercel serves the committed `site/` directory, so `site/simspace/` is served at
`/simspace/`. No routing rules are needed: the runtime uses relative assets and
hash routes. `build.sh` assembles the app as the official
`dockersamples/simspace` deploy workflow does, with images pinned by digest
(update `build.sh` and `.github/workflows/simspace.yml` together), and
analytics tracking off. `hooks/simspace.py` keeps `site/simspace/` in place
when `mkdocs build` cleans `site/`.

## Known limitations

- The runtime's lab header reads "Labspace" (hard-coded upstream). Each lab
  title has no "(Simulated)" suffix, and the terminal tab is labelled "Terminal 1".
- Landing-page cards have no difficulty or duration: the Labspace docs don't
  state them, and Simspace doesn't invent them.
- Links that are already broken in the Labspace docs (e.g. `lab6/a2a/compose.yaml`)
  are mirrored as-is.
- The official Simspace validator checks each line of a code block on its own.
  For continuation lines that start with a flag, the generator adds a
  scenario that only satisfies that check; typing such a line on its own
  returns the "use the Run buttons" error.
