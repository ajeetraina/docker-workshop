# Sample project — Docker Sandboxes 101

A deliberately tiny project, the kind of thing you'd hand an AI coding agent
inside a Docker Sandbox.

- `app.py` — a one-function Python program the agent (or you) can run and change.
- `sbxenv.yaml` — the sandbox environment definition this course builds toward.
  On your own machine, `sbx env run` from here creates the sandbox it describes.

Run it:

```bash
python3 app.py
```

In the Labspace, the terminal tabs run on your own machine, so `cd project` and
`sbx run claude` from here mount exactly these files into the sandbox.
