# Editorial Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild renzdearroz.com's homepage and `/projects` archive as an all-dark editorial portfolio with a typography-led hero, hairline grid chrome, and mixed-weight display type, preserving all existing content, metadata, and SEO.

**Architecture:** A fixed `Navbar` + `PageFrame` chrome wraps server-rendered stacked sections (`Hero`, `About`, `Experience`, `Work`, `Contact`, `Footer`). Only `Navbar` and `CursorFollower` are client components. Content stays in the existing `lib/` modules; counts are derived at render time.

**Tech Stack:** Next.js 15 App Router, React 19, TypeScript, Tailwind CSS v4, `lucide-react`, `next/font` (Inter + Inter Tight), `next/image`.

**Spec:** `docs/superpowers/specs/2026-11-15-editorial-portfolio-redesign-design.md`

## Global Constraints

- No new runtime dependencies. Only `Inter_Tight` added via `next/font/google`.
- All-dark surfaces: page `#000000`, card surface `#07090c`, hairline `rgba(255,255,255,0.10)`, strong rule `rgba(255,255,255,0.18)`.
- Accent only `sky-300` (text) and `sky-400` (borders/fills). No orange, no second hue.
- Real content only: existing About/Experience/Project copy, existing `site.socials`. No invented stats, testimonials, services, or client logos.
- Section IDs are exactly `about`, `experience`, `work`, `contact` (the old `projects` ID is renamed to `work`; no inbound link uses `#projects`).
- Gutter `px-6 sm:px-10 lg:px-16`; section rhythm `py-20 sm:py-28`; prose `max-w-4xl`, work/archive `max-w-6xl`.
- Display type is `clamp()`-based; never a fixed px size for hero or section headlines.
- Motion is CSS-only and lives behind `@media (prefers-reduced-motion: no-preference)`; content must be fully visible without JS and without the animation.
- All metadata, JSON-LD, canonical, OG, and Twitter blocks keep working unchanged.
- One `h1` per page; interactive targets `min-h-11`; decorative elements `aria-hidden`.
- No test runner exists in this repo. Each task's test cycle is: `npx tsc --noEmit`, `npm run lint`, then `npm run build` for tasks that touch routing or a new component tree, plus the task's stated browser check at 375/768/1280.

## File Structure

| File | Status | Responsibility |
| --- | --- | --- |
| `app/globals.css` | modify | Tokens, `.display`/`.label`/`.surface` utilities, frame grid, motion |
| `app/layout.tsx` | modify | Add `Inter_Tight`, body classes |
| `components/TagPill.tsx` | create | `✳ LABEL` micro pill |
| `components/SectionHeading.tsx` | create | Pill + display headline + count |
| `components/PageFrame.tsx` | create | Fixed hairline grid + crosshair ticks |
| `components/Navbar.tsx` | rewrite | Fixed top bar, scroll spy, mobile drawer |
| `components/HeroSection.tsx` | create | Hero composition |
| `components/AboutSection.tsx` | rewrite | Narrative + fact cards |
| `components/ExperienceSection.tsx` | rewrite | Hairline experience rows |
| `components/WorkCard.tsx` | create | One project card |
| `components/WorkSection.tsx` | create | Featured grid + archive CTA |
| `components/ContactSection.tsx` | create | Display headline + link grid |
| `components/SiteFooter.tsx` | create | Footer |
| `components/ProjectsArchive.tsx` | create | Archive body |
| `components/ProjectsClientShell.tsx` | delete | Replaced by `ProjectsArchive` |
| `components/ProjectsSection.tsx` | delete | Replaced by `WorkSection` |
| `components/CursorFollower.tsx` | modify | Sky tint, scoped behind hero |
| `app/page.tsx` | rewrite | Section assembly |
| `app/projects/page.tsx` | modify | Use `ProjectsArchive` |
| `lib/site.ts` | modify | Optional `email` field |

## Review Focus

- **Tablet hero overlap (768–1023px).** A reasonable person expects the oversized name and the two cards not to collide. Pinned in Task 5, Step 5.
- **Reduced motion.** A person with `prefers-reduced-motion: reduce` expects all content visible, not blank sections. Pinned in Task 1, Step 4.
- **Archive anchor landing.** A person opening `/projects#cogssy` expects the row visible below the fixed nav, not hidden under it. Pinned in Task 10, Step 4.
- **Mobile drawer.** A person expects Escape to close it, background not to scroll, and focus back on the hamburger. Pinned in Task 3, Step 6.
- **Long content at 375px.** Long project descriptions and 8-tag lists must not overflow or force horizontal scroll. Pinned in Task 7, Step 4.

---

### Task 1: Design tokens, fonts, and global utilities

**Files:**
- Modify: `app/globals.css`
- Modify: `app/layout.tsx`

**Interfaces:**
- Consumes: nothing.
- Produces: CSS classes `.display`, `.label`, `.surface`, `.frame-grid`, `.frame-ticks`, `.hairline-t`, `.hairline-b`; CSS variable `--font-display`.

- [ ] **Step 1: Add the display font in `app/layout.tsx`**

Import `Inter_Tight` alongside `Inter`, with `subsets: ["latin"]`, `variable: "--font-inter-tight"`, `display: "swap"`. Add `interTight.variable` to the `<html>` `className` next to `inter.variable`. Keep the existing `<body className="bg-black font-sans text-white antialiased">` and all metadata untouched.

- [ ] **Step 2: Extend `@theme inline` in `app/globals.css`**

Add `--font-display: var(--font-inter-tight), var(--font-inter), ui-sans-serif, system-ui, sans-serif;` next to the existing `--font-sans`.

- [ ] **Step 3: Add component utilities**

In `@layer components`, define exactly:

```css
.display {
  font-family: var(--font-display);
  letter-spacing: -0.03em;
  line-height: 0.95;
  text-wrap: balance;
}
.label {
  font-size: 11px;
  line-height: 1;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  color: var(--color-slate-400);
}
.surface {
  background-color: #07090c;
  border: 1px solid rgba(255, 255, 255, 0.1);
}
.hairline-t { border-top: 1px solid rgba(255, 255, 255, 0.1); }
.hairline-b { border-bottom: 1px solid rgba(255, 255, 255, 0.1); }
.frame-grid {
  background-image: repeating-linear-gradient(
    to right,
    rgba(255, 255, 255, 0.05) 0 1px,
    transparent 1px 25%
  );
}
.frame-ticks {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='25' height='25'%3E%3Cpath d='M12.5 8v9M8 12.5h9' stroke='rgba(255,255,255,0.18)' stroke-width='1'/%3E%3C/svg%3E");
  background-size: 25% 25%;
}
```

- [ ] **Step 4: Verify reduced-motion visibility**

In the browser devtools, emulate `prefers-reduced-motion: reduce` and confirm existing `.fade-in` and `.reveal` content is at full opacity. `.reveal` and `.fade-in` animation declarations must remain inside the `no-preference` media block; do not add a base `.reveal { opacity: 0 }` rule.

Run: `npx tsc --noEmit && npm run lint`
Expected: no errors.

- [ ] **Step 5: Commit**

```bash
git add app/globals.css app/layout.tsx
git commit -m "feat: add display font and editorial utility layer"
```

---

### Task 2: Primitives — `TagPill`, `SectionHeading`, `PageFrame`

**Files:**
- Create: `components/TagPill.tsx`
- Create: `components/SectionHeading.tsx`
- Create: `components/PageFrame.tsx`

**Interfaces:**
- Consumes: `.label`, `.display`, `.surface`, `.frame-grid`, `.frame-ticks` from Task 1.
- Produces:
  - `TagPill({ children, className }: { children: React.ReactNode; className?: string })`
  - `SectionHeading({ label, title, count, description, className }: { label: string; title: React.ReactNode; count?: number; description?: string; className?: string })`
  - `PageFrame()`

- [ ] **Step 1: Implement `TagPill`**

Render `inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5`, containing `<Asterisk size={11} aria-hidden="true" className="text-sky-300" />` and `<span className="label">{children}</span>`. The asterisk is decorative; the label text is the accessible content.

- [ ] **Step 2: Implement `SectionHeading`**

Render a `<header>` containing `TagPill`, then `<h2>` with `className="display mt-6 text-[clamp(1.6rem,3.2vw,2.75rem)] font-semibold text-white"`. When `count` is defined, append `<span className="ml-2 align-super font-sans text-xs font-normal tracking-widest text-slate-500">({String(count).padStart(2, "0")})</span>`. When `description` is given, render `<p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-400">`.

- [ ] **Step 3: Implement `PageFrame`**

Return a single `<div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 hidden lg:block">` containing two children: one `absolute inset-y-0 left-1/2 w-full max-w-6xl -translate-x-1/2 frame-grid` and one `absolute inset-x-0 top-24 h-[70vh] frame-ticks opacity-60`. Both are decorative and must not intercept pointer events.

- [ ] **Step 4: Verify primitives compile**

Run: `npx tsc --noEmit && npm run lint && npm run build`
Expected: all succeed. The three components are unreferenced at this point; that is fine.

- [ ] **Step 5: Commit**

```bash
git add components/TagPill.tsx components/SectionHeading.tsx components/PageFrame.tsx
git commit -m "feat: add tag pill, section heading, and page frame primitives"
```

---

### Task 3: Navbar with scroll spy and mobile drawer

**Files:**
- Rewrite: `components/Navbar.tsx`

**Interfaces:**
- Consumes: `site` from `@/lib/site`.
- Produces: `Navbar()` — no props. Uses `usePathname()`; on `/projects` the active item is `work` and anchor links are prefixed with `/`.

Imports used below: `usePathname` from `next/navigation`, `Link` from `next/link`, and `ArrowUpRight`, `Menu`, `X` from `lucide-react`.

- [ ] **Step 1: Define nav data**

```ts
const navItems = [
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Work", id: "work" },
  { label: "Contact", id: "contact" },
] as const;
```

Keep the existing `socials` array and `delay()` helper.

- [ ] **Step 2: Build the fixed bar**

`<header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-md">` with an inner `flex h-16 items-center justify-between px-6 sm:px-10 lg:px-16`.

Left: `<Link href="/" className="text-sm font-medium tracking-tight text-white">Renz De Arroz <span className="text-slate-500">®</span></Link>`.
Center (`hidden md:flex`): nav links, `className="label relative py-2 transition-colors"`, active `text-sky-300` plus a `absolute inset-x-0 -bottom-px h-px bg-sky-300` underline; inactive `text-slate-400 hover:text-white`.
Right: résumé link `<a href="/resume.pdf" target="_blank" rel="noreferrer noopener" className="hidden min-h-11 items-center gap-2 rounded-full border border-sky-400/40 px-4 text-xs text-sky-300 transition-colors hover:border-sky-400 hover:bg-sky-400/10 sm:inline-flex">Résumé <ArrowUpRight size={14} aria-hidden="true" /></a>` and a hamburger `<button type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label="Toggle menu" className="flex size-11 items-center justify-center md:hidden">` with `Menu`/`X` icons.

- [ ] **Step 3: Implement scroll spy**

Track `activeSection` state. On mount and on `scroll` (`passive: true`) plus `resize`, when `pathname === "/"`, pick the last `navItems` entry whose element top is `<= window.innerHeight * 0.35`. When `pathname !== "/"`, set active to `"work"` and skip listeners. Remove all listeners on cleanup.

- [ ] **Step 4: Implement the drawer**

When open, render `<div id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">` as `fixed inset-0 z-40 bg-black/95 pt-24 md:hidden` containing the four links (`text-3xl font-medium text-white`) and the socials row. Hrefs are `/#${id}` on `/projects`, `#${id}` on `/`. Clicking a link closes the drawer.

- [ ] **Step 5: Add skip link**

As the first element in `Navbar`'s fragment, render `<a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-sky-300 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-black">Skip to content</a>`.

- [ ] **Step 6: Verify drawer behavior**

In the browser at 375px width: open the drawer, press `Escape` (must close), confirm the page behind does not scroll while open, and confirm focus returns to the hamburger after closing. Tap a link and confirm it navigates and closes.

Implementation notes for this step: add an `Escape` `keydown` listener while open, set `document.body.style.overflow = "hidden"` while open and restore the previous value on close, and call `triggerRef.current?.focus()` on close.

Run: `npx tsc --noEmit && npm run lint`
Expected: no errors.

- [ ] **Step 7: Commit**

```bash
git add components/Navbar.tsx
git commit -m "feat: rebuild navbar with fixed bar, scroll spy, and mobile drawer"
```

---

### Task 4: Retint the cursor glow

**Files:**
- Modify: `components/CursorFollower.tsx`

**Interfaces:**
- Consumes: nothing.
- Produces: `CursorFollower()` — unchanged signature, now sky-tinted and reduced in size.

- [ ] **Step 1: Retint and resize**

Change the radial gradient to `radial-gradient(circle, rgba(56,189,248,0.16) 0%, rgba(14,165,233,0.08) 45%, transparent 75%)`, size to `h-[34rem] w-[34rem]`, and opacity target from `0.85` to `0.6`. Keep the existing hover/pointer media-query guard, the rAF throttle, the `pointer-events-none fixed` positioning, and the `-z-10` stacking.

- [ ] **Step 2: Verify on the hero**

Run `npm run dev`, move the pointer over the hero, and confirm the glow is visible but does not wash out the grid lines or the display type.

- [ ] **Step 3: Commit**

```bash
git add components/CursorFollower.tsx
git commit -m "feat: retint cursor glow to the sky accent"
```

---

### Task 5: Hero section

**Files:**
- Create: `components/HeroSection.tsx`

**Interfaces:**
- Consumes: `TagPill` (Task 2), `site` (`lib/site`), `featuredProjects[0]` (`lib/projects`), `next/image`.
- Produces: `HeroSection()` — renders the page's only `h1`.

- [ ] **Step 1: Compose the hero frame**

Outer `<section className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden px-6 pb-10 pt-28 sm:px-10 lg:px-16">`. Inside, first a decorative watermark `<span aria-hidden="true" className="display pointer-events-none absolute -top-10 left-1/2 -z-10 -translate-x-1/2 select-none text-[22vw] font-bold text-white/[0.03]">RENZ</span>`.

- [ ] **Step 2: Add the micro row**

`<div className="flex items-center justify-between">` with `<p className="label">© 2026</p>` and `<TagPill>Open to work</TagPill>`.

- [ ] **Step 3: Add the display headline and name**

Headline: `<p className="display mt-16 max-w-4xl text-[clamp(2rem,5vw,4rem)] font-semibold"><span className="text-white">I build reliable systems </span><span className="text-slate-500">and intuitive interfaces</span></p>`.

Name: `<h1 className="display mt-20 text-[clamp(3rem,11vw,9rem)] font-bold uppercase text-white">Renz Rendel<br />De Arroz</h1>`.

- [ ] **Step 4: Add the two cards**

Card A — project: `featuredProjects[0]`, `next/image` `priority`, `sizes="(min-width: 1024px) 18rem, 100vw"`, `aspect-[4/3] object-cover`, `TagPill`-style label row `✳ Lucky 8 / POS System`, whole card is a `<Link href="/projects#point-of-sale-system">` with `surface block w-full max-w-xs p-3 transition-colors hover:border-sky-400/40`.

Card B — talk: `surface flex items-center gap-3 p-3`, an `RD` monogram `<span aria-hidden="true" className="grid size-11 place-items-center rounded bg-sky-400/10 text-xs font-semibold tracking-widest text-sky-300">RD</span>`, a block with `<p className="label">Let&apos;s talk</p>` and `<p className="mt-1 text-sm text-white">Renz Rendel De Arroz</p><p className="text-xs text-slate-400">Software Engineer</p>`, and an arrow link (`ArrowUpRight`) to `site.socials.linkedin`, `min-h-11 min-w-11` target, `aria-label="Get in touch"`. Task 8 upgrades this href to prefer `site.email` once the field exists.

Below `lg`, both cards sit in a `mt-10 grid w-full max-w-sm gap-3 sm:grid-cols-2`. At `lg`, wrap them in `<div className="pointer-events-none absolute inset-0 hidden lg:block">` with Card A at `absolute right-16 top-[22%]` and Card B at `absolute right-16 bottom-[18%]`, each wrapped in a `pointer-events-auto` container.

- [ ] **Step 5: Add the scroll cue and vertical rhythm**

`<p className="label mt-8 hidden justify-end lg:flex">Scroll to explore ↓</p>`.

Then verify no overlap: resize to 768, 900, and 1023px and confirm the name, headline, and both in-flow cards never overlap or clip. At 1024px+ confirm the two absolute cards do not cover the name.

- [ ] **Step 6: Commit**

```bash
git add components/HeroSection.tsx
git commit -m "feat: add typography-led editorial hero"
```

---

### Task 6: About section

**Files:**
- Rewrite: `components/AboutSection.tsx`

**Interfaces:**
- Consumes: `TagPill` (Task 2), `experiences` (`lib/experiences`), `projects` (`lib/projects`).
- Produces: `AboutSection()`.

- [ ] **Step 1: Derive the toolkit list**

Inside the module, `const toolkit = Array.from(new Set([...experiences.flatMap((e) => e.techs), ...projects.flatMap((p) => p.tags)])).slice(0, 12);`. Never hardcode the list.

- [ ] **Step 2: Build the section**

`<section id="about" className="relative scroll-mt-20 border-t border-white/10 px-6 py-20 sm:px-10 sm:py-28 lg:px-16">` with an inner `mx-auto max-w-6xl`. Render `<TagPill>About</TagPill>`, then `<h2 className="display mt-6 max-w-3xl text-[clamp(1.6rem,3.2vw,2.75rem)] font-semibold"><span className="text-white">Practical systems, </span><span className="text-slate-500">built to be used</span></h2>`.

- [ ] **Step 3: Add prose and fact cards**

Grid `mt-12 grid gap-10 lg:grid-cols-12`. Left `lg:col-span-7` holds the three existing paragraphs verbatim in `space-y-5 text-sm leading-relaxed text-slate-300 sm:text-base`. Right `lg:col-span-5` holds three `surface` cards in `space-y-3`:

1. `Focus` — label plus `Systems that are practical, reliable, and easy to use.` (existing copy).
2. `Toolkit` — label plus `<ul className="mt-3 flex flex-wrap gap-2">` of `rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-slate-300`.
3. `Status` — label plus `Open to work` in `text-sky-300` and a résumé link with `ArrowUpRight`.

Each card: `surface p-5`, label rendered with `className="label"` and headline text `text-sm text-white`.

- [ ] **Step 4: Verify**

At 375px confirm the prose and the card column stack without horizontal scroll. Confirm the toolkit chips come from real data (no invented tools).

Run: `npx tsc --noEmit && npm run lint`
Expected: no errors.

- [ ] **Step 5: Commit**

```bash
git add components/AboutSection.tsx
git commit -m "feat: rebuild about section with editorial headline and fact cards"
```

---

### Task 7: Work card and selected work section

**Files:**
- Create: `components/WorkCard.tsx`
- Create: `components/WorkSection.tsx`

**Interfaces:**
- Consumes: `Project` type, `featuredProjects`, and `projects` from `@/lib/projects`, `next/image`, `next/link`, `ArrowUpRight`.
- Produces:
  - `WorkCard({ project, index, layout, priority }: { project: Project; index: number; layout?: "wide" | "grid"; priority?: boolean })`
  - `WorkSection()` — renders `<section id="work">` with the featured grid and the archive CTA.

- [ ] **Step 1: Implement `WorkCard`**

Wrapper `<article className="surface group relative overflow-hidden transition-colors hover:border-sky-400/40">`. Image block: `<Image src={project.image} alt={`${project.title} screenshot`} placeholder="blur" priority={priority} sizes={layout === "wide" ? "(min-width: 1024px) 72rem, 100vw" : "(min-width: 1024px) 36rem, 100vw"} className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />`.

Index: `<span aria-hidden="true" className="label absolute left-4 top-4 rounded-full bg-black/70 px-2 py-1 text-sky-300 backdrop-blur">{String(index).padStart(2, "0")}</span>`.

Body `p-5`: title row with `<h3 className="text-base font-medium text-white">` and `<span className="label">{project.year}</span>`; description `mt-3 text-sm leading-relaxed text-slate-400` with `line-clamp-3` (grid layout only; `wide` shows it unclamped); tags as chips capped with `flex flex-wrap gap-2` and `text-xs`.

Link: when `project.href`, render an `<Link>` covering the card via `absolute inset-0` with `<span className="sr-only">Visit {project.title}</span>`, `target="_blank" rel="noreferrer noopener"`, and a visible `ArrowUpRight` in the title row. When no `href`, render no arrow and no overlay link.

- [ ] **Step 2: Implement `WorkSection`**

`<section id="work" className="relative scroll-mt-20 border-t border-white/10 px-6 py-20 sm:px-10 sm:py-28 lg:px-16">`, inner `mx-auto max-w-6xl`. `SectionHeading` with `label="Selected work"`, `count={featuredProjects.length}`, `title={<>Things I&apos;ve built<span className="text-slate-500"> and shipped</span></>}`.

Grid: first card `layout="wide" priority`, remaining cards in `mt-4 grid gap-4 sm:grid-cols-2`. Pass `index={i + 1}`.

CTA: `<Link href="/projects" className="hairline-t mt-10 flex items-center justify-between py-5 text-sm text-slate-300 transition-colors hover:text-sky-300">` with `<span className="label">View full archive ({String(projects.length).padStart(2, "0")})</span>` and `<ArrowUpRight size={16} />`.

- [ ] **Step 3: Verify counts are derived**

Change `featured: true` on one project temporarily and confirm the heading count and grid count both change, then revert.

- [ ] **Step 4: Verify long content at 375px**

Select the project with the longest description and the 8-tag list (Point of Sale System) at 375px width. Confirm no horizontal scroll, tags wrap, description is clamped in the grid layout.

Run: `npm run build`
Expected: "Compiled successfully".

- [ ] **Step 5: Commit**

```bash
git add components/WorkCard.tsx components/WorkSection.tsx
git commit -m "feat: add project cards and selected work section"
```

---

### Task 8: Contact section, footer, and optional email

**Files:**
- Modify: `lib/site.ts`
- Modify: `components/HeroSection.tsx`
- Create: `components/ContactSection.tsx`
- Create: `components/SiteFooter.tsx`

**Interfaces:**
- Consumes: `site` with the new optional `email`, `TagPill`, `lucide-react` icons.
- Produces: `ContactSection()`, `SiteFooter()`.

- [ ] **Step 1: Add the optional email field and upgrade the hero card**

In `lib/site.ts`, add `email: process.env.NEXT_PUBLIC_CONTACT_EMAIL,` to the `site` object. Its type is `string | undefined`. Do not set a value; the field stays undefined until an address exists.

Then in `HeroSection`, set card B's href to `site.email ? \`mailto:${site.email}\` : site.socials.linkedin`.

- [ ] **Step 2: Build `ContactSection`**

`<section id="contact" className="relative scroll-mt-20 border-t border-white/10 px-6 py-20 sm:px-10 sm:py-28 lg:px-16">`, inner `mx-auto max-w-6xl`. `TagPill>Contact</TagPill>`; headline `<h2 className="display mt-6 text-[clamp(2rem,5vw,4rem)] font-bold uppercase"><span className="text-white">Let&apos;s work </span><span className="text-slate-500">together</span></h2>`; supporting line `Open to full-time roles and freelance projects.` in `mt-5 max-w-xl text-sm leading-relaxed text-slate-400`.

- [ ] **Step 3: Build the link grid**

Cells array built in order, omitting empties: `site.email` → `{ label: "Email", value: site.email, href: \`mailto:${site.email}\` }` (only when defined), then GitHub, LinkedIn, Facebook, Instagram from `site.socials`, then Résumé → `/resume.pdf` with `external: true`. Render `<ul className="mt-12 grid grid-cols-2 gap-px bg-white/10 lg:grid-cols-4">` with each `<li className="bg-black">` and an `<a className="flex min-h-24 flex-col justify-between p-5 transition-colors hover:bg-white/[0.03] hover:text-sky-300">` containing `<span className="label">{label}</span>` and `<span className="mt-6 text-sm break-words">{value}</span>`. External links get `target="_blank" rel="noreferrer noopener"` and a `<span className="sr-only"> (opens in a new tab)</span>`.

- [ ] **Step 4: Build `SiteFooter`**

`<footer className="border-t border-white/10 px-6 py-10 sm:px-10 lg:px-16">`, inner `mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between`. Left: `Renz De Arroz <span className="text-slate-500">®</span>`. Middle: `<p className="label">© 2026 · Built with Next.js</p>`. Right: social icon links (`min-h-11 min-w-11`, `aria-label` from the existing socials array) and `<a href="#top" className="label transition-colors hover:text-sky-300">Back to top ↑</a>`.

- [ ] **Step 5: Verify the email path**

Run `NEXT_PUBLIC_CONTACT_EMAIL=test@example.com npm run build` and confirm the build succeeds. In `npm run dev`, confirm that the contact grid renders 5 cells (no Email) without the variable, and confirm the mailto cell is first when the variable is set.

- [ ] **Step 6: Commit**

```bash
git add lib/site.ts components/ContactSection.tsx components/SiteFooter.tsx components/HeroSection.tsx
git commit -m "feat: add contact grid, footer, and optional contact email"
```

---

### Task 9: Assemble the homepage

**Files:**
- Rewrite: `app/page.tsx`
- Delete: `components/ProjectsSection.tsx`

**Interfaces:**
- Consumes: `PageFrame`, `Navbar`, `HeroSection`, `AboutSection`, `ExperienceSection`, `WorkSection`, `ContactSection`, `SiteFooter`, `CursorFollower`.
- Produces: the `/` route.

- [ ] **Step 1: Replace the layout**

Keep `metadata`, `structuredData`, and the `<script type="application/ld+json">` block byte-for-byte. Replace the two-column `<div className="grid min-h-screen lg:grid-cols-2">` with:

```tsx
<div id="top" className="relative isolate min-h-screen bg-black text-white">
  <CursorFollower />
  <PageFrame />
  <Navbar />
  <main id="content">
    <HeroSection />
    <AboutSection />
    <ExperienceSection />
    <WorkSection />
    <ContactSection />
  </main>
  <SiteFooter />
</div>
```

Delete the old `Navbar` sticky wrapper and the `max-w-3xl` main padding.

- [ ] **Step 2: Delete the dead component**

`git rm components/ProjectsSection.tsx` after confirming no imports remain (`grep -rn "ProjectsSection" app components`).

- [ ] **Step 3: Verify the route**

Run `npm run build` and `curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/`. Expected: build succeeds, status `200`.

Confirm exactly one `<h1>` in the served HTML: `curl -s http://localhost:3000/ | grep -o "<h1" | wc -l` → `1`.

- [ ] **Step 4: Commit**

```bash
git add app/page.tsx components/ProjectsSection.tsx
git commit -m "feat: assemble editorial homepage"
```

---

### Task 10: Rewrite the experience section and the projects archive

**Files:**
- Rewrite: `components/ExperienceSection.tsx`
- Create: `components/ProjectsArchive.tsx`
- Modify: `app/projects/page.tsx`
- Delete: `components/ProjectsClientShell.tsx`

**Interfaces:**
- Consumes: `experiences` (`lib/experiences`), `projects` (`lib/projects`), `SectionHeading`, `TagPill`, `Navbar`, `PageFrame`, `SiteFooter`.
- Produces: `ExperienceSection()`, `ProjectsArchive()`.

- [ ] **Step 1: Rewrite `ExperienceSection`**

`<section id="experience" className="relative scroll-mt-20 border-t border-white/10 px-6 py-20 sm:px-10 sm:py-28 lg:px-16">`, inner `mx-auto max-w-6xl`. `SectionHeading` with `label="Experience"`, `count={experiences.length}`, `title={<>Where I&apos;ve worked<span className="text-slate-500"> so far</span></>}`.

Rows: `<ul className="mt-12">`, each `<li className="group border-t border-white/10 last:border-b">`, inner `grid gap-4 py-8 transition-colors lg:grid-cols-12 lg:gap-8 lg:group-hover:bg-white/[0.02]`. Period: `label lg:col-span-2 pt-1`. Main: `lg:col-span-7` with `<h3 className="text-base font-medium text-white">`, organization link/paragraph, description `mt-3 text-sm leading-relaxed text-slate-400 transition-colors group-hover:text-slate-300`. Techs: `lg:col-span-3 flex flex-wrap gap-2 lg:justify-end` as chips. When `experience.href`, the organization is a link with `ArrowUpRight` that translates on group hover; the row itself stays non-clickable.

- [ ] **Step 2: Implement `ProjectsArchive`**

`<div id="top" className="relative isolate min-h-screen bg-black text-white">` with `PageFrame`, `Navbar`, `<main id="content" className="px-6 pb-24 pt-32 sm:px-10 lg:px-16">`, inner `mx-auto max-w-6xl`. Header: `TagPill>Archive</TagPill>`, `<h1 className="display mt-6 text-[clamp(2.5rem,6vw,5rem)] font-bold uppercase">Full archive <span className="align-super text-base font-normal tracking-widest text-slate-500">({String(projects.length).padStart(2, "0")})</span></h1>`, and a one-line description. Then sorted-by-year-desc rows using the same hairline row grid as Step 1, plus a `next/image` thumbnail, `id={project.slug}`, `scroll-mt-24`, and the title/tags/arrow pattern from `WorkCard`. End with `SiteFooter`.

- [ ] **Step 3: Point the route at the new component**

In `app/projects/page.tsx`, swap the `ProjectsClientShell` import for `ProjectsArchive`, keeping the `metadata`, `description`, OG/Twitter blocks, and JSON-LD untouched. Delete `components/ProjectsClientShell.tsx` with `git rm`.

- [ ] **Step 4: Verify anchors and deep links**

`npm run build`, then in the browser open `/projects#cogssy` directly and confirm the row lands below the fixed nav (not hidden). Confirm `/projects` returns 200 and contains exactly one `<h1>`.

Run: `curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000/projects`
Expected: `200`.

- [ ] **Step 5: Commit**

```bash
git add components/ExperienceSection.tsx components/ProjectsArchive.tsx app/projects/page.tsx components/ProjectsClientShell.tsx
git commit -m "feat: rebuild experience rows and projects archive"
```

---

### Task 11: Full verification pass

**Files:**
- No production files expected to change unless a check fails.

**Interfaces:**
- Consumes: everything above.
- Produces: a verified branch.

- [ ] **Step 1: Static checks**

Run: `npx tsc --noEmit && npm run lint && npm run build`
Expected: all three succeed with no errors or warnings.

- [ ] **Step 2: SEO parity**

Confirm the rendered pages still carry the expected head tags:

```bash
curl -s http://localhost:3000/ | grep -c 'rel="canonical"'
curl -s http://localhost:3000/ | grep -c 'application/ld+json'
curl -s http://localhost:3000/projects | grep -c 'rel="canonical"'
```

Expected: each count is `1` or greater. Then diff the metadata block in `app/layout.tsx` and `app/projects/page.tsx` against `main` (`git diff main -- app/layout.tsx app/projects/page.tsx`): only the font import and body wrapper may differ; title, description, OG, Twitter, robots, and verification must be byte-identical.

- [ ] **Step 3: Responsive sweep**

Check 375, 768, 1024, 1280, and 1920 on both routes: no horizontal scrollbar, hero readable, cards not overlapping, archive rows aligned, footer not cramped.

- [ ] **Step 4: Keyboard, contrast, and reduced motion**

Tab from page load: skip link → wordmark → nav links → résumé → hamburger (mobile) → hero cards → section links → footer. Every stop shows a visible sky focus ring. Confirm small label text uses `slate-400` or lighter (never `slate-500`) so it clears 4.5:1 on black. Then emulate `prefers-reduced-motion: reduce` and confirm all content is visible with no entrance animation.

- [ ] **Step 5: Final commit**

```bash
git add -A
git commit -m "chore: verification fixes for editorial redesign" || echo "nothing to commit"
```
