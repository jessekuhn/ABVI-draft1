# ABV Innsbruck Design System

Design system for the **Akademischer Börsenverein Innsbruck (ABVI)** — a student
association at the University of Innsbruck for interdisciplinary exchange around
stock markets, finance and economics. Founded 6 March 2020 out of the winter
semester 2019/20, based at the Institut für Banken und Finanzen, around 215 members
from every faculty. The association educates members on securities, banking and
exchange matters through lectures, excursions, the Börsenführerschein certificate
course, the Trading Competition, How To Pitch and regular Get-Togethers.

Everything here derives from one supplied brand document plus the association's own
published copy. There is one product surface: the public website.

## Sources

| Source | What it gave us | Access |
| --- | --- | --- |
| `uploads/Corporate Identity.pdf` (1 page, supplied by the user) | The complete brand definition: Nunito Sans, the six named colours with Hex/RGB/CMYK, heading/body/text-colour rules, and the four approved logo lockups with usage notes | In this project |
| https://boersenverein.at/ | Home page copy, navigation, stats, partner list, disclaimer, contact block | Public |
| https://boersenverein.at/events/ | Event catalogue 2021–2024 (Fachvorträge, Börsenführerschein, Get-Togethers, excursions), registration language | Public |
| https://www.uibk.ac.at/de/newsroom/2022/neuer-vorstand-fur-den-borsenverein/ | Founding history, membership numbers, board structure | Public |
| Instagram `@boersenverein.ibk`, LinkedIn `/company/abvi` | Tone of voice in short-form posts | Public |

No Figma file, no codebase and no slide deck were provided. **No front-end source
exists for the live website**, so the UI kit is a restyle of the site's real
structure and copy rather than a code-accurate recreation — see
`ui_kits/website/README.md`.

The logo files in `assets/` were extracted losslessly from the vector artwork in the
supplied PDF (rendered at high resolution, background keyed to transparency). They
are reproductions of the real marks, not redrawings.

---

## CONTENT FUNDAMENTALS

**Language.** German throughout, Austrian register (`Jänner`, `SoWi`, `Vorstand`,
`Verein`). English terms stay in English when they are the term of art: *Trading
Competition*, *How To Pitch*, *Get-Together*, *Stock Pitch*, *ESG*, *Green Bonds*,
*First hand-knowledge*. Do not translate them. Longer English lecture titles are
quoted as given: „Risk, Return und (Ir)Rationality; Lessons from the Poker Table for
the Trading Floor".

**Person.** The association writes as **wir** and addresses members with the
informal **du/ihr**: „Wir verfolgen das Ziel, unsere Mitglieder … zu bilden",
„Melde dich hier an", „Wir freuen uns auf euch!", „Bist du interessiert?".
Officialese switches to *Sie* only in legal text (Haftungsausschluss, Datenschutz).
Never write in the first person singular.

**Register.** Two registers coexist, and both are authentic:

- *Institutional* — for purpose, statutes, legal copy. Full sentences, nominal
  style, precise: „Der Akademische Börsenverein Innsbruck ist ein studentischer
  Verein für den interdisziplinären Austausch rund um die Themen Börse, Finanzen
  und Wirtschaft."
- *Clubby and warm* — for events and invitations, with light humour: „Es soll uns
  nicht langweilig werden beim Börsenverein. Darum ist unser Team Events ständig
  daran bestrebt, frischen Wind in die Bude zu bringen.", „Die erste Prüfungswoche
  ist geschafft, und darauf trinken wir!"

Never hype, never sales copy, never exclamation stacking. Enthusiasm is expressed by
inviting people („Wir laden alle Mitglieder herzlich dazu ein"), not by adjectives.

**Event copy has a fixed shape.** One or two sentences of context, then labelled
facts as bold-key lines:

> **Wann:** Donnerstag, 26.11.2024, 18:30 – 21:00
> **Wo:** SOWI – Seminarraum 4
> **Anmeldung:** Melde dich hier für die gesamte Börsenführerscheinreihe an.

Keys in use: `Wann`, `Wo`, `Datum`, `Ort`, `Format`, `Referent`, `Vortragender`,
`Anmeldung`, `Dresscode`, `Zeitraum`. Dates are `DD.MM.YYYY` or written out
(`Donnerstag, 5. Dezember 2024`); times are 24-hour with `Uhr` or a range with an
en dash. Keep this shape — it is the most recognisable piece of ABV writing.

**Casing.** Sentence case for headings, German noun capitalisation as normal. The
one systematic exception is the UI eyebrow label, which is uppercase with
`--tracking-caps` (`FACHVORTRAG`, `MITGLIEDSCHAFT`) — that comes from the logo's
letter-spaced wordmark. Quotation marks are German („…"), and the brand writes
`ABVI` as the short form.

**Emoji.** Used sparingly in social posts and occasionally in event descriptions
(🙂, 💡, 🚀). **Do not use emoji in product UI, headings, buttons or navigation.**
Icons are the UI equivalent.

**Vibe.** Serious about finance, unpretentious about itself: a student club that
brings in professors, KPMG and Bendura Bank, and also goes bowling. Copy should read
like a competent society writing to its own members — informed, concrete, welcoming,
never corporate.

---

## VISUAL FOUNDATIONS

**Palette.** Six named colours, no more (`tokens/colors.css`):

| | Hex | Role |
| --- | --- | --- |
| Brown | `#875114` | The action colour. Buttons, links, active underlines, accents. |
| Oxford Blue | `#16243d` | Headlines, the primary dark surface, tooltip fill. |
| Gunmetal | `#2a2f36` | Body text (CI: *Textfarbe: Gunmetal*) and the secondary dark surface. |
| Cultured | `#efefef` | The quiet section fill that alternates with white. |
| Tan | `#e0c4a3` | The accent **on dark** — links, eyebrows, buttons inside `.on-dark`. |
| Russian Green | `#6a8d73` | Positive states, confirmations. Never a brand-wide accent. |

Ramps (`--brown-*`, `--navy-*`, `--ink-*`) are lightness variants of those hues, not
new colours. Brown never sits on Oxford Blue or Gunmetal (contrast fails) — on dark
the accent becomes Tan. At most two background colours per layout: white/Cultured for
light stretches, Oxford Blue or Gunmetal for the dark ones. Never both darks in the
same band.

One derived colour is not in the CI sheet: `--status-critical` `#9c4034`, a muted
brick red for error states, chosen in the same warm, desaturated family as Brown.
Flagged here because it is an addition; replace it if the association adopts an
official error colour.

**Type.** Nunito Sans only — SemiBold 600 for all headings, Regular 400 for body,
Bold 700 reserved for inline emphasis. Display 76px down to 11px micro-caps
(`tokens/typography.css`). Headings carry `-0.02em` tracking, body runs at 1.65
line-height and a 68ch measure. The signature typographic move is the letter-spaced
uppercase eyebrow at `0.18em`; `0.38em` is reserved for the wordmark treatment and
must not be used for running labels.

**Spacing and layout.** 4px base step, 1180px container, 24px gutters, 96px between
sections. Layouts are a plain single-column rhythm of full-width bands: light band,
Cultured band, dark band. Content is left-aligned and ragged-right; nothing is
centred except the emblem. The only fixed element is the sticky Oxford Blue header
(84px). No sidebars, no sticky CTAs, no floating action buttons.

**Backgrounds.** Flat colour. No gradients as decoration — the single gradient in
the system is `--scrim-bottom`, a protection gradient used only to place white text
over photography. No repeating patterns, no textures, no noise, no hand-drawn
illustration. The one graphic motif is the CI sheet's own: a heavy 3px rule above a
band, and a panel with **one** enlarged 40px corner (`--radius-panel`, `Card`'s
`corner` prop). Use it once per screen at most.

**Imagery.** The association's own photography is warm, natural-light, documentary:
group photos in Innsbruck, lecture halls, bars, ski trips. Not styled stock, not
black and white, no filters, no heavy grain. Portraits are straight and plain. **No
imagery was supplied with the brand material**, so every layout here marks its image
slots with a labelled placeholder instead of filling them.

**Corner radii.** 2px (badges), 4px (all controls — buttons, inputs, tabs), 8px
(cards, dialogs), 16px (large media), 999px (pills: `Tag`, round `IconButton`,
`Switch`), 40px (the single panel corner). Controls are deliberately barely rounded —
the brand reads as editorial, not friendly-app.

**Cards.** White fill, 1px `--border-subtle` hairline, 8px radius, 24px padding, and
a shadow you can hardly see (`--shadow-card`: a 1px contact line plus a wide, very
soft ambient). Interactive cards lift 2px and deepen to `--shadow-raised` on hover.
Dark cards (`variant="dark"|"deep"`) drop the border and shadow entirely and switch
their interior to `.on-dark`. There are no coloured left borders anywhere — the only
coloured edge accent in the system is the 3px tone bar inside `Toast`.

**Shadows.** Four steps, all low-contrast (`tokens/elevation.css`). Shadow signals
layering, never decoration: `sm` for the switch knob, `card` for resting cards,
`raised` for hover and toasts, `overlay` for the dialog. Inner shadow exists
(`--shadow-inset`) but is unused in components.

**Transparency and blur.** Almost never. Scrim over photography
(`--scrim-flat`, Oxford Blue at 58%), the dialog backdrop (same scrim plus a 14px
blur), `--glass` for the rare panel over an image, and hover states on dark that
step white opacity. Body text is always full-opacity ink — never alpha-muted type.

**Interaction states.**
- *Hover*: colour change, not movement. Primary buttons go one step darker
  (`--accent-hover`); secondary buttons invert to a solid Gunmetal fill; ghost gets a
  Brown-50 wash; links thicken their underline from 1px to 2px; cards lift 2px.
- *Press*: one step darker again (`--accent-press`) plus `scale(0.985)` — the only
  transform in the system.
- *Focus*: a 2px Brown outline at 2px offset, plus a soft ring inside fields
  (`--focus-shadow`). Never removed, never a browser default.
- *Disabled*: 45% opacity, no transform, `not-allowed` cursor.
- *Selected*: Oxford Blue fill (`Tag`), 2px Brown underline (`Tabs`).

**Motion.** 120ms for colour, 180ms for cards and toggles, 280ms for dialogs and
toasts, on `cubic-bezier(.2,.6,.2,1)`. Dialogs fade the scrim and rise the panel
12px; toasts rise 10px. No bounce, no spring, no parallax, no scroll-jacking, no
looping animation. A scroll reveal, if used, is opacity plus a 12px rise, once, at
520ms. All durations collapse to 0 under `prefers-reduced-motion`.

**Borders and rules.** 1px hairline for structure, 2px for control borders and the
active tab, 3px for the section rule that the CI sheet uses above and below the logo
panel (`hr`, `.abv-rule`).

---

## ICONOGRAPHY

The brand material contains **no icon set, no icon font and no SVG sprite** — the CI
sheet defines only the logo lockups. The live website uses Elementor's built-in
Font Awesome glyphs for social links and nothing else systematic.

**Substitution (flagged):** this system standardises on **Lucide**
(`lucide-static@0.475.0`, loaded from jsDelivr and tinted with `currentColor` via CSS
mask — see `components/core/Icon.jsx`). Lucide's 24px grid and 2px mono-line drawing
is the closest available match to the emblem's single-weight line art, which is the
only drawing style the brand owns. If the association adopts an official icon set,
swap the CDN base in `Icon.jsx` and nothing else changes.

Rules:
- Every icon goes through `<Icon name="…" />`. Never paste inline SVG, never use
  emoji or Unicode glyphs (`→`, `★`, `✓`) as icons in UI.
- Sizes: 16px inline with text, 18–20px inside controls, 28px in feature blocks.
- Icons inherit text colour; the only deliberately coloured icons are Brown feature
  glyphs and Russian Green checkmarks.
- Icons never carry meaning alone — always a label, or an `IconButton` with `label`.
- Recurring glyphs: `calendar-days`, `calendar-plus`, `map-pin`, `users`,
  `graduation-cap`, `presentation`, `arrow-right`, `chevron-down`, `search`, `check`,
  `instagram`, `linkedin`, `facebook`.

**Logo assets** (`assets/`, extracted from the CI PDF, transparent PNG):

| File | CI usage note |
| --- | --- |
| `logo-emblem.png` | *Standardmäßig auf hellen Untergründen, sofern genug Platz verfügbar* |
| `logo-wordmark.png` | *Alternativ auf hellen Untergründen, sofern wenig Platz verfügbar* |
| `logo-emblem-white.png` | *Standardmäßig auf dunklen Untergründen, sofern genug Platz verfügbar* |
| `logo-wordmark-white.png` | *Alternativ auf dunklen Untergründen, sofern wenig Platz verfügbar* |

The emblem is a circular line drawing of Innsbruck — the Goldenes Dachl, old-town
façades, the Nordkette ridge and two ibex — in Oxford Blue and Brown, over the
letter-spaced name. It is never recoloured, never cropped, never placed on a busy
photograph, and never re-typeset. No SVG version exists in the supplied material;
ask the association for the original vector files.

---

## Index

### Root
- `styles.css` — the single entry point consumers link. `@import` list only.
- `tokens/` — `fonts.css`, `colors.css`, `typography.css`, `spacing.css`,
  `elevation.css`, `motion.css`, `base.css` (element defaults + `.abv-eyebrow`,
  `.abv-rule`, `.abv-container`).
- `assets/` — the four logo PNGs.
- `thumbnail.html` — homepage tile.
- `SKILL.md` — Agent Skills entry point.

### Components
Grouped by concern; each directory has `<Name>.jsx`, `<Name>.d.ts`,
`<Name>.prompt.md` and one `@dsCard` HTML.

- `components/core/` — **Button**, **IconButton**, **Icon**, **Logo**, **Badge**,
  **Tag**, **Card**
- `components/forms/` — **Input**, **Select**, **Checkbox**, **Radio**
  (+ **RadioGroup**), **Switch**
- `components/feedback/` — **Dialog**, **Toast** (+ **ToastStack**), **Tooltip**
- `components/navigation/` — **Tabs**
- `components/style.js` — shared `injectOnce` / `cx` helpers (not a component)

**Intentional additions.** No source defined a component inventory (the CI sheet is
brand-only), so this is the standard primitive set, minus what the brand has no use
for. Two additions are deliberate: **Icon**, a wrapper over the substituted Lucide
set so the substitution lives in one file, and **Logo**, which encodes the CI sheet's
four-file usage rules so nobody has to remember them.

### Guidelines
25 specimen cards in `guidelines/`, grouped **Colors** (primary, secondary, brown
ramp, navy ramp, ink & neutrals, status, on-dark), **Type** (display, headings, body,
small & meta, eyebrow caps, logo tracking, weights), **Spacing** (scale, spacing in
use, radii, borders & rules), **Effects** (shadows, scrim & glass, motion) and
**Brand** (logo on light, logo on dark, panel motif, section opener).

### UI kits
- `ui_kits/website/` — click-through recreation of boersenverein.at: `index.html`,
  `Shell.jsx`, `HomeScreen.jsx`, `EventsScreen.jsx`, `AboutScreen.jsx`,
  `PartnersScreen.jsx`, `MembershipScreen.jsx`, plus its own `README.md`.

No slide template was supplied, so no sample slides are included.

## Open questions for the association

1. **Font files.** Only the Google Fonts link was given, so Nunito Sans loads from
   Google's CDN. If self-hosted woff2 files exist, drop them in `assets/fonts/` and
   uncomment the `@font-face` block in `tokens/fonts.css`.
2. **Logo vectors.** Only the PDF artwork was available; `assets/` holds
   high-resolution transparent PNGs. SVG or EPS originals would be better.
3. **Icons.** Lucide is a substitution (see above).
4. **Photography and partner logos.** None supplied; all image slots are marked.
5. **Error colour.** `--status-critical` is derived, not official.
