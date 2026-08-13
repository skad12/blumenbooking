# Blumen Booking Platform Standard

## Multi-Tenant PMS & Booking Operations Whitepaper

**Smart Property Management & Booking Platform**

| Field | Value |
|-------|-------|
| **Document title** | Blumen Booking Platform Standard |
| **Document type** | Company Standard Whitepaper |
| **Product** | Blumen Booking |
| **Classification** | Internal — Product, Engineering, Design, Go-to-Market |
| **Version** | 1.2 |
| **Effective date** | 9 August 2026 |
| **Status** | Approved for company use |
| **Scope** | Frontend product platform connecting to existing REST APIs |
| **Audience** | Leadership, Product, Engineering, Design, Customer Success, Partners |
| **Codebase baseline** | pnpm monorepo `blumen-booking@0.1.0` |
| **Research inputs** | Industry Executive Summary (OTA + PMS patterns, roles, KPIs, a11y/security) |

---

## 1. Executive Summary

Blumen Booking is a cloud-based, enterprise-oriented, multi-tenant property management and booking **frontend platform** for apartment complexes, serviced apartments, short-let properties, vacation rentals, and property management companies.

The product ships as a **pnpm monorepo** with:

- a public marketing and booking-entry site (`apps/web`, port **3000**)
- an authenticated, role-aware PMS (`apps/dashboard`, port **3001**)
- shared packages for UI, types, config, and role dashboards

It centralizes day-to-day operations—properties, buildings, units, guests and tenants, reservations, leases, visitors, maintenance, housekeeping, inventory, payments, invoices, expenses, staff, roles, documents, notifications, reports, and referral programs—inside a company workspace.

**Strategic intent**

- Replace fragmented spreadsheets and disconnected hotel/short-stay tools with one operational system of record for **mixed-stay** portfolios.
- Support short stays, extended stays, and long-term leases in one product model.
- Serve multi-property operators with **role-based login and homes**, portfolio KPIs (occupancy, ADR, RevPAR), and property context in the shell.
- Blend **guest-facing booking entry** with **back-office PMS** patterns used by industry leaders (Cloudbeds, Mews, OPERA; OTA flows from Booking.com / Expedia / Airbnb).
- Remain **frontend-only**: the UI consumes existing REST APIs (mock mode by default for demos and local development).

**Product promise**

> One workspace to book, house, bill, and operate serviced apartments and multi-unit properties—securely, by role, at portfolio scale.

**Current delivery posture (honest)**

The architecture standard for this release is **L2 — Role-aware PMS shell**. Sign-in is **role-first**: users select a workspace role (Guest, Receptionist, Housekeeper, Manager/Owner, Accountant, etc.), authenticate, and land on that role’s home. Most domain modules remain typed, mock-backed list surfaces with selective workflow depth (tenants, reservations calendar demo, referrals, reports, settings).

---

## 2. Purpose of This Whitepaper

This document is the **company standard reference** for Blumen Booking. It defines:

1. Market positioning and problem statement  
2. Product scope, non-goals, and current delivery baseline  
3. Multi-tenant and role models (as implemented)  
4. Functional domains and booking lifecycle  
5. Monorepo architecture and technology standards  
6. UX, accessibility, and performance expectations  
7. Security and operational standards  
8. Engineering conventions and maturity model  

All product and frontend engineering decisions should align with this whitepaper unless formally superseded by a later version.

---

## 3. Market Context

### 3.1 Industry problem

Serviced apartment, aparthotel, and short-let operators face a hybrid operating model that neither classic hotel PMS nor pure long-term lease software fully covers:

| Challenge | Business impact |
|-----------|-----------------|
| Mixed stay lengths (1 night to 12+ months) | Rates, deposits, invoicing, and housekeeping cadence must vary by stay type |
| Multi-property portfolios | Leadership needs occupancy, ADR, RevPAR, and operations visibility across sites |
| Channel + direct booking complexity | Overbooking risk without a central inventory calendar |
| Role fragmentation | Front desk, housekeeping, maintenance, security, finance, and tenants need different homes |
| Corporate and leisure demand | Company billing and guest experience must coexist |
| Manual operations | Spreadsheets delay turnovers and weaken auditability |

### 3.2 Category definition

Blumen Booking operates in the **Property Management System (PMS) + Booking Operations** category for:

- Serviced apartments and aparthotels  
- Short-let / vacation rental portfolios  
- Mixed-use residential managed by PMCs  
- Multi-building estate and apartment complex operators  

It is **not** a standalone channel manager, full ERP/general ledger, or single-property hotel appliance—though APIs may integrate those systems over time.

### 3.3 Competitive reference patterns

Industry platforms (e.g. Mews, Guesty, Prostay, multi-property hotel PMS) emphasize flexible stays, portfolio KPIs, stay-length housekeeping, and role-based operations. Blumen Booking adopts these patterns while specializing for **company-isolated multi-tenant workspaces** and a modular frontend on the organisation’s existing API layer.

### 3.4 Industry blueprint (Executive Summary alignment)

A modern hotel / serviced-apartment system must combine:

| Surface | Industry pattern | Blumen mapping |
|---------|------------------|----------------|
| Guest booking | Search → results → room → payment → confirm | `apps/web` entry + Guest/Tenant role home (full booking engine = L3+) |
| Front desk PMS | Arrivals, calendar, check-in/out, folio | Receptionist / Front Desk role + Reservations calendar |
| Housekeeping | Dirty / clean / inspected board | Housekeeper role home + Housekeeping module |
| Leadership | Occupancy, RevPAR, ADR, rate/ops oversight | Owner / Company Admin + Property Manager homes |
| Finance | Payments, invoices, reconciliation, reports | Accountant role home + Finance modules |
| Channel / inventory | OTA sync, rate plans (roadmap) | Documented for L4 integrations; not a separate login app |

Canonical staff sitemap (persistent nav): Dashboard · Reservations · Calendar · Housekeeping · Billing · Reports · Settings — realized in Blumen as role-filtered navigation under Guests & Stays, Operations, Finance, and Workspace.

Design quality bar from the Executive Summary: **WCAG 2.1 AA** accessibility, **PCI-DSS / GDPR** awareness for payments and PII, mobile-usable ops boards, and KPI visibility (occupancy, ADR, RevPAR, ALOS, cancellation/no-show).

---

## 4. Product Vision & Positioning

### 4.1 Vision

Enable every property operator—from a single serviced-apartment building to a regional portfolio—to run bookings, guest stays, operations, and finance from one branded, role-aware platform.

### 4.2 Tagline

**Smart Property Management & Booking Platform**

### 4.3 Positioning statement

For property management companies and serviced-apartment operators who need to manage mixed stays across multiple properties, Blumen Booking is an enterprise multi-tenant PMS frontend that unifies reservations, guests, operations, and finance in role-specific dashboards—connected to existing REST APIs and designed for long-term maintainability.

### 4.4 Guiding principles

1. **Booking-first operations** — Availability, arrivals, departures, and unit status are first-class.  
2. **Mixed-stay native** — Nightly, weekly, monthly, and lease occupancy share inventory language.  
3. **One product, many roles** — A single authenticated app with role-configured homes; not an app per role.  
4. **Company-isolated multi-tenancy** — Each company works in its own workspace (`companyId`).  
5. **Frontend only** — No database schemas, auth servers, or backend frameworks in this repository.  
6. **Enterprise longevity** — Feature modules, typed contracts, shared packages, clear boundaries.  
7. **Accessibility & performance as defaults** — Labels, focus states, predictable loading/empty/error UX.

### 4.5 Explicit non-goals (current standard)

- Implementing backend services, ORMs, or identity providers in this repository  
- Replacing full ERP / general ledger systems  
- Building a production OTA channel manager in the current release  
- Shipping separate Next.js applications per staff role  
- Claiming L3+ workflow depth for every catalog module

---

## 5. Target Customers & Personas

### 5.1 Customer segments

| Segment | Description |
|---------|-------------|
| Property management companies (PMC) | Operate multiple buildings/units for owners |
| Serviced apartment operators | Mix short and extended stays with hotel-like service |
| Short-let / vacation rental portfolios | Higher turnover, calendar-centric inventory |
| Estate / apartment complex managers | Long-stay tenants plus visitors, parking, maintenance |
| Corporate housing providers | Company-pay billing and longer length of stay |

### 5.2 User personas (roles implemented)

| Role | Primary job-to-be-done |
|------|------------------------|
| Super Admin | Platform-level oversight (full permission set) |
| Company Admin | Workspace, staff, roles, settings, portfolio performance |
| Property Manager | Occupancy, reservations, guests, maintenance, HK backlog |
| Front Desk Staff | Arrivals, departures, in-house guests, visitors, parking |
| Housekeeping Staff | Units due to clean, turnovers, cadence by stay type |
| Maintenance Officer | Work orders, unit readiness, inventory |
| Security Officer | Visitor passes, parking |
| Accountant | Payments, invoices, expenses, AR, exports |
| Tenant / Guest (authenticated) | My stay, payments, documents, service requests |
| Vendor | Assigned jobs and related inventory |

---

## 6. Multi-Tenancy Model

### 6.1 Definitions

| Term | Meaning in Blumen Booking |
|------|---------------------------|
| Company (SaaS tenant) | Paying organisation; isolated workspace (`companyId`) |
| Property / Apartment | Managed asset within a company |
| Building / Floor / Unit | Physical hierarchy under a property |
| Guest / Tenant (resident) | Person occupying a unit—not the SaaS tenant |

### 6.2 Isolation rules

1. Every authenticated user belongs to a **company**.  
2. Data access is company-scoped via API authorization; the frontend must never assume cross-company visibility.  
3. The shell presents a **property context switcher** (persisted as `blumen.property`).  
4. Role permissions further restrict modules and actions inside the company.  
5. Referral, finance, and document modules inherit the same company boundary.

### 6.3 Implementation baseline (v1.1)

| Capability | Status |
|------------|--------|
| `companyId` / `companyName` on user | Implemented (mock company: Blumen Residences / `cmp_001`) |
| Company settings form | Implemented (load/save via settings service) |
| Property switcher in topbar | Implemented (All properties, Tower A/B, Garden C, Annex D) |
| Property filter applied to list queries | **Not yet** — UI context only; L3+ enhancement |
| Cross-company admin UI | Out of scope for current frontend |

---

## 7. Application Architecture Standard

### 7.1 Logical architecture

```
Client Layer
  apps/web        Landing + public booking entry (port 3000)
  apps/dashboard  Authenticated PMS, all roles (port 3001)

Shared Packages
  @blumen/ui · @blumen/types · @blumen/config
  @blumen/role-dashboards · @blumen/typescript-config

HTTPS / REST
  Existing Backend REST APIs (out of scope for this codebase)
  Default live base: http://localhost:3002/api/v1
```

### 7.2 Monorepo map (as shipped)

| Path | Package | Responsibility |
|------|---------|----------------|
| `apps/web` | `@blumen/web` | Marketing landing and CTA entry to dashboard |
| `apps/dashboard` | `@blumen/dashboard` | Authenticated operations for all roles |
| `packages/ui` | `@blumen/ui` | Design tokens + Radix-based primitives |
| `packages/types` | `@blumen/types` | Auth, dashboard, apartment, tenant, domain types |
| `packages/config` | `@blumen/config` | Brand, master nav, permissions helpers |
| `packages/role-dashboards` | `@blumen/role-dashboards` | Per-role home, nav, metrics, widgets |
| `packages/typescript-config` | `@blumen/typescript-config` | Shared TS baselines |

**Standard decision:** One staff application with role-configured experiences. Public web remains separate for brand and conversion.

### 7.3 Dashboard layering

| Layer | Responsibility |
|-------|----------------|
| `app/` | Routes, layouts, proxy |
| `features/` | Feature UI, forms, hooks |
| `services/` | Typed API/mock clients |
| `components/` | Layout, shared patterns, UI |
| `contexts/` | Auth session |
| `lib/` | API client, tokens, mocks |
| `config/` | Env, navigation composition |

### 7.4 Data access standard

- **Axios** with bearer token attachment and refresh-on-401  
- **TanStack Query** for server state  
- **Zod + React Hook Form** for forms  
- **Mock mode** (`NEXT_PUBLIC_USE_MOCK=true` by default)  
- Live mode targets `NEXT_PUBLIC_API_URL` with the same service interfaces  

### 7.5 Local ports

| Surface | Port |
|---------|------|
| Landing (`apps/web`) | 3000 |
| Dashboard (`apps/dashboard`) | 3001 |
| Assumed API (external) | 3002 `/api/v1` |

---

## 8. Role-Based Access Control (RBAC)

### 8.1 Model

- Users carry a **role** and an explicit **permissions** list.  
- Navigation is role-scoped via `@blumen/role-dashboards`, then permission-filtered in the sidebar.  
- Actions use `<Can>` / permission checks (e.g. `tenants:create`, `payments:create`).  
- Frontend RBAC is UX and defense-in-depth; **API authorization is authoritative**.

### 8.2 Role-based login (standard)

Sign-in is **role-first**, matching hospitality journeys from the Executive Summary:

1. User **selects a workspace role** (grouped: Guest · Operations · Leadership · Finance · Partners).  
2. Credentials are entered (mock mode prefills the demo account for that role).  
3. Auth validates that the account **matches the selected role** (mock: hard check; live: API returns authoritative role).  
4. User is redirected to that role’s **default home** (`getRoleDashboard(role).defaultHref`).  

| Industry persona | Blumen role | Login label |
|------------------|-------------|-------------|
| Guest | `tenant` | Guest / Tenant |
| Receptionist | `front_desk_staff` | Receptionist |
| Housekeeper | `housekeeping_staff` | Housekeeper |
| Manager | `property_manager` | Property Manager |
| Owner | `company_admin` | Owner / Company Admin |
| Accountant | `accountant` | Accountant |
| Channel / ops support | `vendor` / manager (roadmap channel module) | Vendor / Manager |
| Platform admin | `super_admin` | Super Admin |

### 8.3 Permission naming

`{resource}:{action}` — examples: `reservations:view`, `reports:export`, `roles:manage`.

### 8.4 Role home focus (implemented)

| Role | Home title | Focus |
|------|------------|-------|
| Super Admin / Company Admin | Portfolio command | Occupancy, RevPAR, ADR, revenue, arrivals |
| Property Manager | Property operations | Arrivals/departures, HK backlog, maintenance |
| Front Desk | Front desk today | Check-ins, check-outs, in-house, visitors |
| Housekeeping | Housekeeping board | Cadence cleans, turnovers |
| Maintenance | Maintenance board | Open/assigned work orders |
| Security | Security desk | Visitor passes, parking |
| Accountant | Finance desk | AR, payments due, invoices, expenses |
| Tenant | My stay | Stay summary, payments, requests |
| Vendor | Vendor jobs | Assigned jobs, inventory |

### 8.5 Demo accounts (mock mode)

Password for all roles: **`Blumen@2026`**

| Email | Role | Login persona |
|-------|------|---------------|
| tenant@blumenbooking.com | Tenant | Guest |
| frontdesk@blumenbooking.com | Front Desk | Receptionist |
| housekeeping@blumenbooking.com | Housekeeping | Housekeeper |
| manager@blumenbooking.com | Property Manager | Manager |
| admin@blumenbooking.com | Company Admin | Owner |
| finance@blumenbooking.com | Accountant | Accountant |
| maintenance@blumenbooking.com | Maintenance | Maintenance |
| security@blumenbooking.com | Security | Security |
| vendor@blumenbooking.com | Vendor | Vendor |
| super@blumenbooking.com | Super Admin | Platform Admin |

---

## 9. Functional Domains

### 9.1 Domain map & delivery depth

Depth key: **Done** = usable workflow beyond browse · **Partial** = richer UI / some mutations · **List** = typed catalog list.

| Domain | Modules | Depth (v1.2) |
|--------|---------|--------------|
| Overview | Role dashboard | Partial (metrics, boards, charts on mock data) |
| Property | Apartments, Buildings, Floors, Units | Apartments Partial; others List |
| Guests & Stays | Reservations, Tenants, Leases, Visitors, Parking | Reservations Partial (calendar + pipeline); Tenants Partial (list/create/detail/move-out); others List |
| Operations | Maintenance, Housekeeping, Inventory | List (+ richer HK board on role home) |
| Finance | Payments, Invoices, Expenses, Reports | Reports Partial; others List |
| Growth | Referral Hub, Leaderboard, Rewards, Analytics, Campaigns, Achievements | Partial |
| Workspace | Notifications, Documents, Staff, HR, Roles, Profile, Settings | Settings/Profile/Notifications Partial; others List |

### 9.2 Booking & stay lifecycle (standard)

```
Inquiry / Search -> Reservation -> Confirmation -> Pre-arrival
  -> Check-in -> In-house stay -> Extensions / Moves
  -> Check-out -> Housekeeping turnover -> Folio close / Invoice
```

Parallel tracks: long-stay/lease, visitors & parking, maintenance blocking readiness, housekeeping cadence by stay length.

### 9.3 Operational KPIs (implemented on role homes)

Occupancy · ADR · RevPAR · Arrivals today · Departures today · In-house guests · Open work orders · HK backlog · Outstanding receivables (finance roles)

### 9.4 Reservations UX (implemented baseline)

- Primary booking surface under **Guests & Stays**  
- **Calendar** tab: unit x date week board with mixed stay types (`nightly`, `weekly`, `monthly`, `long_stay`) and channels (`direct`, `ota`, `corporate`)  
- **Pipeline** tab: applicant statuses for conversion path  
- Create/check-in mutations and live availability engine: **roadmap (L3)**

### 9.5 Housekeeping standard

Role-home boards support non-daily cadence language (weekly, bi-weekly, turnover). List modules remain simpler task catalogs until L3 workflow depth.

---

## 10. Public Web & Brand Surface

### 10.1 Purpose of `apps/web`

- Communicate brand and product value  
- Convert operators to dashboard sign-in / demo  
- Provide public CTAs toward booking entry  
- Share visual language with the PMS via `@blumen/ui`

### 10.2 Landing composition (shipped)

1. Brand-first full-bleed hero (atmosphere imagery, dual CTAs)  
2. How it works — search → book → manage stay  
3. For operators — role-ready dashboards  
4. Stay types — short / extended / corporate  
5. Final CTA — try dashboard / contact sales  
6. Footer with dashboard login link  

**Note:** Public search/checkout booking engine is **not** implemented in v1.1; CTAs route to the authenticated dashboard.

### 10.3 Visual identity

- Deep teal + stone hospitality system  
- Display: Fraunces Variable · Sans: Plus Jakarta Sans Variable (Fontsource; avoids Turbopack `next/font/google` issues)  
- Shared tokens between web and dashboard  
- Motion: staggered fade-up + subtle hero Ken Burns  

---

## 11. Technology Standards

### 11.1 Approved stack (resolved baseline)

| Concern | Standard |
|---------|----------|
| Framework | Next.js **16.3.0** (App Router) + React **19.2.8** + TypeScript **5.x** |
| Styling | Tailwind CSS **4.x** + `@blumen/ui` tokens |
| Components | Radix primitives via `@blumen/ui` / dashboard UI |
| Server state | TanStack Query **5.x** |
| Tables | TanStack Table **8.x** |
| Forms | React Hook Form + Zod |
| HTTP | Axios |
| Charts | Recharts |
| Theming | next-themes |
| Package manager | pnpm **10.28.2** workspaces |
| Icons | Lucide |
| Fonts | Fontsource variable/static packages (local) |

### 11.2 Coding standards

- Feature-first folders  
- Typed service boundaries; mock and live share interfaces  
- Prefer shared packages over duplication  
- Client auth guards for UX; never treat web-storage tokens as sole security  
- Accessibility: labels, focus rings, keyboard paths, empty/error states  

### 11.3 Quality bar

| Area | Expectation |
|------|-------------|
| Type safety | Strict TypeScript in apps and packages |
| UX states | Loading, empty, error, success for data views |
| Responsiveness | Desktop and tablet first; mobile-aware shell |
| Performance | Query caching; avoid unnecessary remounts |
| Builds | Both apps must build with Turbopack/Next production builds |

---

## 12. Security & Compliance Posture

### 12.1 Frontend security standards

1. Tokens in defined token store (`blumen.auth`); migrate toward httpOnly cookies when API supports it.  
2. Authorization header on API calls; company scoping enforced by backend.  
3. Permission-aware UI; confirm destructive actions.  
4. No secrets in client bundles beyond `NEXT_PUBLIC_*`.  
5. Soft route proxy for public auth paths; client `AuthGuard` for dashboard shell.  

### 12.2 Privacy considerations

- Minimise PII display; avoid logging sensitive fields.  
- Visitor pass codes and documents treated as sensitive operational data.  
- Least privilege by role.

### 12.3 Audit readiness

Surface identifiers, timestamps, and status history supplied by APIs to support operational audit trails.

---

## 13. Integration Standard

### 13.1 API contract pattern

- REST under versioned base path (default `/api/v1`)  
- Frontend types in `@blumen/types`  
- Errors normalized for toasts and error states  
- Services: auth, dashboard, apartments, tenants, catalog modules, referrals, reports, settings  

### 13.2 Representative endpoints (assumed)

Auth (`/auth/*`), dashboard, apartments, tenants (+ move-out/status), leases, maintenance, payments, invoices, expenses, buildings/floors/units, visitors, parking, staff, documents, notifications (+ mark read), reservations, housekeeping, inventory, roles, referrals suite, reports generate, settings/company.

### 13.3 Integration roadmap (API-dependent)

Payments gateways · channel/OTA sync · smart locks · accounting export · messaging/email notifications.

---

## 14. Delivery & Environment Standards

### 14.1 Environments

| Environment | Purpose |
|-------------|---------|
| Local + mock | Default feature development and demos |
| Local + live API | Integration against staging/local API |
| Staging | QA, UAT, sales demos |
| Production | Customer traffic |

### 14.2 Configuration

| Variable | Typical value |
|----------|---------------|
| `NEXT_PUBLIC_APP_NAME` | Blumen Booking |
| `NEXT_PUBLIC_APP_URL` | http://localhost:3001 |
| `NEXT_PUBLIC_WEB_URL` | http://localhost:3000 |
| `NEXT_PUBLIC_DASHBOARD_URL` | http://localhost:3001 |
| `NEXT_PUBLIC_API_URL` | http://localhost:3002/api/v1 |
| `NEXT_PUBLIC_USE_MOCK` | true |

Documented in `apps/web/.env.example` and `apps/dashboard/.env.example`.

### 14.3 Scripts

```bash
pnpm install
pnpm dev                 # web + dashboard
pnpm dev:web
pnpm dev:dashboard
pnpm build
pnpm lint
```

---

## 15. Product Maturity Model

| Level | Description | v1.2 assessment |
|-------|-------------|-----------------|
| **L1 — Shell** | Auth, nav, list modules, mock data | Achieved across nearly all domains |
| **L2 — Role-aware PMS** | Role-based login, role homes, property context, booking calendar, monorepo | **Architectural standard — largely achieved** |
| **L3 — Workflow depth** | Full CRUD/detail for core booking, ops, finance | Selective only (tenants strongest) |
| **L4 — Connected enterprise** | Live API hardening, exports, notifications depth, audit UX | Not achieved (mock-first) |
| **L5 — Portfolio intelligence** | Cross-property forecasting and advanced analytics | Future |

**Company standard:** Teams may ship L1 list modules only when they preserve L2 shell contracts (role nav, typed services, shared UI). Advancing domains to L3+ must not break those contracts.

---

## 16. Governance

### 16.1 Ownership

| Area | Owner |
|------|-------|
| Product scope & roadmap | Product Management |
| Architecture & packages | Frontend Architecture / Tech Lead |
| Design system & brand | Design |
| Role matrix & permissions | Product + Security |
| API contracts | Backend + Frontend jointly |

### 16.2 Change control

Material changes to multi-tenancy, RBAC, booking lifecycle, or monorepo boundaries require:

1. Update to this whitepaper (version bump)  
2. Architecture review for shared packages  
3. README / env documentation sync  

### 16.3 Document history

| Version | Date | Summary |
|---------|------|---------|
| 1.0 | 2026-08-07 | Initial company standard whitepaper |
| 1.1 | 2026-08-07 | Full codebase analysis refresh: monorepo facts, delivery depth, demo matrix, stack versions, honest L2 baseline |
| 1.2 | 2026-08-09 | Executive Summary alignment; role-based login standard; hospitality persona mapping; KPI/a11y/security bar |

---

## 17. Glossary

| Term | Definition |
|------|------------|
| ADR | Average Daily Rate |
| RevPAR | Revenue Per Available Room/Unit |
| PMS | Property Management System |
| OTA | Online Travel Agency |
| Folio | Guest bill / account during a stay |
| Turnover | Clean and prepare unit between stays |
| Company tenant | SaaS customer organisation |
| Resident tenant | Long-stay occupant of a unit |
| Tape chart / calendar board | Unit x date reservation visualization |
| RBAC | Role-Based Access Control |
| Fontsource | Local webfont packages used instead of `next/font/google` under Turbopack |

---

## 18. Closing Statement

Blumen Booking standardizes how the company designs, builds, and evolves a multi-tenant booking and property operations frontend: mixed-stay oriented, role-aware, monorepo-structured, API-connected, and brand-consistent from public landing to staff dashboard.

Version **1.2** anchors the standard in the **actual shipped frontend**: role-first login, L2 architectural shell, and Executive Summary–aligned persona journeys. Deviations must be intentional, documented, and versioned.

---

**Blumen Booking Platform Standard**  
*Multi-Tenant PMS & Booking Operations*  
Company Standard Whitepaper v1.2 — August 2026
