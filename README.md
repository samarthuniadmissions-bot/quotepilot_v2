# QuotePilot V2

QuotePilot V2 is the next development copy of the QuotePilot supplier quotation comparison prototype.

> **Current status: prototype / local demo.** The application is not yet a production procurement SaaS. Do not use it for live purchasing decisions or upload confidential supplier documents until production authentication, private storage, server-side extraction, access controls and operational safeguards have been implemented and tested.

## What is included in this repository

This repository is copied from the original `samarthuniadmissions-bot/QuotePilot` project. The original repository is preserved separately.

The current UI includes marketing, pricing, login/signup, dashboard, history, suppliers, settings, new-analysis workflow and results routes. It uses a fictional electrical-equipment dataset and browser-local demo persistence. File selection and report exports are prototype interactions, not production document processing or PDF/XLSX generation.

## Run locally

```bash
npm install
npm run dev
```

Use Node.js `>=22.13.0`.

## Production-readiness plan

See [V2_PRODUCTION_READINESS_PLAN.md](./V2_PRODUCTION_READINESS_PLAN.md) for the verified baseline, implementation phases, security principles and release acceptance criteria.

## Working V2 CSV comparison

The new-analysis workflow now supports a deterministic local CSV comparison. Upload a CSV (maximum 5 MB) with these required columns:

```csv
supplier,item,quantity,unit_price,tax_percent,freight
Supplier A,Control panel,2,42000,18,2500
Supplier B,Control panel,2,39500,18,3200
```

- Required: `supplier`, `item`, `quantity`, `unit_price`
- Optional: `tax_percent`, `freight`
- Tax is applied to quantity × unit price; freight is added per row.
- Results rank suppliers by the sum of their uploaded rows and flag item names missing from a supplier's submission.
- The source file is read locally in the browser and is not uploaded to a server.
- Export produces a comparison CSV.

This is a transparent first working comparison engine, not PDF/XLSX extraction, AI interpretation, product-specification matching or a complete landed-cost procurement decision. Verify that items and quantities are genuinely comparable.

Run focused tests with:

```bash
node --test tests/quotation-csv.test.mjs
```

## Critical limitations

- Authentication is not connected to a production identity provider.
- The browser-side trial ledger is not an entitlement or security boundary.
- Uploaded filenames are shown in the UI, but files are not processed by a production backend.
- Comparison values and recommendations are illustrative demo logic.
- Analysis persistence uses browser localStorage.
- PDF and Excel exports are placeholders.
- No production AI extraction, payment gateway, webhook handling or server-side subscription enforcement is connected.

Do not describe these features as production-ready until implemented and verified.

## Development principles

- Keep the original repository unchanged.
- Work on the `production-readiness` branch in this V2 repository.
- Never commit API keys, payment secrets or customer documents.
- Enforce workspace access on the server and in database policies.
- Use deterministic backend calculations for financial totals.
- Require human review for uncertain extraction or product matching.
- Test payment flows in gateway test mode before any live activation.
