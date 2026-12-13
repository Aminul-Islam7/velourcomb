# Bug Log & Postmortems

Log resolved bugs, regressions, and non-obvious gotchas in reverse-chronological order. Read before coding to avoid repeating past mistakes.

## 2026-12-14: Next.js 16 Turbopack `next/font/google` Fails Behind Local HTTP Proxy

- **Symptom:** `npm run build` (`next build` using Turbopack) failed with `Failed to fetch Cormorant Garamond / Plus Jakarta Sans / Geist Mono from Google Fonts` even with `HTTP_PROXY` / `HTTPS_PROXY` set, while `node fetch()` and `next build --webpack` succeeded.
- **Root Cause:** Next.js 16.4.6 Turbopack's native font fetcher failed to establish TLS connections to `fonts.googleapis.com` through the local HTTP proxy (`127.0.0.1`).
- **Fix:** Installed `@fontsource-variable/cormorant-garamond`, `@fontsource-variable/plus-jakarta-sans`, and `@fontsource-variable/geist-mono` (`5.3.1`) and switched `app/layout.tsx` to `next/font/local`, preserving exact font families, variable weights, and `--font-*` CSS variables.
- **How to Avoid:** Always load project fonts via `next/font/local` backed by `@fontsource-variable/*` `.woff2` assets so Turbopack builds remain deterministic offline and behind proxies.

<!-- Entry Template:
## YYYY-MM-DD: <Short Descriptive Bug Title>

- **Symptom:** Observable failure, error message, or broken behavior.
- **Root Cause:** Exact technical reason the issue occurred.
- **Fix:** Concrete fix applied and files touched.
- **How to Avoid:** Actionable prevention rule for future sessions.
-->
