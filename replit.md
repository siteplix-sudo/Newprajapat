# PrajapatiSamaj.com

Bilingual (Hindi/English) matrimonial and business directory platform for the Prajapati community of Rajasthan, India.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm --filter @workspace/prajapati-samaj run dev` — run the frontend (port 24208)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string
- Optional env: `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` — for live Razorpay payments
- Optional env: `ADMIN_PASSWORD` — admin panel password (default: admin123)

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Tailwind CSS + Framer Motion + Wouter
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Payments: Razorpay (configurable)
- Build: esbuild (CJS bundle)

## Where things live

- `lib/api-spec/openapi.yaml` — API contract source of truth
- `lib/db/src/schema/` — Drizzle ORM table definitions (users, profiles, interests, memberships, businesses, ads, stories, events, blog, analytics)
- `artifacts/api-server/src/routes/` — Express route handlers per domain
- `artifacts/prajapati-samaj/src/` — React frontend (pages, context, components)

## Architecture decisions

- Bilingual state managed via `LanguageContext` (stored in localStorage as `ps_lang`) — no external translation API
- Auth uses HMAC-signed token stored in localStorage (`ps_token`) — simple stateless auth
- Admin panel at `/admin-secret-prajapati` — hidden from navigation
- Razorpay integration: real order creation when keys are set, simulated otherwise
- Profile goes public only after successful membership payment

## Product

- **Matrimonial profiles** — register as bride/groom, browse and filter, send/accept interests
- **Membership plans** — Basic ₹999, Premium ₹1,999, Elite ₹4,999 (Razorpay)
- **Business directory** — list and browse Prajapati community businesses by category
- **Success stories, Events, Blog** — community content sections
- **Admin panel** — manage profiles, content, ads; view revenue charts

## User preferences

- Color palette: Maroon #7B112C, Gold #D4AF37, Cream background
- Full bilingual support in all UI text (Hindi + English)
- Design modeled after Shaadi.com / Bharat Matrimony

## Gotchas

- Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET env vars to enable real payments
- Admin login at `/admin-secret-prajapati` with password from ADMIN_PASSWORD env (default: admin123)
- Run `pnpm --filter @workspace/db run push` after any schema changes

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
