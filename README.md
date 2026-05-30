# LAND SR — Strategic Real Estate & Land Acquisition Platform

Enterprise land due-diligence & feasibility platform for Dallas–Fort Worth residential lots.
React + TypeScript + Vite + Tailwind CSS. Clean white enterprise theme (Crexi / CoStar / ArcGIS style).

## Run in StackBlitz
Import this folder (or upload the zip). StackBlitz auto-installs and runs `npm run dev`.

## Run locally
```bash
npm install
npm run dev
```

## What's inside
- **Bilingual (EN / ES)** — language toggle in every page header, persisted to localStorage.
- **Global print / PDF** — A4 print stylesheet, company letterhead + footer on every report, Print button on every page.
- **Company Branding** (Settings) — name, website, address, phone, primary & secondary logo (uploaded via the browser, stored as data URLs). Branding flows into printed reports & the executive memo.
- **Dashboard** — portfolio KPIs, recent projects, official links.
- **Map & GIS Center** — 13 toggleable layers, legend, transparency slider, distance & area tools, Street View link, dynamic site alerts.
- **Due Diligence Wizard** — 13 steps, each with a collapsible **Guidance & Resources** panel (what / why / sources / risk warnings / helpful links).
- **Pavement (PCI)** — rating guide (85–100 Excellent … 0–39 Failed), condition dropdowns, automatic recommendations.
- **Floodplain** — dedicated verification resource cards (FEMA Maps, FEMA Hazard, Dallas Floodplain Mgmt, TWDB).
- **Market Comps** — editable comp table; every field shows units (USD $, SF, Days, mi) + tooltips.
- **Underwriting Calculator** — market vs actual construction cost, cost variance, soft/financing assumptions, best/base/worst scenarios, and an A+/A/B/C/D **Deal Score**.
- **City Visit Tracker** — visit status, feasibility rating, GPS, photo/PDF/correspondence upload, auto-summary generation.
- **Final Decision Report** — executive investment memo (Executive Summary, Property Overview, GIS, Zoning, Floodplain, Utilities, Market, Construction, Financial, Risk, City Visit, Recommendation), Investment Grade, 3-tier recommendation (BUY / BUY WITH CONDITIONS / DO NOT BUY), Print / Generate PDF / Export Package.

## Persistence
Projects → `lddp.projects.v1`, company branding → `landsr.company.v1`, language → `landsr.lang` (all localStorage).

## Scoring
`calculateFeasibilityScore()` in `src/utils/calculations.ts` implements the deduction model, decision rules and deal grade.

## Seeded demo projects
- 6203 Kim Rock (R-5, clean → BUY WITH CONDITIONS on margin, Grade C)
- 4338 Marshall (100-yr floodplain, structure touches → DO NOT BUY)
- 1500 West 12th Street (PD 595 → HOLD / Needs City Visit)
