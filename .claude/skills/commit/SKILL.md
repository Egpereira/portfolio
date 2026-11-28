---
name: commit
description: Commit changes in this repo following its Conventional Commits and one-commit-per-change rules. Use whenever committing, amending, or tidying a branch's commits before a PR.
---

# Commit

The message format and the one-commit-per-change rule are in the **Commits** section of [CONTRIBUTING.md](../../../CONTRIBUTING.md). Read it first; this skill only adds the steps.

1. **Check the branch**: it must be a feature branch, never `main` or `development`. If you are on one of those, create `<type>/<short-slug>` from `development` first.
2. **Decide: new commit or reshape?** Run `git log --oneline origin/development..HEAD`.
   - No commits yet on the branch → a new commit.
   - The change belongs to an existing commit on the branch (a fix, a review change, more of the same feature) → reshape: `git commit --amend` for the latest commit, or `git commit --fixup <sha>` plus `GIT_SEQUENCE_EDITOR=: git rebase -i --autosquash origin/development` for an earlier one.
   - The change could be reverted independently of everything already on the branch → a new commit.
3. **Stage deliberately**: stage only the files for this change, never `brag/inbox/` or secrets. Review `git diff --staged`.
4. **Write the message**: `<type>(<optional scope>): <summary>`, with the summary a lower-case imperative phrase, no period, first line ≤ 72 characters. Add a body only when the *why* doesn't fit the summary, and keep it to a line or two.
5. **Let the hooks run.** If a hook fails, fix the cause and commit again; never bypass hooks with `--no-verify`.
6. **If the branch was already pushed** and you reshaped it, push with `git push --force-with-lease`.

Done when `git log --oneline origin/development..HEAD` shows exactly one commit per independently revertable change, each in the right format.
