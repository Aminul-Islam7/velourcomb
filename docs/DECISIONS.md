# Architecture & Design Decisions

Record non-trivial architectural, library, schema, and design decisions. Prepend dated entries in reverse-chronological order. When a decision is superseded, set its Status to `Superseded by <date: title>` and reference the older entry in the new one.

## 2026-12-14: Self-Host Variable Fonts via `next/font/local` + Fontsource

- **Status:** Accepted
- **Context:** `next build` (Turbopack) failed to fetch Google Fonts over a local HTTP proxy (`127.0.0.1`), making standard builds non-deterministic in sandboxed/offline environments.
- **Alternatives Considered:**
  1. Keep `next/font/google` and force `--webpack` builds (Rejected: breaks default Next.js 16 Turbopack `npm run build`).
  2. Load external `<link>` stylesheets from `fonts.googleapis.com` (Rejected: loses Next.js font optimization and violates zero-external-network font policy).
  3. Install `@fontsource-variable/*` packages and load `.woff2` files via `next/font/local` (Adopted).
- **Outcome:** `app/layout.tsx` loads `Cormorant Garamond`, `Plus Jakarta Sans`, and `Geist Mono` locally from `node_modules/@fontsource-variable/*` with identical CSS variable bindings (`--font-cormorant`, `--font-jakarta`, `--font-geist-mono`).

## 2026-12-14: Use Warm Alabaster/Obsidian 50–950 System, Lucide Icons, and Light Default

- **Status:** Accepted
- **Context:** The project serves both an editorial conversion storefront and clean Customer/Admin booking dashboards, with brand logo SVGs anchored in `#1E1B18`, `#FAF8F5`, `#F5F0E8`, and `#C98265`, while `shadcn` (`base-luma` style) uses `lucide-react`.
- **Alternatives Considered:**
  1. Adopt generic pink/lavender template output from automated design tool (Rejected: clashes with brand logo assets and editorial positioning).
  2. Switch icons to `@phosphor-icons/react` (Rejected: `components.json` and installed `shadcn` primitives standardize on `lucide-react`).
  3. Keep `defaultTheme="system"` in `ThemeProvider` (Rejected: brand spec requires Light mode as default with persisted Light/Dark toggle).
- **Outcome:** `app/globals.css` defines `50`–`950` ramps (`velour`, `terracotta`, `champagne`, `amber`, `sage`, `crimson`, `slatebadge`) mapped to semantic tokens in `:root` and `.dark`, `ThemeProvider` defaults to `"light"`, and `lucide-react` remains the single icon library.

## 2026-12-14: Better Auth in Next.js Issuing JWT for Express Backend + Minimalist Sonner Toasts

- **Status:** Accepted
- **Context:** Assignment requires Better Auth + Express JWT middleware, while user requires preferring inline UI feedback over frequent toasts and using `sonner` when toasts are necessary.
- **Alternatives Considered:**
  1. Host Better Auth inside Express only (Rejected: Next.js `/api/auth` integration with Better Auth client + JWT verification in `velourcomb-api` keeps SSR session checks native and clean).
  2. Toast every form error and button click (Rejected: user explicitly prioritizes inline UI feedback and reserves `sonner` for out-of-flow async outcomes or layout-shifting alerts).
- **Outcome:** Better Auth runs in Next.js `/api/auth` issuing JWTs verified by `velourcomb-api`; forms use `react-hook-form` + `zod` with inline validation, and `sonner` handles only non-inline async notifications.

## 2026-12-14: Adopt Living Documentation & Deterministic Development Workflow

- **Status:** Accepted
- **Context:** Multiple AI sessions and human edits need a single, reliable source of truth for contracts, architecture, and past lessons.
- **Alternatives Considered:**
  1. Static specification docs or chat-only context (Rejected: drifts quickly across sessions).
  2. Living `AGENTS.md` + `docs/` updated in lockstep with code changes (Adopted).
- **Outcome:** All agents read `AGENTS.md` and relevant `docs/` before coding and update affected docs in the same change.
