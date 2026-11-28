---
status: superseded by ADR-0005
---

# Cloudflare hosting, with access-protected non-production environments

The domain eduardopereira.dev is already registered on Cloudflare, so the site is hosted there too: DNS and HTTPS need no extra setup, every pull request gets a Preview URL, the `development` branch gets a fixed Development environment at dev.eduardopereira.dev, and edge locations in both Brazil and the US keep the site fast for both audiences. Everything except Production is behind Cloudflare Access (an email one-time code, no shared passwords) and sends `X-Robots-Tag: noindex`, so a draft Post can be shared with chosen reviewers by email without being public or indexed.

## Considered Options

- **Vercel / Netlify**: equally good previews, but DNS would be split across two providers and protecting previews with a password is a paid feature.
- **GitHub Pages**: it has no per-PR previews and no access control.
