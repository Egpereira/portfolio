# Brag database

A running record of work done, used as the source for the résumé, the About page and Project write-ups. Terms (Brag inbox, Brag entry, Client industry, Project) are defined in [GLOSSARY.md](../GLOSSARY.md).

| Folder | What goes in it | Committed |
| --- | --- | --- |
| `inbox/` | Raw notes: exports from the company Notion, commit and PR pulls, review feedback, anything unedited | **No**: a clone of a private repo, git-ignored here |
| `entries/` | Curated Brag entries, safe to publish | Yes, and public |

## The inbox repo

`brag/inbox/` is a clone of the private repo `Egpereira/brag-inbox`, so raw notes are backed up and can be added from any computer, including one without the portfolio. The portfolio's `.gitignore` keeps the folder out, so nothing in it is ever committed here; commit and push changes from inside the inbox instead. The site builds without it. To set it up:

```sh
gh repo clone Egpereira/brag-inbox brag/inbox
```

The inbox carries its own tools, described in its README:

- `brag-pull`, a script and Claude Code skill run from any repo you worked on. It writes your commits to `pulls/<project>/<repo>-<date>.md` and summarises them into deliveries.
- `brag-curate`, a Claude Code skill run from this repo. It turns a period's notes into entries in `entries/`, asks Eduardo every open question, then marks them curated and links them from the roles, following the rules below.
- One `pulls/<project>/summary.md` per project. Its front matter records the employer, the client, the Client industry and `public_name`: whether Eduardo has confirmed the client's name can be published.

## Moving a note from the inbox to an entry

Everything in `entries/` is public the moment it is committed, so an entry is written as if it were already on the site. These are the defaults; anything that departs from them is confirmed by Eduardo before it is committed. When drafting, leave an `[ask: …]` note instead of deciding.

- **Clients**: name the Client industry (insurance, agriculture, entertainment, communications…) unless the project's `public_name` in the inbox is `yes` or Eduardo confirms the client's name can be used, for example because the work is public or the client agreed. Employer names are fine.
- **Confidential details**: leave out internal system names, unreleased features, revenue and other numbers the employer hasn't made public, unless confirmed.
- **People**: colleagues are named only with their permission. No city (location is "Brazil") and no family details.
- **Numbers**: only ones that can be defended, with where they came from.

The ai-era-job-kit plugin can also help, with inbox files in its own weekly format: its `brag-curator` agent drafts entries from the newest inbox file, and `friday_setup.py --promote` moves a curated file into `entries/` after its safety checks. Both write inside the inbox clone, so commit what they add or remove there as well.

## Entry format

One file per period, named by its end date (`entries/2026-11-28.md`), in the format the kit's résumé tools read:

```md
---
type: brag-entry
period_start: 2026-11-01
period_end: 2026-11-28
status: curated
---

## <Repo or area>
### <Accomplishment: past tense, strong verb, what changed>
- Impact: <the number, or what changed for whom>
- Skills: <tools and practices it proves>
- Portfolio artifact: <the Project it feeds, or "new artifact candidate">
- Proof: <a public link, if there is one>
```

The kit calls a Project an "artifact"; the field name stays as the kit expects. Only entries with `status: curated` are used.

A role in the master record links an accomplishment as `brag/entries/<file>.md#<heading-slug>`, where the slug is the `###` heading in lower case with every run of other characters turned into `-`. The build checks that the link resolves.
