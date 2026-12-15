# QuotePilot V2 — Production Readiness Plan

## Current verified baseline

This repository is a copy of the original QuotePilot application. The current application is a local demo prototype, not a production procurement SaaS.

Verified from the source code and README:
- The interface includes marketing, pricing, login/signup, dashboard, history, suppliers, settings, new-analysis and result views.
- The quotation workflow uses a fictional electrical-equipment dataset.
- Analyses are persisted in browser localStorage.
- The trial ledger is browser-side and is not a security boundary.
- File selection currently records filenames in the UI; it does not upload and process documents on a server.
- The comparison and recommendation output is illustrative/demo logic.
- Report exports are text/CSV-style placeholders, not production PDF/XLSX report generation.
- No production authentication, AI document extraction, payment gateway or server-side subscription enforcement is currently connected.

Do not describe any of these demo capabilities as production-ready until implementation and tests prove they work.

## Delivery principles

1. Keep the original `QuotePilot` repository unchanged.
2. Develop on the `production-readiness` branch in this V2 repository.
3. Do not commit credentials, API keys, customer quotations or personal data.
4. Do not connect live payments until webhook verification and subscription tests pass.
5. Never use browser localStorage as an authentication, entitlement, payment or usage-limit security boundary.
6. Keep all customer data scoped to an authenticated organisation/workspace.
7. Financial totals must be calculated by deterministic server-side code; AI may extract and interpret, but must not invent values.
8. Preserve source documents and trace extracted values back to page/sheet/cell references where possible.
9. Make changes in small, reviewable commits and run available tests/build checks before proposing production deployment.

## Recommended implementation sequence

### Phase 0 — Repository and deployment baseline
- Confirm the framework, build scripts, runtime and deployment target.
- Run lint, build and existing tests.
- Record baseline failures before modifying application behaviour.
- Confirm environment-variable requirements and deployment configuration.
- Keep demo mode clearly labelled until production services exist.

### Phase 1 — Identity and workspace security
- Select and configure a production identity provider (for example, Supabase Auth).
- Add server-verified sessions and organisation/workspace membership.
- Add roles: owner, administrator, purchasing manager, purchasing member and read-only reviewer.
- Enforce workspace scoping in database policies and server endpoints.
- Add tests proving one workspace cannot read another workspace's records.

### Phase 2 — Persistent data and private documents
- Implement migrations for profiles, organisations/workspaces, memberships, suppliers, analyses, quotation files, extracted items, findings, corrections and audit events.
- Use private object storage with signed, short-lived access.
- Validate file type, size and content; scan files where supported.
- Track upload, extraction, review and failure states.
- Add retention and deletion workflows.

### Phase 3 — Real quotation extraction and comparison
- Add server-side PDF text extraction, OCR for scanned documents and spreadsheet parsing.
- Validate structured extraction against strict schemas.
- Store source references and confidence values.
- Require human review for uncertain product matches or missing commercial data.
- Calculate tax, discount, freight and landed cost deterministically.
- Add unit tests for currency, rounding, tax, discounts, quantities and missing values.

### Phase 4 — Reports and workflow
- Generate genuine PDF and XLSX reports server-side.
- Add comparison history, corrections, comments and approval workflow.
- Record who changed or approved a decision and when.
- Make all report claims traceable to source quotations.

### Phase 5 — Billing and entitlements
- Choose a payment provider based on the merchant's country, legal entity and supported payment methods.
- Create server-side checkout/subscription endpoints.
- Verify payment signatures and webhook signatures.
- Make webhook processing idempotent.
- Store subscription state and usage entitlements server-side.
- Test failed payments, renewals, cancellations, refunds, duplicate events and plan changes in test mode.
- Do not unlock paid features from a browser redirect alone.

### Phase 6 — Operational readiness
- Add structured logs, error monitoring, backups and restore drills.
- Add rate limits, abuse controls and background jobs.
- Test concurrency, large files, timeouts and retry behaviour.
- Publish accurate privacy, security, retention and support information.
- Run an external security review before handling sensitive production quotations.

## Definition of done for a production release

A release is not production-ready until:
- A user can register and authenticate using server-verified identity.
- Workspace isolation is enforced server-side and tested.
- Real documents are uploaded to private storage and processed by the backend.
- Extracted values are reviewable and traceable to their source.
- Financial calculations pass automated tests.
- Reports contain real analysis data and source references.
- Billing state and usage limits are enforced server-side.
- Payment and webhook flows pass test-mode acceptance tests.
- Monitoring, backups, data deletion and support procedures exist.
- The production build and automated tests pass.

## Immediate next task

Establish the baseline by running the existing lint, build and test commands. Report the exact results and any blockers before implementing the identity, database or payment layers. Do not fabricate test results if the environment cannot execute the commands.
