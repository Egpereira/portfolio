---
status: accepted
---

# GoatCounter for visits and events, Cloudflare Web Analytics for performance

The site counts visits and a few events with [GoatCounter](https://www.goatcounter.com), and measures real visitors' Core Web Vitals with Cloudflare Web Analytics. Neither sets cookies or stores personal data, so the site needs no consent banner.

GoatCounter counts page views on its own. `src/scripts/analytics.ts` adds events for what shows whether the site works: links to other sites (`outbound/<host>`), Résumé PDF downloads (`download/<file>`), and language and theme switches (`language/<code>`, `theme/<theme>`). Both scripts load only when the address is `eduardopereira.dev`, decided in the browser, so every environment gets the same build and Development, previews, local runs and tests never count.

## Considered Options

- **Umami Cloud (Hobby)**, the first plan in #30: events can carry properties and the dashboard filters by them, but its free tier caps monthly events and limits how long data is kept. This site needs a handful of events that a name can describe.
- **Cloudflare Web Analytics alone**: no custom events, so no answer to whether people download the PDF or use the language menu.
- **No analytics**: nothing to learn from the launch, or from where visitors go next.
