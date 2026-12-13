# Progress Log

Record concise milestone and session changes in reverse-chronological order. Once this file passes ~400 lines, archive older entries into `docs/archive/PROGRESS-YYYY-MM.md` (the agentic-dev-workflow skill's `scripts/archive_progress.py` automates this).

## 2026-12-14: Design System, Brand Assets, Responsive Navbar & Footer

- **What Changed:**
  1. Installed `sonner`, `react-hook-form`, `zod`, `@hookform/resolvers`, `@fontsource-variable/*` fonts, and 11 `shadcn` (`base-luma` / `@base-ui/react`) UI primitives, customizing `button`, `input`, `dialog`, `dropdown-menu`, `sheet`, `badge`, and `sonner` to Velour & Comb tokens and radii.
  2. Built typographic `BrandWordmark` (`Cormorant Garamond` + terracotta italic `&`), extracted scissor mark into `public/brand/`, and wired `app/icon.svg` + `app/apple-icon.tsx` (removing template `app/favicon.ico`).
  3. Implemented 50–950 color scales (`velour`, `terracotta`, `champagne`, `amber`, `sage`, `crimson`, `slatebadge`), light/dark semantic tokens, `@utility container`, self-hosted local variable fonts (`Cormorant Garamond`, `Plus Jakarta Sans`, `Geist Mono`), and Light-default `ThemeProvider`.
  4. Built `SiteHeader` (left `Home` / `Browse Services`, centered clickable `BrandWordmark`, RHF+Zod `SearchDialog`, `ThemeToggle`, `Log in` / `Get started`, auth-ready `UserMenu` dropdown with avatar + truncated first name, mobile `Sheet` drawer) and `SiteFooter` (wordmark, editorial copy, nav links, 6 category pillars, address, opening hours, phone/email, social links, copyright).
  5. Added `.env.example` (names only) and documented the Turbopack local-font fix in `docs/BUGS.md`.
- **Files Touched:**
  - `AGENTS.md`, `.gitignore`, `.env.example`, `package.json`, `package-lock.json`
  - `app/globals.css`, `app/layout.tsx`, `app/page.tsx`, `app/icon.svg`, `app/apple-icon.tsx`
  - `components/theme-provider.tsx`, `components/ui/*`, `components/brand/*`, `components/layout/*`
  - `lib/constants.ts`, `lib/schemas/search.ts`, `lib/types/auth.ts`, `public/brand/*`, `docs/*`
- **Verification Done:** `npm run format`, `npm run typecheck` (0 errors), `npm run lint` (0 errors; 4 pre-existing warnings in `.github/modernize/`), `npm run build` (Turbopack passed: `/`, `/_not-found`, `/apple-icon`, `/icon.svg`), and `audit_workflow.py` (0 failures, 0 warnings). Visual browser inspection not run.

## 2026-12-14: Initialize Project Workflow Documentation

- **What Changed:**
  1. Created `AGENTS.md` and living documentation scaffolding under `docs/`.
- **Files Touched:**
  - `AGENTS.md`
  - `docs/PROJECT.md`
  - `docs/ARCHITECTURE.md`
  - `docs/TASKS.md`
  - `docs/DECISIONS.md`
  - `docs/BUGS.md`
  - `docs/PROGRESS.md`
- **Verification Done:** Initialized templates; ready for project-specific population.
