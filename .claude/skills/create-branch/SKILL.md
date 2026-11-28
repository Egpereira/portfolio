---
name: create-branch
description: Start work in this repo by creating a feature branch from development, named from an issue or a description. Use when asked to start, begin or pick up work, or to create a branch.
---

# Create a branch

Branch naming is in the **Branches** section of [CONTRIBUTING.md](../../../CONTRIBUTING.md). Read it first; this skill only adds the steps.

1. **Check the working tree**: run `git status --short`. If there are uncommitted changes, ask the user whether to bring them onto the new branch, commit them first, or stash them. Done when the tree is clean or the user has chosen.
2. **Find the issue.**
   - If the user named one (`#17`, a URL or a title), read it with `gh issue view <n> -R Egpereira/portfolio --json number,title,labels,state`.
   - If the issue is closed, say so and ask before continuing.
   - If no issue was named, look for a matching open one with `gh issue list -R Egpereira/portfolio --search "<keywords>"`. If none fits, offer to create one with the `create-issue` skill, since all work starts as an issue. If the user declines, continue without one.
3. **Pick the type** from the issue's label:

   | Label | Type |
   | --- | --- |
   | `feat`, `design`, `content` | `feat` |
   | `bug` | `fix` |
   | `documentation` | `docs` |
   | `ci` | `ci` |
   | `chore` | `chore` |

   Choose a different commit type when the planned work clearly is one, for example `refactor` or `test`. Without an issue, pick the type from the description.
4. **Build the name**:
   - With an issue: `<type>/<issue-number>-<slug>`, for example `feat/17-language-switcher`.
   - Without one: `<type>/<slug>`.
   - The slug is the issue title or description's key words, in lower case, joined by hyphens, with filler words (`add`, `the`, `a`, `and`) dropped. Keep it at most 40 characters.
5. **Create it from the latest `development`**: `git fetch origin`, check that the name exists neither locally nor on `origin`, then `git switch --no-track -c <name> origin/development`.
6. **Mark the issue as started** (only when there is an issue):
   - Run `gh issue edit <n> -R Egpereira/portfolio --add-assignee @me`.
   - Set its Status to **In Progress** in the [Portfolio project](https://github.com/users/Egpereira/projects/1): find the item ID with `gh project item-list 1 --owner Egpereira --format json`, then run `gh project item-edit --project-id PVT_kwHOALtNS84Bth5i --id <item-id> --field-id PVTSSF_lAHOALtNS84Bth5izhrq9cU --single-select-option-id 47fc9ee4`.

Finish by telling the user the branch name and, if there is one, the issue it belongs to.
