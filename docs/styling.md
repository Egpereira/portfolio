# Styling and markup rules

How CSS and markup are written in this repo. The reasoning behind the approach is in [ADR-0004](adr/0004-modern-css-without-a-utility-framework.md).

## Where styles live

- **`.astro` components**: in the component's own `<style>` block, which Astro scopes automatically.
- **React islands**: in a `Component.module.css` file next to the component. Style React Aria's state attributes (`[data-focused]`, `[data-pressed]`) instead of adding state classes.
- **Global styles** sit in cascade layers, in this order: `reset`, `tokens`, `base`, `components`, `utilities`. Only `reset` and `base` style elements directly.
- **When a component's `<style>` passes about 150 lines**, split the component into smaller ones. Moving the CSS to another file is not the fix: a plain imported stylesheet is global, and a big style block usually means the component is doing too much.

## Reset

The `reset` layer is based on [Josh Comeau's custom CSS reset](https://www.joshwcomeau.com/css/custom-css-reset/).

## Type size

- Body text is **at least `1rem` (16px)**. The default reading size can be larger, but never smaller.
- Sizes below `1rem` are for small details only (captions, footnotes, metadata) and come from a dedicated token.
- Font sizes always come from the type-scale tokens, which are set in `rem`.

## Tokens, not hard-coded values

Font sizes, spacing (margin, padding, gap, inset) and colours always use a token (`var(--…)`), never a literal value. Keywords such as `0`, `auto`, `inherit`, `currentColor` and `transparent` are fine. Only the token files themselves contain raw values.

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
