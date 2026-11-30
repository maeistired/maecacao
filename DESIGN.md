# Mae Cacao — design guidelines

The site is a warm, quiet sheet of paper. Colour comes from the work itself; the interface stays inside
a small, fixed palette. Tokens live in `src/styles/tokens.css`; never hard-code another colour in a
component.

## Colour

| Token | Hex | Use |
|---|---|---|
| `--bg` Paper | `#f4f1ec` | Every page and section background |
| `--stone` | `#e7e1d8` | The one fill besides paper: image mounts, cards, hover rows |
| `--ink` | `#161616` | Text, heavy rules, the outlined Contact button |
| `--muted` | `#5f5b55` | Secondary text (6.0:1 on paper, 5.2:1 on stone) |
| `--line` | `#d9d4cc` | Hairline dividers between sections and rows |
| `--accent` Oxblood | `#6f2a20` | Accent only (9.2:1 on paper, 8.0:1 on stone): the hero's tagline rule and "Portfolio" line, current-page underline, Contact button, hover titles and links, the favicon circle |
| `--status` | `#3fae6a` | The "available" dot in Contact, nothing else |

**Contact footer** (the one dark area): `--footer-bg #2a201b`, `--footer-ink #f4ede4`,
`--footer-muted #c4b8aa`, `--footer-line #4a3d35`, `--footer-accent #f0937a`.

### Rules
1. No other hues in the site's own interface. If something needs a fill, use `--stone`.
2. Oxblood is an accent: roughly 10% of any screen at most. Never a section background.
3. Sections are separated by a 1px `--line` rule, never by a change of background. Contact is the only exception.
4. Project colours (`tint`, `bandInk` in `src/data/portfolio.js`) appear only on that project's own page. Everywhere else, project images sit on `--stone`.
5. Every text/background pairing passes WCAG AA (4.5:1 for body text).

## Type
- **Anton** (`--font-display`): numerals only.
- **Cormorant Garamond** (`--font-serif`): headings, project titles, the name in the bar (upper and lower case, 500 weight, 28px; 22–24px on phones), and the hero wordmark (the name in caps, one word per line). Both lines of a heading are ink; colour never marks the second word.
- **Inter** (`--font-sans`): body, navigation, labels. Small labels in caps with wide tracking.
- **Mrs Saint Delafield** (`--font-script`): the "you" in Contact only.
- Menus and secondary navigation use the nav bar's own type (14px Inter 500); nothing in a menu is larger than the bar.

## Logos
The working brand sheet lives at `brand/index.html` (open `/brand/` on the dev server; it is not part of the build).
- **Primary:** the stacked name with the italic "Portfolio '26" line (the hero).
- **Secondary:** the name in the serif, upper and lower case, ink on paper (the nav bar). Never below 22px.
- **Submark:** an italic M. As the favicon it is cream on an oxblood circle (`public/icons/`; the 180px home-screen icon is a full square, since iOS rounds it).

## Shape and layout
- Square corners everywhere, except pill buttons (Contact, Copy, link pills).
- Section labels open with a short leading rule (`—— SELECTED WORK`).
- Shadows only on images (to lift a piece off its mount) and on floating menus, kept soft.
