# Playwright

- The `playwright` command and a Chromium browser are installed. There is no window, so
  `--headed` and `--ui` do not work.
- Run commands with `bash -lc`, so that `PLAYWRIGHT_BROWSERS_PATH` is set. Do not change it.
- `~/.web-test/settings.json` has the site you may test and the screen size.
- Only that site is open. Pages on `localhost` and local files always work.
