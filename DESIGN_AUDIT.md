# DESIGN AUDIT & IMPROVEMENT PLAN
## OSIS SMA Angkasa 1 Jakarta — Editorial Refinement

---

## 1. CURRENT STATE ANALYSIS

### What Works (Keep)
- **Typography system**: 4 font families with clear roles (Archivo Black display, Space Grotesk UI, Playfair Display serif accents, DM Sans body) — strong foundation
- **Color palette**: 6 well-defined colors (cream, aqua, osis, blush, butter, ink) with CSS variables — cohesive
- **Component architecture**: MediaFrame, HorizontalRail, Lightbox, HorizontalRail — reusable, functional
- **Scroll reveal system**: IntersectionObserver with `prefers-reduced-motion` respect — performant
- **Data-driven**: All content from JSON — maintainable
- **Horizontal scroll patterns**: HorizontalRail + scroll-snap works well on Gallery/ProgramCarousel
- **Sticky navbar with dark toggle**: Functional, accessible

### What Feels "AI-Generated" (Fix)

| Pattern | Frequency | Problem |
|---------|-----------|---------|
| `surface-aqua border-b-2 border-ink` hero section | 7/8 pages | Monotonous page openings |
| `surface-cream section` content section | 7/8 pages | Predictable alternation |
| `card-sticker` + `bg-{tone}` + `p-6` | 30+ instances | Identical card rhythm everywhere |
| `eyebrow` + huge `font-display` headline + body text | 7/8 pages | Same visual hierarchy every page |
| `rounded-3xl` / `rounded-2xl` / `rounded-[28px]` | 40+ instances | Over-rounded, softens personality |
| `border-2 border-ink` on containers | 50+ instances | Heavy outlines feel like wireframes |
| `shadow-hard` / `shadow-hard-sm` | 30+ instances | Drop shadows on everything = no depth hierarchy |
| MediaFrame fallback (Sparkles + initials) | All images | Looks like placeholder, not design |
| `pill` buttons everywhere | 20+ instances | UI kit feel, not editorial |
| `data-reveal` + `data-delay` on everything | 100+ instances | Mechanical animation, no choreography |

### Structural Repetition
Every page follows: **Hero (aqua) → Content (cream) → Optional third section (osis/cream)**
- Home: 8 sections but 3 follow this pattern
- About: 3 sections, all follow pattern
- Structure: 3 sections, all follow pattern
- Programs: 2 sections, both follow pattern
- News: 2 sections, both follow pattern
- Gallery: 1 section (different — good)
- Contact: 2 sections, both follow pattern

---

## 2. DESIGN PHILOSOPHY SHIFT

**From**: "Component library applied to pages"
**To**: "Art-directed pages with intentional composition"

### Core Principles for Refinement
1. **Each page has a unique visual rhythm** — no two pages share the exact same section sequence
2. **Typography leads** — display type as graphic element, not just text
3. **Color as accent, not background** — stop coloring entire sections
4. **Asymmetry with purpose** — break grid intentionally, not randomly
5. **White space as active element** — not empty space to fill
6. **Photography first** — MediaFrame fallback should feel designed, not placeholder
7. **Interaction as punctuation** — fewer, more meaningful animations
8. **Systematic but not uniform** — shared tokens, unique compositions

---

## 3. SPECIFIC IMPROVEMENTS BY AREA

### 3.1 Typography Refinements
| Current | Refined |
|---------|---------|
| All headlines `font-display text-[clamp(...)]` | Vary: some `font-display`, some `font-serif italic`, some `font-grotesk` uppercase |
| Body always `font-sans text-base leading-relaxed` | Mix: `text-lg` for lead paragraphs, `text-sm` for dense info, vary `leading` |
| `tracking-[-0.03em]` on all big headlines | Only on tight all-caps; serif headlines get positive tracking |
| No typographic scale per page | Define per-page scale: hero / section / card / caption |

**Action**: Create typographic scale utility classes in `index.css`

### 3.2 Color Usage Refinements
| Current | Refined |
|---------|---------|
| Full-section `surface-aqua`, `surface-cream`, `surface-osis` | Most sections on `surface-cream` (neutral canvas); color only on accents, lines, key elements |
| `bg-aqua`/`bg-blush`/`bg-butter` cards everywhere | Cards mostly `bg-cream` or transparent with `border-ink`; color only on category badges, CTAs |
| `text-osis` on many headlines | `text-ink` for headlines; `text-osis` only for strategic accents |
| Gradient nowhere (good) | Keep no gradients; use solid color blocks sparingly |

**Action**: Reduce `surface-*` classes; create `accent-*` utilities for strategic color

### 3.3 Layout & Spacing Refinements
| Current | Refined |
|---------|---------|
| `container-wide` + `grid gap-12 lg:grid-cols-12` everywhere | Vary: some full-bleed, some narrow column, some asymmetric split |
| `section` = `py-16 sm:py-24` uniform | Per-section spacing: generous hero, tight content, breathing room between |
| `rounded-3xl` on cards/images | Sharp corners (`rounded-lg` or none) for editorial feel; round only on stickers/badges |
| `border-2 border-ink` on containers | Hairline rules (`border border-ink/20`) for separation; bold rules only for emphasis |

**Action**: Create layout variants: `layout-narrow`, `layout-split`, `layout-full`, `layout-asymmetric`

### 3.4 Component Refinements

#### MediaFrame (Critical)
**Current**: Sparkles + initials on colored bg — looks like AI placeholder
**Refined**:
- If no image: show subtle geometric pattern (dots/lines) in `ink/5` — feels designed
- Or: show cropped abstract shape from brand colors
- Remove Sparkles icon entirely
- Aspect ratios vary per context (not all 4/5 or 16/10)

#### Buttons
**Current**: `btn-sticker` (rounded-full, border-2, shadow) everywhere
**Refined**:
- `btn-primary`: `bg-ink text-cream`, sharp corners, no shadow
- `btn-outline`: `border-ink text-ink`, transparent bg
- `btn-ghost`: `text-ink`, underline on hover
- `btn-sticker` only for playful secondary actions (tags, filters)

#### Cards
**Current**: `card-sticker` = `rounded-3xl border-2 border-ink bg-* p-6 shadow-hard`
**Refined**:
- `card-editorial`: `border border-ink/20 bg-cream p-6` (subtle, content-first)
- `card-feature`: `border-2 border-ink bg-cream p-8` (prominent, few per page)
- `card-compact`: `border border-ink/15 bg-transparent p-4` (dense grids)
- Remove `shadow-hard` from cards; use only on modals/dropdowns

#### HorizontalRail
**Current**: Works well — keep pattern
**Refined**: 
- Remove arrow buttons on mobile (swipe native)
- On desktop: arrows only when content overflows
- Snap points feel more natural with `scroll-snap-align: start` + variable widths

### 3.5 Page-Specific Compositions

#### Home — "Magazine Cover" Feel
- Hero: Full-bleed, asymmetric, massive type, single striking image
- Marquee: Keep but thinner, more subtle
- AboutTeaser: Editorial spread — image left, text right, quote pull
- ProgramCarousel: Horizontal rail — keep
- NewsTeaser: Featured article large + 2 small — magazine layout
- GalleryTeaser: Collage/masonry — not rail
- StructureTeaser: 4 portraits in irregular grid
- ContactCta: Bold typographic poster, minimal UI

#### About — "Institutional Profile"
- Hero: Narrow column, generous margins, serif headline
- History: Two-column with sidebar quote
- Values: Three columns but with connecting visual line
- No full-section color backgrounds

#### Structure — "Yearbook Spread"
- Core 4: Large portraits, asymmetric captions
- Bidang: Each as distinct spread with divider lines
- Minimal cards, more typographic hierarchy

#### Programs — "Festival Program"
- Filter tabs as typographic line, not pills
- Cards: alternating layout (image left/right)
- Status badges as subtle corner tags

#### News — "Newspaper Front Page"
- Featured article: Large, spans columns
- List: Dense, typographic, minimal cards
- Search as simple input line

#### Gallery — "Photo Archive"
- Keep HorizontalRail — it works
- Category filter as horizontal chip row
- Lightbox: full-screen, minimal chrome

#### Contact — "Directory Page"
- Info column: Typographic, no cards
- Form: Clean, minimal, inline validation
- Map: Full-width, subtle frame

---

## 4. IMPLEMENTATION PHASES

### Phase 1: Design Tokens & Utilities (Foundation)
- [ ] Refine `tailwind.config.js`: reduce color variants, add typographic scale
- [ ] Refine `src/index.css`: new utility classes, remove `card-sticker`/`btn-sticker` as defaults
- [ ] Create `src/lib/design-tokens.js` for programmatic access if needed

### Phase 2: Core Component Refresh
- [ ] `MediaFrame`: New fallback graphic (geometric pattern)
- [ ] Buttons: New variants (`btn-primary`, `btn-outline`, `btn-ghost`)
- [ ] Cards: New variants (`card-editorial`, `card-feature`, `card-compact`)
- [ ] `HorizontalRail`: Refine arrows, mobile behavior

### Phase 3: Layout System
- [ ] Create layout wrapper components: `LayoutNarrow`, `LayoutSplit`, `LayoutFull`, `LayoutAsymmetric`
- [ ] Section spacing utilities: `section-hero`, `section-content`, `section-compact`

### Phase 4: Page Redesigns (One at a Time)
1. **Home** — Most visible, sets tone
2. **About** — Content-heavy, tests typography
3. **Structure** — Tests portrait/layout system
4. **Programs** — Tests filter + card variants
5. **News** — Tests dense list + featured
6. **Gallery** — Minor refinements only
7. **Contact** — Tests form + info layout

### Phase 5: Polish & QA
- [ ] Cross-page consistency check
- [ ] Mobile viewport testing (390px, 768px, 1024px, 1440px)
- [ ] Performance: bundle size, animation smoothness
- [ ] Accessibility: focus states, contrast, reduced motion
- [ ] Build + deploy verification

---

## 5. FILES TO MODIFY (Priority Order)

| File | Scope | Risk |
|------|-------|------|
| `tailwind.config.js` | Tokens, colors, fonts | Low — config only |
| `src/index.css` | Utilities, layer system | Medium — affects all |
| `src/components/ui/MediaFrame.jsx` | Fallback graphic | Low — isolated |
| `src/components/ui/Button.jsx` (new) | Button system | Low — new component |
| `src/components/ui/Card.jsx` (new) | Card system | Low — new component |
| `src/components/layout/Layout.jsx` | Layout wrappers | Medium — wraps all |
| `src/pages/Home.jsx` + 8 home sections | Full redesign | High — most visible |
| `src/pages/About.jsx` | Redesign | Medium |
| `src/pages/Structure.jsx` | Redesign | Medium |
| `src/pages/Programs.jsx` | Redesign | Medium |
| `src/pages/News.jsx` | Redesign | Medium |
| `src/pages/Gallery.jsx` | Minor refine | Low |
| `src/pages/Contact.jsx` | Redesign | Medium |

---

## 6. SUCCESS CRITERIA

- [ ] No two pages share identical section structure
- [ ] Zero `surface-aqua`/`surface-cream` full-section backgrounds (except intentional)
- [ ] Zero `shadow-hard` on cards
- [ ] Zero `rounded-3xl` on content containers
- [ ] MediaFrame fallback looks designed, not placeholder
- [ ] Button variants used semantically (primary/outline/ghost)
- [ ] Typography scale visible: 4+ distinct sizes per page
- [ ] Color used as accent (<15% of surface area)
- [ ] Horizontal scroll only where content demands (Gallery, Programs carousel)
- [ ] Page weight ≤ current (253 KB JS)
- [ ] Zero console errors
- [ ] All existing functionality preserved

---

## 7. QUESTIONS BEFORE STARTING

1. **Scope**: Redesign all 7 pages, or Home + 2-3 key pages first?
2. **Photography**: Do you have real school photos to replace placeholders, or keep graphic fallbacks?
3. **Officers data**: Still placeholder names — keep as-is or design for "coming soon" state?
4. **Timeline**: Phase 1-2 this session, or full implementation?
5. **Review points**: Want to approve Phase 1 tokens before Phase 2 components?

---

*Prepared for review. Awaiting direction on scope and priority.*