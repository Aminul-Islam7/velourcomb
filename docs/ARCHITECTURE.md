# Velour & Comb Architecture

## Directory Layout

- `app/`: Next.js 16 App Router pages, layouts, metadata icons (`icon.svg`, `apple-icon.tsx`), and global styles (`globals.css`).
- `components/ui/`: `shadcn/ui` (`base-luma` / `@base-ui/react`) primitives customized to Velour & Comb design tokens.
- `components/brand/`: Brand identity components (`BrandWordmark` in display typography, `BrandMark` copper ampersand emblem, vector social icons).
- `components/layout/`: Persistent shell chrome (`SiteHeader`, `SiteFooter`, `ThemeToggle`, `SearchDialog`).
- `components/theme-provider.tsx`: `next-themes` provider configured with `defaultTheme="light"`, `attribute="class"`, and keyboard shortcut (`d`).
- `hooks/`: Custom React hooks (to be populated as features require).
- `lib/`: Shared utilities (`lib/utils.ts` re-exporting `cn`), constants/navigation/categories, and future typed API clients/Zod schemas.
- `public/`: Static brand SVG assets and public media.
- `docs/`: Living documentation, decisions, bug postmortems, and task/progress logs.

## Runtime & Framework Patterns

- **Next.js 16 App Router:** Pages and layout chrome default to React Server Components; interactive shells (navigation drawers, dropdowns, theme toggle, search modal, RHF forms) live in focused `"use client"` leaf components.
- **CSS-First Tailwind v4:** Configured via `@import "tailwindcss"`, `@custom-variant dark (&:is(.dark *))`, and `@theme inline` inside `app/globals.css`. No legacy `tailwind.config.*` file is used.
- **UI Primitives:** Built with `@base-ui/react` (`1.9.0`) via `shadcn` (`base-luma` style in `components.json`). Use `render` prop patterns provided by `@base-ui/react` where polymorphic trigger/link composition is needed instead of legacy Radix `asChild`.

## Data Flow & State Management

- **Authentication & API Boundary (Planned):** Better Auth hosted under Next.js `/api/auth/[...all]` manages user identity and issues JWTs; `velourcomb-api` (Express + MongoDB) verifies the JWT and user role/block state on every protected endpoint.
- **Validation:** All forms use `react-hook-form` + `zod` (`@hookform/resolvers/zod`) on the client, paired with schema validation at API boundaries.
- **Contracts & Zero Fallbacks:** Bind strictly to documented shapes. Never substitute mock arrays, local storage fakes, or guessed fallback property names when a request fails.

## Error Handling & Logging

- **Boundary:** API/data hooks catch boundary errors, log structured diagnostics to `console.error` / server logs, and return normalized user-safe errors.
- **User-Facing Feedback:** Prefer inline UI feedback (inline field validation, contextual empty/error panels, confirmation dialogs). Use `sonner` (`<Toaster />` mounted in `app/layout.tsx`) strictly for out-of-flow async mutations or cross-route notifications where inline banners would cause layout shift.

## Configuration & Environment

- Environment variables are validated at server boundaries; client code reads only `NEXT_PUBLIC_*` variables.
- `.env*` files remain gitignored; `.env.example` documents required keys without values.

## Shared Abstractions

- `lib/utils.ts` (`cn` utility), `lib/constants.ts` (brand studio details, navigation links, canonical 6 service categories), `components/brand/` (SVG wordmark and mark), and `components/ui/` primitives. No automated test runner is configured yet.
