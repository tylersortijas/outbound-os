---
name: OutboundOS
description: A software studio for service businesses. The site is a drawing set: every service and build is shown as a dimensioned engineering sheet.
colors:
  light:
    paper: "#FFFFFF"
    paper-2: "#F2F8FC"
    ink: "#0A0C0F"
    ink-2: "#33434F"
    rule: "#CFDFEA"
    line: "#1B90CC"
    accent-text: "#0767A0"
    field: "#8ED4F6"
    field-ink: "#06131B"
    button: "#0A0C0F"
    focus: "#0A84C6"
    danger: "#B3261E"
    ok: "#0B6B3A"
  dark:
    paper: "#05080B"
    paper-2: "#0A1118"
    ink: "#EEF6FB"
    ink-2: "#A3B8C6"
    rule: "#1C2B37"
    line: "#7CCBF2"
    accent-text: "#8ED4F6"
    field: "#080C10"
    field-ink: "#EEF6FB"
    button: "#8ED4F6"
    focus: "#8ED4F6"
    danger: "#FF8A80"
    ok: "#7BE0A8"
typography:
  display:
    fontFamily: "Archivo (width axis 62-125)"
    note: "Headlines sit at wdth 92-96, weight 800-850, tracking -0.03em; button and title-block caps run wider (wdth 84-112)."
  body:
    fontFamily: "Archivo"
    fontSize: "17px"
    lineHeight: 1.55
  mono:
    fontFamily: "JetBrains Mono (400/500/600)"
    note: "Only for dimensions, coordinates, sheet IDs, record labels and trace output."
spacing:
  container: "1320px max, gutter clamp(16px, 4vw, 48px)"
  section: "clamp(72px, 10vw, 136px) vertical"
rounded: "none"
shadows: "none"
---

# Design System: OutboundOS

Source of truth is `src/app/globals.css` (tokens and every component class) and the section components in `src/components/studio/`. The approved mockup is `mockups/redesign.html`; the design direction was settled on 2026-12-02. This replaces the earlier theFront-based system.

## 1. Overview

**Thesis.** The site is the drawing set. Services, builds and engagements are presented as engineering sheets, so competence is shown as drawings rather than claimed in adjectives. It refuses the dark-agency bento grid with glow cards.

**Two modes, one system.** *Blueline* (light) is white paper, black ink and sky-blue linework, with cyanotype fields. *Blueprint* (dark) is a near-black sheet with sky-blue and white linework. The mode lives on `<html data-theme>`, is set before first paint by the inline script in `src/app/layout.tsx`, follows the system setting until the visitor chooses, and is saved in `localStorage` under `oos-theme`.

**Key characteristics**
- Sky blue, black and white only. One `--line` blue for rules and marks, `--field` for the drafting-field panels. No other accent, no gradients, no shadows, no rounded corners.
- Hairline frames, title blocks, revision tables, general notes, dimension lines and crop marks.
- No cards with icons. Sections are "sheets" with an ID block (`S-100`, `P-200`, `R-300`, `E-400`, `G-500`, `Q-600`, `C-700`).

## 2. Colors

Use the CSS variables, never raw hex. Light and dark values are in the frontmatter above.
- `--ink` / `--ink-2`: headings and body / secondary text. `--accent-text` is the blue that is safe for text on paper.
- `--rule` hairlines; `--rule-strong` for the heavy rule at the top of tables and the button border.
- `--field` panels (hero drawing, flagship, contact) carry a 16px and 80px grid built from `--field-grid` and `--field-grid-strong`.
- Primary buttons are `--btn-bg` on `--btn-fg`; hover goes to `--btn-hover`.

## 3. Typography

Archivo carries the display voice by width as well as weight. JetBrains Mono is reserved for data-like text (dimensions, coordinates, IDs, trace output). Fonts load through `next/font` in `src/app/layout.tsx`.

## 4. Layout & page structure

Sticky nav (wordmark, five links, Blueline/Blueprint toggle, Book a call; a drawer below the desktop breakpoint) with a scroll-linked dimension line along its bottom edge. Then: **Hero** (5/12 copy, 7/12 self-drawing architecture diagram with a title block and live cursor coordinates) → **Parts list** ticker → **S-100 Services** schedule → **P-200 AI Workforce** (flagship) → **R-300 Process** revision table → **E-400 Pricing** → **G-500 General notes** → **Q-600 FAQ** → **C-700 Contact** → footer sheet index.

## 5. Motion

framer-motion `animate`, `inView` and `scroll` in `src/components/studio/studio-motion.tsx`. The hero diagram draws itself, then a packet runs the AI Receptionist route; section heads rise in; the revision rail is scroll-linked; the theme change re-prints the page with a view transition. The page ships fully visible: the `js` class set before paint enables the pre-animation start states, `prefers-reduced-motion` skips them, and the component removes `js` if it fails. SVG parts are tweened as inline style, because the library writes SVG values as attributes, which the start-state CSS outranks.

## 6. Do's and Don'ts

**Do**
- Add new sections as sheets with an ID block and use the existing classes in `globals.css`.
- Mark copy the owner has not approved with `Draft` (`src/components/studio/draft.tsx`); it renders locally and on previews and never in the production build.
- Keep proof real: the stack, the AI Receptionist architecture and the published pricing. No invented clients, testimonials, stats or prices.

**Don't**
- Add icons-in-cards, drop shadows, gradients, rounded corners or a second accent color.
- Use JetBrains Mono for running text.
