# Editorial Portfolio Redesign — Design Spec

Date: 2026-11-15
Status: Approved in chat; revised 2026-11-16 for the motion/layout pass

## Purpose

Restructure renzdearroz.com from a two-column layout (sticky left sidebar +
scrolling right column) into an editorial, full-bleed portfolio in the visual
language of two Dribbble references — "Personal Portfolio Framer Website"[^1] by
Sk Nahid Hasan for the frame, and the "Portfoliob" motion reel[^2] for the
section skeleton and animation vocabulary — while keeping the site's own
identity: black base, white text, sky accent, Inter typography.

Success means:

- The homepage reads as a designed brand page, not a CV layout.
- All content remains Renz's real content. No invented services, statistics,
  testimonials, awards, articles, or client logos.
- The `/projects` archive is retained and restyled to match.
- No regression in SEO metadata, structured data, accessibility, or performance.
- CSS-first motion; no runtime animation library.

[^1]: https://dribbble.com/shots/27497608-Personal-Portfolio-Framer-Website
[^2]: https://cdn.dribbble.com/userupload/48159250/file/34c4b27d882164f1bd0b21afed382cfe.mp4

## Non-goals

- No contact form (no backend).
- No pricing tiers, testimonials, awards, blog posts, client logos, or office
  photo grids — Renz has none of those.
- No light/paper sections; the site stays all-dark.
- No project route restructure, CMS, or new data model.
- No copy rewrite; existing About/Experience/Project text is preserved.

## Reference translation

| Reference element | Our adaptation |
| --- | --- |
| Full-bleed hero portrait | Typography-led hero: oversized name over a hairline grid with a ghosted watermark |
| Hairline grid + `+` crosshair ticks | Viewport-fixed `PageFrame` overlay, `aria-hidden`, pure CSS. Ticks share the grid's 1152px box and render at ~18px, one per column, so they never stretch over the type |
| Solid color nav bar | Fully opaque black bar; no translucency or backdrop blur |
| Full-bleed screenshot frames | Project images keep their own aspect ratio; the frame wraps the image instead of cropping it |
| Floating project thumbnail card | Featured project (Lucky 8 POS) mini-card linking into the archive |
| Black "Let's Talk" card | Same card, `RD` monogram, name, `Software Engineer`, arrow link |
| Mixed-weight display headlines | Bold white + `slate-500` muted phrases at display scale |
| `✳` micro pill tags | `TagPill` with lucide `Asterisk` |
| Offset image strip under the hero | `ImageStrip`: five real project screenshots, uneven heights, drifting on scroll |
| Per-word blurred manifesto headline | `BlurText`: words sharpen left-to-right as the block enters |
| Numbered service rows (`001`) | `CapabilityRows`: three capability clusters drawn from real project stacks |
| Alternating-height process cards | `ProcessCards`: four steps at two heights (`stagger-cards`) |
| Light contact section with label/value grid | Dark label/value grid of real links (LinkedIn, GitHub, Facebook, Instagram, Résumé) |
| Footer with giant wordmark | Giant two-line `RENZ RENDEL / DE ARROZ` wordmark above a black copyright bar |
| Orange palette | Black surfaces, `sky-300`/`sky-400` accent |
| Pricing, awards, testimonials, blog, company photos | Omitted — no real content exists for them |

## Architecture

Server components by default. Client components only where interaction
requires it: `Navbar` (scroll spy + mobile drawer),
`Reveal`/`BlurText` (IntersectionObserver), `ImageStrip` (scroll-linked drift),
and `Magnetic` (pointer tracking).

### Component map

| Component | Type | Responsibility |
| --- | --- | --- |
| `PageFrame` | server | Fixed hairline verticals + crosshair ticks, `aria-hidden` |
| `Navbar` | client | Fixed opaque top bar, scroll-spy active link, mobile drawer, résumé link, scroll-progress line |
| `HeroSection` | server | Watermark, micro row, blur-in headline, name, floating cards, scroll cue |
| `ImageStrip` | client | Full-bleed row of project screenshots that drifts horizontally on scroll |
| `ManifestoSection` | server | `BlurText` statement at display scale |
| `AboutSection` | server | Tag pill, mixed-weight headline, narrative + fact cards |
| `CapabilityRows` | server | Three numbered capability rows with real stack chips and a project image |
| `ExperienceSection` | server | Hairline rows from `lib/experiences` |
| `WorkSection` | server | `WorkCard` grid from `featuredProjects`, archive button |
| `WorkCard` | server | Single project card (image, index, meta, tags, link) |
| `ProcessCards` | server | Four process steps in alternating-height cards |
| `ToolkitGrid` | server | Responsive grid of tool cards with brand marks |
| `ContactSection` | server | Display headline + label/value link grid |
| `SiteFooter` | server | Statement, nav/profile columns, giant wordmark, black bar |
| `SectionHeading` | server | Pill + display headline + optional count |
| `TagPill` | server | `✳ LABEL` micro pill |
| `BlurText` | client | Splits a headline into words and sharpens them on entry |
| `Reveal` | client | Adds `.is-visible` once, driving block or staggered-list reveals |
| `Magnetic` | client | Pulls arrow buttons toward the pointer |
| `ProjectsArchive` | server | Archive page body |

### Data

- `lib/projects.ts`, `lib/experiences.ts`: unchanged content. Derived counts
  (`EXPERIENCE (02)`, `WORK (05)`, `ARCHIVE (06)`) are computed from the arrays,
  never hardcoded.
- `lib/toolkit.ts`: 23 unique tools — the original twelve (ClickUp, Next.js,
  PostgreSQL, Vercel, React, Tailwind CSS, Playwright, WordPress, HTML,
  JavaScript, CSS, Tauri) plus the twelve added later (Vue, Laravel, Docker,
  SQLite, Flutter, Firebase, Neon DB, Supabase, Claude Code, Codex, OpenCode —
  Tauri was already present, so it is not duplicated). Each has a one-line
  description and (where available) a `simple-icons` brand mark. Playwright and
  Codex have no Simple Icons entry and fall back to generic lucide glyphs. This
  list drives `ToolkitGrid` only.
- `lib/site.ts`: add an optional `email` field. Because no address was
  supplied, it stays unset and the contact grid renders LinkedIn and Résumé
  cells instead. Setting `site.email` later adds an Email cell, an Email line in
  and the footer, with no other code changes.
- `site.socials` supplies contact links, footer columns, and nav drawer socials.
- `CapabilityRows` looks its images up by project slug, so an unknown slug
  fails the build instead of rendering an empty frame.

### Route structure

- `/` — hero, image strip, manifesto, about, capabilities, experience, work,
  process, toolkit grid, contact, footer.
- `/projects` — nav, page header, hairline project rows, footer.
- Existing `sitemap.ts`, `robots.ts`, `manifest.ts`, `opengraph-image.tsx`,
  `twitter-image.tsx` are untouched.
- Metadata and JSON-LD stay functionally identical; only the visual layer
  changes. Per-page `canonical`, OG, and Twitter blocks are preserved.

## Visual system

### Tokens (in `app/globals.css`, Tailwind v4)

- Ink: `#000000` page, `#07090c` surface, hairline `rgba(255,255,255,0.10)`,
  strong rule `rgba(255,255,255,0.18)`.
- Text: `white` primary, `slate-400` secondary, `slate-500` muted display only.
- Accent: `sky-300` (`#7dd3fc`) text, `sky-400` (`#38bdf8`) borders and the
  archive button fill.
- Utilities: `.display` (Inter Tight, tight tracking, `text-wrap: balance`),
  `.label` (11px, uppercase, `tracking-[0.2em]`, `slate-400`), `.surface`,
  `.hairline-t`, `.strip-track`, `.strip-scroll`, `.blur-word`,
  `.stagger-cards`, `.wordmark-clip`.
- Display font: `Inter_Tight` via `next/font/google`, variable
  `--font-display`, mapped in `@theme inline`.

### Layout

- Content gutter: `px-6 sm:px-10 lg:px-16`; max width `max-w-6xl` on every
  section, `max-w-4xl` on prose. The header uses the same gutter plus
  `mx-auto max-w-6xl`, so its logo, links and Résumé button sit on the same
  1152px frame as the sections instead of the viewport edges.
- The hero is `mx-auto max-w-[80rem]` so its 1152px inner width lines up with
  `PageFrame` and the other sections at every viewport, including 1920px.
- Section rhythm: `py-20 sm:py-28`; the manifesto and image strip breathe more
  (`py-24 sm:py-32`, `py-14 sm:py-16`).
- Grid: 12 columns at `lg` that the hairline frame visually aligns with.
- Borders and rules carry separation instead of shadows or gradients.

### Type scale

- Hero name: `clamp(3rem, 9vw, 8rem)`, `leading-[0.92]`.
- Manifesto: `clamp(2rem, 6vw, 5rem)`, `leading-[0.98]`.
- Display headline: `clamp(2rem, 5vw, 4rem)`.
- Section headline: `clamp(1.6rem, 3.2vw, 2.75rem)`.
- Body: `text-sm sm:text-base`, `leading-relaxed`, `slate-300`/`slate-400`.
- Micro-label: 11px uppercase, `tracking-[0.2em]`.

## Section specs

### 1. Nav

Fixed `top-0`, `z-50`, fully opaque `bg-black`, bottom hairline — no backdrop
blur, matching the reference's solid color band. Left: `Renz Rendel De Arroz ®`
(rendered from `site.name`) linking to `/`. Center (`lg+`): About, Experience,
Work, Contact, Archive with a scroll-spy underline and a hover underline sweep.
The four section tabs take `aria-current="location"` as the page scrolls; they
are never highlighted on `/projects`. `Archive` is a route tab and stays fifth,
after Contact: it takes `aria-current="page"` on `/projects`. Right: `Résumé ↗`
ghost button (opens `/resume.pdf` in a new tab) and a hamburger under `lg`. At
768–1023 five tabs plus the 151px logotype cannot hold a centred row, so the
hamburger carries them and the drawer lists the same five. A 1px `nav-progress`
line tracks document scroll. Drawer: fixed full-screen opaque panel, links +
socials, `Escape` closes, body scroll locked, focus moved into the panel and
returned to the trigger. Skip link to `#content` precedes the nav.

### 2. Hero

`min-h-[100svh]`, relative, `overflow-hidden`.

- Ghost watermark `RENZ`, `text-[22vw]`, `white/[0.03]`, `select-none`,
  `aria-hidden`, clipped by `overflow-hidden`.
- Micro row: `© 2026` then `✳ OPEN TO WORK`. Split left/right at `sm`; at `lg`
  the pair packs left (`w-fit`) so the floating cards own the right rail and
  can never cover the pill.
- Headline: "I build reliable systems" white, "and intuitive interfaces"
  `slate-500`, revealed word by word from blur on load.
- Name block anchored bottom-left: `RENZ RENDEL` / `DE ARROZ`, each line in an
  `overflow-hidden` mask.
- Floating card A (absolute right at `lg`): Lucky 8 POS thumbnail, label row
  `✳ LUCKY 8 / POS SYSTEM`, links to `/projects#point-of-sale-system`.
- Floating card B: `RD` monogram tile, `Let's Talk`, name, `Software Engineer`,
  arrow → `site.socials.linkedin` (or `mailto:` when `site.email` is set).
- Bottom-right micro cue: `Scroll to explore ↓`.

### 3. Image strip

Full-bleed, `border-t`, `overflow-x: auto` with hidden scrollbars. `overscroll-behavior-x: contain` is scoped to `(hover: none)` only: on pointer
devices it makes the strip latch trackpad gestures and drop their vertical
delta, freezing the page while the pointer crosses the strip. Five
featured project screenshots held to a uniform `clamp(9rem, 13vw, 15rem)`
height with `w-auto`, so every image keeps its own ratio and the label rows
stay on one baseline while card widths vary. Every second card drops 2.5rem.
Each card links to `/projects#slug` and carries a label row of
`✳ TITLE ... /TAG`. The track translates as the section crosses the viewport
(0 → full overflow); under reduced motion the drift is skipped and the row
remains swipeable, so no card becomes unreachable.

### 4. Manifesto

`✳ APPROACH`, then "I build systems that are practical, reliable, and easy to
use." at `clamp(2rem, 6vw, 5rem)`, with "and easy to use." in `slate-500`. Fully
derived from the About copy; every word sharpens in sequence on entry.

### 5. About

`id="about"`. `TagPill ✳ ABOUT`, then a mixed-weight display headline derived
from existing copy. Two columns at `lg`:

- Left (7/12): the three existing paragraphs, unchanged.
- Right (5/12): two `surface` cards — **Focus** and **Status** (`Open to work`,
  résumé link). The toolkit list lives in its own section below Process.

### 6. Capabilities

`id="services"`. `SectionHeading` with count 03. Three hairline rows, each
`001/002/003` + capability title + one-line description + real stack chips +
a project screenshot at `aspect-[16/10]`:

| # | Title | Chips | Image |
| --- | --- | --- | --- |
| 001 | Full-stack web | Next.js, React, TypeScript, Supabase, PostgreSQL | Cogssy |
| 002 | Mobile apps | Flutter, Dart, Firebase | PondStat |
| 003 | Systems & tooling | Tauri, SQLite, Docker, Playwright, WebAssembly | Lucky 8 POS |

Every chip is a technology actually used in the linked project or in
`lib/experiences`; nothing is aspirational.

### 7. Experience

`id="experience"`. `SectionHeading` with count from `experiences.length`.
Each row: `border-t` hairline, 12-col grid at `lg` — period (2), role + org +
description (7), techs (3, right-aligned). Whole row is a link when
`experience.href` exists. Hover: `bg-white/[0.02]`, period turns sky, arrow
translates. Mobile stacks period above title.

### 8. Selected work

`id="work"`. `SectionHeading` with count from `featuredProjects.length`, then
two labelled groups driven by `project.category`: `CLIENT PROJECTS (01)` and
`PERSONAL PROJECTS (04)`. Each group header is a `.label` row with the count on
the right and the first row's hairline beneath. The client group's first card is
full width; the personal group is a 2-column, top-aligned grid so unequal image
heights do not stretch a card's border. `WorkCard`: hairline border, index
`01`–`05`, image at the screenshot's own ratio (`h-auto w-full` — no crop, no
letterbox), title + year row, description clamped to 3 lines, tag chips, arrow.
Below the groups: an `ALL PROJECTS (06)` button — hairline box, label, solid
`sky-400` arrow square — linking to `/projects`.

### 9. Process

`id="process"`. Four cards in a `sm:grid-cols-2 lg:grid-cols-4` list:
Understand, Architect, Build, Ship. Each card is a `surface` with a two-digit
index, a sky icon, the step name and one short paragraph. At `lg` every second
card drops 3.5rem, reproducing the reference's alternating heights.

### 10. Toolkit grid

`id="tools"`. Between Process and Contact. `SectionHeading` label `WHAT I WORK WITH`
with the 23-item count. Cards are split into five labelled groups — Frameworks
(06), Web fundamentals (03), Data & backend (05), Tools & platform (06), AI
assistants (03) — each with a hairline heading row and its own count, driven by
`toolGroups` from `lib/toolkit.ts`. Each group is a responsive card grid — 1
column on mobile, 2 at `sm`, 4 at `lg`, 5 at `xl`; each group reveals on its own
scroll. Every card is a `surface` with alternating faint
white fills (like the reference's white/grey checker), a 40px tile holding the
brand mark in its official color (dark marks are lifted to slate so they stay
visible on black), the tool name and a two-line description. Playwright and
Codex fall back to lucide glyphs. Cards stagger in through `Reveal variant="group"` with
`--i`, and the existing hover border/lift applies. Replaces the former
auto-scrolling marquee; no runtime motion dependencies were added.

### 11. Contact

`id="contact"`. Mixed-weight display `LET'S WORK / TOGETHER`, one supporting
sentence. Label/value grid, 2 columns at `sm`, 5 at `lg`; each cell is a link
with `label` above and value below, hover turns sky. Cells come from `site` in
order: Email (only when set), GitHub, LinkedIn, Facebook, Instagram, Résumé.

### 12. Footer

Hairline top. Statement column, then `NAVIGATION` and `ELSEWHERE` link columns
(both work from `/` and `/projects`); `NAVIGATION` lists About, Experience,
Work, Archive, Process, Contact. Giant two-line `RENZ RENDEL / DE ARROZ`
wordmark clipped at the bottom edge, then a black bar with
`© 2026 · Built with Next.js`, social icons with `aria-label`s, and
`Back to top ↑`.

### 13. `/projects` archive

Header: `✳ ARCHIVE`, `FULL ARCHIVE (06)`, one-line description. Two labelled
sections, `CLIENT PROJECTS (01)` then `PERSONAL PROJECTS (05)`, newest first
within each. Rows: hairline top, year (2), thumbnail (2) at the screenshot's own
ratio, title/description/tags (8), arrow. Each row keeps `id={project.slug}` and
`scroll-mt-24` so `/projects#slug` still resolves. Nav and footer shared with
home.

## Motion

CSS-first, with four small client primitives. No animation library; every
effect animates transform, opacity or filter only.

- **Load choreography.** `.fade-in` with `--delay` staggers the hero micro-row,
  cards and scroll cue. The two name lines slide out of `overflow-hidden`
  `.mask-line` wrappers (110% rise). Hero cards use `.drift-in` (24px rise out
  of a 2deg tilt). The watermark scales from 1.06.
- **Blur-to-sharp headlines.** `BlurText` splits a headline into `.blur-word`
  spans; each transitions from `blur(14px)` + 14% downward offset to sharp,
  staggered by 65ms. This is the reference's signature move and appears on the
  hero intro and the manifesto.
- **Scroll reveals.** `Reveal` (IntersectionObserver, adds `.is-visible` once)
  drives `.reveal` for blocks and `.reveal-group` for lists, where each
  `.reveal-item` cascades with `--i * 90ms`.
- **Horizontal drift.** `ImageStrip` maps the section's scroll progress to a
  `translate3d` on the track, from 0 to the full overflow width, throttled with
  `requestAnimationFrame`.
- **In-frame parallax.** `.parallax img` uses `animation-timeline: view()` over
  `cover 0% → 100%`, translating −5% → 5% at 1.1 scale inside an
  `overflow-hidden` frame. Progressive enhancement: engines without scroll
  timelines keep a static, correctly framed image.
- **Alternating heights.** `.stagger-cards` offsets even children with
  `margin-top` (not `transform`), so it composes with the reveal transform.
- **Fail-safe gating.** Every hidden state is scoped to `html.js`, set by an
  inline head script only when motion is allowed. Without JavaScript, or under
  reduced motion, all content renders visible and sharp.
- **Ambient motion.** A 1px nav scroll-progress line and a masked digit roll
  on section counters. The toolkit section uses the standard staggered reveal
  instead of an infinite animation.
- **Hover.** `hover-lift` raises cards 2px, `image-pan` pans and scales
  thumbnails, `link-sweep` draws an underline, `Magnetic` pulls discrete arrow
  buttons a few pixels toward the pointer.
- **Page transitions.** `app/template.tsx` replays an opacity-only `page-in` on
  every navigation. Opacity-only so the fixed nav and `PageFrame` are not
  re-parented by a transformed ancestor.
- **Cursor.** Native cursor only; the former sky glow + trailing dot was
  removed. `Magnetic` still nudges discrete arrow buttons toward the pointer.
- Everything sits inside `@media (prefers-reduced-motion: no-preference)`;
  reduced motion explicitly resets `.reveal`, `.reveal-item`, `.blur-word`,
  `.digit-inner` and the strip transform.

## Accessibility

- One `h1` per page (hero name on home, `Full Archive` on `/projects`).
- Landmarks: `header`, `nav aria-label="Sections"`, `main#content`, `footer`.
- Skip link first in DOM, visible on focus.
- Focus rings: 2px `sky-300`, offset 4px.
- Interactive targets ≥ 44px where they are standalone (`min-h-11`); inline
  text links keep their natural line box.
- Decorative watermark, ticks, frame and wordmark are `aria-hidden` and
  untabbable.
- Drawer: `aria-expanded`, `aria-controls`, `role="dialog"` `aria-modal`,
  `Escape` close, focus trap, scroll lock.
- `BlurText` exposes one `sr-only` sentence and marks the animated word spans
  `aria-hidden`, so screen readers never hear fragmented words.
- Images use descriptive alt text (`${title} screenshot`); the monogram tile is
  decorative.
- Color contrast: body text `slate-300` on black (≈10:1); labels use
  `slate-400` (≈5.7:1). `slate-500` is used only at display sizes.

## Performance

- No new runtime dependencies. `lucide-react` icons only.
- `next/image` everywhere: `priority` for the hero card, lazy for the rest,
  explicit `sizes` per breakpoint.
- `PageFrame` and grid lines are CSS background images.
- Two scroll listeners (nav, image strip), both `passive` and
  `requestAnimationFrame`-throttled; no layout-property animation.

## Verification

1. `npx tsc --noEmit`, `npm run lint` and `npm run build` pass.
2. Headless Chrome over CDP at 1280×900, 1920×1080, 768×1024 and 375×812:
   no horizontal overflow, zero console/hydration errors.
3. Full-page scroll: every `.reveal` and `.reveal-item` reaches opacity 1;
   all `.blur-word` spans end sharp.
4. Image strip transform advances from ~0 to its overflow width across scroll.
5. `.parallax img` reports `animation-name: parallax-img` with a `view()`
   timeline; even process cards sit 56px lower than odd ones.
6. `prefers-reduced-motion: reduce`: no `js` class, all reveals/items/words
   visible and sharp, strip animation off, no parallax animation.
7. Archive anchors (`/projects#point-of-sale-system`) still resolve.

## Risks

- Hero overlap: oversized name plus floating cards can collide between 768 and
  1024px. Mitigation: cards are absolutely positioned only at `lg`; below that
  they render in normal flow under the name.
- Scroll-linked motion can feel heavy on low-end devices. Mitigation: transform
  only, rAF-throttled, and fully disabled under reduced motion.
- `filter: blur()` on 18 words at once is the most expensive effect here; it
  runs once per section and only while entering.
- Inter Tight metrics differ from Inter; display sizes are `clamp()`-based, so
  wrapping is verified per breakpoint rather than assumed.
