#!/usr/bin/env python3
"""Write docs/labspace/index.md: the Labspace catalog page (/labspace/).

Lists ONLY Labspaces recorded in labspaces/published.yaml, which publish.sh
adds after a Labspace passes labspaces/test.py locally AND as the published
artifact. Card text comes from the track's Labspace homepage card
(simspace/tracks.yaml), so nothing is invented.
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
    "docker-sandboxes-101": "Run your first AI agent in a microVM sandbox, customize it with a kit and a "
                            "network rule, and capture it all in an `sbxenv.yaml`.",
    "docker-sandboxes-201": "Author your own sandbox kits: tools, language runtimes, agent skills and "
                            "credentials, then publish and sign them.",
    "docker-sandboxes-301": "Take sandboxes to Docker's cloud: run a Codex agent there, enforce network "
                            "policy at the edge, add MCP tools, and reproduce it all from one `sbxenv.yaml`.",
}
WORKSHOP_PREREQS = ["Docker Desktop (or Docker Engine with Compose v2.39+)"]

# Card details per Labspace: short one-liner, icon, level badge, topic chips.
CARD = {
    "docker-sandboxes-101": dict(short="Run your first AI agent safely inside a microVM sandbox.",
                                 icon=":material-rocket-launch:", level="101 · Beginner",
                                 chips=["microVMs", "Kits", "Network rules", "sbxenv.yaml"]),
    "docker-sandboxes-201": dict(short="Build, publish and sign your own sandbox kits.",
                                 icon=":material-package-variant-closed:", level="201 · Intermediate",
                                 chips=["Tools & runtimes", "Agent skills", "Credentials", "Signing"]),
    "docker-sandboxes-301": dict(short="Run agents in Docker's cloud with policy and MCP tools.",
                                 icon=":material-cloud-outline:", level="301 · Advanced", cloud=True,
                                 chips=["Cloud sandboxes", "Codex", "Edge policy", "MCP"]),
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


def slug(title):
    return "start-" + re.sub(r"[^a-z0-9]+", "-", title.split(" — ")[0].lower()).strip("-")


def card(lab_id, title, fallback):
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
        f"    [:material-play-circle: Start this lab](#{slug(title)}){{ .md-button .md-button--primary }}",
        "",
    ]


def start_block(title, icon, cmd, prereqs, links, note=None):
    out = [
        f"#### {icon} {title} {{ #{slug(title)} }}",
        "",
        '=== ":material-console: Run it"',
        "",
        "    ```bash",
        *[f"    {line}" for line in cmd],
        "    ```",
    ]
    if note:
        out += ["", f"    {note}"]
    out += [
        "",
        '=== ":material-clipboard-check-outline: You will need"',
        "",
        *[f"    - {p}" for p in prereqs],
        "",
        " · ".join(f"[{i} {t}]({u})" for i, t, u in links) + "{ .ls-meta }",
        "",
    ]
    return out


def sbx_section():
    """The Docker Sandboxes path: listed only after labspaces/sbx/publish.sh
    recorded a passing HOST-TEST-REPORT.md."""
    if not sbx_published:
        return []
    labs = []
    for p in sbx_published:
        spec = yaml.safe_load(open(os.path.join(SBX, p["id"], "labspace", "labspace.yaml")))
        labs.append((p, spec))
    sec = [
        "## :material-flask-outline: Docker Sandboxes { #docker-sandboxes }",
        "",
        '<p class="ls-track-intro">Run AI coding agents safely in microVMs. Take the path in order.</p>',
        "",
        '<div class="ls-path"><span class="ls-pill">101 Basics</span> → '
        '<span class="ls-pill">201 Kits</span> → '
        '<span class="ls-pill">301 Cloud</span></div>',
        "",
        '<div class="grid cards ls-cards" markdown>',
        "",
    ]
    for p, spec in labs:
        sec += card(p["id"], spec["title"], SBX_SUMMARY.get(p["id"], " ".join(spec["description"].split())))
    sec += ["</div>", "", "### :material-play-circle-outline: Start a Sandboxes lab", ""]
    for p, spec in labs:
        name = p["repo"].split("/")[1]
        url = f"https://github.com/{p['repo']}"
        sec += start_block(
            spec["title"], CARD.get(p["id"], {}).get("icon", ""),
            [f"git clone {url}", f"cd {name} && bash start-labspace.sh"],
            readme_prereqs(os.path.join(SBX, p["id"], "README.md")),
            [(":fontawesome-brands-github:", "Source", url),
             (":material-check-decagram:", "Test report", f"{url}/blob/main/HOST-TEST-REPORT.md")],
            note="Then open [localhost:3030](http://localhost:3030). Press **Ctrl+C** to stop.",
        )
    return sec


out = [
    "---",
    "title: Labspaces",
    "hide:",
    "  - navigation",
    "  - toc",
    "---",
    "",
    "<!-- Generated by labspaces/catalog.py from labspaces/published.yaml. Do not edit by hand. -->",
    "",
    '<div class="ls-hero" markdown>',
    '<div markdown>',
    "",
    "# Labspaces",
    "",
    '<p class="ls-lead"><strong>Learn Docker by doing.</strong> Short lessons in your browser, '
    "with a real terminal right next to them. Everything runs on your own machine.</p>",
    "",
    "[:material-flask-outline: Docker Sandboxes](#docker-sandboxes){ .md-button .md-button--primary }",
    "[:fontawesome-brands-docker: Docker Workshop](#docker-workshop){ .md-button }",
    "",
    "</div>",
    "",
    "![Lesson in the browser next to a live terminal](../images/labspace-hero.svg)",
    "",
    "</div>",
    "",
    '<div class="ls-steps" markdown>',
    "",
] + sum(([
    '<div class="ls-step" markdown>',
    "",
    f"{icon} **{head}**",
    "",
    body,
    "",
    "</div>",
    "",
] for icon, head, body in [
    (":material-download-circle-outline:", "1. Start a lab", "Run one command from the lab below."),
    (":material-web:", "2. Open localhost:3030", "The lesson opens in your browser."),
    (":material-console-line:", "3. Learn side by side", "Read a step, run it in the terminal, see it work."),
]), []) + [
    "</div>",
    "",
] + sbx_section() + [
    "## :fontawesome-brands-docker: Docker Workshop { #docker-workshop }",
    "",
    '<p class="ls-track-intro">Core Docker skills, from your first container to a hardened image.</p>',
    "",
    '<div class="grid cards ls-cards" markdown>',
    "",
]
for p in published:
    t = tracks[p["track"]]
    out += card(p["track"], t["title"], t["description"])
out += ["</div>", "", "### :material-play-circle-outline: Start a Workshop lab", ""]
for p in published:
    t = tracks[p["track"]]
    url = f"https://github.com/{p['repo']}"
    out += start_block(
        t["title"], CARD.get(p["track"], {}).get("icon", ""),
        [f"docker compose -f oci://{p['artifact']} up -d",
         f"# stop: docker compose -f oci://{p['artifact']} down"],
        WORKSHOP_PREREQS,
        [(":material-book-open-variant:", "Workshop track", p["docs"]),
         (":fontawesome-brands-github:", "Source", url),
         (":material-check-decagram:", "Test report", f"{url}/blob/main/TEST-REPORT-published.md")],
        note="Then open [localhost:3030](http://localhost:3030).",
    )
out += [
    '!!! tip "Nothing to install?"',
    "",
    "    Try the same lessons in your browser with [Simspace](../simspace/).",
    "",
]

if not published:
    out.append("_No Labspaces are published yet._\n")
os.makedirs(os.path.join(ROOT, "docs", "labspace"), exist_ok=True)
open(os.path.join(ROOT, "docs", "labspace", "index.md"), "w").write("\n".join(out))
print(f"docs/labspace/index.md: {len(published)} Labspace(s) + {len(sbx_published)} Docker Sandboxes Labspace(s)")
