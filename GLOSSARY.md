# Portfolio

Eduardo Pereira's personal site: a portfolio, an extended résumé and a personal space for writing, published in English and Brazilian Portuguese.

## Positioning

**Target role**:
A job title the site is positioned for, named in market-standard terms, with no fixed seniority. Currently Software Engineer; others are added as Eduardo's experience and skills are matched to them.
_Avoid_: Track, position, job

## Showcase

**Project**:
A body of work presented with a deep dive (problem, decisions, tradeoffs, outcome, role, AI involvement) and at least one piece of checkable evidence. May be personal work or anonymized client work; the portfolio itself is not a Project.
_Avoid_: Artifact, case study, work

**Project candidate**:
Work intended to become a Project once its listed prerequisites (evidence, demo, tests, privacy cleanup) are met. Never shown on the site.
_Avoid_: Draft project, upcoming project

**Client industry**:
The sector a client project belongs to (e.g. insurance, agriculture, entertainment, communications), used in place of the client's name by default. Employer names may appear; a client's name appears only when Eduardo has confirmed it can.
_Avoid_: Client, customer (when naming them)

**Accessibility statement**:
The public declaration of the accessibility standard the site targets, its known limitations and how to report a barrier; published both on the site and as the repository's ACCESSIBILITY.md.
_Avoid_: Accessibility page (ambiguous with a Skill page)

**Decision record**:
A written decision with its context, alternatives and tradeoffs, authored once and read both in the repository and on the site.
_Avoid_: ADR (on the site), decision log

## Writing

**Post**:
A piece of writing authored by Eduardo, written in one language.
_Avoid_: Article, entry

**Localized version**:
Eduardo's own rendering of one of his Posts in the other site language.
_Avoid_: Translation (reserved for others' work)

**Translation**:
A Portuguese rendering, by Eduardo and with the author's permission, of someone else's original work; it always credits and links the original.
_Avoid_: Repost, localized version

**Translation notice**:
The English page that stands in for a Translation: it explains that the content is a Portuguese translation and links to the original. It never redirects.
_Avoid_: Redirect, stub

## Environments

**Production**:
The public site at eduardopereira.dev, built from `main`.
_Avoid_: Live, prod (in writing)

**Development environment**:
The deployed, access-protected, non-indexed site at development.preview.eduardopereira.dev, built from the `development` branch.
_Avoid_: Staging, dev (ambiguous with a local machine)

**Preview**:
A throwaway, access-protected deployment of a single feature branch at `<branch>.preview.eduardopereira.dev`, used to review a pull request or share a draft Post with chosen reviewers.
_Avoid_: Staging, review app

**Release**:
Bringing the Development environment's changes into Production. Releases are named by date (with a counter for a second one on the same day), never by version number.
_Avoid_: Version, deploy (when meaning a release)

**Local**:
The site running on Eduardo's own machine.
_Avoid_: Dev, development

## Career record

**Brag inbox**:
The private, never-published holding area for raw notes about work done, including exports from the company Notion and commit pulls. It is its own private repo, cloned into `brag/inbox/`, which this repo git-ignores.
_Avoid_: Raw data, brag/raw

**Brag entry**:
A curated, public-safe record of one accomplishment (what changed, impact, skills, proof), with client names replaced by their Client industry unless confirmed otherwise.
_Avoid_: Achievement, highlight (when meaning the record itself)

**Engagement**:
A piece of client work within one role in the master record, described by its Client industry, what was built and the stack used.
_Avoid_: Project (reserved for the showcase), assignment

**Master record**:
The single source of truth for profile, headline, experience and Projects, from which the site, the résumé and profile checks are all derived.
_Avoid_: Résumé data, profile config
