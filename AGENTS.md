<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Velour & Comb Agent Guidelines

## Session Start

1. Run `git status` and `git diff` to see uncommitted user changes before touching anything.
2. Read this file, then [docs/TASKS.md](docs/TASKS.md) (including **In Progress / Handoff**) and the newest entries in [docs/PROGRESS.md](docs/PROGRESS.md).
3. Read [docs/BUGS.md](docs/BUGS.md) for known pitfalls, plus the sections of the living docs below relevant to your task.

## Docs Index & Living Documentation

All docs evolve alongside the code. Update affected docs in the same change as code or decisions.

- [docs/PROJECT.md](docs/PROJECT.md) - Scope, non-goals, API contracts, canonical schemas, routes, env vars, open questions.
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) - Directory layout, runtime boundaries, auth/JWT flow, validation, error handling.
- [docs/DESIGN.md](docs/DESIGN.md) - 50–950 color tokens, light/dark themes, typography, radii, shadcn/base-ui & UX standards.
- [docs/TASKS.md](docs/TASKS.md) - Active backlog, in-progress handoff notes, dated completed tasks.
- [docs/DECISIONS.md](docs/DECISIONS.md) - Reverse-chronological architectural and design decisions.
- [docs/BUGS.md](docs/BUGS.md) - Reverse-chronological bug postmortems and prevention rules.
- [docs/PROGRESS.md](docs/PROGRESS.md) - Reverse-chronological milestone and session changelog.

## Tech Stack & Commands

- **Stack:** Next.js `16.4.6` (App Router), React `19.3.1`, TypeScript `5.9.3`, Tailwind CSS `4.3.5` (`@tailwindcss/postcss`), `shadcn` `4.24.1` (`base-luma` / `@base-ui/react` `1.9.0`), `lucide-react` `1.91.0`, `next-themes` `0.4.6`, `npm`.
- `npm run dev` - Start Next.js local dev server.
- `npm run build` - Production build (verifies App Router compilation and CSS bundling).
- `npm run lint` - Run ESLint (`eslint-config-next`).
- `npm run typecheck` - Run `tsc --noEmit`.
- `npm run format` - Format TypeScript/TSX files with Prettier + Tailwind plugin.

## Mandatory Project Skills

Always consult and apply these skills for every feature, UI component, refactor, or review in this project:

1. `agentic-dev-workflow` - Living docs discipline, version-matched docs, zero-fallback code, clean comments, verification.
2. `frontend-design` - Human-crafted editorial visual direction, intentional restraint, anti-AI-slop design discipline.
3. `ui-ux-pro-max` - Contrast, accessibility, keyboard focus, layout rhythm, and Next.js/shadcn best practices.
4. `tailwind-design-system` - Tailwind v4 CSS-first tokens (`@theme inline`), semantic variables, dark mode, component variants.
5. `tailwind-4-docs` - Verify Tailwind CSS v4 syntax, directives (`@theme`, `@utility`, `@custom-variant`), and gotchas against the synced snapshot.
6. `modern-web-guidance` - Modern HTML/CSS/DOM, accessibility, forms, modals/popovers, and client-side web platform best practices.

## UI, Component & Form Standards

- **shadcn/ui + Base UI First:** Use `shadcn` (`base-luma` style powered by `@base-ui/react`) components and configuration (`components.json`) wherever available. Customize shadcn components in `components/ui/` to match `docs/DESIGN.md`. Only build custom components when no shadcn primitive fits.
- **Containers & Responsiveness:** Use Tailwind container classes (`container` / centered `max-w-7xl` responsive gutters) and mobile-first responsive utilities tested across `375px` mobile, tablet, and desktop.
- **Minimal Toasts (Sonner):** Do not overuse toasts. Prefer inline UI feedback (inline errors, button/badge state updates, empty/confirmation panels) for most interactions. Reserve `sonner` toasts for async outcomes or cross-route feedback that would awkwardly shift layout or vanish on navigation.
- **Forms & Validation:** Always use `react-hook-form` with `zod` (`@hookform/resolvers/zod`) for all forms and client-side validation; share schemas cleanly and pair with server-side validation.
- **Bespoke Brand Identity:** Use **Velour & Comb** consistently across all UI, metadata, and copy (replacing generic assignment template names). Never nest cards inside cards, avoid unnecessary borders, lock service thumbnails to `aspect-[4/3]`, and apply `tabular-nums` on prices (`USD`), durations, counts, and dates.

## Engineering & Execution Rules

- **Auto-Approve Clear Tooling/Setup Needs:** Automatically proceed with obviously required non-destructive actions implied by the user's prompt (installing needed npm dependencies, adding shadcn components, extracting/placing brand assets, running checks/audits). Always pause and ask before destructive commands, overwriting uncommitted user changes, or guessing undefined contracts/secrets.
- **Version-Matched Docs First:** Check `node_modules/next/dist/docs/` and `tailwind-4-docs` before writing Next.js 16 or Tailwind v4 code.
- **DRY & Canonical Code:** Inspect `components/`, `lib/`, and `hooks/` before creating new files. Refactor all call sites and remove obsolete code when changing an approach.
- **Zero Fallbacks & No Mock Data:** Bind strictly to documented contracts. Never invent mock data, fake local persistence, or property-alias fallbacks. Loading, empty, and error states are UI states, not fallbacks.
- **End-User Error Hygiene:** Never display stack traces, HTTP codes, env var names, or developer notes in the UI. Log technical details to console/server logs and show concise, calm user messages.
- **Clean Comments Only:** Comments act strictly as brief section labels (`{/* Search Trigger */}`). Never write `TODO`, `FIXME`, `NOTE:`, prompt echoes, or changelog prose. Keep tool directives and generated markers intact.

## Security & Environment

- Never commit `.env*` files or secrets. Document env var names and scopes only in `docs/PROJECT.md` and `.env.example`.
- Never expose server-only credentials (`BETTER_AUTH_SECRET`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `IMGBB_API_KEY`, `MONGODB_URI`) to client bundles.

## Definition of Done & Workflow Guardrails

- `npm run typecheck`, `npm run lint`, and `npm run build` pass with zero errors.
- No unused files, dead CSS, mock data, or stray TODOs remain; `docs/` updated in lockstep.
- Never commit or push unless explicitly requested by the user. When writing commits, follow `caveman-commit` rules.
