---
name: take-screenshot
description: Take a screenshot of a web page and check it. Use after you change a page or when the user asks how a page looks.
---

# Take a screenshot

1. Read the site and screen size from `~/.web-test/settings.json`.
2. For `desktop`, run `playwright screenshot --full-page <URL> page.png`.
3. For `mobile`, add `--device "iPhone 13"`.
4. Open `page.png` and look for missing text, broken images and overlaps.
5. Tell the user what you saw. Do not change the page unless they ask.
