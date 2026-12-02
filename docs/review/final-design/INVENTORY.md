# Marfen portfolio assets

Date: 2026-12-02  
Demo runtime: `ecc8c45100f5bc33fe3fc7793e92193155c43eff`  
Package version in runtime: `pos-despensa` 0.1.0  
Scenario: MFC-001, PASS 23/23 before capture  
Desktop: 1440×900 CSS px, DPR 2, exported 2880×1800  
Mobile: 390×844 CSS px, DPR 2, exported 780×1688

## Captures

Each capture is available as an original PNG and an optimized WebP in `capturas/`.

| File | View | Synthetic content |
| --- | --- | --- |
| `01-pos-venta-en-curso` | Desktop | Draft POS cart with synthetic products; checkout not submitted |
| `02-seleccion-y-cobro` | Desktop | Payment selection dialog opened from draft cart |
| `03-inventario-existencias` | Desktop | Current stock at Casa Central |
| `04-gestion-caja` | Desktop | Cash session and operational totals |
| `05-reporte-rentabilidad` | Desktop | Prepared report totals: net sales ARS 100,000; COGS ARS 60,000; gross profit ARS 40,000; expenses ARS 15,000; operating net profit ARS 25,000 |
| `06-gestion-sucursales` | Desktop | Two synthetic active branches: Casa Central and Sucursal Centro |
| `07-pos-mobile` | Mobile | Draft POS cart; horizontal overflow check passed at 390 px |

The mobile inventory draft was excluded after inspection showed it was not captured in a true mobile viewport. The verified mobile POS image is the sole mobile deliverable.

## Recommended homepage hero

Use `capturas/01-pos-venta-en-curso.webp` as the lead image: it immediately communicates the core point-of-sale workflow and shows a realistic, unsubmitted cart. Pair it with `05-reporte-rentabilidad.webp` as a secondary image if the page needs an operations/reporting proof point. Keep the report’s synthetic-data context clear; do not describe its figures as customer outcomes.

## Sources

- `MARFEN_ENGINEERING_OVERVIEW.md` contains the repository-backed technical summary.
- `source/capture-desktop.mjs` and `source/capture-pos-mobile.mjs` preserve the Playwright capture scripts. They require the isolated demo runtime and its local credentials file at the documented path in the agent environment.
- All PNG and WebP files decoded successfully. Desktop and mobile dimensions match the requested exports. WebP files total approximately 43% less storage than the PNG originals.
- All seven final captures were visually inspected. The mobile POS was captured at 390 px and has no horizontal overflow. A credential-pattern scan of the deliverable directory returned no matches.
- The report values and branch names are synthetic. No sale was submitted from the draft POS cart.

## Review status

Technical and visual checks are complete. No editorial record matching this `mgalvan.dev` portfolio batch was found, so this batch has not been registered as an approved content piece. Founder approval for external portfolio use remains unverified; do not publish or upload these assets until that approval is recorded. Nothing was published or sent externally.
