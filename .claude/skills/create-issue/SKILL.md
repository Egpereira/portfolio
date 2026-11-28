---
name: create-issue
description: Create a GitHub issue in this repo's Portfolio project. Use when asked to create, file, open or draft an issue, or when work comes up that should be tracked rather than done now.
---

# Create an issue

The issue structure (title, summary, acceptance criteria, references, label, milestone) is defined in the **Issues** section of [CONTRIBUTING.md](../../../CONTRIBUTING.md). Read it first; this skill only adds the steps.

1. **Check for duplicates**: `gh issue list -R Egpereira/portfolio --state all --search "<keywords>"`. If an open issue already covers the work, propose editing it instead. Done when you have either found no duplicate or the user has chosen.
2. **Pick the milestone** from the live list (`gh api repos/Egpereira/portfolio/milestones --jq '.[].title'`), or none for the backlog. Pick the one label that fits.
3. **Draft** the issue following CONTRIBUTING.md. Use the terms in [GLOSSARY.md](../../../GLOSSARY.md) exactly. Each acceptance criterion must be checkable by looking at the result; rewrite any that are not. Respect the privacy rules: no client names (use the Client industry) and no city.
4. **Show the draft** (title, label, milestone, body) and wait for the user's approval. Creating an issue is public. Done when the user approves or edits it.
5. **Create** it with `gh issue create -R Egpereira/portfolio --title … --body … --label … [--milestone …]`.
6. **Confirm it is in the [Portfolio project](https://github.com/users/Egpereira/projects/1)**: `gh project item-list 1 --owner Egpereira --format json` should include the new issue (issues are added automatically). If not, run `gh project item-add 1 --owner Egpereira --url <issue-url>`.

Finish by giving the user the issue URL.
