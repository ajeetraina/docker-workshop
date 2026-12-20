"""MkDocs hook: publish the prebuilt Simspace app at <site>/simspace/.

Simspace is a separate static app (built by scripts/build-simspace.sh into
simspace/dist/). MkDocs cleans site_dir on every build, so this hook copies the
bundle back in after each `mkdocs build` and `mkdocs serve`. It does not touch
any MkDocs page, nav entry, sitemap or search index.
"""

import logging
import shutil
from pathlib import Path

log = logging.getLogger("mkdocs.hooks.simspace")


def on_post_build(config, **kwargs):
    root = Path(config["config_file_path"]).parent
    src = root / "simspace" / "dist"
    dest = Path(config["site_dir"]) / "simspace"

    if not (src / "index.html").is_file():
        log.warning(
            "simspace/dist/ is missing; /simspace/ will not be published. "
            "Run scripts/build-simspace.sh first."
        )
        return

    if dest.exists():
        shutil.rmtree(dest)
    shutil.copytree(src, dest)
    log.info("Copied Simspace (%s) to %s", src, dest)
