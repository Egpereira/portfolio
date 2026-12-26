# eduardopereira.dev

Source for Eduardo Pereira's personal site: a portfolio, an extended résumé and a place for writing, in English and Brazilian Portuguese. It is built with [Astro](https://astro.build), TypeScript and React islands, and hosted on Cloudflare.

The repository is meant to be read, too: how the site is built, tested and released is part of what it shows.

## Run it

You need [nvm](https://github.com/nvm-sh/nvm) (or another way to get the Node version in `.nvmrc`) and [corepack](https://github.com/nodejs/corepack), which provides the pinned pnpm version.

```sh
nvm use                                   # Node version from .nvmrc
npm install -g corepack && corepack enable  # once per Node install
pnpm install                              # also installs the git hooks
pnpm dev                                  # starts the dev server in the background
```

The dev server runs at http://localhost:4321. Stop it with `pnpm astro dev stop`.

The other scripts (build, type-check, lint, format) are listed in `package.json`. `pnpm build` also prints the Résumé to a PDF in each language with Playwright. On macOS and Windows, install its Chromium once with `pnpm exec playwright install chromium`; on Linux, including CI and Cloudflare, the build uses `@sparticuz/chromium`, which brings its own system libraries. During `pnpm dev`, the same addresses (`/eduardo-pereira-resume.pdf`, `/pt-br/eduardo-pereira-curriculo.pdf`) print the current page on each request, so the PDFs are always up to date. `pnpm lint` and `pnpm check` run the same checks as the git hooks and CI.

## Test it

| Command | What it checks | When it runs |
| --- | --- | --- |
| `pnpm test` | Unit tests (Vitest) for the logic in `src/`, in `*.test.ts` files next to the code | on push and in CI |
| `pnpm test:e2e` | Journeys through the built site in Chromium, Firefox and WebKit (navigation, language menu, theme toggle, disclosure, 404, the design system's swatches), and axe on every page in both themes; see `playwright.config.ts` and `tests/e2e/` | in CI |
| `pnpm test:lighthouse` | Performance, accessibility, best practices and SEO budgets on the main English pages; see `lighthouserc.cjs` | in CI |

Run `pnpm build` before the last two: they serve `dist/` with `wrangler dev`, the way Cloudflare does. Install their browsers once with `pnpm exec playwright install chromium firefox webkit`. Browsers can be dropped from `playwright.config.ts` if CI gets too slow.

Optionally, clone the Brag inbox into `brag/inbox/`. It's a private repo and the site builds without it; see [brag/README.md](brag/README.md).

```sh
gh repo clone Egpereira/brag-inbox brag/inbox
```

## How it ships

The site is a static build served by Cloudflare Workers ([ADR-0005](docs/adr/0005-cloudflare-workers-static-assets.md)). Cloudflare builds and deploys every push itself (Workers Builds), using `wrangler.jsonc`:

| Branch | Deployed to |
| --- | --- |
| `main` | Production, eduardopereira.dev |
| `development` | Development environment, development.preview.eduardopereira.dev |
| any feature branch | a Preview at `<branch>.preview.eduardopereira.dev` (with `/` in the branch name turned into `-`, e.g. `feat-17-language-switcher`), linked from its pull request |

- Feature branches merge into `development`; Releases merge `development` into `main`.
- Work is tracked in the [Portfolio project](https://github.com/users/Egpereira/projects/1).

The full workflow (issues, commits, pull requests, Releases) is in [CONTRIBUTING.md](CONTRIBUTING.md).

Besides the pages, `pnpm build` generates what search engines, link previews and AI tools read:

| What | From |
| --- | --- |
| A meta description, canonical URL and Open Graph tags on every page; JSON-LD `Person` on Home | `BaseLayout`'s `description`, `heading` and `jsonLd`, with the descriptions in `src/i18n/ui.ts` |
| `/sitemap-index.xml`, with each page's other language | `@astrojs/sitemap` in `astro.config.mjs` |
| `/robots.txt`, open to every crawler, AI search included | `public/robots.txt` |
| `/llms.txt`, the site in Markdown for AI tools | `src/pages/llms.txt.ts`, from the master record |
| An Open Graph image per page at `/og/<path>/card.png`, and the icons in `/icons/` | `src/integrations/social-images.ts`, which screenshots the template `src/pages/card.astro` with Playwright and then deletes it |

The images and icons only exist after a build; `pnpm dev` doesn't serve them.

A missing address gets the not-found page in its language, with a 404 status: Cloudflare serves the nearest `404.html` (`not_found_handling` in `wrangler.jsonc`), and the build renames the Portuguese page to `pt-br/404.html` so it is found. To try it, build and run `pnpm exec wrangler dev`.

The build ends with checks (`src/integrations/build-checks.ts`) and fails, listing every problem, when a page links to a missing page or anchor, uses an id more than once, has no title or description, contains placeholder text ("coming soon", "em breve", "lorem", or "TODO", "TBD" and "FIXME" in capitals), or exists in only one language.

## The master record

The site's profile, experience and Projects come from one typed source, the master record ([GLOSSARY.md](GLOSSARY.md)):

| What | Where |
| --- | --- |
| Name, headline, intro, Target roles, location (country, time zone and availability) and links | `src/data/profile.ts` |
| One file per role: title, organisation, dates, a short summary in both languages, skills, Engagements, links to its Brag entries, the Résumé's bullets in both languages (`resume`; a role without them gets one line under Earlier experience), and `hidden: true` to keep a role off the site | `src/content/experience/*.yaml` |
| What only the Résumé shows: industries served, skill groups, education, the certifications it names and spoken languages | `src/data/resume.ts` |
| Every course, certification and membership, listed on the About page | `src/data/credentials.ts` |
| One file per Project: title, outcome, one-sentence impact and role in both languages, dates, skills, evidence, and `draft: true` to show it only in `pnpm dev` | `src/content/projects/<slug>.yaml` |
| A Project's deep dive, one file per language: the problem, success criteria, approach, tradeoffs, outcome, lessons and next steps, and how AI was involved | `src/content/projects/<slug>/en.yaml`, `pt-br.yaml` |
| Skill names a role or Project may use, and Client industries | `src/data/skills.ts`, `src/data/industries.ts` |

The schemas are in `src/content.config.ts`.

A role's `highlights` point at Brag entry headings as `brag/entries/<file>.md#<heading-slug>`. The build fails if one points at a missing file, an uncurated entry or a missing heading, and also on a skill or industry missing from those lists or an end date before its start. To use a new skill or industry, add it to its list first. A Project needs at least one piece of evidence with a link and a deep dive in both languages, or the build fails.

`pnpm build` turns the record into `portfolio.json`, in the format the [ai-era-job-kit](https://github.com/Vets-Who-Code/ai-era-job-kit) scoring scripts read, with Projects as its `artifacts`. The build moves it to the repository root, so it is never deployed, and git ignores it. **Never edit it by hand**: change the master record and rebuild. Pass `--portfolio portfolio.json` to the kit's scripts.

## Where things are explained

| Document | What it covers |
| --- | --- |
| [GLOSSARY.md](GLOSSARY.md) | The project's vocabulary: Project, Post, Translation, Release and the environments |
| [docs/adr/](docs/adr/) | Decision records: why Astro, Cloudflare, native HTML with React Aria where needed, and plain CSS |
| [docs/styling.md](docs/styling.md) | How CSS and markup are written |
| [brag/README.md](brag/README.md) | The brag database: raw notes kept private, curated entries published |
| [docs/hosting.md](docs/hosting.md) | Cloudflare settings outside the repo, and how to share a draft with a reviewer |
| [CONTRIBUTING.md](CONTRIBUTING.md) | How work moves from issue to Production |
| [AGENTS.md](AGENTS.md) | Instructions for AI coding agents working in this repo |

## Licence

The **code** is released under the [MIT License](LICENSE).

The **content** is not: the text in `src/content/`, and all images, are © Eduardo Pereira, all rights reserved. Translations of other people's work follow the terms of the original author, credited on each one.
