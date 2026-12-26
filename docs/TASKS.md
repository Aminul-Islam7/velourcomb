# Tasks & Roadmap

Track ongoing, planned, and completed tasks. Check off items and add completion dates as they finish.

## In Progress / Handoff

- **Current Phase:** Frontend & backend implementation complete; typecheck, lint, and build pass. Next: live E2E verification with running API + MongoDB + Stripe CLI webhook, plus seeding an `admin` user in `users`.

## Active & Upcoming

- [x] Standardize `.env.example`, `docs/PROJECT.md`, `docs/PROGRESS.md`, `next.config.ts` (`images.remotePatterns`) (2026-12-26)
- [x] Add `GET /api/appointments/booked-slots?date=YYYY-MM-DD` to `velourcomb-api` (`0cf19b5`) (2026-12-26)
- [x] Install `better-auth`, `mongodb`, and 11 `shadcn/ui` primitives (2026-12-26)
- [x] Wire Better Auth (`/api/auth/[...all]`), `jwt()` plugin, `POST /api/upload` (ImgBB), `lib/api.ts`, route groups, live `SiteHeader`, `not-found.tsx`, `error.tsx` (2026-12-26)
- [x] Add shared primitives (`StatusBadge`, `ServiceCard`, `ImageUploadField`, `ConfirmDialog`, `EmptyState`, `ErrorPanel`, skeletons) (2026-12-26)
- [x] Build Auth pages: `/login`, `/register`, `/register/photo` (optional ImgBB upload after auto-auth) (2026-12-26)
- [x] Build Storefront pages: `/` (monumental editorial converter) and `/services` (search, 6 pillars, price sort) (2026-12-26)
- [x] Build Service Details & Booking page (`/services/[id]`) with grouped half-hour slot picker (`10:00 AM`–`8:00 PM`) disabling booked slots (2026-12-26)
- [x] Build Payment redirect pages (`/payment/success`, `/payment/cancel`) (2026-12-26)
- [x] Build Dashboard shared shell (`app/(dashboard)/layout.tsx`, responsive sidebar rail + mobile drawer) (2026-12-26)
- [x] Build Customer Dashboard: `/dashboard`, `/dashboard/appointments`, `/dashboard/transactions`, `/dashboard/profile` (2026-12-26)
- [x] Build Admin Dashboard: `/dashboard/admin`, `/dashboard/admin/services`, `/dashboard/admin/appointments`, `/dashboard/admin/users`, `/dashboard/admin/transactions` (2026-12-26)
- [x] Update `velourcomb/README.md` with full assignment README requirements (2026-12-26)
- [x] Verify `typecheck`, `lint` (0 errors), and `build` (21/21 routes) + make incremental commits (2026-12-26)
- [ ] Live E2E check against running `velourcomb-api` + MongoDB + Stripe webhook + visual browser QA (375px/tablet/desktop, Light/Dark)

## Completed

- [x] Document full assignment requirements and 17-endpoint REST API contract in `docs/PROJECT.md` (2026-12-26)
- [x] Build Express 5 + MongoDB + JWT + Stripe backend in sibling repo `velourcomb-api` (2026-12-26)
- [x] Build responsive editorial Footer layout component (`components/layout/site-footer.tsx`) (2026-12-14)
- [x] Build responsive Navbar layout component (`components/layout/site-header.tsx`, `search-dialog.tsx`, `theme-toggle.tsx`, `user-menu.tsx`) (2026-12-14)
- [x] Configure complete 50–950 color tokens, self-hosted variable fonts, customized shadcn primitives, and Light-default `ThemeProvider` in `app/globals.css` and `app/layout.tsx` (2026-12-14)
- [x] Build typographic `BrandWordmark` (`Cormorant Garamond`), extract scissor mark, and wire `app/icon.svg` and `app/apple-icon.tsx` (2026-12-14)
- [x] Install required packages (`sonner`, `react-hook-form`, `zod`, `@hookform/resolvers`, Fontsource fonts) and shadcn/base-ui components (2026-12-14)
- [x] Populate `AGENTS.md`, `docs/PROJECT.md`, `docs/ARCHITECTURE.md`, `docs/DESIGN.md`, `docs/DECISIONS.md` (2026-12-14)
- [x] Sync `tailwind-4-docs` snapshot and initialize `agentic-dev-workflow` scaffolding (2026-12-14)
