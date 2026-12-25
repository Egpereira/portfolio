# Hosting

How the site is hosted on Cloudflare, and every setting that lives in the Cloudflare dashboard rather than in this repository. The reasoning is in [ADR-0005](adr/0005-cloudflare-workers-static-assets.md). If the dashboard setup is ever lost, this page is how to rebuild it.

## What lives in the repository

- [`wrangler.jsonc`](../wrangler.jsonc): the Worker (`portfolio`), which serves Astro's `dist/` folder. It switches off the `workers.dev` addresses and enables previews.
- [`public/_headers`](../public/_headers): sends `X-Robots-Tag: noindex, nofollow` on every `*.preview.eduardopereira.dev` address, so the Development environment and Previews stay out of search engines. Production is not matched. It also caches everything in `/_astro/` for a year (`immutable`): those files are named by their content hash, and without this, Cloudflare's default `max-age=0, must-revalidate` made the browser check each font again on every page, so titles flashed in their fallback font.

## Worker: build settings

In **Workers & Pages → portfolio → Settings → Build**, connected to the `Egpereira/portfolio` GitHub repository:

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Build command | `pnpm run build` |
| Deploy command | `pnpm exec wrangler deploy` |
| Preview command | `npx wrangler preview` |
| Preview builds | enabled (every other branch) |
| Build variable | `WRANGLER_SEND_METRICS` = `false` |

Node.js comes from `.nvmrc` and pnpm from `packageManager` in `package.json`. The build prints the Résumé PDFs into `dist/` with Playwright and `@sparticuz/chromium`, a headless Chromium that brings the system libraries the build image lacks. Cloudflare reports each build as a **Workers Builds** check on the commit.

## Worker: domains

In **Workers & Pages → portfolio → Domains**:

| Hostname | Enabled for | Serves |
| --- | --- | --- |
| `eduardopereira.dev` | Production | `main` |
| `preview.eduardopereira.dev` | Preview | every other branch at `<branch>.preview.eduardopereira.dev`, with `/` in the branch name turned into `-` |

Cloudflare creates the DNS records and HTTPS certificates for both, including the `*.preview.eduardopereira.dev` wildcard. Production and previews can't share a hostname, which is why previews use the `preview.` subdomain.

## Access: who can open previews

The Development environment and every Preview sit behind Cloudflare Access. Production is public.

- **Where**: **Workers & Pages → portfolio → Access**, scope **Previews only**, policy `Owner and reviewers`, session 24 hours. Turning this on creates an Access application named after the Worker in **Zero Trust → Access controls → Applications**.
- **Login**: that application's **Authentication** accepts only **One-time PIN**, with **Apply instant authentication** on. The visitor enters their email and receives a code; there are no passwords. Without this change the application uses Cloudflare account login, which only account members can pass.
- **Policy**: `Owner and reviewers` (Allow), in **Zero Trust → Access controls → Policies**. Its single Include rule is **Emails**, listing everyone allowed in.
- **Login page**: the team domain is `eduardopereira-dev.cloudflareaccess.com` (**Zero Trust → Settings → Team domain**); the name shown on the page is set in **Reusable components → Custom pages → Access login page**.
- **Keep a single application.** A separate self-hosted application on `*.preview.eduardopereira.dev` overrides the Worker's application and brings back the Cloudflare account login. Protect previews only through the Worker's **Access** tab.

### Sharing a draft with a reviewer

1. In **Zero Trust → Access controls → Policies → Owner and reviewers**, add the reviewer's email to the **Emails** value and save.
2. Send them the Preview link from the pull request (or the Development environment link).
3. They open it, enter their email, and use the code they receive.
4. When the review is done, remove their email from the policy.

## Email

The public contact address is `hello@eduardopereira.dev`. **Email Routing** (on the eduardopereira.dev zone, **Email → Email Routing**) forwards it to the owner's personal inbox, so that address never appears on the site.

- **Routing rule**: custom address `hello` → *Send to an email* → the verified destination address.
- **Catch-all**: off. Mail to any other address on the domain is rejected ("Address not found").
- **DNS**: Email Routing added three MX records (`route1`–`route3.mx.cloudflare.net`) and an SPF TXT record (`v=spf1 include:_spf.mx.cloudflare.net ~all`). They don't affect the site.
- **Receive only**: replies are sent from the personal inbox's own address. Sending as `hello@` would need a separate sending service.
- **Activity log**: **Email Routing → Activity log** shows whether a message was forwarded or rejected.

## Web Analytics

Cloudflare Web Analytics measures real visitors' Core Web Vitals ([ADR-0008](adr/0008-goatcounter-and-cloudflare-web-analytics.md)). In **Analytics & Logs → Web Analytics**, the `eduardopereira.dev` site is set to **Enable with JS Snippet installation**, and `src/scripts/analytics.ts` loads the snippet on Production only, with the site token from that page. The automatic option (**Enable**) never added the snippet, since the site is served as Worker static assets, and it would cover previews if it did. Visits and events are in GoatCounter, outside Cloudflare.

## GitHub side

The board automation's `PROJECT_TOKEN` secret is described in [CONTRIBUTING.md](../CONTRIBUTING.md) (Status on the board), since it belongs to GitHub, not Cloudflare.
