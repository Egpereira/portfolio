---
status: accepted
---

# Cloudflare Workers static assets, with branch previews on the site's own domain

Supersedes [ADR-0002](0002-cloudflare-hosting-with-access-protected-environments.md), which chose Cloudflare but assumed a Development environment at dev.eduardopereira.dev.

The site is hosted on Cloudflare, where its domain is already registered, as a Worker that only serves the static files Astro builds (no server code, no adapter). Workers Builds deploys `main` to Production at eduardopereira.dev and uploads every other branch as a preview served at `<branch>.eduardopereira.dev`, so the `development` branch is the Development environment at development.eduardopereira.dev. Everything except Production is behind Cloudflare Access and sends `X-Robots-Tag: noindex`, so a draft can be shared with chosen reviewers without being public or indexed.

## Considered Options

- **Cloudflare Pages**: can point a fixed name such as dev.eduardopereira.dev at a branch and has a one-click Access setting for previews, but Cloudflare now recommends Workers for new projects and publishes a migration path away from Pages.
- **Vercel / Netlify**: equally good previews, but DNS would be split across two providers, and protecting previews is a paid feature.
- **GitHub Pages**: no per-PR previews and no access control.
