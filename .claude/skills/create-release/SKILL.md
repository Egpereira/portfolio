---
name: create-release
description: Run a full Release from the terminal, from the changelog entry to the merge into main.
disable-model-invocation: true
---

# Create a Release

Release rules (naming, changelog-first, merge commit) are in the **Release PRs** section of [CONTRIBUTING.md](../../../CONTRIBUTING.md). Read it first. The user typing this skill's name is their go-ahead to prepare the Release. Merging still waits for their confirmation in step 4.

1. **Find what's being released.**
   - Run `git fetch origin`.
   - Get the date of the last Release with `git log --first-parent origin/main -1 --format=%cI --grep='^chore(release)'`. If there's no Release yet, use the first commit's date.
   - List the PRs merged into `development` since then with `gh pr list -R Egpereira/portfolio --base development --state merged --search "merged:>=<date>" --json number,title,url`.
   - If none were merged, tell the user there's nothing to release and stop.
2. **Name it**: `chore(release): YYYY-MM-DD` with today's date. If today already has a Release on `main`, add `.2`, `.3`, and so on.
3. **Draft the changelog entry** in [CHANGELOG.md](../../../CHANGELOG.md):
   - Put it under the current month's heading, and create that heading at the top if the month is new.
   - Write one dated line per change a visitor would notice, worded for readers.
   - Leave out chores, CI work and dependency updates unless they change something visible.
4. **Show the user** the Release name, the included PRs and the changelog entry. Wait for them to approve or edit. That approval also covers both merges below.
5. **Merge the changelog PR.**
   - Create branch `docs/changelog-YYYY-MM-DD` from `origin/development` and commit with `docs(changelog): add entry for YYYY-MM-DD`.
   - Push it and open a PR into `development`.
   - Wait for checks with `gh pr checks <n> --watch`, then merge with `gh pr merge <n> --rebase --delete-branch`.
   - If a check fails, stop and report it.
6. **Merge the Release PR.**
   - Collect the issues each included PR closes, read from the **Related issues** section of its body as described in CONTRIBUTING.md's **Status on the board**.
   - Open a PR from `development` into `main` with the Release name as the title. The body follows `.github/PULL_REQUEST_TEMPLATE/release.md`: it repeats the changelog entry, lists the included PRs, and has one `Closes #<issue>` line per collected issue. `main` is the default branch, so those issues close when the Release merges, which is when they reach Production.
   - Wait for checks, then merge with `gh pr merge <n> --merge`. Always use a merge commit here, never rebase.
7. **Move the released issues to In Production**: set every issue collected in step 6 to **In Production**, as described in CONTRIBUTING.md's **Status on the board**. Do this after the merge, so it overrides the board's own "closed" automation.
8. **Verify.**
   - `git fetch origin && git log --first-parent origin/main -1 --oneline` shows the Release.
   - Once hosting exists, open Production and check that the changes are live.

Finish by giving the user the Release PR URL and the changelog entry.
