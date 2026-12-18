---
status: superseded by ADR-0007
---

# Static Astro components, React Aria Components for interactive islands

Most of the site is static, so its components (layout, navigation, cards, typography) are `.astro` files rendering semantic HTML with no client JavaScript. Components that need interaction (theme toggle, language menu, dialogs, disclosures) are React islands built on React Aria Components, which are unstyled and handle keyboard, focus and screen reader behaviour well. Each component's interaction rules and acceptance criteria are taken from Magoo (magoo.cc), and every component is documented on the site's `/design-system` page.

## Considered Options

- **shadcn/ui**: widely used and quick to start, but it is Radix plus a recognisable visual style, which works against a site meant to look like nobody else's.
- **Building interactive primitives from scratch**: full control, but re-implementing focus management and ARIA patterns that React Aria already gets right adds risk with no benefit.
