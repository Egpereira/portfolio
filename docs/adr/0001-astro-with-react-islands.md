---
status: accepted
---

# Astro with React islands, not Next.js

The site is mostly content (Projects, Posts, Translations, Decision records) published in two languages, so we use Astro with strict TypeScript: typed content collections, built-in i18n routing and zero JavaScript by default give strong performance and SEO with little setup. Interactivity (micro-animations that need state or physics, the theme toggle) is written as React islands, hydrated only where used; everything else, including most animation, is CSS-first.

## Considered Options

- **Next.js**: what my other recent work uses, and React-native end to end, but it ships more JavaScript and needs more setup for a static, bilingual content site. Not needed for what this site does.
- **A hand-rolled generator**: minimal, but it would not show component architecture, which matters for the roles this site targets.

React stays the island framework because it is the most common in Product and Design Engineer job postings, and I already know Astro by having used it before.
