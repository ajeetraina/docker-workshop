#!/usr/bin/env python3
"""Write docs/labspace/index.md: the Labspace catalog page (/labspace/).

Lists ONLY the Docker Sandboxes Labspaces recorded in labspaces/sbx/published.yaml,
which labspaces/sbx/publish.sh adds after a Labspace passes its host test.
Docker Workshop labs (labspaces/published.yaml) are not listed here.
"""
import os
import re

import yaml

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
tracks = {t["id"]: t for t in yaml.safe_load(open(os.path.join(ROOT, "simspace", "tracks.yaml")))["tracks"]}
published = (yaml.safe_load(open(os.path.join(ROOT, "labspaces", "published.yaml"))) or {}).get("published", [])

SBX = os.path.join(ROOT, "labspaces", "sbx")
sbx_published = (yaml.safe_load(open(os.path.join(SBX, "published.yaml"))) or {}).get("published", []) \
    if os.path.exists(os.path.join(SBX, "published.yaml")) else []


# One-line card summaries, condensed from each labspace.yaml description.
SBX_SUMMARY = {
    "docker-sandboxes-101": "Run your first AI agent in a real microVM sandbox, connect two sandboxes, "
                            "control the network, and capture the whole environment in an `sbxenv.yaml`.",
    "docker-sandboxes-201": "Give the agent a browser with a ready-made Playwright kit, then build your own "
                            "kit, read every line of it, and publish and sign it.",
    "docker-sandboxes-301": "Take the Playwright sandbox to Docker's cloud: run Claude Code there, block sites "
                            "with deny rules, share one kit with your team, and run it all from one `sbxenv.yaml`.",
}
WORKSHOP_PREREQS = ["Docker Desktop (or Docker Engine with Compose v2.39+)"]

# Card details per Labspace: short one-liner, icon, level badge, topic chips.
CARD = {
    "docker-sandboxes-101": dict(guide="../lab8/slides/101.md", short="Run your first AI agent safely inside a microVM sandbox.",
                                 icon=":material-rocket-launch:", level="101 · Beginner",
                                 chips=["microVMs", "Network rules", "SSH", "sbxenv.yaml"]),
    "docker-sandboxes-201": dict(guide="../lab8/slides/201.md", short="Give the agent a browser, then build and publish your own Playwright kit.",
                                 icon=":material-package-variant-closed:", level="201 · Intermediate",
                                 chips=["Playwright", "Kit YAML", "Credentials", "Signing"]),
    "docker-sandboxes-301": dict(guide="../lab8/slides/301.md", short="Run Claude Code with Playwright in Docker's cloud, from one file.",
                                 icon=":material-cloud-outline:", level="301 · Advanced", cloud=True,
                                 chips=["Cloud sandboxes", "Claude Code", "Deny rules", "Kit sets"]),
    "docker-101": dict(short="Learn containers with a real sample app, from code to secure image.",
                       icon=":fontawesome-brands-docker:", level="Beginner",
                       chips=["Inner loop", "Postgres", "Build", "Test"]),
    "container-security": dict(short="Harden your images with proven best practices.",
                               icon=":material-shield-lock-outline:", level="Intermediate",
                               chips=["Minimal bases", "Multi-stage", "Non-root", "Secrets"]),
}


def readme_prereqs(path):
    """The bullets under '## Prerequisites' in a Labspace README (single source of truth)."""
    items, on = [], False
    for line in open(path):
        if line.startswith("## "):
            on = line.strip() == "## Prerequisites"
            continue
        if on and line.startswith("- "):
            items.append(line[2:].strip())
    return items


def card(lab_id, title, fallback):
    """One card on /labspace/. The button opens the lab's own page."""
    c = CARD.get(lab_id, {})
    badge = "ls-badge ls-badge--cloud" if c.get("cloud") else "ls-badge"
    chips = "".join(f'<span class="ls-chip">{x.replace('&', '&amp;')}</span>' for x in c.get("chips", []))
    return [
        f"-   {c.get('icon', ':material-flask-outline:')}{{ .lg .middle }} "
        f"__{title.split(' — ')[0]}__ <span class=\"{badge}\">{c.get('level', 'Lab')}</span>",
        "",
        "    ---",
        "",
        f"    {c.get('short', fallback)}",
        "",
        f'    <span class="ls-chips">{chips}</span>',
        "",
        f"    [:material-play-circle: Get started]({lab_id}/index.md){{ .md-button .md-button--primary }}"
        + (f" [:material-image-multiple-outline: Visual guide]({c['guide']}){{ .md-button }}" if c.get("guide") else ""),
        "",
    ]


STEPS = [
    (":material-download-circle-outline:", "1. Start the lab", "Run the command below."),
    (":material-web:", "2. Open localhost:3030", "The lesson opens in your browser."),
    (":material-console-line:", "3. Learn side by side", "Read a step, run it in the terminal, see it work."),
]


def published_sections(p, spec):
    """Lesson titles from the PUBLISHED repo's labspace.yaml: exactly what a learner gets
    after `git clone`. Falls back to the local copy if GitHub can't be reached."""
    import urllib.request
    url = f"https://raw.githubusercontent.com/{p['repo']}/main/labspace/labspace.yaml"
    try:
        with urllib.request.urlopen(url, timeout=15) as r:
            sections = yaml.safe_load(r.read())["sections"]
        if sections != spec["sections"]:
            print(f"warning: {p['id']}: labspaces/sbx/{p['id']} is out of date with {p['repo']}; "
                  "Simspace is built from the local copy")
        return sections
    except Exception as e:  # offline: use the local copy
        print(f"warning: {p['id']}: could not read {url} ({e}); using the local lesson list")
        return spec["sections"]


def lab_page(p, spec):
    """The lab's own page (/labspace/<id>/): how to get started."""
    lab_id = p["id"]
    c = CARD.get(lab_id, {})
    title = spec["title"]
    name = p["repo"].split("/")[1]
    url = f"https://github.com/{p['repo']}"
    badge = "ls-badge ls-badge--cloud" if c.get("cloud") else "ls-badge"
    out = [
        "---",
        f"title: {title.split(' — ')[0]}",
        "hide:",
        "  - navigation",
        "  - toc",
        "---",
        "",
        "<!-- Generated by labspaces/catalog.py from labspaces/sbx/published.yaml. Do not edit by hand. -->",
        "",
        "[:material-arrow-left: All Labspaces](../index.md)",
        "",
        f"# {c.get('icon', '')} {title}",
        "",
        f'<span class="{badge}">{c.get("level", "Lab")}</span>',
        "",
        '<p class="ls-lead">' + re.sub(r"`([^`]+)`", r"<code>\1</code>",
                                       SBX_SUMMARY.get(lab_id, " ".join(spec["description"].split()))) + "</p>",
        "",
        '<div class="ls-steps" markdown>',
        "",
    ]
    for icon, h, body in STEPS:
        out += ['<div class="ls-step" markdown>', "", f"{icon} **{h}**", "", body, "", "</div>", ""]
    sections = published_sections(p, spec)
    out += [
        "</div>",
        "",
        f"## :material-format-list-numbered: What you'll cover ({len(sections)} lessons)",
        "",
        *[f"{i}. {s['title']}" for i, s in enumerate(sections, 1)],
        "",
        *([f"[:material-image-multiple-outline: See the visual guide](../{c['guide']}){{ .md-button }}", ""]
          if c.get("guide") else []),
        "## :material-console: Run it",
        "",
        "```bash",
        f"git clone {url}",
        f"cd {name} && bash start-labspace.sh",
        "```",
        "",
        "Then open [localhost:3030](http://localhost:3030). Press **Ctrl+C** to stop.",
        "",
        "## :material-clipboard-check-outline: You will need",
        "",
        *[f"- {x}" for x in readme_prereqs(os.path.join(SBX, lab_id, "README.md"))],
        "",
        f"[:fontawesome-brands-github: Source]({url}) · "
        f"[:material-check-decagram: Test report]({url}/blob/main/HOST-TEST-REPORT.md){{ .ls-meta }}",
        "",
        '!!! tip "Nothing to install?"',
        "",
        f"    Try {title.split(' — ')[0]} in your browser with [Simspace](../../simspace/#/labs/{lab_id}/)."
        if lab_id in tracks else "    Try the same lessons in your browser with [Simspace](../../simspace/).",
        "",
    ]
    return out


labs = [(p, yaml.safe_load(open(os.path.join(SBX, p["id"], "labspace", "labspace.yaml"))))
        for p in sbx_published]

out = [
    "---",
    "title: Labspaces",
    "hide:",
    "  - navigation",
    "  - toc",
    "---",
    "",
    "<!-- Generated by labspaces/catalog.py from labspaces/sbx/published.yaml. Do not edit by hand. -->",
    "",
    "# Labspaces",
    "",
    '<p class="ls-lead"><strong>Learn Docker by doing.</strong> Short lessons in your browser, '
    "with a real terminal right next to them. Pick a lab to get started.</p>",
    "",
    '<div class="grid cards ls-cards" markdown>',
    "",
]
for p, spec in labs:
    out += card(p["id"], spec["title"], SBX_SUMMARY.get(p["id"], " ".join(spec["description"].split())))
out += ["</div>", ""]
if not labs:
    out.append("_No Labspaces are published yet._\n")

os.makedirs(os.path.join(ROOT, "docs", "labspace"), exist_ok=True)
open(os.path.join(ROOT, "docs", "labspace", "index.md"), "w").write("\n".join(out))
for p, spec in labs:
    d = os.path.join(ROOT, "docs", "labspace", p["id"])
    os.makedirs(d, exist_ok=True)
    open(os.path.join(d, "index.md"), "w").write("\n".join(lab_page(p, spec)))
print(f"docs/labspace/: index + {len(labs)} Docker Sandboxes Labspace page(s)")
