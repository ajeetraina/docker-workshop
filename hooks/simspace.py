"""MkDocs hook: publish the prebuilt Simspace app at <site>/simspace/.

Simspace (the browser-based simulated labs) is a separate static app, built by
`simspace/build.sh` into `simspace/dist/`. Vercel serves the committed `site/`
directory, and `mkdocs build` wipes `site/` before every build — so without this
hook, any docs rebuild would silently delete `site/simspace/`.

  on_pre_build  - if simspace/dist/ is missing (fresh clone: it's gitignored) but
                  a previously committed site/simspace/ exists, seed dist/ from it
                  BEFORE MkDocs cleans site/.
  on_post_build - copy simspace/dist/ into <site_dir>/simspace/ (also works for
                  `mkdocs serve`, which builds into a temp dir).

To change the simulated labs, edit simspace/labs/ and run simspace/build.sh.
"""

import logging
import os
import shutil

log = logging.getLogger("mkdocs.hooks.simspace")

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST = os.path.join(ROOT, "simspace", "dist")
COMMITTED = os.path.join(ROOT, "site", "simspace")


def _has_app(path):
    return os.path.isfile(os.path.join(path, "index.html"))


def on_pre_build(config, **kwargs):
    if not _has_app(DIST) and _has_app(COMMITTED):
        shutil.copytree(COMMITTED, DIST, dirs_exist_ok=True)
        log.info("Seeded simspace/dist from committed site/simspace")


def on_post_build(config, **kwargs):
    target = os.path.join(config["site_dir"], "simspace")
    if not _has_app(DIST):
        log.warning(
            "simspace/dist not found: /simspace/ will be missing from this build. "
            "Run simspace/build.sh to build it."
        )
        return
    if os.path.abspath(target) != os.path.abspath(DIST):
        shutil.rmtree(target, ignore_errors=True)
        shutil.copytree(DIST, target)
