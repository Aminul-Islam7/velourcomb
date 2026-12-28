<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./public/brand/wordmark-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./public/brand/wordmark-light.svg" />
    <img src="./public/brand/wordmark-light.svg" alt="Velour & Comb" width="280" />
  </picture>
</p>

<p align="center">
  Quiet luxury, crafted for hair, skin, and body. Explore upfront USD pricing and book open salon slots online from 10:00 AM to 9:00 PM.
</p>

Velour & Comb is a full-stack salon and wellness appointment booking platform where guests browse treatments across six curated categories, request duration-aware appointment slots, track booking confirmations, and pay confirmed visits securely through Stripe Checkout. Administrators manage services (with ImgBB image uploads), review and confirm or cancel bookings, moderate customer accounts, and audit a read-only Stripe transaction ledger.

_Built as a portfolio-grade full-stack application using Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, Better Auth with Ed25519 JWKS verification, Express 5, MongoDB Atlas, Stripe, and ImgBB._

---

[![Velour & Comb Web Interface](./public/images/readme-homepage.jpg)](https://velourcomb.vercel.app)

---

## Live Links

- **Live Website:** [velourcomb.vercel.app](https://velourcomb.vercel.app/)
- **Backend API:** [velourcomb-api.vercel.app](https://velourcomb-api.vercel.app/)
- **Client Repository:** [github.com/Aminul-Islam7/velourcomb](https://github.com/Aminul-Islam7/velourcomb)
- **Server Repository:** [github.com/Aminul-Islam7/velourcomb-api](https://github.com/Aminul-Islam7/velourcomb-api)

---

## Admin Test Credentials

Evaluators can sign in to the Admin Dashboard using the credentials below, or register a new customer account via email/password or Google OAuth:

| Field | Credentials |
| :--- | :--- |
| **Email** | `admin@velourcomb.com` |
| **Password** | `RealAdmin123` |
| **Role** | Admin |

> [!NOTE]
> Public registration always creates a `customer` account. Admin access is never exposed through signup or profile updates.

---

## Important Features

- **Editorial Storefront & Conversion Hero:** Looping blurred background video hero with reduced-motion support, featured active treatments (`Popular treatments`), six browsable categories (`Hair`, `Skin & Aesthetics`, `Nails`, `Makeup & Occasion`, `Brows, Lashes & Grooming`, `Spa & Body`), booking steps, theme-aware day/night salon lounge photography, and legal pages (`/terms`, `/privacy`, `/refund-policy`).
- **Streamlined Catalog Discovery (`/services`):** Live search by service name, category filtering (desktop pills + mobile filter sheet), price sorting (`Newest`, `Price: Low to high`, `Price: High to low`), URL-synced state, and platform-wide `Ctrl K` / `/` quick search dialog.
- **Public Service Details & Duration-Aware Booking (`/services/[id]`):** Full treatment details (`summary`, `description`, `highlights`, `steps`, `prepNotes`, `tags`) viewable without signing in. Authenticated customers reserve `10:00 AM – 9:00 PM` slots that automatically disable past dates/times and overlapping active bookings (`409 Conflict` protected). Admin accounts cannot submit customer bookings.
- **Better Auth & Asymmetric JWT Security:** Email/password (enforced min 6 chars, uppercase + lowercase) and Google OAuth handled by Better Auth with MongoDB adapter. Auto-authenticates new signups and redirects to an optional profile photo upload step (`/register/photo`) via ImgBB. Backend Express API verifies Ed25519 JWTs against `/api/auth/jwks`.
- **Customer Dashboard (`/dashboard`):** Role-protected portal with KPI overview, **My Appointments** (detail modal, cancel pending only, Pay Now for confirmed bookings), **Payment History** (verified Stripe receipts), and **Account Settings** (display name, phone, clickable avatar upload/remove via ImgBB, password update).
- **Admin Dashboard (`/dashboard/admin`):** Role-protected admin workspace with KPI overview, **Manage Services** (create, edit, delete, active/featured toggles, ImgBB file upload only, full schema fields including summary, highlights, steps, prep notes, tags), **Manage Appointments** (confirm pending, cancel pending/confirmed), **Manage Users** (view customers, block/unblock access), and read-only **Transactions** ledger.
- **Verified Stripe Checkout Flow:** Customers pay only confirmed, unpaid appointments. Payment status transitions to `paid` and transactions save **exclusively** inside the verified Stripe raw-body webhook (`checkout.session.completed` / `checkout.session.async_payment_failed`).
- **Responsive Design & Accessibility:** Warm Alabaster light mode (default) + Warm Obsidian dark mode toggle (`D` shortcut), shared mobile drawer + bottom navigation bar in dashboards, responsive stacked mobile rows replacing horizontal-scroll tables, rounded keyboard focus rings, and inline RHF + Zod validation.

---

## Tech Stack

- **Framework:** Next.js `16.4.6` (App Router, Server Components)
- **Library:** React `19.3.1`
- **Language:** TypeScript `5.9.3`
- **Styling & UI:** Tailwind CSS `4.3.5`, `shadcn` (`base-luma` / `@base-ui/react`), `lucide-react`, `next-themes`, `sonner`
- **Auth & Database:** Better Auth `1.7.32` (MongoDB adapter, JWT plugin, Google OAuth), MongoDB Atlas (`mongodb` `7.10.1`)
- **Forms & Validation:** `react-hook-form`, `zod` `v4`, `@hookform/resolvers`
- **Payments & Media:** Stripe Checkout + verified webhooks (via `velourcomb-api`), ImgBB image hosting
- **Typography:** Self-hosted variable `Cormorant Garamond`, `Plus Jakarta Sans`, `Geist Mono`

---

## Installation & Local Setup

### Prerequisites

- Node.js `20+` and `npm`
- Running instance of [`velourcomb-api`](https://github.com/Aminul-Islam7/velourcomb-api)
- MongoDB Atlas URI, Google OAuth credentials, and ImgBB API key

### 1. Clone & Install

```bash
git clone https://github.com/Aminul-Islam7/velourcomb.git
cd velourcomb
npm install
```

### 2. Environment Variables (`.env`)

Create a `.env` file from `.env.example` (never commit `.env*` or actual secrets):

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:5000
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=http://localhost:3000
MONGODB_URI=
MONGODB_DB_NAME=velourcomb_prod
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
IMGBB_API_KEY=
```

### 3. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Build & Verify

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

---

## Note on `/services/[id]` Access

Service detail pages are intentionally readable by unauthenticated visitors so guests can inspect full descriptions, highlights, steps, and pricing before registering. **Appointment booking submission remains strictly protected** (requires an authenticated, unblocked `customer` account; admins are blocked from booking).
