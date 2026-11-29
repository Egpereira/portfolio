# Styling and markup rules

How CSS and markup are written in this repo. The reasoning behind the approach is in [ADR-0004](adr/0004-modern-css-without-a-utility-framework.md). The visual design itself (ink on paper, fonts, halftone, accent) is recorded in [ADR-0006](adr/0006-ink-on-paper-design.md).

## Where styles live

- **`.astro` components**: in the component's own `<style>` block, which Astro scopes automatically.
- **React islands**: in a `Component.module.css` file next to the component. Style React Aria's state attributes (`[data-focused]`, `[data-pressed]`) instead of adding state classes.
- **Global styles** sit in cascade layers, in this order: `reset`, `tokens`, `base`, `components`, `utilities`. Only `reset` and `base` style elements directly. The order is declared once in `src/styles/global.css`, which every page imports first.
- **Component styles go inside `@layer components { … }`**. Astro's scoped styles are otherwise unlayered, and unlayered styles beat every layer, including `utilities`.
- **When a component's `<style>` passes about 150 lines**, split the component into smaller ones. Moving the CSS to another file is not the fix: a plain imported stylesheet is global, and a big style block usually means the component is doing too much.

## Reset

The `reset` layer is based on [Josh Comeau's custom CSS reset](https://www.joshwcomeau.com/css/custom-css-reset/).

## Tokens

- Token names are semantic and shared: `--color-text`, `--color-accent`, `--space-3`, `--font-size-body`, `--radius-card`, `--duration-short` and so on. A token file only supplies values for those names, and defines every one of them.
- Colours are written with `light-dark()`, so each token carries its light and dark value and follows the visitor's `prefers-color-scheme`. To force a theme, set `--color-scheme` to `light` or `dark`; `base` applies it.
- Token files sit in the `tokens.design` sublayer. `tokens.preferences` comes after it and applies the visitor's accessibility preferences: the duration tokens become `0s` under `prefers-reduced-motion: reduce`, and `--pattern-page` becomes `none` under `prefers-contrast: more`.

## Background patterns

- A pattern only runs behind the whole page where there is little continuous reading, such as Home, and then it stays faint.
- On pages with longer text, such as Posts, it fades out before the content starts, so the text sits on flat paper.
- Patterns stay static (no animation or parallax), low in contrast, and are removed under `prefers-contrast: more`.

## Motion

- Transitions and animations take their timing from the duration and easing tokens (`--duration-short`, `--duration-medium`, `--ease-out`, `--ease-spring`), so reduced motion is handled in one place.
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
- This rule is about choosing between generic elements, `<div>` and `<span>`. Changing the display of a meaningful element is fine when the design needs it, such as a link styled as a block or a list laid out with `flex` or `grid`.

## What is checked automatically

Stylelint, run by the git hooks and in CI, fails on element selectors in components, empty rules and hard-coded font sizes, spacing or colours. Unused classes and the choice of elements are checked in review.
