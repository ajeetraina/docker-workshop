<!-- Generated from docs/narwhal/first-session.md by simspace/generator/generate.ts. Edit the docs page, not this file. -->

# Your First Session

A **session** is you and an agent working on one task. In this module you start one with **OpenCode** (no API key needed), watch it work, and answer a **Needs you** request.

---

## Step 1: Start a session

1. Press **⌘N**, or choose **New** in the sidebar, then **New session**.
2. Choose the work. The line reads *Work in [folder] on [project]*. Pick a folder from the first menu (or **Choose a folder**), and a project from the second.
3. Choose the agent from the menu under the message box: **OpenCode**.
4. Type what you want in plain language, for example: *Find why the import is slow and fix it.*
5. **Send.** The session opens in a tab.

<!-- TODO screenshot: the New session page with Work in / on / agent menu -->

While the agent works you can keep typing. A message you send waits for the current turn to finish; **⌘Return** sends it into the turn in progress.

The panes beside the session are **Review**, **Files**, **Shell**, **Artifacts**, **Network**, and **Context**.

---

## Step 2: Answer a Needs you request

When the agent needs you, the session stops and the request also appears under **Needs you** at the top of the sidebar. Once you answer, the agent continues.

| Request | Your answers |
|---|---|
| A question | Pick an answer, or write your own |
| A command (in a mode that asks first) | **Allow once**, **Always allow**, or **Deny** |
| A blocked site | **Always allow** (for that sandbox), **Not now** (10 minutes), or **Always block** |

Try it: with the **Balanced** rule, ask the agent to fetch a page from a site that is not a common developer site. The request shows up as a blocked site.

<!-- TODO screenshot: a blocked-site request in the session -->

> [!NOTE]
> **The first request still fails**
>
> **Always allow** applies to that sandbox from then on, but the request that was blocked still fails, so the agent must retry.


Keyboard shortcuts in a session: **⌥A** answers *Always allow*; **⌘⌫** answers *Not now* while the message box is empty.

> [!NOTE]
> **Bypass vs. Default mode**
>
> New Claude Code sessions use **Bypass permissions** and do not ask before commands - the sandbox is the boundary. To have a session ask, switch it to **Default** after its first reply. The change applies to that session only.


---

## Step 3: Review the work

When the agent finishes, the **Review** pane shows the changed files and commits. Comment on lines, then send the comments back - the agent receives them in its next message. Reports or pages the agent hands back appear under **Artifacts**.

How the agent gets your files is set in **Settings → Sandboxes → Work on a copy of the folder**:

| Setting | Effect |
|---|---|
| Off | Edits land in your folder immediately |
| On | Your files stay as they are until you bring the changes over |
| A clone from GitHub | Changes come back by push or pull request |

---

## ✅ Checkpoint

- [ ] You started a session with OpenCode
- [ ] You answered a blocked-site request from **Needs you**
- [ ] You reviewed the agent's changes in the **Review** pane
