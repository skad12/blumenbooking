# Blumen Booking

Enterprise multi-tenant property management & booking platform (frontend monorepo).

**Tagline:** Smart Property Management & Booking Platform

## Apps

| App | Package | Port | Purpose |
|-----|---------|------|---------|
| Landing | `@blumen/web` | 3000 | Marketing + guest marketplace |
| Dashboard | `@blumen/dashboard` | 3001 | Role-aware PMS + mock platform API |

## Packages

| Package | Purpose |
|---------|---------|
| `@blumen/ui` | Shared design tokens + UI primitives |
| `@blumen/types` | Domain & auth TypeScript types |
| `@blumen/config` | Brand, master nav, RBAC helpers |
| `@blumen/role-dashboards` | Per-role home, nav, widgets |
| `@blumen/mock-platform` | Shared mock inventory, KYC, bookings, file store |
| `@blumen/typescript-config` | Shared TS configs |

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS 4 + `@blumen/ui`
- Axios + TanStack Query + TanStack Table
- React Hook Form + Zod
- pnpm workspaces

## Getting started

```bash
pnpm install
pnpm dev
```

- Landing / guest booking: [http://localhost:3000](http://localhost:3000)
- Dashboard PMS: [http://localhost:3001](http://localhost:3001)
- Mock platform API: [http://localhost:3001/api/mock](http://localhost:3001/api/mock)

### Scripts

```bash
pnpm dev                 # web + dashboard
pnpm dev:web
pnpm dev:dashboard
pnpm build
pnpm lint
```

### Role-based login (mock mode)

Open the dashboard login and **select a role first**, then sign in.  
Password for all demo roles: `Blumen@2026`

| Persona | Email | Role |
|---------|-------|------|
| Guest | tenant@blumenbooking.com | Tenant |
| Receptionist | frontdesk@blumenbooking.com | Front Desk |
| Housekeeper | housekeeping@blumenbooking.com | Housekeeping |
| Manager | manager@blumenbooking.com | Property Manager |
| Owner | admin@blumenbooking.com | Company Admin |
| Accountant | finance@blumenbooking.com | Accountant |
| Maintenance | maintenance@blumenbooking.com | Maintenance |
| Security | security@blumenbooking.com | Security |
| Vendor | vendor@blumenbooking.com | Vendor |
| Super Admin | super@blumenbooking.com | Super Admin |

Mock mode is on by default (`NEXT_PUBLIC_USE_MOCK=true` in `apps/dashboard`).  
Set `NEXT_PUBLIC_API_URL` and `NEXT_PUBLIC_USE_MOCK=false` for live REST APIs.

### Mock-complete marketplace demo

Both apps share inventory via the dashboard mock API (persisted in `.data/platform.json`).

1. **Owner KYC** — Dashboard → login as Owner (`admin@blumenbooking.com`) → **Owner KYC** → Submit → **Verify mock**.
2. **Publish** — **Apartments** → Add property (optional) → **Publish** (requires verified KYC). Seed listings are already published.
3. **Guest book** — [http://localhost:3000](http://localhost:3000) → search Lagos → property → Reserve → confirm on-site.
4. **Ops** — Dashboard → **Reservations** (marketplace row + calendar) or Front Desk home arrivals.

Reset seed data (dev only):

```bash
curl -X POST http://localhost:3001/api/mock/reset
```

### Shortcuts (dashboard)

- `⌘/Ctrl + K` — command palette

## Architecture

```
apps/
  web/                 # Guest marketplace
  dashboard/           # PMS + /api/mock/*
packages/
  ui/
  types/
  config/
  role-dashboards/
  mock-platform/       # Seed + helpers + .data store
  typescript-config/
.data/
  platform.json        # Local mock persistence (gitignored)
```

Role dashboards live in `@blumen/role-dashboards` — one staff app, scoped nav + home widgets per role (not a Next app per role).

## Environment

See:

- `apps/web/.env.example` — `NEXT_PUBLIC_MOCK_API_URL`, `NEXT_PUBLIC_DASHBOARD_URL`
- `apps/dashboard/.env.example` — mock flag, API URL, `NEXT_PUBLIC_WEB_URL`, `NEXT_PUBLIC_MOCK_API_URL`
