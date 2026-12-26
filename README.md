# Velour & Comb

Modern editorial salon and wellness appointment booking platform (frontend). Visitors explore treatments across six studio pillars, request half-hour appointment slots (`10:00 AM`–`8:00 PM`), track studio confirmations, and pay confirmed bookings securely via Stripe Checkout.

## Features

- **Editorial Storefront:** Monumental Home converter, six service pillars (`Hair`, `Skin & Aesthetics`, `Nails`, `Makeup & Occasion`, `Brows, Lashes & Grooming`, `Spa & Body`), and featured active treatments.
- **Browse Services (`/services`):** Live search by service name, category pillar filtering, and price sorting (`price_asc` / `price_desc`) synced to URL query params.
- **Authentication:** Better Auth (Email/Password + Google OAuth) issuing JWTs verified by the Express backend (`velourcomb-api`). New signups auto-authenticate and redirect to an optional profile photo upload step (`/register/photo`).
- **Protected Booking Flow (`/services/[id]`):** Date picker with grouped half-hour slot selector (`10:00 AM`–`8:00 PM`) that disables already-booked slots (`GET /api/appointments/booked-slots`) and handles `409 Conflict` gracefully.
- **Customer Dashboard (`/dashboard`):** Overview KPIs, My Appointments (details dialog, cancel pending, Pay Now via Stripe Checkout), Payment History, and My Profile (ImgBB avatar upload).
- **Admin Dashboard (`/dashboard/admin`):** Overview KPIs, Manage Services (CRUD, active/featured toggles, ImgBB file upload only), Manage Appointments (confirm/cancel), Manage Users (block/unblock), and read-only Stripe Transactions ledger.
- **Theme & Accessibility:** Light mode default (Warm Alabaster) with persisted Light/Dark toggle (Warm Obsidian), keyboard focus rings, responsive `375px` to desktop layout, and inline RHF + Zod validation.

## Tech Stack

- **Framework:** Next.js `16.4.6` (App Router), React `19.3.1`, TypeScript `5.9.3`
- **Styling & UI:** Tailwind CSS `4.3.5`, `shadcn` (`base-luma` / `@base-ui/react`), `lucide-react`, `next-themes`, `sonner`
- **Auth & Data:** Better Auth (`1.7.32`, MongoDB adapter, JWT plugin, Google OAuth), `mongodb` (`7.10.1`)
- **Forms & Validation:** `react-hook-form`, `zod` (`v4`), `@hookform/resolvers`
- **Fonts:** Self-hosted variable `Cormorant Garamond`, `Plus Jakarta Sans`, `Geist Mono`

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Make sure the backend API (`velourcomb-api`) is running on `NEXT_PUBLIC_API_URL`.

## Scripts

- `npm run dev` — Start local development server
- `npm run build` — Run production build
- `npm run start` — Serve production build
- `npm run typecheck` — TypeScript check (`tsc --noEmit`)
- `npm run lint` — ESLint check
- `npm run format` — Prettier formatting

## Environment Variables

Copy `.env.example` to `.env` and supply values (never commit `.env*`):

- `NEXT_PUBLIC_APP_URL` — Public URL of this Next.js app
- `NEXT_PUBLIC_API_URL` — Base URL of `velourcomb-api`
- `BETTER_AUTH_SECRET` — Secret used by Better Auth to sign sessions/tokens
- `BETTER_AUTH_URL` — Base URL for Better Auth endpoints & JWKS
- `MONGODB_URI` — MongoDB connection string
- `MONGODB_DB_NAME` — MongoDB database name (default `velourcomb`)
- `GOOGLE_CLIENT_ID` — Google OAuth client ID
- `GOOGLE_CLIENT_SECRET` — Google OAuth client secret
- `IMGBB_API_KEY` — Server-only ImgBB API key for image uploads

## Links

- **Live Site:** _Add production URL before submission_
- **Client Repository:** `velourcomb`
- **Server Repository:** `velourcomb-api`
