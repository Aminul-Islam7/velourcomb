# Velour & Comb Specification

## 1. Project Overview

**Velour & Comb** is a modern editorial salon and wellness appointment booking platform (Assignment 9 — Category 002) designed to convert storefront visitors and showcase portfolio-grade engineering. Customers explore treatments across six service pillars, view service details, submit appointment requests for specific dates and time slots, manage pending bookings, and pay for confirmed appointments via Stripe Checkout. Admins manage the service catalog, confirm or cancel bookings, block/unblock customers, and review verified payment transactions.

**Brand Rule:** Use **Velour & Comb** consistently across all UI, copy, metadata, and documentation (superseding the generic `SalonBook` label in the assignment PDF).

**Non-Goals:**
- Multi-salon marketplace or third-party vendor onboarding.
- Manual admin payment overrides (payment status updates exclusively via verified Stripe webhook events).
- Public admin registration (admin accounts are assigned securely outside public signup).
- Client-side secret exposure, mock API fallbacks, or fake local persistence.

## 2. Core Tech Stack

- **Frontend (`velourcomb`):** Next.js `16.4.6` (App Router), React `19.3.1`, TypeScript `5.9.3`, Tailwind CSS `4.3.5`, `shadcn` (`base-luma` / `@base-ui/react`), `lucide-react`, `next-themes`, `sonner`, `react-hook-form`, `zod`, Better Auth client + `/api/auth`.
- **Backend (`velourcomb-api`, separate repo):** Node.js, Express `5.3.0`, MongoDB driver `7.10.0`, `jose` (JWT/JWKS verification), `stripe`, `cors`, `dotenv`. Modular `app -> route -> middleware -> controller -> service` layout.
- **External Services:** MongoDB, Google OAuth (via Better Auth), Stripe Checkout + Webhook, ImgBB (image hosting for uploads).
- **Currency:** `USD` (`$`, formatted with `tabular-nums`).

## 3. REST API Contract (`velourcomb-api`)

Authentication uses `Authorization: Bearer <jwt>` issued by Better Auth on Next.js (`/api/auth`). Express verifies the JWT against Better Auth's JWKS endpoint (`${BETTER_AUTH_URL}/api/auth/jwks`), loads the fresh user record from MongoDB `users` for authoritative `role` and `isBlocked` enforcement, and returns `401` (missing/invalid token) or `403` (blocked user or insufficient role).

### Services (6)

| Method | Endpoint | Access | Behavior |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/services` | Public | Returns active services with `?search=`, `?category=`, `?sort=price_asc\|price_desc`, `?featured=true`. |
| `GET` | `/api/services/admin` | Admin | Returns all services (active + inactive) with the same query filters. |
| `GET` | `/api/services/:id` | Public | Returns single active service details (accepts `_id` or `slug`; `404` on invalid/missing ID or inactive service). |
| `POST` | `/api/services` | Admin | Creates a new service (validates positive `price` & `duration`, default `status: "active"`, auto-generates unique `slug`). |
| `PATCH` | `/api/services/:id` | Admin | Updates service details, `status` (`active`/`inactive`), or `isFeatured`. |
| `DELETE` | `/api/services/:id` | Admin | Deletes a service. |

### Appointments (4)

| Method | Endpoint | Access | Behavior |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/appointments/booked-slots` | Authenticated | Accepts `?date=YYYY-MM-DD` and optional `&duration=<min>`; returns unavailable `timeSlot[]` (duration-overlap aware across `10:00 AM`–`9:00 PM`) with no customer PII. |
| `GET` | `/api/appointments` | Role-aware | Customer: returns only their own appointments. Admin: returns all appointments. Enriched with service (+ customer for Admin) details. |
| `POST` | `/api/appointments` | Customer | Creates a `pending` / `unpaid` booking. Rejects Admins, inactive services, and duplicate active `date` + `timeSlot` (`409 Conflict`). |
| `PATCH` | `/api/appointments/:id/status` | Role-aware | Body `{ status: "confirmed" \| "cancelled" }`. Customer: can only cancel own `pending`. Admin: can confirm `pending`, or cancel `pending`/`confirmed`. |

### Payments & Transactions (3)

| Method | Endpoint | Access | Behavior |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/payments/checkout` | Customer | Verifies own appointment is `confirmed` & `unpaid`, creates Stripe Checkout Session, returns `{ url }`. |
| `POST` | `/api/payments/webhook` | Stripe (Raw) | Verifies `stripe-signature` against raw body, marks appointment `paid`, and saves the transaction (idempotent on `stripeSessionId`). |
| `GET` | `/api/transactions` | Role-aware | Customer: returns own payment history. Admin: returns all transactions (read-only). |

### Users & Dashboard (4)

| Method | Endpoint | Access | Behavior |
| :--- | :--- | :--- | :--- |
| `PATCH` | `/api/users/me` | Authenticated | Updates own `name`, `image`, `phone` (strictly ignores `role` and `isBlocked`). |
| `GET` | `/api/users` | Admin | Lists all registered customers. |
| `PATCH` | `/api/users/:id/block` | Admin | Toggles `isBlocked` on a customer (prevents self-blocking). |
| `GET` | `/api/dashboard/stats` | Role-aware | Returns Overview counts for whichever role is logged in (Customer or Admin). |

## 4. Canonical Data Models (MongoDB)

Better Auth manages its own auth collections (`session`, `account`, `verification`, `jwks`). Four primary application collections:

- **`users` (Better Auth managed):** `name`, `email`, `image`, `role` (`"customer" | "admin"`), `isBlocked` (`boolean`), optional `phone`.
- **`services`:** `title`, `slug`, `category` (6 pillars below), `summary`, `description`, `highlights`, `steps`, `prepNotes`, `tags`, `price` (positive `number`, USD), `duration` (positive `number`, minutes), `image` (ImgBB URL via upload only), `status` (`"active" | "inactive"`, default `"active"`), `isFeatured` (`boolean`, default `false`), `createdAt`.
- **`appointments`:** `serviceId`, `customerId`, `appointmentDate` (`YYYY-MM-DD`), `timeSlot`, `message` (optional), `servicePrice` (USD snapshot from service), `paymentStatus` (`"unpaid" | "paid"`, default `"unpaid"`), `status` (`"pending" | "confirmed" | "cancelled"`, default `"pending"`), `createdAt`.
- **`transactions`:** `appointmentId`, `customerId`, `amount` (USD), `currency` (`"usd"`), `stripeSessionId`, `status` (`"paid" | "failed"`), `createdAt`.

**Canonical Service Categories (6 Pillars):**
1. `Hair` *(cuts, styling, coloring, treatments, scalp care)*
2. `Skin & Aesthetics` *(facials, peels, brightening, clinical skincare)*
3. `Nails` *(manicures, pedicures, extensions, nail art)*
4. `Makeup & Occasion` *(party glam, editorial, bridal & event packages)*
5. `Brows, Lashes & Grooming` *(threading, waxing, brow/lash treatments, beard & precision grooming)*
6. `Spa & Body` *(massages, aromatherapy, body scrubs, wellness rituals)*

## 5. Assignment Requirements Checklist

### Pages & Navigation
- **Navbar:** Public (`Home`, `Browse Services`, `Log in`, `Get started`) + centered `Velour & Comb` wordmark + search trigger + theme toggle. Authenticated updates immediately with role-based Dashboard link and Profile Dropdown (`User Name`, `Dashboard`, `My Profile`, `Logout`).
- **Footer:** Logo + short description, important nav links, contact info, address & opening hours, social media links, copyright.
- **Public Pages:** `/` (Banner, Featured active services >= 6, 6 Service Category pillars, additional conversion section), `/services` (active only, search by name, category filter, price sort), `/login`, `/register`.
- **Protected Pages (redirect unauthenticated to `/login`, deny blocked users):**
  - `/services/[id]` — Service details + Appointment Booking form (Customer only; invalid IDs show clear error; inactive services cannot be booked).
  - **Customer Dashboard:** Overview (total/pending/confirmed/cancelled), My Appointments (details, cancel pending, Pay Now on confirmed+unpaid, payment status), My Profile.
  - **Admin Dashboard:** Overview (customers, active services, total/pending/confirmed appointments, total successful payments), Manage Services (CRUD, activate/deactivate, image upload — not URL), Manage Appointments (view all, confirm pending, cancel pending/confirmed), Manage Users (view customers, block/unblock), Transactions (read-only), My Profile.
  - **Payment Pages:** Payment Success & Payment Cancel redirect pages.

### Authentication & Validation Rules
- Better Auth with Email/Password + Google OAuth.
- Sign Up fields: Full Name, Email, Password; auto-authenticates after account creation and redirects to optional `/register/photo` profile image upload step (authenticated `POST /api/upload` via ImgBB, skippable).
- Password rules: min 6 characters, at least 1 uppercase letter, at least 1 lowercase letter.
- Profile updates allow `name`, `image`, `phone` only (never `role`, `isBlocked`, or another user's profile).
- Forms use `react-hook-form` + `zod` with server-side validation mirrored on `velourcomb-api`.

### Booking & Payment Rules
- New bookings default to `status: "pending"`, `paymentStatus: "unpaid"`, `servicePrice` snapshot from DB.
- Prevent booking inactive services, Admins from booking, and duplicate active (`pending`/`confirmed`) appointments on the same `appointmentDate` + `timeSlot` (`409 Conflict`).
- Customers cancel only own `pending` appointments; cannot pay for `pending` or `cancelled`.
- Stripe Checkout creates session server-side; ONLY a verified Stripe webhook marks `paymentStatus: "paid"` and records the transaction.

### Challenge Requirements
1. Search services by name.
2. JWT verification middleware on Express backend.
3. Sort services by price (`price_asc` / `price_desc`).

### UX, Error & Feedback Rules
- Loading states while fetching services, loading dashboard data, creating bookings, and processing payments.
- Proper error handling for invalid routes, failed API requests, invalid forms, unauthorized access, failed image uploads, booking conflicts, and failed/cancelled payments.
- Prefer inline UI feedback; use `sonner` toasts sparingly for out-of-flow async outcomes. Never use `alert()`.

### Delivery, Git & README Requirements
- Separate GitHub repos: `velourcomb` (min 20 meaningful commits) and `velourcomb-api` (min 12 meaningful commits).
- Both repos include `README.md` with: name/description, features, tech stack, install & run instructions, env var names only, live link, client & server repo links.
- Production: no CORS / 404 / 504 errors, reload safe on all routes, Stripe webhook working live, evaluation admin account working.
- Submit: Admin Email, Admin Password, Live Site Link, Server Repo Link, Client Repo Link.

## 6. Environment Variables

Names and scopes only; never record values.

| Variable | Required | Scope | Purpose |
| :--- | :--- | :--- | :--- |
| `NEXT_PUBLIC_APP_URL` | Yes | Client / Server | Public canonical URL for Velour & Comb frontend |
| `NEXT_PUBLIC_API_URL` | Yes | Client / Server | Base URL for `velourcomb-api` Express backend |
| `BETTER_AUTH_URL` | Yes | Client / Server (API) | Base URL for Better Auth endpoints & JWKS verification |
| `BETTER_AUTH_SECRET` | Yes | Server (Client app) | Secret for signing Better Auth sessions/tokens |
| `MONGODB_URI` | Yes | Server (Client app & API) | MongoDB connection string |
| `MONGODB_DB_NAME` | Optional | Server (Client app & API) | MongoDB database name (default `velourcomb`) |
| `GOOGLE_CLIENT_ID` | Yes | Server (Client app) | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | Yes | Server (Client app) | Google OAuth client secret |
| `IMGBB_API_KEY` | Yes | Server (Client app) | ImgBB API key for authenticated image uploads |
| `PORT` | Optional | Server (API) | Express server port (default `5000`) |
| `CLIENT_URL` | Yes | Server (API) | Allowed frontend origin for CORS & Stripe redirect URLs |
| `STRIPE_SECRET_KEY` | Yes | Server (API) | Stripe secret key for Checkout sessions |
| `STRIPE_WEBHOOK_SECRET` | Yes | Server (API) | Stripe webhook signing secret |

## 7. Open Questions & Assumptions

- **Assumed for now:** Better Auth MongoDB adapter maps its user model to the `users` collection (`user.modelName: "users"`).
- **Confirmed:** Studio hours run `10:00 AM`–`9:00 PM` with 30-minute start times whose `[startMinutes, startMinutes + duration)` window fits before `9:00 PM` and does not overlap active (`pending`/`confirmed`) bookings.
- **Confirmed:** ImgBB image upload is handled by an authenticated Next.js route handler (`POST /api/upload`) so `IMGBB_API_KEY` stays server-only and `velourcomb-api` remains focused on the 17 REST endpoints above.
