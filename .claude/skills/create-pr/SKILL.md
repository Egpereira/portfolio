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
   - **Body**: what and why, a `## Related issues` list (`- Closes #<issue>` per completed issue, `- Related to #<issue>` for context), how it was tested, screenshots in both themes for visual changes, and the **Docs** line from step 3.
   - Find the issue with `gh issue list -R Egpereira/portfolio --search …` if the user hasn't named it.
6. **Copy the issue's metadata**: read its label and milestone with `gh issue view <n> --json labels,milestone`. The PR gets the same label and milestone, and you as assignee. It is not added to the Portfolio project, which tracks issues only.
7. **Show the draft** (title, body, label, milestone), then create it with `gh pr create --base development --title … --body … --assignee @me --label <label> --milestone "<milestone>"`. Leave out `--label` and `--milestone` when there is no issue.

Finish by giving the user the PR URL. Merging is the user's call.

## Merging, when the user asks

1. Merge with `gh pr merge <n> --rebase`. GitHub deletes the branch, and the `issues-done-on-merge` workflow moves the issues it closes to **Done**.
2. Sync locally: `git fetch --prune origin`, switch to `development`, `git merge --ff-only origin/development`, and delete the local feature branch.

Releases (`development` into `main`) have their own steps: tell the user to run `/create-release`.
