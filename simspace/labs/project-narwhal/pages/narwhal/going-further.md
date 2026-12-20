<!-- Generated from docs/narwhal/going-further.md by simspace/generator/generate.ts. Edit the docs page, not this file. -->

# Going Further

Two optional exercises: give one task to several agents, and review a pull request without leaving Narwhal.

---

## Splits: one task, several agents

A **split** runs one task on several agents at once - up to 8 - each in its own copy of the folder. You compare the results and keep one.

It needs the **marsh engine** and a folder on your Mac:

```bash
brew install mcavage/tap/marsh
```

Splits turn on automatically once the engine is installed (**Settings → Splits → Use splits**).

1. On the **New session** page, choose the folder on the *Work in* line. If a project is named, open its menu and choose **On its own** - project sessions run one agent.
2. Add a second agent beside the first.
3. Send one message. Each agent gets its own copy of the folder in its own lane.
4. Compare which files each agent touched.
5. Choose **Use** on the work to keep. It is applied to your folder and every agent in the split stops.

<!-- TODO screenshot: a split with two lanes -->

Copies are kept in a `.marsh` folder in your folder; **End run** removes them.

> [!NOTE]
> **Limits**
>
> Splits cost more tokens and **do not use kits**. Connectors reach split agents only if you add them with **Add to folder sessions**. Split agents can also run in Docker's cloud, which is **billed** - this lab stays local.


---

## Review a pull request

The sandbox needs a **GitHub key** - Narwhal reads pull requests through the sandbox. Use a throwaway repository for this exercise: **Comment**, **Review**, and **Merge** act on GitHub for real.

1. Open the session's **Review** pane.
2. Choose a pull request from the header (the other option is the working directory).
3. Read it in the **Conversation**, **Commits**, **Checks**, and **Files changed** tabs.
4. Comment on lines in **Files changed**.
5. Send the comments back. The switch picks the target:
    - **Send to** the agent - your comments, plus any ticked reviews, comments, or failed checks, go into its next message.
    - GitHub - **Comment** posts to the PR, **Review** offers Approve and Request changes, **Merge** merges it.

Narwhal checks watched PRs once a minute while the session tab is open and the sandbox runs, and alerts you on new comments, reviews, failed checks, and conflicts.

---

## Clean up

On each sandbox you made, open its page and remove it - Narwhal always asks first. Your folders, artifacts, project memory, and saved keys stay on your Mac. **A clone that was not pushed is lost.**

---

## ✅ Checkpoint

- [ ] You ran one task on two agents and kept one result with **Use**
- [ ] You sent PR review comments back to an agent
- [ ] You removed the sandboxes you made
