# Design System — Portfolio MCM
**Mid-Century Modern · Bento Grid · Warm Ambiances**
*Version 0.2 — July 2025*

---

## Aesthetic Direction

The portfolio draws from **Mid-Century Modern** interiors (1950s–70s) — not generic SaaS design. Guiding idea: a showcase space that feels like an Eames apartment, not a Notion dashboard. Warmth, texture, material, controlled proportions.

**Visual references:** teak and walnut furniture, aged cognac leather, polished brass, Nelson lamps, Danish sideboards, Bauhaus geometry, warm golden light.

**What we absolutely avoid:**
- SaaS blue `#0066FF` or purple
- White cards on gray backgrounds
- "Rocket" or "AI brain" icons
- Magenta/cyan gradients
- Overused Google Fonts: IBM Plex, Space Grotesk, Bebas Neue

---

## Ambiance System — 4 MCM Tones

The portfolio offers 4 interchangeable ambiances via a "timeline" selector. Same aesthetic, same typographic logic — only the tones change. From lightest to deepest.

```
○━━━━●━━━━○━━━━○
01    02    03    04
```

| # | Name | Background | Primary | Interior Inspiration |
|---|------|-----------|---------|----------------------|
| **01** | White Plaster | `#F4EFE6` | `#6B8060` Sage | Mediterranean white, arches, linen |
| **02** | Terracotta Sand | `#F5EAD8` | `#C4472A` Terracotta | Moroccan kitchen, sand tadelakt |
| **03** | Amber Chocolate | `#271608` | `#C8963E` Brass | MCM living room, olive sofa, pendant light |
| **04** | Oxblood Night | `#160606` | `#922828` Oxblood | Burgundy bathroom, tiling, aged brass |

### React / CSS Implementation

Themes are defined in [`web-portfolio/app/styles/tokens/themes.css`](../web-portfolio/app/styles/tokens/themes.css) as four CSS classes:

| Class | Ambiance | Mode | Default |
|-------|----------|------|---------|
| `.theme-01` | Plâtre Blanc | light | |
| `.theme-02` | Sable Terracotta | light | |
| `.theme-03` | Chocolat Ambré | dark | yes |
| `.theme-04` | Oxblood Nuit | dark | |

Apply the active class on `<html>`. Shadcn components read standard tokens (`--background`, `--primary`, etc.) automatically. Extended MCM tokens (`--glow-color-strong`, `--ornament-color`, `--project-gradient`, `--art-*`) are theme-scoped for decoration and future project cards.

```tsx
// ThemeProvider (web-portfolio/components/theme-provider.tsx)
// - Applies .theme-01 … .theme-04 on document.documentElement
// - Persists choice in localStorage (key: mcm-theme)
// - Default: theme-03 (Chocolat Ambré)
```

Each theme block defines:

- **Shadcn standard tokens**: `--background`, `--card`, `--foreground`, `--primary`, `--border`, `--ring`, etc.
- **Extended MCM tokens**: `--glow-color-strong`, `--ornament-color`, `--card-frosted`, `--project-gradient`, `--tech-bg-start`, `--art-*`, …

Transition on theme switch: `background-color 0.55s ease`, `color 0.4s ease` on `<html>`.

### Ambiance Selector

`ThemeSelector` lives inside a bento cell (2×2 grid of swatches) for local testing and contrast validation:

```tsx
<BentoCard label="Ambiance">
  <ThemeSelector />
</BentoCard>
```

Each swatch shows the theme primary color, number, and localized name. Active state: `border-primary`, `bg-primary/5`, focus ring. Layout is flexible (timeline or bento grid); current implementation uses a compact 2×2 square.

Reference moodboards: [`design/moodboards/`](moodboards/) (one folder per ambiance).

---

## Colors

Token values are **per theme** (see `themes.css`). Below: summary per ambiance. Full values live in code and moodboards.

### 01 · Plâtre Blanc (light)

| Token | Hex | Notes |
|-------|-----|-------|
| `--background` | `#F4EFE6` | Mediterranean plaster |
| `--primary` | `#6B8060` | Sage green |
| `--foreground` | `#2A1E0E` | Dark espresso text |
| `--border` | `rgba(107,128,96,0.20)` | Sage hairline |

Accents: Honey `#A07840`, Stone `#C4B090`, Olive `#7A9070`.

### 02 · Sable Terracotta (light)

| Token | Hex | Notes |
|-------|-----|-------|
| `--background` | `#F5EAD8` | Warm sand |
| `--primary` | `#C4472A` | Terracotta |
| `--foreground` | `#2C1408` | Dark walnut text |
| `--accent` | `#5A6B30` | Olive green |
| `--border` | `rgba(196,71,42,0.16)` | Terracotta hairline |

Accents: Sunset `#D4892A`, Chile Rojo `#A03020`.

### 03 · Chocolat Ambré (dark, default)

| Token | Hex | Notes |
|-------|-----|-------|
| `--background` | `#271608` | MCM lounge |
| `--primary` | `#C8963E` | Brass gold |
| `--foreground` | `#F0E2C8` | Warm cream |
| `--accent` | `#9B6240` | Cognac leather |
| `--border` | `rgba(200,150,62,0.16)` | Brass hairline |

Accents: Mustard `#D4892A`, Olive `#4A5828`.

### 04 · Oxblood Nuit (dark)

| Token | Hex | Notes |
|-------|-----|-------|
| `--background` | `#160606` | Deep burgundy shadow |
| `--primary` | `#922828` | Oxblood |
| `--foreground` | `#E8D4B8` | Aged parchment |
| `--secondary` | `#5A1818` | Deep bordeaux |
| `--accent` | `#C08030` | Aged brass |
| `--border` | `rgba(146,40,40,0.22)` | Oxblood hairline |

### Shared token rules

- Components must use semantic classes: `bg-background`, `bg-card`, `text-foreground`, `border-border`.
- Text in a brand hue uses `text-primary-text` / `text-accent-text`: the hue adjusted per ambiance to reach 4.5:1 on `--card` and `--background` (raw oxblood on night is 2.3:1). Raw `primary` / `accent` stay for fills, borders and swatches. `themes.test.ts` checks every text token in every ambiance on the card, the background, the inactive tab and the accent tag.
- Never hardcode hex in components; change ambiance via `.theme-0X` on `<html>`.
- `--glow-color-strong` drives the lamp glow of the modal backdrop, the only glow on the site.
- `--ornament-color` drives SVG strokes and decorative lines (use `var(--ornament-color)`, not fixed brass).

---

## Typography

### Font stack

```
Display  →  Playfair Display (Google Fonts)
Body     →  DM Sans (Google Fonts)
Mono     →  DM Mono (Google Fonts)
```

**Google Fonts import:**
```css
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,900;1,400;1,700&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=DM+Mono:wght@300;400;500&display=swap');
```

**Tailwind font utilities** (mapped in `@theme`, [`web-portfolio/app/globals.css`](../web-portfolio/app/globals.css)):
```
font-display  →  Playfair Display, Georgia, serif
font-sans     →  DM Sans, system-ui, sans-serif
font-mono     →  DM Mono, "Courier New", monospace
font-strive   →  Sora (Strive project only)
```

### Role of each font

**Playfair Display** → All H1–H3 headings. Always bold (700) or extra-bold (900). Italic is a weapon: use it on one keyword to make it shine (e.g. *Digital*, *Craft*, *Studio*). Negative letter-spacing: `-0.02em`.

**DM Sans** → Body copy, descriptions, paragraphs. Weights 400 (normal) and 500 (medium). Generous line-height: `1.6–1.7`. It's the neutral backdrop that lets the serif headings breathe.

**DM Mono** → Metadata only: kickers, spec-list keys, figure numbers, tab numerals, dates, codes. Use the `type-meta` utility (11px, uppercase, `0.1em`). Wider tracking reads as a generated template (see Avoid the generated look).

**Small text has two roles** (utilities in `app/styles/tokens/typography.css`):

| Role | Utility | Spec | Used on |
|---|---|---|---|
| Metadata | `type-meta` | DM Mono 11px, uppercase, `0.1em` | kickers, `dt` keys, FIG. numbers, tab numerals, dates |
| Control | `type-control` | DM Sans 13px medium, sentence case | chips, CTAs, tab names, contact tiles, project plaque |

No UI text under 11px: small mono caps everywhere read as a template. Card labels (DM Sans 11px, see Card labels) and legal footer links (DM Sans 12px) sit outside both roles.

### Typographic scale (recommended)

| Usage | Size | Font | Weight | Tracking |
|-------|--------|------|-------|---------|
| Hero H1 | `clamp(3rem, 6vw, 6rem)` | Playfair Display | 700 | `-0.02em` |
| Section H2 | `clamp(1.8rem, 3vw, 2.8rem)` | Playfair Display | 700 | `-0.01em` |
| Card Title H3 | `1.25rem–1.5rem` | Playfair Display | 600 | `0` |
| Body | `0.875rem–1rem` | DM Sans | 400 | `0` |
| Metadata (`type-meta`) | `11px` | DM Mono | 400 | `0.1em` |
| Control (`type-control`) | `13px` | DM Sans | 500 | `0` |
| Code | `0.75rem` | DM Mono | 400 | `0` |

Paragraphs use `text-wrap: pretty` (base layer in `globals.css`), which avoids a single word alone on the last line where the browser supports it.

---

## Spacing & Layout

### Grid — Bento

The page structure is an **asymmetric CSS Grid**, not a grid of identical cards. Cells have varied sizes (`col-span`, `row-span`) to create visual rhythm.

```css
/* Base bento grid */
display: grid;
grid-template-columns: repeat(4, 1fr);
gap: 12px; /* Tailwind gap-3 */
```

**Composition principles:**
- 1 large "hero" cell (2–3 columns) always present
- Mix heights and widths — never a 100% uniform grid
- Important cells = more surface area
- Breathing room: minimum inner padding `1.25rem` (p-5), typically `1.5rem` (p-6)

### Recurring spacing values

| Value | Usage |
|--------|-------|
| `4px` (gap-1) | Very tight inner spacing (tags, chips) |
| `8px` (gap-2) | Between elements within the same cell |
| `12px` (gap-3) | Gap between bento cells |
| `16px` (p-4) | Padding for compact cells |
| `24px` (p-6) | Padding for standard cells |
| `36px` (p-9) | Padding for hero cells |
| `40px` (mb-10) | Separation between major sections |

### Border-radius

```css
--radius: 1rem; /* 16px — standard border-radius */
/* Main cards: rounded-2xl (1rem) */
/* Tags / chips: rounded-lg or rounded-full */
/* Color swatches: rounded-lg */
```

---

## Components

### BentoCard shell

Reusable server component at [`web-portfolio/components/bento/bento-card.tsx`](../web-portfolio/components/bento/bento-card.tsx). All bento tiles compose this shell with their own `children` (text, interactive controls, or decorative SVG). No generic `title`/`content` props.

```tsx
<BentoCard colSpan={2} rowSpan={1} label="Featured Work" padded>
  {/* card-specific layout */}
</BentoCard>

/* Edge-to-edge decorative art (future MCMArt cards) */
<BentoCard colSpan={1} padded={false}>
  <McmGeometryArt />
</BentoCard>
```

| Prop | Type | Default | Notes |
|------|------|---------|-------|
| `colSpan` | `1–4` | `1` | Desktop grid span via literal Tailwind lookup |
| `rowSpan` | `1–2` | `1` | Desktop row span via lookup |
| `label` | `string?` | none | Card name, see Card labels below; omit when the content names itself |
| `labelStyle` | `'block' \| 'chip'` | `'block'` | `block` for static cards, `chip` for interactive ones |
| `padded` | `boolean` | `true` | `false` for edge-to-edge decorative content |
| `className` | `string?` | — | Extra classes merged with `cn()` |
| `children` | `ReactNode` | — | Composed content (Client Components allowed as children) |

Grid span classes live in [`bento-grid-spans.ts`](../web-portfolio/components/bento/bento-grid-spans.ts) (no template-string interpolation).

Concrete cards live under [`web-portfolio/components/bento/cards/`](../web-portfolio/components/bento/cards/).

**Base shell styles:** `rounded-2xl border border-border bg-card transition-colors duration-200`, hover/focus-within `border-primary/40`.

**Decorative cards:** use `padded={false}` and theme tokens `--art-*`, `--ornament-color` inside children (see moodboards).

### Card labels

Two treatments, both in DM Sans `11px` medium, uppercase, `0.1em` tracking, `muted-foreground`. They differ by the mark next to the name, taken from two real objects:

| Style | Mark | Source | Used on |
|---|---|---|---|
| `block` | name, then a hairline to the card edge | title block of an architectural drawing | static cards: Stack |
| `chip` | small `--primary` swatch, then the name | paint sample chip (`design/inspirations`) | interactive cards: Strive, Portfolio, Professional work, Contact, Language, Ambiance |

Not every cell has a label: the hero, the profile card (its heading is the job title) and the Bauhaus art name themselves. Never prefix a label with `//` or any code syntax.

### Tag / Chip

```tsx
<span className="bento-chip">Next.js</span> {/* DM Sans 13px medium, sentence case */}

/* Accent variant (McmTag) */
<span className="... border-primary/30 text-primary-text">
  Featured
</span>
```

### CTA Button

```tsx
<button className="flex items-center gap-2 text-foreground/80 group hover:text-primary-text transition-colors">
  <span className="type-control">See how it works</span>
  <span className="transition-transform group-hover:translate-x-1">→</span>
</button>
```

No solid-filled rectangular button except in exceptional cases (the one sanctioned exception is the project plaque, see Modal). CTAs are discreet and typographic: the `→` arrow is the only affordance.

### Section Divider

```tsx
<div className="flex items-center gap-3">
  <span className="type-meta text-muted-foreground">Featured Work</span>
  <div className="flex-1 h-px bg-border" />
  <span className="type-meta text-muted-foreground">2024</span>
</div>
```

### Modal

Reusable overlay at [`web-portfolio/components/ui/modal.tsx`](../web-portfolio/components/ui/modal.tsx), built on Base UI Dialog. Composable parts: `Modal` (root), `ModalTrigger`, `ModalContent`. First consumer: the Strive tile, which stretches an invisible trigger over the whole card ([`strive-card.tsx`](../web-portfolio/components/bento/cards/strive-card.tsx)). Other tiles can reuse the same three parts with any content.

**Direction: "Case Study House".** A framed print hung on a plaster wall, after the *Arts & Architecture* Case Study House program. It was picked over two other MCM directions: "Nelson sideboard" (teak drawers, too much like a piece of furniture) and "Brass pill mirror" (its arched top only makes sense if you know the reference). The rule that came out of it: **borrow a reference only if it reads without its caption.** All three directions, and the borrowings tested on top of Case Study House, live in [`mockups/modal-directions.html`](mockups/modal-directions.html).

| Element | Spec |
|---------|------|
| Size | `80vw × 80dvh` from `md`; full viewport minus a 1rem margin below |
| Frame | `rounded-2xl`, `border-(--border-strong)`, `bg-card`, `--shadow-modal` |
| Mat | hairline `border-border` inset 12px (`before:inset-3`), like the mat of a framed print |
| Backdrop | `bg-background/60` + lamp glow (radial `--glow-color-strong` from the top) + `backdrop-blur-md` |
| Motion | opacity + drop from `-10px`, `duration-200 ease-out`, mirrored on exit |
| Bar | fixed, 64px: optional DM Mono kicker and the close knob. Once the large title has scrolled away, the title takes the place of the kicker, on one line |
| Header | Playfair title and Playfair italic tagline; scrolls away with the content. Its height never changes, so short chapters do not jump |
| Close | round knob, `.modal-knob` in `materials.css` (concentric ring, inset highlight) |
| Ornament | none: the inner mat is the decoration |
| Layering | `z-40`, below the noise grain (`z-50`) so the texture stays on top |

**Tabs** ([`ui/tabs.tsx`](../web-portfolio/components/ui/tabs.tsx)): folder tabs. The active tab merges with the `bg-card` surface below it, so they assume a card surface (add a variant before using them elsewhere). Chapters are numbered `01`, `02` in `text-accent-text` and marked `aria-hidden`, so tab names stay clean for screen readers. Panels fade in on switch (`animate-in fade-in-0 slide-in-from-bottom-1`). In a case study the list is sticky under the bar: its baseline is the hairline the content slides under. Switching chapters while scrolled starts the new one at its first line.

**Links:** `?study=strive`, `?study=portfolio` and `?study=professional-work` open a case study directly (`bento/case-study-modal.tsx`, `lib/study-link.ts`). Opening adds a history entry, so the back button closes the modal.

**Project CTA:** `.project-plaque` in `materials.css` (`--project-gradient`, `--project-text`, `--project-border`). It carries the project's own color, which is why it is allowed to be a filled button.

**Tailwind v4 note:** `scale-*` and `translate-*` set the CSS `scale` / `translate` properties, not `transform`. List them explicitly in the transition (`transition-[opacity,translate]`), otherwise the motion snaps and only the fade animates.

---

## Textures & Materials (CSS)

### Teak Wood Grain

```css
background: repeating-linear-gradient(
  89deg,
  #4A2E12 0px, #5C3A1E 2px, #6B4520 4px,
  #5C3A1E 6px, #4A2E12 10px, #563518 12px, #4A2E12 16px
);
```

### Leather (aged)

```css
background-color: #7A4828;
background-image:
  radial-gradient(ellipse at 25% 35%, rgba(255,255,255,0.12) 0%, transparent 55%),
  radial-gradient(ellipse at 75% 65%, rgba(0,0,0,0.2) 0%, transparent 50%),
  repeating-linear-gradient(120deg, transparent 0px, rgba(0,0,0,0.04) 1px, transparent 2px);
```

### Brass (gradient)

```css
background: linear-gradient(145deg, #D4A83A 0%, #A87B2E 40%, #C8963E 70%, #8B6422 100%);
```

### Noise grain (full-page overlay)

```tsx
<div
  className="fixed inset-0 pointer-events-none z-50 opacity-[0.025]"
  style={{
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
  }}
/>
```

---

## MCM Decorative Elements

Decoration must come from a real object or material found in `design/inspirations`: a paint sample chip, a teak grain, a brass plate, a Bauhaus poster. Abstract SVG ornaments (concentric circles, radar crosshairs, generic stems) were removed in LUI-178: they read as filler from a template, not as part of an interior.

### MCM geometric art (Bauhaus)

Composition of half-circles, solid rectangles, dividing lines. Palette: Mustard + Brass + Cream + Olive. Inspiration: Bauhaus posters, Alexander Girard artworks.

```tsx
<svg viewBox="0 0 200 220">
  <rect width="200" height="220" fill="#1E1009" />
  <rect x="0" y="140" width="200" height="80" fill="#3A2210" />
  <circle cx="100" cy="95" r="70" fill="#D4892A" />
  <circle cx="100" cy="78" r="48" fill="#C8963E" />
  <path d="M 52 78 A 48 48 0 0 1 148 78" fill="#F0E6D0" />
  <circle cx="100" cy="60" r="22" fill="#130A04" />
  <rect x="0" y="155" width="90" height="65" fill="#4A5830" />
  <line x1="100" y1="0" x2="100" y2="220" stroke="#130A04" strokeWidth="4" />
</svg>
```

The footer links sit in their own band under the art, never over it.

### Slatted screen (Availability card)

A wooden slatted panel fills the top of the card (`.atelier-material`, tokens `--material-atelier-*`). The text sits below it on the plain card surface, at body size: a full cell of slats with a caption on top read as filler.

### Rooms and palettes (Portfolio card)

Four interior photos, each above the palette taken from it (`ThemePalette`, shared with the Design chapter). Each palette reads its colors from its own ambiance class, so all four show whatever the current ambiance.

### Breeze block sunlight (hero only)

Afternoon sun crossing a perforated concrete screen (the breeze blocks of 1950s houses) and landing on the hero card. Same mood as the plaster rooms in sunlight (`image-6` to `image-8`). Component: `components/bento/decor/breeze-block-sunlight.tsx`, styles in `textures.css` › `.sunlight-breeze`, colors from `--sunlight` and `--sunlight-shade`.

- It is a light, not an object: no lamp or window is drawn. Shade dominates, the openings are the warm patches.
- What keeps it from reading as a generated dot grid: the block motif (a round opening with a quarter opening at each corner), skewed and tilted like low sun on a wall, with a blurred penumbra. The patch melts into the card through two slanted linear fades that follow the light, so no edge shows. Never a radial fade.
- Hero only. The light has one source; repeating it on other cards would turn it back into a recipe.

### Error poster (error pages only)

The 404 and error pages show a printed Bauhaus exhibition poster (`image-27`) where the status code is drawn with the same shapes as the Bauhaus art: half discs, bars, a dividing rule. Mockup: [`mockups/error-pages.html`](mockups/error-pages.html). Component: `components/error/error-poster.tsx`.

- One poster series, one colorway per code, as the Panton posters (`image-22`): 404 uses brass or honey with olive (something is missing), 500 the ambiance's red family (something broke). Colors come from `--error-404-a/b` and `--error-500-a/b`, the rest from `--art-*`.
- The printed footer does a job: it shows the requested path (404) or the error reference (500), never the error message.
- Near-square corners (2px): it is a sheet of paper, so it doesn't share the cards' radius.
- The text beside it stays plain: a heading with no stressed word, no mono kicker above it, the code only on the poster.
- Global error and the fallback 404 outside a locale have no theme provider: they are pinned to ambiance 03.

---

## Micro-interactions

| Element | Behavior |
|---------|-------------|
| Color swatch | `scale(1.08)` on hover + displays name/hex |
| Card cell | `border-color` shifts to `primary/40` on hover |
| CTA arrow | `translateX(4px)` on hover on the `→` |
| Tech tag | `border-color` shifts to `primary/40`, `color` shifts to `primary` |
| Transitions | Always `duration-200`, `ease-out` — never a bounce |

---

## Editorial Rules (copy)

- **Headlines**: short and plain, a sentence a person would say. Detail goes in the body text, not in a longer headline.
- **No stressed keyword**: no italic or colored word inside a headline.
- **Mono labels**: metadata only, `type-meta` (UPPERCASE, `0.1em`). E.g.: `ROLE`, `FIG. 01`, `2024`. Chips and CTAs stay in sentence case.
- **Body**: conversational, direct, light — no tech buzzwords
- **Language**: mixing FR/EN is acceptable in this portfolio context

---

## Avoid the generated look

An audit (LUI-178) found the site read as "generated in one click" despite the avoid list above. The tells are patterns, not single choices, so each rule names the pattern.

**Visual**
- One recipe per element type everywhere (same label, same radius, same heading on every card) reads as a template. Vary treatments by role, as the two card labels do.
- Decoration comes from a real object in `design/inspirations` and reads without its caption. No abstract SVG filler.
- No stat strip: a row of tiles with a big numeral and a caps label is the hero-metric block of a SaaS landing page, whatever its texture. Key figures go in the prose, in a list at reading size (`figure-list.tsx`), or together on one material object in the Build log (`figure-board.tsx`: a teak board for Strive, a paint card for the Portfolio). A figure appears once per case study.
- One numbering system per view. In a case study the tabs carry the chapter numbers and the plates their figure numbers; no chapter kicker, no numbered tag, no item code.
- Circled numbers (`steps.tsx`) are for a real sequence only, all in the same color. Items in no order go in `titled-items.tsx`.
- Case studies do not open the same way: text beside the facts (Strive), a room photo (Portfolio), a strip of facts above the text (Professional work).
- One atmosphere effect per surface. The page keeps the film grain; the modal keeps its lamp glow and blur. No glow behind cards.
- No widely tracked mono caps (`0.3em` and up), no `//` kickers, no name set as a spaced-out logotype.
- Avoiding purple and Space Grotesk is not enough: Playfair + DM Sans + bento + grain is the newer generated look, so the MCM materials have to carry the identity.

**Copy** (details and examples in [`docs/voice-tone-guidelines.md`](../docs/voice-tone-guidelines.md) and the 2026-10-31 entry of [`docs/TIL.md`](../docs/TIL.md))
- No stressed word, no staccato fragments, no "X, not Y" contrast.
- No slogan heading with a full stop, no clever symmetrical sentence, no closing aphorism.
- No triad of abstract nouns, no "Let's" call to action, no resume-speak qualities.
- No full stop at the end of any homepage heading, even a plain sentence. Exception: Strive's tagline, quoted as the product writes it.
- Concrete nouns and real facts (stack, teams, counts) instead of qualities.
- FR is written natively, not translated from the EN structure.

---

## Checklist Before Building a Component

- [ ] Does the card need a label, and is it the right style (`block` static, `chip` interactive)?
- [ ] Is the main heading in `Playfair Display`?
- [ ] Does the background use theme tokens `bg-background` / `bg-card`?
- [ ] Are borders `border-border` (brass rgba)?
- [ ] If there is decoration, does it come from a real object in `design/inspirations`?
- [ ] Does it pass the Avoid the generated look rules?
- [ ] Are transitions `duration-200`?
- [ ] Is the density generous (no cramped content)?
- [ ] Does the component work on **all four ambiances** (light 01–02 and dark 03–04)?

---

## Upcoming / Design TODO

- [x] Four ambiance token sets (01–04) in `themes.css`
- [x] ThemeProvider + ThemeSelector for local validation
- [ ] WCAG contrast audit per ambiance (foreground/background, primary/background)
- [ ] Standardized `ProjectCard` component
- [ ] `TechBadge` component with variants per theme accent swatches
- [ ] Portfolio navigation / header
- [ ] Project detail page (editorial layout, MCM)
- [x] Project case study modal (see Components > Modal)
- [ ] Theme 03: Strive `--project-gradient` is too close to `--card`, the project plaque lacks contrast
- [ ] Responsive mode: breakpoint 768px (2-column bento) and 480px (1 column)
- [ ] Bento cell entrance animation (light stagger, `motion`)
- [ ] Decide production default ambiance and whether to hide ThemeSelector