# Velour & Comb Specification

## 1. Project Overview

**Velour & Comb** is a modern editorial salon and wellness appointment booking platform (built to satisfy Assignment 9 Category 002 while serving as a portfolio-grade, conversion-focused web application). Customers discover treatments across six curated service pillars, view detailed service information, submit appointment requests for specific dates and time slots, manage pending bookings, and pay for confirmed appointments via Stripe Checkout. Salon administrators manage the service catalog, confirm or cancel bookings, moderate registered customer accounts, and review verified payment transactions.

**Brand Rule:** Use **Velour & Comb** consistently across all UI, copy, metadata, and documentation (superseding the generic `SalonBook` label in the assignment PDF).

**Non-Goals:**
- Multi-salon / marketplace listings or third-party vendor onboarding.
- Manual admin payment overrides (payment status updates exclusively through verified Stripe webhook events).
- Client-side secret handling, mock/hardcoded fallback data when APIs are down, or fake local persistence.
- Public admin registration (admin accounts are provisioned securely outside public signup).

## 2. Core Tech Stack

- **Frontend (`velourcomb`):** Next.js `16.4.6` (App Router), React `19.3.1`, TypeScript `5.9.3`, Tailwind CSS `4.3.5`, `shadcn` (`base-luma` / `@base-ui/react`), `lucide-react`, `next-themes`, `sonner`, `react-hook-form`, `zod`, Better Auth client + `/api/auth`.
- **Backend (`velourcomb-api`, separate repo):** Node.js, Express.js, MongoDB (+ Mongoose optional), JWT verification middleware (verifying JWTs issued by Better Auth on Next.js), Stripe Checkout + verified webhook endpoint, ImgBB image upload integration.
- **Currency:** `USD` (`$`, formatted with `tabular-nums`).

## 3. External Boundaries & API Contracts

- **Authentication Boundary:** Better Auth runs in Next.js (`/api/auth/[...all]`) with Email/Password + Google OAuth and issues JWTs/tokens verified by Express middleware on protected `velourcomb-api` routes. Role (`customer` | `admin`) and `isBlocked` enforcement happen server-side on every protected endpoint.
- **Planned Backend API (`velourcomb-api`):** Base URL supplied via `NEXT_PUBLIC_API_URL` (client/server) or `API_URL` (server). Exact route paths will be finalized and updated here when `velourcomb-api` implementation begins.

| Domain | Intended Operations | Access |
| :--- | :--- | :--- |
| Services | List active services (search, category filter, price sort), get service by ID | Public (`GET` list), Authenticated (`GET` details) |
| Admin Services | Create, update, delete, toggle active/inactive, upload image via ImgBB | Admin only |
| Appointments | Create request (`Pending` / `Unpaid`), list own, cancel own (`Pending` only) | Authenticated Customer (unblocked) |
| Admin Appointments | List all, confirm (`Pending` only), cancel (`Pending` or `Confirmed`) | Admin only |
| Payments | Create Stripe Checkout session for `Confirmed` + `Unpaid` appointment; handle Stripe webhook (`Paid` + transaction insert) | Customer (checkout), Stripe signature (webhook) |
| Users & Profile | Update own profile (`name`, `image`, basic editable fields like `phone`); Admin list/block/unblock customers | Authenticated Self / Admin |
| Transactions | View verified payment transactions | Admin only |

## 4. Canonical Data Models

Canonical TypeScript types and Zod schemas will live in `lib/types/` and `lib/schemas/` as features are built. Core MongoDB collections mandated by the specification:

- **`users` (Better Auth managed + custom fields):** `name`, `email`, `image`, `role` (`"customer" | "admin"`), `isBlocked` (`boolean`), optional editable profile fields (`phone`).
- **`services`:** `serviceName`, `category` (one of the 6 pillars below), `description`, `price` (positive `number`, USD), `duration` (positive `number`, minutes), `image` (ImgBB URL via file upload only), `status` (`"active" | "inactive"`, default `"active"`), `createdAt`.
- **`appointments`:** `serviceId`, `customerId`, `appointmentDate`, `timeSlot`, `message` (optional), `servicePrice` (snapshot in USD), `paymentStatus` (`"unpaid" | "paid"`, default `"unpaid"`), `status` (`"pending" | "confirmed" | "cancelled"`, default `"pending"`), `createdAt`.
- **`transactions`:** `appointmentId`, `customerId`, `amount`, `currency` (`"usd"`), `stripeSessionId`, `status` (`"paid" | "failed"`), `createdAt`.

**Canonical Service Categories (6 Pillars):**
1. `Hair` *(cuts, styling, coloring, treatments, scalp care)*
2. `Skin & Aesthetics` *(facials, peels, brightening, clinical skincare)*
3. `Nails` *(manicures, pedicures, extensions, nail art)*
4. `Makeup & Occasion` *(party glam, editorial, bridal & event packages)*
5. `Brows, Lashes & Grooming` *(threading, waxing, brow/lash treatments, beard & precision grooming)*
6. `Spa & Body` *(massages, aromatherapy, body scrubs, wellness rituals)*

## 5. Features, Routes & Requirements

- **Public Routes:**
  - `/` — Editorial storefront landing page (Hero banner, Featured active services >= 6, 6 Service Category pillars, additional conversion section, Footer).
  - `/services` — Browse Services (active services only, search by name, filter by category, sort by price).
  - `/login` — Credential + Google login, role-based redirect after login.
  - `/register` — Full Name, Email, Password (`>= 6` chars, 1 uppercase, 1 lowercase), Profile Image (upload or URL), Google signup.
- **Protected Routes (Unauthenticated -> `/login`, Blocked -> denied):**
  - `/services/[id]` — Service Details + Appointment Booking form (Date, predefined Time Slot, optional Message; customer only; prevents inactive service booking & duplicate active slot).
  - `/dashboard` (Customer & Admin role-isolated views: Overview, My Appointments / Manage Appointments, Manage Services + Add/Update, Manage Users, Transactions, My Profile, plus Payment Success / Cancel pages).
- **Feedback & UI Rules:**
  - Rely primarily on inline UI feedback (field errors, inline banners, disabled/loading states, confirmation dialogs); use `sonner` toasts sparingly for async/out-of-flow actions that would shift layout or cross routes. Never use `alert()`.

## 6. Environment Variables

Names and scopes only; never record values.

| Variable | Required | Scope | Purpose |
| :--- | :--- | :--- | :--- |
| `NEXT_PUBLIC_APP_URL` | Yes | Client / Server | Public canonical URL for Velour & Comb frontend |
| `NEXT_PUBLIC_API_URL` | Yes | Client / Server | Base URL for `velourcomb-api` Express backend |
| `BETTER_AUTH_SECRET` | Yes | Server | Secret for signing Better Auth sessions and JWTs |
| `BETTER_AUTH_URL` | Yes | Server | Base URL for Better Auth endpoints |
| `MONGODB_URI` | Yes | Server | MongoDB connection string (shared/auth adapter) |
| `GOOGLE_CLIENT_ID` | Yes | Server | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | Yes | Server | Google OAuth client secret |
| `IMGBB_API_KEY` | Yes (API) | Server | ImgBB upload key (stored on Express / server upload route) |
| `STRIPE_SECRET_KEY` | Yes (API) | Server | Stripe secret key for Checkout sessions |
| `STRIPE_WEBHOOK_SECRET` | Yes (API) | Server | Stripe webhook signing secret |

## 7. Open Questions & Assumptions

- **Assumed for now:** Predefined appointment `timeSlot` values (e.g., 60-minute studio windows during opening hours) and exact `velourcomb-api` REST path prefix (`/api/...`) will be confirmed when building the booking and API layers.
- **Assumed for current milestone:** Navbar Profile Dropdown accepts an optional authenticated user prop/session contract cleanly and renders unauthenticated navigation (`Log in`, `Get started`) until Better Auth is wired.
