---
name: changelog-entry
description: Write a CHANGELOG.md entry for a change, in Acme's format. Use when a change is ready to merge or the user asks for a changelog entry.
---

# Changelog entry

1. Find the change: read the staged diff (`git diff --cached`), or the commits since
   the last release tag if nothing is staged.
2. Pick exactly one category: **Added**, **Changed**, **Fixed**, **Removed**, or **Security**.
3. Write one line per user-visible change, in the imperative mood, ending with the
   ticket ID in brackets — see [references/format.md](references/format.md).
4. Insert the lines under `## [Unreleased]` in `CHANGELOG.md`, below the matching
   `### <Category>` heading (create the heading if it is missing).
5. Show the user the lines you added. Do not commit.
