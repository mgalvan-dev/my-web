# Marfen — engineering overview

## Product

Marfen is a point-of-sale and operations application for small retail businesses. The verified demo surface covers sales, inventory, cash sessions, reports, and branch administration. This overview describes the inspected repository snapshot and demo behavior; it is not a claim about production availability or service-level guarantees.

## Application architecture

The application is built with Next.js App Router, React 19, TypeScript, PostgreSQL, and Drizzle ORM. The repository organizes business code by feature under `src/features/`, with routes in `src/app/`. Features typically separate UI, server actions, services, repositories, schemas, pure helpers, and types.

The documented request path is:

`UI → Server Action → Service → Repository → PostgreSQL`

Server-rendered routes resolve access and load data through services. Interactive client components call server actions; actions validate inputs and re-check membership and capabilities. Services contain business rules and transactions, while repositories perform organization-scoped database access.

## Tenancy and branches

An organization is the tenant boundary. Business routes resolve the organization and branch from URL slugs; membership and capability checks protect pages and actions. The architecture documentation describes organization-scoped repository queries, organization identifiers on business tables, and composite foreign keys that prevent cross-tenant references.

Branches have independent operational context, including inventory, prices, and cash operations. The domain documentation describes shared organization-level catalog and customer data alongside branch-specific stock and prices. Branch administration is implemented in `src/app/[orgSlug]/[branchSlug]/settings/locales/page.tsx` and `src/features/branches/components/branch-list.tsx`.

The portfolio capture shows two fictional active branches, “Casa Central” and “Sucursal Centro”. It demonstrates the real administration screen, not cross-branch analytics or synchronized stock.

## Verified workflows

- **Sales / POS:** `src/app/[orgSlug]/[branchSlug]/sales/new/page.tsx` and `src/features/sales/components/new-sale-form.tsx`. The demo capture shows a draft cart with synthetic products; it was not submitted as a sale.
- **Inventory:** `src/app/[orgSlug]/[branchSlug]/inventory/page.tsx` loads current stock or movement history through inventory services.
- **Cash:** `src/app/[orgSlug]/[branchSlug]/cash/page.tsx` resolves the current cash session and its totals through `cashService`.
- **Reports:** `src/app/[orgSlug]/[branchSlug]/reports/page.tsx` resolves report filters and data. The demo report displays net sales, cost of goods, gross profit, expenses, and operating net profit. `docs/REPORTS_SPEC.md` describes historical product-cost snapshots and warns that incomplete historical cost data may make profitability unavailable.
- **Branch administration:** the settings route and branch list present active branches and their management actions.

The report screenshot is a synthetic, prepared scenario for December 2, 2026: net sales ARS 100,000, cost of goods ARS 60,000, gross profit ARS 40,000, expenses ARS 15,000, and operating net profit ARS 25,000. These values are demo fixtures, not customer results or a forecast.

## Business and data safeguards

`docs/DOMAIN.md` describes inventory and sales invariants, branch-specific stock and prices, atomic stock updates, historical sale cost snapshots, and checkout idempotency. `docs/ARCHITECTURE.md` describes the tenant isolation model and transaction boundaries. These are repository-documented design and implementation details; this portfolio capture did not independently test every invariant.

## Quality practices

`docs/TESTING.md` documents Vitest unit/component coverage, separate PostgreSQL integration suites, and Playwright end-to-end flows. It also explicitly records areas not covered and known failing integration cases, so its historical green-suite figures should not be interpreted as a fresh verification of this deliverable.

## Technology references

The inspected `package.json` identifies the project as `pos-despensa` version `0.1.0` and lists Next.js 16, React 19, TypeScript, Drizzle ORM, PostgreSQL driver `pg`, Zod, and Vitest among its dependencies. This is the package version in the demo runtime, not a public Marfen release number.

## Evidence and scope

- Runtime registered for this content task: `ecc8c45100f5bc33fe3fc7793e92193155c43eff`.
- Demo URL: local isolated runtime at `http://127.0.0.1:3410`.
- Scenario: MFC-001, seeded and verified PASS 23/23 before capture.
- Capture date: December 2, 2026.
- Browser: Chromium via Playwright; desktop viewport 1440×900 at DPR 2; mobile viewport 390×844 at DPR 2.
- No production system, real customer data, deployment, or publishing was used.

## Repository references

- `docs/ARCHITECTURE.md`
- `docs/DOMAIN.md`
- `docs/TESTING.md`
- `docs/REPORTS_SPEC.md`
- `src/app/[orgSlug]/[branchSlug]/sales/new/page.tsx`
- `src/features/sales/components/new-sale-form.tsx`
- `src/app/[orgSlug]/[branchSlug]/inventory/page.tsx`
- `src/app/[orgSlug]/[branchSlug]/cash/page.tsx`
- `src/app/[orgSlug]/[branchSlug]/reports/page.tsx`
- `src/app/[orgSlug]/[branchSlug]/settings/locales/page.tsx`
- `src/features/branches/components/branch-list.tsx`
- `package.json`
