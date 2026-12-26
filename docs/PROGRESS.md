# Progress Log

Record concise milestone and session changes in reverse-chronological order. Once this file passes ~400 lines, archive older entries into `docs/archive/PROGRESS-YYYY-MM.md` (the agentic-dev-workflow skill's `scripts/archive_progress.py` automates this).

## 2026-12-26: Build Full Frontend Storefront, Auth, Booking & Dashboards

- **What Changed:**
  1. Standardized `.env.example`, updated `PROJECT.md` (17 endpoints, half-hour slots `10:00 AM`–`8:00 PM`, optional `/register/photo` step), configured `next.config.ts` `images.remotePatterns`, and added `GET /api/appointments/booked-slots` in `velourcomb-api` (`0cf19b5`).
  2. Installed `better-auth` (`1.7.32`), `mongodb` (`7.10.1`), and 11 `shadcn` primitives (`alert-dialog`, `breadcrumb`, `checkbox`, `popover`, `radio-group`, `select`, `skeleton`, `switch`, `table`, `tabs`, `textarea`).
  3. Added Better Auth server/client (`/api/auth/[...all]`, `jwt()` plugin, Google OAuth, `user.modelName: "users"`), authenticated ImgBB upload route (`/api/upload`), typed API wrapper (`lib/api.ts`), Zod v4 schemas, formatters, and shared UI (`StatusBadge`, `ServiceCard`, `ImageUploadField`, `ConfirmDialog`, `EmptyState`, `ErrorPanel`, skeletons).
  4. Organized routes into `(storefront)`, `(auth)`, and `(dashboard)` groups; wired live session state & desktop `Dashboard` link in `SiteHeader`; added `not-found.tsx` and `error.tsx`.
  5. Built monumental editorial `/` Home converter, `/services` catalog (search, 6 pillars, price sort), `/login`, `/register` -> `/register/photo`, `/services/[id]` booking flow with grouped half-hour slot selector (`10:00 AM`–`8:00 PM`) disabling booked slots, `/payment/success`, `/payment/cancel`, Customer Dashboard (`/dashboard`, `appointments`, `transactions`, `profile`), and Admin Dashboard (`/dashboard/admin`, `services`, `appointments`, `users`, `transactions`).
  6. Updated `README.md` to satisfy assignment documentation requirements.
- **Verification Done:** `npm run typecheck` (0 errors), `npm run lint` (0 errors, 13 warnings: 4 pre-existing in `.github/modernize/` + 9 `@next/next/no-img-element`), `npm run build` (Turbopack succeeded across all 21 routes). Live MongoDB/Stripe/Google OAuth E2E and browser visual checks pending.

## 2026-12-26: Complete Project Spec & Build `velourcomb-api` Backend

- **What Changed:**
  1. Updated `docs/PROJECT.md` with the full assignment checklist, 15-endpoint REST contract, MongoDB schemas, validation/security rules, env var names, README/deployment/commit requirements.
  2. Rebuilt sibling repo `velourcomb-api` with Express 5, MongoDB native driver 7, `jose` (JWKS JWT verification), and `stripe` (Checkout + raw-body idempotent webhook) across 16 endpoints (now 17 with `GET /api/appointments/booked-slots`).
  3. Added `velourcomb-api/.env.example`, updated `.gitignore`, and wrote `velourcomb-api/README.md`.
- **Files Touched:**
  - `velourcomb/docs/PROJECT.md`, `velourcomb/docs/TASKS.md`, `velourcomb/docs/PROGRESS.md`
  - `velourcomb-api/index.js`, `velourcomb-api/src/**`, `velourcomb-api/package.json`, `velourcomb-api/.env.example`, `velourcomb-api/.gitignore`, `velourcomb-api/README.md`
- **Verification Done:** `node --check` passed on all `velourcomb-api` JS files, ESM import smoke check passed, and `audit_workflow.py` passed on `velourcomb` (0 failures, 0 warnings). Live MongoDB/Stripe/JWKS integration not tested yet (missing API `.env` Stripe/Better Auth keys).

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
