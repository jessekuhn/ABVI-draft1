# ABV Innsbruck — Website UI Kit

A click-through recreation of boersenverein.at, restyled onto the Corporate Identity
sheet. Open `index.html`.

## What this is, and what it is not

- **Structure and copy are real.** Navigation, page set, headings, body copy, event
  entries, stats, the disclaimer and the contact block are taken verbatim from
  boersenverein.at (September 2026) — see the readme.md source list.
- **The visual language is the CI sheet, not the live site.** The live site is an
  older Elementor theme with a different palette and decorative PNG accents. No
  design source (Figma, front-end code) was provided for it, so the kit applies the
  CI colours, Nunito Sans and the ABV components to the site's real information
  architecture instead of pixel-copying a layout the CI supersedes. Treat it as the
  brand applied to the product, not as a screenshot match.
- **Photography and partner logos are placeholders.** None were supplied. Every
  image slot renders a labelled `ImagePlaceholder` block.

## Screens

| File | Route | Interactions |
| --- | --- | --- |
| `Shell.jsx` | all | Sticky Oxford Blue header with hover dropdowns, dark footer, `Section` and `ImagePlaceholder` helpers |
| `HomeScreen.jsx` | `home` | Hero with the white emblem, welcome block, stat row, the three event formats, partner strip, closing CTA |
| `EventsScreen.jsx` | `events` | Tabs (upcoming/past), category `Tag` filters, members-only `Switch`, event `Dialog`, success `Toast` |
| `AboutScreen.jsx` | `about` | Tabs for Der Verein / Vorstand / Beirat, team badges, portrait card grid |
| `PartnersScreen.jsx` | `partners` | Partner cards, event-partner badge row, dark CTA panel |
| `MembershipScreen.jsx` | `join` | Full application form — Input, Select, Radio, Checkbox, submit gated on consent, Toast |

All primitives come from the compiled bundle (`window.ABVInnsbruckDesignSystem_9c791c`);
the kit implements no component of its own beyond the shell helpers.
