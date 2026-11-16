# Editorial Portfolio Redesign — Design Spec

Date: 2026-11-15
Status: Approved in chat; pending written review

## Purpose

Restructure renzdearroz.com from the current two-column layout (sticky left
sidebar + scrolling right column) into an editorial, full-bleed portfolio in the
visual language of the Dribbble reference "Personal Portfolio Framer Website"[^1]
by Sk Nahid Hasan, while keeping the site's own identity: black base, white text,
sky accent, Inter typography.

Success means:

- The homepage reads as a designed brand page, not a CV layout.
- All content remains Renz's real content. No invented services, statistics,
  testimonials, or client logos.
- The `/projects` archive is retained and restyled to match.
- No regression in SEO metadata, structured data, accessibility, or performance.
- CSS-only motion; no new runtime dependencies beyond a display font.

[^1]: https://dribbble.com/shots/27497608-Personal-Portfolio-Framer-Website

## Non-goals

- No contact form (no backend).
- No services, pricing, testimonials, or "trusted by" logo sections.
- No light/paper sections; the site stays all-dark.
- No project route restructure, CMS, or new data model.
- No copy rewrite; existing About/Experience/Project text is preserved.

## Reference translation

| Reference element | Our adaptation |
| --- | --- |
| Full-bleed hero portrait | Typography-led hero: oversized name over a hairline grid with a ghosted watermark |
| Hairline grid + `+` crosshair ticks | Viewport-fixed `PageFrame` overlay, `aria-hidden`, pure CSS |
| Floating project thumbnail card | Featured project (Lucky 8 POS) mini-card linking into the archive |
| Black "Let's Talk" card | Same card, `RD` monogram, name, `Software Engineer`, arrow link |
| Mixed-weight display headlines | Bold white + `slate-500` muted phrases at display scale |
| `✳` micro pill tags | `TagPill` with lucide `Asterisk` |
| Stat / info cards | Hairline `surface` cards using only real facts (focus, toolkit, status) |
| Light contact section with label/value grid | Dark label/value grid of real links (LinkedIn, GitHub, Facebook, Instagram, Résumé) |
| Orange palette | Black surfaces, `sky-300`/`sky-400` accent |

## Architecture

Server components by default. Client components only where interaction
requires it: `Navbar` (scroll spy + mobile drawer) and `CursorFollower`.

### Component map

| Component | Type | Responsibility |
| --- | --- | --- |
| `PageFrame` | server | Fixed hairline verticals + crosshair ticks, `aria-hidden` (one wrapper, two background layers) |
| `Navbar` | client | Fixed top bar, scroll-spy active link, mobile drawer, résumé link |
| `HeroSection` | server | Watermark, micro row, display headline, name, floating cards, scroll cue |
| `AboutSection` | server | Tag pill, mixed-weight headline, narrative + fact cards |
| `ExperienceSection` | server | Hairline rows from `lib/experiences` |
| `WorkSection` | server | `WorkCard` grid from `featuredProjects`, archive CTA |
| `WorkCard` | server | Single project card (image, index, meta, tags, link) |
| `ContactSection` | server | Display headline + label/value link grid |
| `SiteFooter` | server | Wordmark, copyright, back-to-top |
| `SectionHeading` | server | Pill + display headline + optional count |
| `TagPill` | server | `✳ LABEL` micro pill |
| `ProjectsArchive` | server | Archive page body (replaces `ProjectsClientShell`) |
| `CursorFollower` | client | Sky spotlight, scoped behind hero |

`ProjectsClientShell.tsx` is replaced by `ProjectsArchive.tsx`. The old file is
deleted once the new page renders, so no dead component remains.

### Data

- `lib/projects.ts`, `lib/experiences.ts`: unchanged content. Derived counts
  (`EXPERIENCE (02)`, `WORK (05)`, `ARCHIVE (06)`) are computed from the arrays,
  never hardcoded.
- `lib/site.ts`: add an optional `email` field. Because no address was supplied,
  it stays unset and the contact grid renders LinkedIn and Résumé cells instead.
  Setting `site.email` later adds an Email cell with no other code changes.
- `site.socials` supplies contact links and nav drawer socials.

### Route structure

- `/` — hero, about, experience, work, contact, footer.
- `/projects` — nav, page header, hairline project rows, footer.
- Existing `sitemap.ts`, `robots.ts`, `manifest.ts`, `opengraph-image.tsx`,
  `twitter-image.tsx` are untouched.
- Metadata and JSON-LD stay functionally identical; only the visual layer
  changes. Per-page `canonical`, OG, and Twitter blocks are preserved.

## Visual system

### Tokens (in `app/globals.css`, Tailwind v4)

- Ink: `#000000` page, `#07090c` surface, hairline `rgba(255,255,255,0.10)`,
  strong rule `rgba(255,255,255,0.18)`.
- Text: `white` primary, `slate-400` secondary, `slate-500` muted display.
- Accent: `sky-300` (`#7dd3fc`) text, `sky-400` (`#38bdf8`) borders,
  `sky-400/10` fills.
- Utilities: `.display` (Inter Tight, tight tracking, `text-wrap: balance`),
  `.label` (11px, uppercase, `tracking-[0.2em]`, `slate-400`), `.surface`,
  `.hairline-x`, `.tick`.
- Display font: `Inter_Tight` via `next/font/google`, variable
  `--font-display`, mapped in `@theme inline`.

### Layout

- Content gutter: `px-6 sm:px-10 lg:px-16`; max width `max-w-6xl` on work and
  archive, `max-w-4xl` on prose.
- Section rhythm: `py-20 sm:py-28`.
- Grid: 12 columns at `lg` that the hairline frame visually aligns with.
- Borders and rules carry separation instead of dramatic shadows or gradients.
- The only glow is the retinted `CursorFollower`, plus one very subtle sky
  radial behind the hero.

### Type scale

- Hero name: `clamp(3rem, 11vw, 9rem)`, `leading-[0.86]`, `tracking-[-0.04em]`.
- Display headline: `clamp(2rem, 5vw, 4rem)`.
- Section headline: `clamp(1.6rem, 3.2vw, 2.75rem)`.
- Body: `text-sm sm:text-base`, `leading-relaxed`, `slate-300`/`slate-400`.
- Micro-label: 11px uppercase, `tracking-[0.2em]`.

## Section specs

### 1. Nav

Fixed `top-0`, `z-50`, `bg-black/70`, `backdrop-blur`, bottom hairline.
Left: `Renz De Arroz ®` linking to `/`. Center (`md+`): About, Experience, Work,
Contact with scroll-spy underline. Right: `Résumé ↗` ghost button (opens
`/resume.pdf` in a new tab) and a hamburger under `md`. Drawer: fixed
full-screen panel, links + socials, `Escape` closes, body scroll locked while
open, focus moved into the panel and returned to the trigger on close. Skip link
to `#content` precedes the nav.

Home scroll spy tracks `about`, `experience`, `work`, `contact`. On `/projects`
the active link is `Work` and anchor links point to `/#work`. Scroll spy uses the
existing `requestAnimationFrame`-free scroll listener approach with
`passive: true`.

### 2. Hero

`min-h-[100svh]`, relative, `overflow-hidden`.

- Ghost watermark `RENZ`, `text-[22vw]`, `white/[0.03]`, `select-none`,
  `aria-hidden`, clipped by `overflow-hidden`.
- Micro row: `© 2026` left; `✳ OPEN TO WORK` pill right.
- Headline: "I build reliable systems" white, "and intuitive interfaces"
  `slate-500`, stacked to two or three lines.
- Name block anchored bottom-left: `RENZ RENDEL` / `DE ARROZ`, display scale.
- Floating card A (absolute right at `lg`, upper third; in normal flow above the
  name below `lg`): Lucky 8 POS thumbnail, label row `✳ LUCKY 8 / POS System`,
  links to `/projects#point-of-sale-system`.
- Floating card B (absolute at `lg`, lower right; in normal flow below `lg`):
  `RD` monogram tile, `Let's Talk`, name, `Software Engineer`, arrow →
  `site.socials.linkedin` (or `mailto:` when `site.email` is set).
- Bottom-right micro cue: `Scroll to explore ↓`.
- Cards use `next/image` with `priority` for card A only, explicit `sizes`.

### 3. About

`id="about"`. `TagPill ✳ ABOUT`, then a mixed-weight display headline derived
from existing copy. Two columns at `lg`:

- Left (7/12): the three existing paragraphs, unchanged.
- Right (5/12): three `surface` cards — **Focus** (one line from existing copy),
  **Toolkit** (deduplicated union of `experiences[].techs` and
  `projects[].tags`, capped at 12, as hairline chips), **Status** (`Open to
  work`, résumé link).

### 4. Experience

`id="experience"`. `SectionHeading` with count from `experiences.length`.
Each row: `border-t hairline`, 12-col grid at `lg` — period (2), role + org +
description (7), techs (3, right-aligned). Whole row is a link when
`experience.href` exists; otherwise static. Hover: `bg-white/[0.03]`, description
`slate-300`, arrow translates. Mobile stacks period above title.

### 5. Selected Work

`id="work"`. `SectionHeading` with count from `featuredProjects.length`.
First featured project gets a full-width card, remaining projects sit in a
2-column grid at `lg`. `WorkCard` anatomy: hairline border, index `01`, image
(`aspect-[16/10]`, `object-cover`, slow scale on hover, sky ring), title + year
row, description (clamped to 3 lines), tag chips, arrow. External
`href` opens a new tab with `rel="noreferrer noopener"` and an `↗` icon.
Cards without `href` are non-interactive and show no arrow.
Below the grid: `VIEW FULL ARCHIVE (06) →` linking to `/projects`.

### 6. Contact

`id="contact"`. Mixed-weight display `LET'S WORK / TOGETHER`, one supporting
sentence. Label/value grid, 2 columns at `sm`, 4 at `lg`; each cell is a link
with `label` above and value below, `min-h-11`, hover turns sky. Cells come from
`site` in order: Email (only when set), GitHub, LinkedIn, Facebook, Instagram,
Résumé (PDF, new tab).

### 7. Footer

Hairline top. Left: `Renz De Arroz ®`. Right: `© 2026`, `Built with Next.js`,
`Back to top ↑` anchor to `#top`. Social icons with `aria-label`s.

### 8. `/projects` archive

Header: `✳ ARCHIVE`, `FULL ARCHIVE (06)`, one-line description. Rows: hairline
top, year (2), thumbnail (2), title/description/tags (8), arrow. Each row keeps
`id={project.slug}` and `scroll-mt-24` so `/projects#slug` still resolves.
Nav and footer shared with home.

## Motion

Implemented as a CSS-first layer with one small client primitive. No animation
library; every effect is transform/opacity only.

- **Load choreography.** `.fade-in` with `--delay` staggers the hero micro-row,
  headline, cards and scroll cue. The two name lines sit in `overflow-hidden`
  `.mask-line` wrappers whose `.mask-line-inner` slides up 110%. Hero cards use
  `.drift-in` (24px rise out of a 2deg tilt). The watermark scales from 1.06.
- **Scroll reveals.** `Reveal` (IntersectionObserver, adds `.is-visible` once)
  drives `.reveal` for blocks and `.reveal-group` for lists, where each
  `.reveal-item` cascades with `--i * 90ms`.
- **Fail-safe gating.** The hidden state is scoped to `html.js`, set by an
  inline head script only when motion is allowed. Without JavaScript, or under
  reduced motion, every element renders fully visible.
- **Ambient motion.** A real-data marquee (`lib/toolkit`) between Work and
  Contact, paused on hover; a 1px nav scroll-progress line; a masked digit roll
  on section counters (`02`, `05`, `06`).
- **Hover.** `hover-lift` raises cards 2px, `image-pan` pans and scales
  thumbnails over 700ms, `link-sweep` draws an underline, `Magnetic` pulls
  discrete arrow buttons a few pixels toward the pointer.
- **Page transitions.** `app/template.tsx` replays an opacity-only `page-in` on
  every navigation. Opacity-only so the fixed nav and `PageFrame` are not
  re-parented by a transformed ancestor.
- **Cursor.** The glow follows the pointer and scales to 1.55 over interactive
  elements; a small sky dot trails with easing. Hidden under `(hover: none)`.
- Everything sits inside `@media (prefers-reduced-motion: no-preference)`.

## Accessibility

- One `h1` per page (hero name on home, `Full Archive` on `/projects`).
- Landmarks: `header`, `nav aria-label="Sections"`, `main#content`, `footer`.
- Skip link first in DOM, visible on focus.
- Focus rings: 2px `sky-300`, offset 4px, inherited from existing base rules.
- Interactive targets ≥ 44px (`min-h-11`).
- Decorative watermark, ticks, and frame are `aria-hidden` and untabbable.
- Drawer: `aria-expanded`, `aria-controls`, `role="dialog"` `aria-modal`,
  `Escape` close, focus trap, scroll lock.
- Images use descriptive alt text (`${title} screenshot`); the monogram tile is
  decorative.
- Color contrast: body text `slate-300` on black (≈10:1); labels use
  `slate-400` (≈5.7:1), never `slate-500` for small text.

## Performance

- No new runtime dependencies. `lucide-react` icons only.
- `next/image` everywhere: `priority` for hero card and first work card, lazy for
  the rest, explicit `sizes` per breakpoint.
- `PageFrame` and grid lines are CSS background images, zero DOM cost beyond a
  single element.
- Intentionality: no scroll listeners beyond the nav, no layout thrash, no
  animation of layout properties.

## Verification

1. `npm run lint` and `npm run build` pass.
2. `curl` both routes for 200; confirm canonical/OG tags and JSON-LD unchanged.
3. Manual checks at 375, 768, 1280, 1920: no horizontal scroll, hero readable,
   cards stack, drawer works.
4. Keyboard walk: skip link → nav → sections → drawer → footer, all focus states
   visible.
5. `prefers-reduced-motion: reduce`: no entrance animation, content visible.
6. Archive anchors (`/projects#point-of-sale-system`) scroll to the right row.

## Risks

- Hero overlap: oversized name plus floating cards can collide between 768 and
  1024px. Mitigation: cards are absolutely positioned only at `lg`, below that
  they render in normal flow under the name.
- Inter Tight metrics differ from Inter; display sizes are `clamp()`-based so
  wrapping is verified per breakpoint rather than assumed.
- Removing the sidebar changes scroll-spy behaviour; nav spy is rewritten and
  covered by the keyboard walk.
