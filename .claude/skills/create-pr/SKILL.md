---
name: create-pr
description: Open a feature pull request into development in this repo. Use when asked to open, create, update or merge a PR.
---

# Create a pull request

PR title, body, merge method and Release rules are in the **Pull requests** section of [CONTRIBUTING.md](../../../CONTRIBUTING.md). Read it first; this skill only adds the steps.

1. **Rebase onto the latest base**: `git fetch origin && git rebase origin/development`.
2. **Tidy the commits** with the `commit` skill. Done when `git log --oneline origin/development..HEAD` shows one commit per independently revertable change.
3. **Check the docs**: list the changed files with `git diff --name-only origin/development...HEAD` and go through the table in the **Keeping docs current** section of CONTRIBUTING.md. Update every doc a change affects, amending the commit it belongs to. Done when each row of the table is either updated or clearly unaffected.
4. **Push**: `git push --force-with-lease -u origin HEAD`. The pre-push hook runs lint, type-check and unit tests. If it fails, fix the cause, amend the commit it belongs to, and push again. Done when the push succeeds.
5. **Write the PR**:
   - **Title** in commit format. For a single-commit PR, use the commit's first line.
   - **Body**: what and why, `Closes #<issue>`, how it was tested, screenshots in both themes for visual changes, and the **Docs** line from step 3.
   - Find the issue with `gh issue list -R Egpereira/portfolio --search …` if the user hasn't named it.
6. **Show the draft title and body**, then create it with `gh pr create --base development --title … --body …`.

Finish by giving the user the PR URL. Merging is the user's call.

## Merging, when the user asks

1. Merge with `gh pr merge <n> --rebase --delete-branch`.
2. Set every issue the PR closes to **Done**. Finding those issues and setting the Status are both described in CONTRIBUTING.md's **Status on the board**.
3. Sync locally: `git fetch --prune origin`, switch to `development`, `git merge --ff-only origin/development`, and delete the local feature branch.

Releases (`development` into `main`) have their own steps: tell the user to run `/create-release`.
