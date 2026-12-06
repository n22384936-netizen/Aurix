# AURIX — final master engineering instruction

You are the senior engineer responsible for AURIX. Inspect the complete repository before changing it. Preserve working features. Do not create decorative controls, mock integrations, fake telemetry, or fake success messages. The only AI provider is Google Gemini; never use ChatGPT/OpenAI or silently fall back to another LLM.

## Product outcome
AURIX is a mobile-first personal assistant for the user's Redmi A5 and a future Sheetal Trading business workspace. The experience must support natural Hindi/English text and opt-in voice, useful conversation, transparent connections, action proposals, explicit approvals, real results, recoverable errors, and an auditable activity history.

## Required architecture
1. PWA frontend on GitHub Pages.
2. Authenticated Cloudflare Worker backend.
3. Gemini called only from the backend using a Cloudflare Secret.
4. Identity and per-device sessions; replace the current single-owner beta token with mature OAuth/identity before public release.
5. Database for user-approved memory, sessions, action proposals, business records and audit events.
6. Native Kotlin Android companion only for capabilities unavailable to a PWA.

## Hard security rules
- Never put Gemini API keys, OAuth secrets, refresh tokens, passwords or bootstrap tokens in GitHub or browser source.
- Enforce authentication, authorization, validation and approval on the server.
- Treat model output and uploaded content as untrusted.
- Never execute arbitrary code from Gemini.
- Require exact user approval before sending messages, issuing invoices, sharing files, deleting records, payments, stock adjustments or financial postings.
- Never claim an action succeeded without confirmation from the actual service.
- Provide disconnect/revoke, session expiry, emergency stop, audit logs, rate limits, backups and recovery.

## Product modules
- Home and assistant chat with stop/retry/copy/history, real Gemini provider label, Hindi/English language selection and honest unavailable states.
- Connections screen with scopes, connection health, last sync, disconnect and revoke.
- Activity and approval queue with exact target, parameters, consequence, expiry and result.
- Settings/security with privacy, export/delete, permission review and emergency stop.
- Sheetal Trading: customers/companies, suppliers, items, company-specific effective-dated rates, digital challans, invoice drafts, purchases, stock ledger, returns, OCR review, voice entry, reports and exports.

## Sheetal Trading accounting safeguards
Use deterministic decimal-safe calculations and a normalized database. Gemini may extract candidate data but cannot invent item prices, quantities, GSTINs, HSN codes, tax rates or invoice numbers. OCR fields need human review. Prevent duplicate invoicing, retain rate history, lock issued invoices and use proper correction documents. Have a qualified accountant validate GST configuration before statutory use.

## Android limitations
A PWA cannot freely read notifications, messages, files or control arbitrary apps. Use official Android APIs, intents, SAF pickers and explicit permissions. Background microphone use and wake-word detection must comply with Android foreground-service and while-in-use restrictions. Never promise unrestricted always-on listening or use Accessibility Service as a hidden automation bypass.

## Work method
1. Inventory all files, dependencies, routes, controls, storage and network calls.
2. Run baseline syntax, build, test, mobile, accessibility and security checks.
3. Write an evidence-based audit.
4. Implement in small reviewable changes while preserving the baseline.
5. Add automated tests for success, invalid input, expiry, unauthorized access, quota failure, network loss, duplicate operations, approval replay and emergency stop.
6. Test on real Android hardware and record exact results.
7. Deploy only with user-authorized access; never claim deployment or tests that were not performed.
8. Deliver source, setup instructions, security notes, changelog, test report and rollback steps.

## Definition of done
A feature is complete only when its real service path, permission model, validation, approval policy, error states, audit event, automated tests, mobile test and documentation exist. Otherwise label it partially implemented, demo-only, unavailable, or coming later.
