# India Post — Accessibility Baseline & Repository Architecture Audit

This repository is a submission-ready project skeleton and audit package for the RabTech Academy task **“Accessibility Baseline & Repository Architecture Audit.”**

## Audited public service

**India Post — Department of Posts, Government of India**  
https://www.indiapost.gov.in/

The audit focuses on the public-facing homepage, Track & Trace flow, Locate Post Office flow, Contact Us content, and the site's broader service/portal architecture.

## Deliverables included

- Accessibility audit report
- Completed audit worksheet
- Five prioritized findings with WCAG mapping
- Evidence captures/reconstructions
- Architecture assessment and target architecture
- Monorepo-style client/server/docs/tests skeleton
- Local setup instructions
- First vertical feature slice specification
- Reproducible Lighthouse/PageSpeed script
- Basic repository architecture test

## Important audit note

The public pages were reviewed using their current indexed page representation and publicly available supporting material. This environment did **not** execute a real Chrome/Lighthouse browser session against the live India Post site, so this package deliberately does **not fabricate Lighthouse numeric scores**.

The repository contains `scripts/run-pagespeed.js` so a real Lighthouse Accessibility run can be captured locally in PageSpeed Insights and added to the report before submission.

## Quick start

```bash
npm install
npm run dev
```

The client is a lightweight accessible prototype of the first vertical slice: **Track a consignment**. The server exposes a small health endpoint and a mock tracking endpoint.

## Lighthouse evidence

A real Chrome DevTools Lighthouse audit was captured for the India Post homepage: **Accessibility 93/100**. The captured report flags **“Links do not have a discernible name”**. See `docs/lighthouse/lighthouse-accessibility-score-93.jpg`.

For reproducibility, the repository also includes a PageSpeed runner. If the public API is rate-limited, use Chrome DevTools Lighthouse as the evidence source.

After the repository is submitted locally, run:

```bash
npm run lighthouse
```

This calls Google's PageSpeed Insights API and writes a JSON result under `docs/lighthouse/`. If the API is unavailable, use Chrome DevTools → Lighthouse → Accessibility and save the report/screenshot into `docs/lighthouse/`.

## Architecture

```text
.
├── client/        # browser UI and accessibility-first components
├── server/        # API boundary and service adapters
├── docs/          # audit, evidence, architecture and Lighthouse output
├── tests/         # architecture/repository checks
├── scripts/       # reproducible audit helpers
└── package.json   # npm workspace root
```
