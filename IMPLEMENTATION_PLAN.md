# AURIX implementation plan

## Current release: connected Gemini chat beta
- PWA shell and basic local shortcuts.
- Cloudflare Module Worker with health/status endpoints.
- Gemini Developer API `generateContent` call from the Worker only.
- Single-owner bootstrap-token sign-in and expiring signed session.
- In-page chat context, no persistent server-side conversation memory.

## Phase 2 — identity and reliability
- Replace shared bootstrap token with Google OAuth or a mature identity provider.
- Per-user and per-device session records, revocation, login throttling and durable rate limiting.
- Cloudflare D1/KV or another database for accounts, session state, audit records and preferences.
- Request IDs, safe error mapping, retries with backoff, timeout/cancellation and monitoring.
- CSP, dependency policy, security headers and automated security checks.

## Phase 3 — actual tools
- Tool registry with typed schemas and server-side allowlists.
- Read-only connectors first; explicit scopes and disconnect controls.
- Separate proposal/approval/execution pipeline. Never execute model-produced arbitrary code.
- Gmail drafts, Calendar events and Drive operations only after official OAuth and approval tests.
- Activity log with outcome reconciliation.

## Phase 4 — Android companion
- Kotlin Android app for Android-only integrations, app links/intents, file picker, camera scan and optional notification access.
- Request permissions at point of use and explain the scope.
- Tap-to-talk first. Background microphone/wake word only if Android rules and battery/privacy tests allow it.

## Phase 5 — Sheetal Trading workspace
- Database schema and migration plan for parties, suppliers, items, company-specific rates, challans, invoices, stock, purchase bills, attachments and audit events.
- Challan PDF and controlled challan-to-invoice draft workflow.
- Decimal-safe calculations; GST rules reviewed by accountant before statutory use.
- OCR/voice extraction with field confidence and human approval.
- Stock movement ledger, rate history, imports, exports, reports and tested backups.

## Release gates
- Automated tests for worker auth, expiry, CORS, body limits, Gemini failures and Hindi/English prompts.
- Frontend mobile, accessibility and PWA cache tests.
- Real Redmi A5 test for microphone, speech output, network loss, reload and service-worker update.
- Secrets scan and Cloudflare rate-limit verification.
- Backup/restore and audit tests before business data is used.
