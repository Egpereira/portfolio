# Styling and markup rules

How CSS and markup are written in this repo. The reasoning behind the approach is in [ADR-0004](adr/0004-modern-css-without-a-utility-framework.md). The visual design itself (ink on paper, fonts, halftone, accent) is recorded in [ADR-0006](adr/0006-ink-on-paper-design.md).

## Where styles live

- **`.astro` components**: in the component's own `<style>` block, which Astro scopes automatically.
- **React islands**: in a `Component.module.css` file next to the component. Style React Aria's state attributes (`[data-focused]`, `[data-pressed]`) instead of adding state classes.
- **Global styles** sit in cascade layers, in this order: `reset`, `tokens`, `base`, `components`, `utilities`. Only `reset` and `base` style elements directly. `src/styles/utilities.css` holds the global helpers: `.visually-hidden` (hidden on screen, still read by screen readers) and `.full-bleed`. The order is declared once, in an inline `<style>` at the top of `BaseLayout`'s `<head>`, so it comes before any bundled CSS whatever the import order.
- **Component styles go inside `@layer components { … }`**. Astro's scoped styles are otherwise unlayered, and unlayered styles beat every layer, including `utilities`.
- **When a component's `<style>` passes about 150 lines**, split the component into smaller ones. Moving the CSS to another file is not the fix: a plain imported stylesheet is global, and a big style block usually means the component is doing too much.

## Reset

The `reset` layer is based on [Josh Comeau's custom CSS reset](https://www.joshwcomeau.com/css/custom-css-reset/).

## Tokens

- Tokens come in two levels:
  - **Primitives** (`src/styles/tokens/primitives.css`) hold the raw values: colour ramps such as `--neutral-900` and `--green-700`, the type scale (`--text-md`), spacing, borders and motion.
  - **Semantic tokens** (`src/styles/tokens/design.css`) name a role and point at a primitive: `--color-text`, `--color-accent`, `--font-size-body`, `--radius-card`, `--duration-short` and so on.
- Components use semantic tokens. The one exception is the spacing scale, which components use directly.
- Spacing is on an 8px grid: `--space-N` is N × 8px (`--space-1` is 8px, `--space-3` is 24px). `--space-half` (4px) and `--space-quarter` (2px) are only for tightly related items, such as an icon and its label.
- Colours are written with `light-dark()`, so each token carries its light and dark value and follows the visitor's `prefers-color-scheme`. To force a theme, set `--color-scheme` to `light` or `dark`; `base` applies it. The theme toggle does this by setting `data-theme` on the root element, which `tokens.preferences` turns into `--color-scheme`.
- Every text and UI colour pair meets WCAG 2.2 AA in both themes: 4.5:1 for text, 3:1 for borders, focus rings and icons. Every pair the site draws is listed in `colourPairs` in `src/data/design-tokens.ts`, where a unit test checks it in both themes; add a new pair there.
- The layers run `tokens.primitives`, then `tokens.design`, then `tokens.preferences`, which applies the visitor's accessibility preferences: the duration tokens become `0s` under `prefers-reduced-motion: reduce`, and `--pattern-page` becomes `none` under `prefers-contrast: more`.

## Layout

- Pages sit on a 3-column grid: a gutter, the content column and a gutter, with named lines so any child can span the full width. The template is the `--layout-columns` token, so the header, main content and footer all line up:

  ```css
  .main {
    display: grid;
    grid-template-columns: var(--layout-columns);
  }

  .main > * {
    grid-column: content;
  }
  ```

- A child opts into the full width with the global `.full-bleed` utility (`grid-column: full`).

- `--content-max` (70rem) caps the content column. `--gutter` keeps at least 16px on each side on small screens and grows to 48px on large ones.
- Running text is capped at `--measure` (65ch), about 65 characters per line, well under WCAG 1.4.8's 80. It is in `ch`, so it grows with the font.

## Mobile first

Write styles for the smallest screen first, then add what changes as space grows.

- The default styles, outside any query, are the small-screen layout.
- Larger layouts come in `min-width` queries, written as `(width >= …)`. Prefer container queries (`@container`) when a component's layout depends on the space it has, not on the whole viewport.
- Avoid `max-width` queries (`width < …`) that undo styles for small screens; turn them around so small screens get the defaults.

## Sizing with limits

Size things with limits and rules, not fixed values, so layouts survive zoom, larger default fonts and text spacing changes (WCAG 1.4.4, 1.4.10 and 1.4.12).

- Prefer `min()`, `max()`, `clamp()`, `minmax()`, `max-inline-size` and `min-block-size` over fixed `width` and `height`.
- Never give a box that holds text a fixed height; let its content size it.
- Minimums are fine: `min-inline-size` and `min-block-size` set a floor without stopping growth. Keep them small enough to fit a 320px-wide viewport.
- Interactive targets (buttons, nav links, icon buttons, form controls) aim for 44 × 44px, WCAG 2.5.5 Target Size (Enhanced, AAA), using `min-inline-size` and `min-block-size` of `--target-min`. Don't force it where a 44px box would look wrong, for example a short code like "EN" or links in a footer list; padding is often enough there. It is in `px` on purpose: the criterion is measured in CSS pixels, and as a floor it never stops the target growing with its text. Links inside running text are exempt, as the criterion allows; never shrink a target below the 24px AA minimum (2.5.8).
- Use `rem` for sizes tied to the root font size and `ch` or `em` for sizes tied to the text inside, never `px` for type or text containers. Borders, outlines, hairline details and minimum target sizes can stay in `px`.
- Let content wrap and grids reflow (`flex-wrap`, `auto-fit` with `minmax()`) instead of fixing column counts.

## Logical properties

Use logical properties, which follow the writing direction, instead of physical ones: `margin-inline` and `margin-block` instead of `margin-left`/`margin-top`, likewise `padding-inline`, `padding-block`, `inset-inline-start`, `border-block-end`, `inline-size` and `block-size`, `max-inline-size`, and `text-align: start`. They read as "along the line" and "across lines", and keep the layout correct if a language with another direction is ever added.

## Links

Links are underlined in the text colour. On hover the underline thickens and turns the accent colour; this lives in `base.css`, so a component only needs its own rule when it changes the underline at rest. The header is the exception: its nav links and controls drop the underline for a green bar (`--bar-thickness`) that grows from the centre on hover, stays under the current page and under the language button while its menu is open, and thickens when pressed.

## Icons and external links

- Icons come from [Phosphor](https://phosphoricons.com/) (`@phosphor-icons/core`): the bold weight for interface icons. Import each SVG on its own (`…/assets/bold/<name>-bold.svg?raw`), so only the icons used are bundled.
- The duotone weight is only for decorative art, such as the icons that peek out behind the About page's "Off the clock" cards. Those are listed in `src/components/interest-icons.ts`, and content names them by key.
- Decorative icons get `aria-hidden="true"`, and their meaning is also given in text. They are sized in `em`, so they follow the text they sit next to.
- Links to other sites use the `ExternalLink` component: it opens a new tab, shows the arrow-square-out icon, and adds a visually hidden "(external link, opens in a new tab)" in the page's language.

## Focus

Focus indicators meet WCAG 2.2 SC 2.4.13 Focus Appearance (AAA), not just the AA minimum.

- The default ring, set in `base`, is a 2px solid `--color-focus` outline with a 2px offset (`--focus-width`, `--focus-offset`). Never remove it without a replacement that meets the same bar.
- Anything with a hard shadow, such as buttons, uses `--focus-offset-raised` so the ring clears the shadow instead of running over it. A component with a bigger shadow uses its shadow offset plus `--focus-offset`.
- Where an outside ring would be cropped, use a negative offset so the ring sits on the component's own fill, clear of its border. On an accent fill, use `--color-focus-on-accent`.
- The ring needs 3:1 or more against every colour it covers, in both themes.

## Background patterns

- A pattern only runs behind the whole page where there is little continuous reading, such as Home, and then it stays faint.
- On pages with longer text, such as Posts, it fades out before the content starts, so the text sits on flat paper.
- Patterns stay static (no animation or parallax), low in contrast, and are removed under `prefers-contrast: more`.

## Motion

- Transitions and animations take their timing from the duration and easing tokens (`--duration-short`, `--duration-medium`, `--duration-long`, `--ease-out`, `--ease-spring`, and the header's `--duration-hover-*` and `--duration-icon-*`), so reduced motion is handled in one place.
- Hover goes in quicker than it comes out: the base transition is the slower `--ease-out` one, used when hover ends, and `:hover` swaps in a shorter duration with `--ease-spring`. A press is instant (`transition-duration: 0s`), since a click is about as short as a transition. Rotating icons use the slower `--duration-icon-*` tokens, because a sprung rotation at button speed reads as a jolt.
- Nothing sits rotated or skewed at rest, because angled content is harder to read. Tilt and lift are hover or focus effects only.
- Micro-interactions are welcome where they fit and help, never required.

## Type size

- Body text is **at least `1rem` (16px)**. The default reading size can be larger, but never smaller.
- Sizes below `1rem` are for small details only (captions, footnotes, metadata) and come from a dedicated token.
- Font sizes always come from the type-scale tokens, which are set in `rem`.

## Tokens, not hard-coded values

Font sizes, spacing (margin, padding, gap, inset) and colours always use a token (`var(--…)`), never a literal value. Keywords such as `0`, `auto`, `inherit`, `currentcolor` and `transparent` are fine. Only the token files themselves contain raw values.

## Selectors and classes

- In components, style **classes, not element selectors**. Write `.title`, not `h2`. This keeps styles independent of which heading level or element the content needs.
- **Every class in the markup has a rule, and every rule has a class in the markup.** Remove a class when it no longer has styles, and remove a rule when nothing uses it. Never leave a `class=""` attribute or an empty rule.
- Name classes for what the element *is* inside its component (`.title`, `.meta`), not for how it looks (`.big-purple`).

## Choosing elements

- **Use the element whose meaning and default display already fit**, so no CSS is needed to undo it.
  - Inline content goes in an inline element (`<span>`, `<a>`, `<em>`, `<time>`).
  - Block content goes in a block element (`<p>`, `<section>`, `<ul>`, `<div>`).
  - Use a `<div>` when you need a block, rather than a `<span>` set to `display: block`, and the reverse for inline.
- **Prefer semantic elements over generic ones**: `<nav>`, `<header>`, `<article>`, `<ul>` for lists, `<button>` for actions, `<a>` for navigation. Reach for `<div>` or `<span>` only when nothing more specific fits.
- **Lists without markers outside a `nav` get `role="list"`.** Safari drops list semantics from a `ul` or `ol` styled with `list-style: none`, so VoiceOver stops announcing it as a list and how many items it has. Lists inside a `nav` keep their semantics and don't need it.
- This rule is about choosing between generic elements, `<div>` and `<span>`. Changing the display of a meaningful element is fine when the design needs it, such as a link styled as a block or a list laid out with `flex` or `grid`.

## Print

Printing is for the Résumé, which the build also prints to PDF; other pages print plainly.

- `tokens.preferences` switches to light colours, drops the background pattern and swaps the type scale for a smaller one in points (`--print-text-*`, `--leading-print`) under `@media print`, so components keep using the same semantic tokens.
- The site header and footer, and the Résumé's download button, are hidden. Visually hidden text is removed too, since nothing reads it on paper and it would end up in the PDF's text.
- Browsers drop backgrounds when printing, so anything that relies on a background for contrast, such as the section caption boxes, gets a plain print style.
- Keep headings with what follows (`break-after: avoid`) and keep short blocks such as a bullet in one piece (`break-inside: avoid`), but let long blocks such as a whole role break across pages.
- Links in the Résumé are absolute, so they still work in the PDF.

## The design system page

`/design-system/` (and `/pt-br/design-system/`) documents the tokens and components. It reads token values from the token stylesheets, so no value is ever copied in, but it lists tokens and components by name:

- **A new or renamed semantic token**: add its name to its list in `src/data/design-tokens.ts` (a unit test fails on a listed token that doesn't exist), and say what it's for under `tokens.uses` in both `src/content/design-system/en.yaml` and `pt-br.yaml` (the build fails on a missing one). Spacing steps are picked up on their own.
- **A new reusable component**: add it to `documentedComponents` in `src/content.config.ts` with its file, its text (states, accessibility notes, the Magoo pages it follows) to both YAML files, and a live example in `src/components/design-system/DesignSystem.astro`. A component that can only appear once on a page, such as the skip link, gets `seeIt` instead of an example. Page layouts built from components aren't listed.
- **A new Magoo page**: add its English and Portuguese name and path to `src/data/magoo.ts`, which also holds the Magoo version the page cites and the author the intro credits.
- **A change to a component's states or behaviour**: update its entry in the same commit.

## What is checked automatically

Stylelint, run by the git hooks and in CI, fails on element selectors in components, empty rules and hard-coded font sizes, spacing or colours. Unused classes and the choice of elements are checked in review.
