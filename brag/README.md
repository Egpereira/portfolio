# Brag database

A running record of work done, used as the source for the résumé, the About page and Project write-ups. Terms (Brag inbox, Brag entry, Client industry, Project) are defined in [GLOSSARY.md](../GLOSSARY.md).

| Folder | What goes in it | Committed |
| --- | --- | --- |
| `inbox/` | Raw notes: exports from the company Notion, PR lists, review feedback, anything unedited | **No** (git-ignored) |
| `entries/` | Curated Brag entries, safe to publish | Yes, and public |

## Moving a note from the inbox to an entry

Everything in `entries/` is public the moment it is committed, so an entry is written as if it were already on the site. These are the defaults; anything that departs from them is confirmed by Eduardo before it is committed. When drafting, leave an `[ask: …]` note instead of deciding.

- **Clients**: name the Client industry (insurance, agriculture, entertainment, communications…) unless Eduardo confirms the client's name can be used, for example because the work is public or the client agreed. Employer names are fine.
- **Confidential details**: leave out internal system names, unreleased features, revenue and other numbers the employer hasn't made public, unless confirmed.
- **People**: colleagues are named only with their permission. No city (location is "Brazil") and no family details.
- **Numbers**: only ones that can be defended, with where they came from.

The ai-era-job-kit plugin can help: its `brag-curator` agent drafts entries from the newest inbox file, and `friday_setup.py --promote` moves a curated file into `entries/` after its safety checks.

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
