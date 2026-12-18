---
status: accepted
---

# Native HTML first, React Aria Components only where it falls short

Supersedes [ADR-0003](0003-astro-components-with-react-aria-islands.md).

Components are `.astro` files rendering semantic HTML. An interactive component is built from native elements and platform features first (`<button>`, `<a>`, `<details>`, `<dialog>`, the `popover` attribute, anchor positioning) with at most a small script. It becomes a React island on React Aria Components only when native HTML can't give the behaviour, for example a combobox, a date picker or a drag and drop list. Each component's interaction rules and acceptance criteria are still taken from Magoo (magoo.cc), and every component is documented on the site's `/design-system` page.

The theme toggle and the language menu are the first two, built as they were in [accessibility-examples](https://github.com/Egpereira/accessibility-examples):

- **Theme toggle**: a native button. The saved choice is applied by an inline script in `<head>` before the first paint, and CSS shows the icon and label for the theme in use, so neither flashes. A React island would only know the theme after hydration.
- **Language menu**: a button that opens a `popover` list of links in a `nav`, following Magoo's Menu guidance for site navigation: Tab moves through the links, Escape closes the list and returns focus to the button, and no `role="menu"`. React Aria's `Menu` renders the ARIA menu pattern, which that guidance reserves for application menus of actions.

## Considered Options

- **React Aria Components for every interactive component** (ADR-0003): consistent, but it ships React and hydration for controls the browser already provides, and its menu is the wrong pattern for navigation.
- **Building complex widgets from scratch**: full control, but re-implementing focus management and ARIA patterns that React Aria already gets right adds risk with no benefit, so React Aria stays for those.
