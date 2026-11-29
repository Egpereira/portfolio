---
status: accepted
---

# Ink-on-paper design with a halftone page

The site looks like a printed comic page: off-white paper with thick ink borders, hard offset shadows, section titles in black caption boxes (like the narration boxes in a comic), and a fine halftone dot pattern in the background, with one green accent. It was chosen from several prototypes compared side by side ([issue #15](https://github.com/Egpereira/portfolio/issues/15)) because it has the most personality while staying readable, and it suits Eduardo's interest in comics, anime and collecting without depending on any franchise's artwork.

Choices that are deliberate and easy to "fix" by mistake:

- **Fonts**: body text is Atkinson Hyperlegible Next, chosen for legibility. Large, short titles (hero, page titles, caption boxes, the site name) use Dela Gothic One; smaller and longer titles, such as card titles, use Archivo Black, because Dela's wide, heavy letters tire the eye at small sizes. Headings are in sentence case, never all caps, which is harder to read.
- **Nothing is tilted at rest**: angled content is harder to read, so panels only tilt or lift on hover, and only for visitors who have not asked their system for reduced motion.
- **Halftone**: faint 1px dots (about 8% opacity in the light theme, 7% in the dark theme) on a 0.75rem grid. They run behind the whole page only where there is little continuous reading, such as Home; pages with longer text, such as Posts, fade them to flat paper before the content. They are never animated, and they disappear for visitors who ask their system for more contrast (`prefers-contrast: more`).
- **Colour**: green is the only accent. Primary buttons pair a green face with an ink shadow, so they read as raised.

## Considered Options

- **Formal**: quiet and typographic with a blue accent. Too plain to carry any personality.
- **Toybox**: chunky rounded cards in a saturated violet. Its saturated violet felt generic rather than personal.
- **Editorial** (a magazine layout with large serif headings and numbered sections) and **Sticker sheet** (die-cut white outlines around cards, with a dusty purple): built in a second set of prototypes; the ink-on-paper direction was preferred over both.
- **Muted accents** (a dusty blue, a sage green and a dusty purple): tried in the chosen design in place of the green and dropped, as they didn't fit it.
- **An illustrated avatar** in the hero: dropped, because its purple background clashes with the green accent.
- **Other backgrounds**: a solid paper column, text in panels, paper grain and halftone bands behind titles were compared before settling on the halftone rule above.
