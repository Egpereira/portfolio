# Contributing

How work is tracked, committed and merged in this repo. Terms such as Release, Preview and Development environment are defined in [GLOSSARY.md](GLOSSARY.md); architectural decisions live in [docs/adr/](docs/adr/).

## Branches

- `main` builds Production. It only receives Release PRs from `development`.
- `development` builds the Development environment. Feature PRs target it. `main` is the repository's default branch, so a PR opened on GitHub's website needs its base switched to `development`.
- Feature branches start from `development` and are named `<type>/<issue-number>-<short-slug>`, using the commit types below (for example `feat/18-theme-toggle`). Without an issue, the number is left out (`chore/update-readme`). They may be force-pushed; `main` and `development` may not.

## Issues

Every piece of work starts as an issue in the [Portfolio GitHub Project](https://github.com/users/Egpereira/projects/1) (issues are added to it automatically). An issue has:

1. **Title**: an imperative phrase saying what will exist when it is done ("Add the theme toggle").
2. **Summary**: one or two sentences on what and why.
3. **Acceptance criteria**: a `## Acceptance criteria` checklist (`- [ ]`). Each item is checkable by looking at the result.
4. **References** (optional): a `## References` list of ADRs, docs or external links.
5. **One label**: `feat`, `chore`, `ci`, `design`, `content`, `documentation`, `bug` or `question`. The `accessibility` label is for barriers someone reports, as described in [ACCESSIBILITY.md](ACCESSIBILITY.md).
6. **A milestone**, or none for the backlog.

### Status on the board

| Status | Meaning | Set when |
| --- | --- | --- |
| Todo | Not started | the issue is created |
| In Progress | Being worked on | its branch is created |
| Done | Merged into `development`, waiting for a Release | its feature PR merges (automatic) |
| In Production | Live in Production; the issue is closed | the Release that contains it merges, or, for work done only in GitHub or Cloudflare settings, as soon as it is applied |

Two things move issues automatically. The `issues-done-on-merge` workflow sets an issue to Done when a feature PR that closes it merges into `development`; it uses the `PROJECT_TOKEN` repo secret, a classic personal access token with only the `project` scope that expires yearly and must then be replaced. The board's own workflows close an issue when it reaches In Production, and move a closed issue to In Production.

To set an issue's Status from the terminal, get its item ID with `gh project item-list 1 --owner Egpereira --format json --limit 100` (the item whose `content.number` is the issue), then run:

```sh
gh project item-edit --project-id PVT_kwHOALtNS84Bth5i --field-id PVTSSF_lAHOALtNS84Bth5izhrq9cU --id <item-id> --single-select-option-id <option-id>
```

Option IDs: Todo `f75ad846`, In Progress `47fc9ee4`, Done `98236657`, In Production `240eccea`.

To find the issues a PR closes, read the **Related issues** section of its body. The section is a list: `- Closes #n` (or `Fixes`, `Resolves`) for each issue the PR completes, and `- Related to #n` for issues it only touches. Only the closing items count, so issue numbers mentioned anywhere else, or as `Related to`, never move an issue. GitHub only links `Closes #n` for PRs into the default branch (`main`), so for a feature PR into `development` its `closingIssuesReferences` field stays empty and the body is the source:

```sh
gh pr view <n> --json body --jq .body \
  | awk '/^## Related issues/ {f=1; next} /^## / {f=0} f' \
  | grep -oiE '^[[:space:]]*([-*][[:space:]]+)?(close[sd]?|fix(e[sd])?|resolve[sd]?) #[0-9]+' | grep -oE '[0-9]+'
```

## Commits

Commits follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<optional scope>): <summary>
```

- **type**: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore` or `revert`.
- **summary**: a short imperative phrase in lower case that sums up what was done, with no trailing period. The whole first line is at most 72 characters.
- **body**: usually none. At most a line or two on *why*, when the summary cannot carry it. Details belong in the PR.

```
feat(i18n): add the language switcher
fix: keep focus visible on dark theme links
docs: record the hosting decision
```

### One commit per change

A PR normally holds **one commit** describing the whole change. It holds more only when the PR contains separate changes that would make sense to revert independently; then there is one commit per such change. Work-in-progress, review fixes and back-and-forth never reach `development` as separate commits:

- To change the latest commit: `git commit --amend`.
- To change an earlier commit in the branch: `git commit --fixup <sha>`, then `git rebase -i --autosquash origin/development` (with `GIT_SEQUENCE_EDITOR=:` to accept the plan without an editor).
- Then `git push --force-with-lease`.

### Git hooks

`pnpm install` installs git hooks (configured in `lefthook.yml`). Before each commit they format and lint the staged files, they check the commit message against the format above, and before each push they run the full lint, type-check and unit tests. If a hook fails, fix the cause and try again. CI runs the same checks, so skipping a hook only moves the failure to the PR.

## Pull requests

- **Title**: in commit format. For a single-commit PR, the title is that commit's first line.
- **Body**, following `.github/pull_request_template.md`:
  - **What and why**: a short paragraph.
  - **Related issues**: a `## Related issues` list with a `- Closes #<issue>` item for each issue it completes, and `- Related to #<issue>` for issues it only touches.
  - **How it was tested**: commands run and what was checked by hand.
  - **Screenshots** for visual changes, in both themes.
  - **Docs**: which docs this PR updated, or why none needed it (see [Keeping docs current](#keeping-docs-current)).
- **Metadata**: the PR gets the same label and milestone as its issue, and its author as assignee. PRs are not added to the Portfolio project, which tracks issues only. Branches for an issue are created with `gh issue develop`, so the issue lists them under **Development**.
- **Merging**:
  - Feature PRs into `development` use **rebase and merge**, so their commits land unchanged and history stays linear.
  - Release PRs into `main` use a **merge commit**, so `main` and `development` keep the same commits.
  - Squash merging is disabled.

### Release PRs

- From `development` into `main`, titled `chore(release): YYYY-MM-DD`. For a second Release on the same day, add `.2` (then `.3`, …): `chore(release): 2026-11-28.2`.
- Before opening it, merge a PR into `development` titled `docs(changelog): add entry for YYYY-MM-DD` that adds the reader-facing entry to [CHANGELOG.md](CHANGELOG.md).
- The Release PR body follows `.github/PULL_REQUEST_TEMPLATE/release.md` (on GitHub, add `?template=release.md` to the new-PR URL): it lists the PRs included, repeats that changelog entry, and has a `Closes #<issue>` line for every issue those PRs close. Issues therefore close when their work reaches Production.
- `git log --first-parent main` then reads as the list of Releases.
- In Claude Code, `/create-release` runs all of this from the terminal.

## Dependency updates

[Renovate](https://docs.renovatebot.com) keeps dependencies current, configured in `renovate.json`:

- It opens PRs into `development` once a week, early on Monday (São Paulo time), and lists everything pending in a **Dependency Dashboard** issue.
- Related packages arrive together (Astro, React, lint and hooks, Cloudflare, GitHub Actions), and the lockfile is refreshed weekly.
- A new version is only proposed once it has been published for 3 days, which gives the ecosystem time to catch a compromised release.
- Minor, patch and digest updates merge on their own (rebase) once CI passes. Major updates wait for review.
- TypeScript is held below 7 until `astro check` supports it; the rule says when to lift it.

Renovate reads its configuration from `main`, so changes to `renovate.json` take effect at the next Release.

## Keeping docs current

Docs change in the same commit as the behaviour they describe. Each doc owns one subject:

| When a change affects… | Update |
| --- | --- |
| how to install, run, build or deploy | [README.md](README.md) |
| hosting, domains, Access, email or any other Cloudflare dashboard setting | [docs/hosting.md](docs/hosting.md) |
| branches, issues, commits, PRs or Releases | this file, and the skills in `.claude/skills/` that carry its steps |
| how CSS or markup is written | [docs/styling.md](docs/styling.md) |
| the meaning of a project term | [GLOSSARY.md](GLOSSARY.md) |
| a decision recorded in [docs/adr/](docs/adr/) | a **new** record that supersedes the old one; set the old one's status to `superseded by ADR-NNNN` |
| what agents need to know | [AGENTS.md](AGENTS.md) |
| how dependencies are updated | this file (Dependency updates) and `renovate.json` |
| something visitors would notice | [CHANGELOG.md](CHANGELOG.md), at Release time |

Docs point to the environment instead of copying it. Name the `package.json` script or config file rather than repeating its contents, so there is nothing to go stale.

