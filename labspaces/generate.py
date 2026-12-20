#!/usr/bin/env python3
"""Generate real Labspaces (dockersamples/labspace-starter format) from the
workshop docs, one per Labspace track.

The page conversion (MkDocs admonitions/tabs -> GitHub alerts, transcript
splitting, absolute links) is shared with Simspace: this script repackages the
pages that simspace/generator/generate.ts already produced from docs/, so both
modes always carry the same tested wording. Run `simspace/build.sh` (or
`docker compose run --rm generate` in simspace/) first.

Each generated Labspace is a self-contained starter-layout repo:

  labspaces/<id>/
    labspace/labspace.yaml        title, description, sections
    labspace/pages/<doc path>.md  the track's pages
    labspace/pages/**/images/*    images the pages use (paths anchored at repo root)
    project/                      files opened in the workspace (VS Code)
    compose.yaml                  dev mode: oci://dockersamples/labspace-content-dev
    compose.override.yaml         PROJECT_CLONE_URL (+ per-track workspace settings)
    README.md

Usage: python3 labspaces/generate.py [track-id ...]   (default: all in labspaces/tracks.yaml)
"""
import os
import re
import shutil
import sys

import yaml

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS = os.path.join(ROOT, "docs")
SIM = os.path.join(ROOT, "simspace", "labs")
OUT = os.path.join(ROOT, "labspaces")
SITE = "https://www.dockerworkshop.com/"
GH_OWNER, HUB_NS = "ajeetraina", "ajeetraina777"

# Placeholders the docs ask learners to replace, turned into Labspace variables:
# the learner is prompted once and every Run button uses the value. Prompts
# follow the docs' own explanation of each placeholder.
VARIABLES = {
    "YOUR_ORG": "Your Docker Hub organization (used wherever the workshop says YOUR_ORG)",
    "YOUR_ORG_NAME": "Your Docker Hub organization name (used wherever the workshop says YOUR_ORG_NAME)",
    "DHI_PREFIX": "Your DHI prefix: dhi.io/ for the free tier, or your-org/dhi- for a paid plan with dhi-node mirrored",
}

SIM_NOTICE = re.compile(r"> \[!IMPORTANT\]\n> \*\*(?:This is the simulated version of the|This lab follows the) .*?\n\n", re.S)


def repo_name(track_id):
    return f"labspace-dockerworkshop-{track_id}"


def generate(track, overrides):
    tid = track["id"]
    sim = yaml.safe_load(open(os.path.join(SIM, tid, "labspace.yaml")))
    dest = os.path.join(OUT, tid)
    content = os.path.join(dest, "labspace")
    shutil.rmtree(content, ignore_errors=True)
    os.makedirs(content)
    name = repo_name(tid)
    sections = []
    defined = set()

    # include: follow-on tracks whose pages build on this one (e.g. Scout and DHI
    # scan the images Container Security builds) are appended in workshop order.
    entries = [(tid, s) for s in sim["sections"]]
    for extra in overrides.get("include", []):
        xs = yaml.safe_load(open(os.path.join(SIM, extra, "labspace.yaml")))["sections"]
        xt = yaml.safe_load(open(os.path.join(SIM, extra, "labspace.yaml")))["catalog"]["title"]
        entries += [(extra, dict(s, title=f"{xt} › {s['title']}")) for s in xs]

    for i, (lab, sec) in enumerate(entries):
        md = open(os.path.join(SIM, lab, sec["contentPath"])).read()
        src = re.search(r"Generated from docs/(\S+)", md).group(1)
        md = md.replace("simspace/generator/generate.ts", "labspaces/generate.py")
        md = SIM_NOTICE.sub("", md)
        if i == 0:
            md = md.replace(
                " -->\n\n",
                " -->\n\n> [!NOTE]\n> **This Labspace is the hands-on version of the "
                f"[{track['title']}]({SITE}{os.path.splitext(src)[0]}/) track of the Docker Workshop.** "
                "Every command runs for real in this environment.\n\n",
                1,
            )

        # Images: Simspace references the published site copy (/lab4/images/x.png);
        # a Labspace anchors image paths at the repo root, so ship the files.
        def img(m):
            path = m.group(2).lstrip("/")
            shutil.copyfile(os.path.join(DOCS, path), _mk(os.path.join(content, "pages", path)))
            return f"{m.group(1)}/pages/{path}"  # instructions are served at the interface root

        md = re.sub(r'(\]\(|src=")(/[^)"\s]+\.(?:png|jpe?g|gif|svg|webp))', img, md, flags=re.I)
        # Labspace gives Run buttons only to bash/shell/console; the generated
        # pages already mark every non-command block, so the markers just stay.
        # host_only: blocks the docs mean to be run on the learner's own machine
        # (e.g. launching another Labspace); illustrative: example snippets that
        # can't run as a step. Matched by text anywhere in the block. Same text,
        # no Run button here.
        marks = overrides.get("host_only", []) + overrides.get("illustrative", [])

        def unrun(m):
            return m.group(1) + " no-run-button" + m.group(2) if any(s in m.group(2) for s in marks) else m.group(0)

        if marks:
            md = re.sub(r"(```(?:bash|console))(\n.*?```)", unrun, md, flags=re.S)
        # <PLACEHOLDER> -> $$PLACEHOLDER$$, prompting on the first page that uses it.
        used = [v for v in VARIABLES if f"<{v}>" in md]
        for v in used:
            md = md.replace(f"<{v}>", "$$" + v + "$$")
        new = [v for v in used if v not in defined]
        if new:
            prompts = "".join(f'::variableDefinition[{v}]{{prompt="{VARIABLES[v]}"}}\n\n' for v in new)
            md = re.sub(r"(-->\n\n(?:> \[!NOTE\]\n(?:>.*\n)*\n)?)", lambda m: m.group(1) + prompts, md, count=1)
            defined.update(new)
        path = os.path.join(content, sec["contentPath"])
        open(_mk(path), "w").write(md)
        sections.append({"title": sec["title"], "contentPath": sec["contentPath"]})

    labspace = {
        "metadata": {
            "id": f"{HUB_NS}/{name}",
            "sourceRepo": f"github.com/{GH_OWNER}/{name}",
            "contentVersion": "workshop",
        },
        "title": overrides.get("title", track["title"]),
        "description": track["description"],
        "sections": sections,
    }
    if overrides.get("services"):
        labspace["services"] = overrides["services"]
    banner = "# GENERATED by labspaces/generate.py from the Docker Workshop docs — edit docs/, not this file.\n"
    open(os.path.join(content, "labspace.yaml"), "w").write(
        banner + yaml.safe_dump(labspace, sort_keys=False, allow_unicode=True, width=1000))

    open(os.path.join(dest, "compose.yaml"), "w").write(
        "include:\n  - oci://dockersamples/labspace-content-dev\n  - ./compose.override.yaml\n")
    override = {"services": {"configurator": {"environment": {
        "PROJECT_CLONE_URL": f"https://github.com/{GH_OWNER}/{name}"}}}}
    if overrides.get("workspace"):
        override["services"]["workspace"] = overrides["workspace"]
    open(os.path.join(dest, "compose.override.yaml"), "w").write(
        banner + yaml.safe_dump(override, sort_keys=False, width=1000))

    # The starter layout requires project/ (the files opened in VS Code); the
    # configurator only installs the instructions when it exists. Per-track
    # project files live in labspaces/<id>/project/ and are kept as-is.
    readme = _mk(os.path.join(dest, "project", "README.md"))
    if not os.path.exists(readme):
        open(readme, "w").write(f"# {track['title']}\n\nYour workspace for the {track['title']} Labspace. "
                                "Follow the instructions on the left; files you create appear here.\n")

    open(os.path.join(dest, "README.md"), "w").write(f"""# {track['title']} — Docker Workshop Labspace

{track['description']}

The hands-on [{track['title']}]({SITE}labspace/) track of the Docker Workshop as a
[Labspace](https://github.com/dockersamples/labspace-infra): instructions on the
left, VS Code with a real terminal on the right. Nothing is simulated.

## Start the Labspace

Requires Docker Desktop (Mac, Windows or Linux) or Docker Engine with Compose.

```bash
docker compose -f oci://{HUB_NS}/{name} up -d
```

Then open http://localhost:3030.

## Develop locally

```bash
CONTENT_PATH=$PWD docker compose up --watch
```

The content is generated from the Docker Workshop docs
(https://github.com/ajeetraina/docker-workshop, `labspaces/generate.py`). Edit the
workshop pages there, not the files here.
""")
    return dest


def _mk(path):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    return path


if __name__ == "__main__":
    tracks = yaml.safe_load(open(os.path.join(ROOT, "simspace", "tracks.yaml")))["tracks"]
    cfg = yaml.safe_load(open(os.path.join(OUT, "tracks.yaml"))) or {}
    wanted = sys.argv[1:] or [t for t in cfg.get("labspaces", {})]
    for t in tracks:
        if t["id"] in wanted:
            print("generated", generate(t, cfg.get("labspaces", {}).get(t["id"]) or {}))
