---
status: accepted
---

# Modern CSS, no utility framework

Styles are written in plain modern CSS: design tokens as custom properties, cascade layers for ordering (reset, tokens, base, components, utilities), container queries, `:has()` and view transitions. Astro components use Astro's built-in scoped `<style>`; React islands use CSS Modules and style React Aria's state data attributes (`[data-focused]`, `[data-pressed]`). Because both are scoped automatically, no naming methodology such as BEM is required; class names only need to make sense within their component. Styles stay in the component's own file even when large; a component whose styles outgrow the file is split into smaller components rather than moving its CSS out, since a plain stylesheet imported into Astro is global, and using CSS Modules in `.astro` files too would add a second convention for the same job. The detailed rules are in [docs/styling.md](../styling.md).

## Considered Options

- **Tailwind CSS**: fast for prototyping and small sites, but the site relies on complex selectors and animation, and utility classes would clutter markup meant to be read as a code sample.
- **BEM across global stylesheets**: solves name collisions by convention, which scoped styles already solve automatically.
