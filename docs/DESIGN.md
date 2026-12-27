# Velour & Comb Design System

## 1. Visual Direction & Philosophy

- **Aesthetic:** Warm Alabaster Editorial on the storefront; calm, scannable precision inside Customer and Admin dashboards.
- **Theme Behavior:** Light mode by default (`defaultTheme="light"` in `ThemeProvider`), persisted across sessions via `next-themes` (`attribute="class"`, `.dark` class toggle + `d` hotkey outside inputs).
- **Anti-Slop Discipline:** Avoid generic tracked ALL-CAPS eyebrow labels above every heading, middle-dot meta strings, random single-word headline italics, multi-color gradient washes, nested bordered cards, and appended `→` button clutter. Spend boldness on typography scale, tonal layering, and generous breathing room.

## 2. Tokens & 50–950 Color Palette (`app/globals.css`)

All palette ramps define explicit `50`–`950` scales exposed via `@theme inline` (`--color-<scale>-<step>`) and bound to semantic tokens under `:root` (Light) and `.dark` (Dark).

### Core Theme Surfaces & Ink
| Semantic Token | Light (Warm Alabaster) | Dark (Warm Obsidian) | Usage |
| :--- | :--- | :--- | :--- |
| `--background` | `#FAF8F5` (`velour-50`) | `#12100E` (`velour-950`) | Page canvas |
| `--card` / `--popover` | `#FFFFFF` | `#1B1815` | Elevated surfaces, modals, tables |
| `--surface-subtle` / `--secondary` / `--muted` | `#F2EDE6` (`velour-100`) | `#24201C` | Sidebars, table headers, inputs, subtle tiles |
| `--primary` | `#1E1B18` (`velour-900`) | `#F5F0E8` | Primary buttons, active nav, key headings |
| `--primary-foreground` | `#FAF8F5` (`velour-50`) | `#12100E` (`velour-950`) | Text/icons on primary fill |
| `--foreground` | `#2E2A26` (`velour-800`) | `#F2EDE6` (`velour-100`) | Primary body copy |
| `--muted-foreground` | `#6E665E` (`velour-600`) | `#A39A90` (`velour-400`) | Supporting copy (WCAG AA >= 4.5:1) |
| `--brand-accent` | `#B66E52` (`terracotta-500`) | `#C98265` (`terracotta-400`) | Highlights, active markers, focus rings (`--ring`) |
| `--brand-accent-text` | `#83442D` (`terracotta-700`) | `#C98265` (`terracotta-400`) | Accessible small terracotta text/links (>= 4.5:1) |
| `--border` / `--input` | `#E5DDD2` (`velour-200`) | `rgba(245, 240, 232, 0.12)` | Functional hairlines & input boundaries |

### Full 50–950 Scales
- **`velour` (50–950):** Warm Alabaster to Warm Obsidian neutral ramp (`#FAF8F5` → `#12100E`).
- **`terracotta` (50–950):** Signature Velour & Comb copper-clay accent ramp (`#FDF6F3` → `#B66E52` / `#C98265` → `#31170F`).
- **`champagne` (50–950):** Warm silk-gold supporting ramp (`#FBF8F3` → `#C7A67B` → `#2B2012`) for editorial accents and ratings.
- **`amber` (50–950):** Pending / warning semantic ramp (`#FEF3C7` / `#92400E` light, `#451A03` / `#FCD34D` dark).
- **`sage` (50–950):** Confirmed / Paid / success semantic ramp (`#DCFCE7` / `#166534` light, `#052E16` / `#86EFAC` dark).
- **`crimson` (50–950):** Cancelled / Failed / destructive semantic ramp (`#FEE2E2` / `#991B1B` light, `#450A0A` / `#FCA5A5` dark).
- **`slatebadge` (50–950):** Unpaid / neutral badge semantic ramp (`#F3F4F6` / `#374151` light, `#27272A` / `#D4D4D8` dark).

## 3. Typography (`next/font/local` + Fontsource Variable Fonts)

- **Display / Headings (`--font-display`, `--font-heading`):** `Cormorant Garamond` (`300–700`, normal & italic via `@fontsource-variable/cormorant-garamond`) — hero headlines, page titles, major section headings.
- **Body / UI (`--font-sans`):** `Plus Jakarta Sans` (`200–800` via `@fontsource-variable/plus-jakarta-sans`) — body copy, navigation, buttons, inputs, prices, durations, tables.
- **Monospace (`--font-mono`):** `Geist Mono` (`100–900` via `@fontsource-variable/geist-mono`) — keyboard shortcuts, references/IDs.
- **Numeric Precision:** Apply `tabular-nums` to all prices (`$`), durations, counts, and dates.

## 4. Surfaces, Shape, Elevation & Imagery

- **Radii:** `12px` (`rounded-xl`, `--radius-xl: 0.75rem`) for cards, modals, sheets, and dashboard panels; `8px` (`rounded-lg`, `--radius-lg: 0.5rem`) for buttons and inputs; `9999px` (`rounded-full`) for badges, filter pills, and primary hero CTAs.
- **Surfaces & Shadows:** Prefer tonal background separation (`background` vs `card` vs `surface-subtle`) and soft warm ambient shadows (`--shadow-ambient`, `--shadow-ambient-hover`) over default card borders. Never nest elevated/bordered cards inside another card.
- **Service Thumbnails:** Lock to `aspect-[4/3]` with `object-cover`.
- **Brand Assets:** Typographic `BrandWordmark` rendered in `Cormorant Garamond` with terracotta italic `&`, paired with the vector copper ampersand emblem (`app/icon.svg`, `app/apple-icon.tsx`, `public/brand/icon-ampersand.svg`).

## 5. UI Primitives, Containers & States

- **Primitives:** `shadcn/ui` (`base-luma` / `@base-ui/react`) with `lucide-react` icons.
- **Containers & Responsive Standards:** Use centered container layout (`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8`) with mobile-first rules tested down to `375px`. All icon-only controls require `aria-label` and >= `36px–44px` hit areas; visible focus rings (`focus-visible:ring-2 focus-visible:ring-ring`).
- **UI States & Copy:** Meaningful loading skeletons matching rendered geometry; calm, actionable empty and error states without technical jargon; inline validation first and `sonner` toasts strictly for out-of-flow async mutations.
