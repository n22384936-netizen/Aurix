# AURIX — Ruthless Product Upgrade & Engineering Specification
**Document type:** Product requirements, architecture, implementation plan, security standard, and acceptance-test checklist  
**Purpose:** Give an AI coding agent or developer one authoritative specification for upgrading the existing AURIX project.  
**Product direction:** A personal AI operating assistant powered by Google Gemini, with a dedicated Sheetal Trading workspace.  
**Important:** This document describes what must be inspected, built, and verified. It does not claim that any feature is already implemented.

---

# 0. Ruthless truth: what AURIX must become

AURIX must not pretend to be JARVIS while merely displaying buttons that do nothing. It must not label mock data as live data, claim an action succeeded when it failed, or show integrations as connected when they are only ideas.

The product succeeds only when a user can:
1. Ask for something naturally by typing or speaking.
2. See what AURIX understood and what it proposes to do.
3. Review and approve actions that have consequences.
4. See the real result from the connected service or device.
5. Understand failures and recover safely.
6. Audit what happened and revoke access.

**Non-negotiable AI provider rule:** Google Gemini is AURIX's AI provider. Do not use ChatGPT, OpenAI APIs, or another LLM as a fallback provider. If Gemini is unavailable, show a clear unavailable state; do not silently switch providers.

**Non-negotiable honesty rule:** Every feature must be labelled as one of: `Working`, `Needs permission`, `Not connected`, `Unavailable on this device`, `Demo only`, or `Coming later`. Never fake a successful action.

---

# 1. First task: audit the existing project before changing it

Do not immediately redesign or rewrite everything. Inspect the actual repository and record the current state.

## 1.1 Repository inventory
- Identify framework, language, package manager, build system, deployment target, and entry points.
- List every source file, route, page, component, hook, service, API endpoint, asset, configuration file, and dependency.
- Inspect `package.json` scripts and dependency versions.
- Inspect README, license, environment examples, GitHub Actions, Pages configuration, service worker, manifest, icons, and routing.
- Identify existing features, incomplete features, dead code, duplicated code, TODOs, mock data, placeholder buttons, fake integrations, and unused dependencies.
- Identify all browser storage usage and all locations where secrets or personal data could be exposed.
- Map every UI control to its actual handler and resulting side effect.
- Produce a feature matrix: implemented, partly implemented, mocked, missing, broken, or not testable.
- Do not remove a working feature merely because it is inconvenient to preserve.

## 1.2 Baseline checks
Run and record:
- Clean dependency install using the project's lockfile.
- Lint and formatting checks, if configured.
- Type checking, if applicable.
- Unit tests.
- Production build.
- Browser console inspection.
- Network request inspection.
- Accessibility checks.
- Mobile viewport checks.
- Link and route checks.
- Git diff review.

Record the exact command, result, warnings, and failures. Do not claim a test passed unless it was actually run.

## 1.3 Preserve and recover
- Create a clean branch before major changes.
- Keep a recoverable baseline commit.
- Avoid destructive migrations.
- Add backups/export before changing user data structures.
- Document any breaking change and migration path.

**Deliverable:** `AUDIT_REPORT.md` with evidence, screenshots where useful, known limitations, and prioritized defects.

---

# 2. Product principles and experience

## 2.1 Core experience
AURIX should feel like a capable, calm, modern assistant—not a cluttered sci-fi game dashboard.

Design principles:
- Mobile-first, fast, readable, and accessible.
- Futuristic visual identity used with restraint.
- Strong hierarchy; one obvious primary action per screen.
- Clear system status and connection status.
- Consistent navigation and predictable back behavior.
- Useful empty states and helpful error recovery.
- No decorative control that appears functional but does nothing.
- Avoid excessive neon, animations, tiny text, glowing borders, and visual noise.
- Support dark and light themes; default to a polished dark theme if consistent with the current brand.
- Respect reduced-motion settings.

## 2.2 Main navigation
Use a simple structure, adapted to the existing project:
1. **Home** — assistant conversation, microphone, quick actions, current task.
2. **Assistant** — full chat, history, attachments where supported, task plans.
3. **Workflows** — saved routines and automations.
4. **Business** — Sheetal Trading workspace.
5. **Connections** — services, permissions, connection health.
6. **Activity** — action history, approvals, failures, audit trail.
7. **Settings & Security** — profile, voice, privacy, data export, permissions, emergency stop.

Do not force every page into the top-level navigation on a small phone. Use a compact bottom navigation or a well-designed menu.

## 2.3 Home screen requirements
Show:
- AURIX identity and real system status.
- One clear text input and one microphone control.
- Conversation entry point.
- Pending approvals count, if any.
- Today's tasks/reminders only if actually available.
- Connection warnings only when relevant.
- Quick actions that work.
- Recent activity with real timestamps and outcomes.

Do not display invented battery, network, location, calendar, or “AI thinking” telemetry.

## 2.4 Conversation experience
- Streaming response display where supported.
- Clear user/assistant message separation.
- Stop generation control.
- Retry after network errors.
- Copy response.
- Edit/resend user prompt.
- Conversation history and delete/export controls.
- Show when a response is generated by Gemini.
- Show when the answer may be incomplete because a connector is unavailable.
- Do not fabricate citations or claim to have searched a service when no search occurred.
- Support Hindi and English; preserve the language used by the user where practical.
- Handle spelling errors and informal voice phrasing.

## 2.5 Visual quality
- Establish design tokens for spacing, typography, colors, radius, elevation, focus, and motion.
- Use a consistent icon library; do not mix arbitrary icon styles.
- Ensure contrast meets WCAG 2.2 AA where practical.
- All buttons need visible labels or accessible names.
- Touch targets should be at least 44 × 44 CSS pixels where possible.
- Prevent horizontal overflow at narrow widths.
- Support 320px-wide screens and common Android viewport sizes.
- Keep animations short and purposeful; avoid continuous battery-draining effects.
- Test keyboard navigation and screen-reader labels.

---

# 3. Gemini intelligence — the actual AI core

## 3.1 Secure architecture
The browser must never contain a production Gemini API key.

Recommended architecture:
`AURIX PWA / Web UI → authenticated backend → Gemini API`

Backend responsibilities:
- Authenticate the user.
- Authorize the requested operation.
- Validate and limit input.
- Call Gemini using a server-side secret.
- Validate model output against a strict schema.
- Decide whether a tool/action is allowed.
- Require approval where needed.
- Execute only through explicit, authorized service adapters.
- Record an audit event.
- Return a truthful result.

Use a serverless function or backend service compatible with the chosen hosting provider. GitHub Pages is static hosting and cannot safely hold server secrets or run a private backend by itself. Keep the frontend deployable on Pages if desired, but host the secure API separately.

## 3.2 Gemini implementation
- Use the current supported Google GenAI SDK and documented API.
- Pin compatible dependency versions and update deliberately.
- Configure model choice centrally, not scattered through components.
- Keep model names configurable on the server.
- Add request timeout, retry with bounded backoff, rate limiting, and cancellation.
- Handle quota exhaustion, invalid key, blocked content, malformed response, network loss, and service outage.
- Validate structured outputs with a schema before using them.
- Treat model output as untrusted input.
- Never execute arbitrary code returned by the model.
- Never let model text bypass permission checks.
- Do not include private keys, tokens, or unnecessary personal data in prompts or logs.

## 3.3 Assistant context and memory
Separate:
- Conversation history.
- User-approved preferences.
- Saved facts.
- Task state.
- Business records.
- Temporary session context.

Requirements:
- Show what is remembered and why.
- Allow the user to inspect, edit, export, and delete saved AURIX data.
- Ask before saving sensitive or long-lived personal details.
- Never infer a sensitive personal attribute and store it.
- Provide per-conversation memory controls.
- Do not confuse a model's context window with persistent memory.
- Avoid storing full conversations indefinitely by default.
- Set retention limits and explain them plainly.

## 3.4 Planning and tool use
Gemini may propose a plan, but a separate deterministic policy engine must authorize actions.

Each proposed action should have:
- Action name.
- Target service or device.
- Exact parameters.
- Consequence level.
- Required permission.
- Whether user approval is required.
- Expiry time for approval.
- Expected result.

If parameters are unclear, ask one concise clarification. Never guess the recipient, amount, date, file, or target of a destructive action.

## 3.5 No fake intelligence
- No hard-coded pretend answers labelled as Gemini.
- No fake “online research” indicator.
- No invented live system status.
- No simulated tool execution in production mode.
- Clearly separate demo mode from connected mode.
- If Gemini cannot be reached, say so.

---

# 4. Voice, speech, and hands-free operation

## 4.1 Minimum viable voice
- Microphone permission request only when user activates voice.
- Visible recording indicator.
- Start, pause, stop, and cancel controls.
- Speech-to-text with editable transcript before consequential actions.
- Text-to-speech playback with stop/pause.
- Do not record continuously by default.
- Do not store raw audio unless the user explicitly opts in.
- Explain browser/device support limitations.
- Gracefully fall back to typing.

## 4.2 Language and speech quality
- Hindi and English support.
- Handle mixed Hindi-English speech.
- Allow user to select spoken response language.
- Handle accents, background noise, silence, and transcription uncertainty.
- Read back critical fields (recipient, date, quantity, amount) before approval.
- Provide a transcript and confidence/uncertainty cue when available.

## 4.3 Wake word
Do not promise an always-listening wake word in a normal browser/PWA. Browser background execution and microphone access are restricted. Treat wake-word detection as a later Android-native feature requiring explicit microphone permission, foreground-service design where applicable, battery testing, and clear privacy controls.

---

# 5. Real integrations and Android limits

## 5.1 Connection framework
Each integration must show:
- Not connected / Connecting / Connected / Needs attention / Disconnected.
- What data it can access.
- What actions it can perform.
- Permission scopes.
- Last successful sync.
- Disconnect and revoke instructions.
- Error details and reconnect flow.

Use official APIs and OAuth where available. Never ask users to paste account passwords into AURIX.

## 5.2 Prioritize integrations
Suggested order:
1. Google Calendar — read events and create events after approval.
2. Gmail — search and summarize; draft first; sending requires explicit approval.
3. Google Drive — search and read authorized files; sharing/deletion require approval.
4. Android share sheet — receive or share content through supported system interfaces.
5. Notifications — only through a legitimate, user-granted Android companion capability.
6. WhatsApp — only official, supported sharing/business APIs or Android share intents; do not promise unrestricted reading or control of personal chats.
7. Other services only after their official API, permissions, and legal terms are reviewed.

## 5.3 Android reality check
A website/PWA cannot freely:
- Read every notification.
- Read or send arbitrary messages in every app.
- Control all device settings.
- Run unrestricted in the background.
- Access all files.
- Bypass Android permission prompts.

For deeper Android integration, create a separate native Android companion only where justified. Use Android's documented permission model, foreground-service rules, notification listener access where appropriate, and Play policy requirements. Explain exactly what each permission enables. Never use accessibility services as a shortcut for broad, undisclosed control.

## 5.4 Browser/PWA quality
- Valid web app manifest.
- Correct app name, icons, theme color, and start URL.
- Service worker with safe cache strategy.
- Offline fallback that does not pretend AI is available offline.
- Update notification when a new version is ready.
- Install guidance appropriate to Chrome/Android.
- No stale-cache deployment traps.
- Test install, launch, update, offline, and recovery.
- HTTPS everywhere.

---

# 6. Sheetal Trading business workspace

This is a major differentiator. Build it as a proper business module, not a decorative dashboard.

## 6.1 Data foundation
Create normalized entities:
- Companies/customers.
- Suppliers.
- Items/products.
- Units of measure.
- Company-specific item rates.
- Stock locations.
- Purchase orders.
- Sales orders.
- Challans/delivery notes.
- Tax invoices.
- Purchase bills.
- Receipts/payments.
- Returns/adjustments.
- Attachments/product images.
- Audit events.

Every record needs a stable ID, created/updated timestamps, creator, and status. Use soft-delete or reversible archive where appropriate; retain legally required financial records.

## 6.2 Challan workflow
- Create challan with customer, date, item, quantity, unit, remarks, and delivery details.
- Support multiple line items.
- Select customer-specific rates only where appropriate.
- Attach product images or document photos.
- Generate printable/shareable PDF.
- Unique challan number with configurable series.
- Track Draft → Approved → Issued → Partially returned/Completed/Cancelled.
- Do not silently edit an issued challan; record amendments.
- Search by challan number, customer, date, and item.

## 6.3 Tax invoice workflow
- Convert eligible challans into invoice drafts.
- Prevent accidental duplicate invoicing.
- Validate quantities already invoiced.
- Support partial invoicing if the business rules require it.
- Configure company GSTIN, customer GSTIN, HSN/SAC, tax rates, place of supply, invoice series, and applicable tax fields.
- Calculate taxable value and taxes using decimal-safe arithmetic.
- Handle CGST/SGST or IGST only according to verified transaction rules.
- Round according to configured accounting rules.
- Provide preview before issue.
- Lock issued invoices and use credit/debit note workflows for corrections as appropriate.
- Export PDF and data.
- Have a qualified accountant verify GST logic before production use.

## 6.4 Purchase, sales, and stock
- Purchase entry and supplier bill reference.
- Sales and challan movement.
- Stock in/out ledger.
- Returns, damage, adjustment, and opening stock.
- Low-stock and reorder thresholds.
- Stock valuation method configurable and reviewed by accountant.
- Prevent negative stock unless explicitly allowed by policy.
- Show stock movement history.
- Reconcile physical stock with system stock.
- Never silently overwrite stock balances.

## 6.5 Item master and pricing
- Item code/SKU, name, description, category, unit, HSN, tax category, barcode, images.
- Supplier and purchase history.
- Customer-specific sale rates.
- Effective dates for rate changes.
- Rate history; never erase previous rates.
- Margin/profit calculations with clear cost basis.
- Bulk import/export with preview, validation, duplicate detection, and rollback.
- Avoid applying arbitrary percentage increases automatically without a user-approved rule.

## 6.6 OCR and voice entry
- OCR should extract candidate fields from bills/challans, not silently post them.
- Show source image beside extracted values.
- Highlight low-confidence fields.
- Require human review for supplier, invoice number, date, tax, quantity, and amount.
- Detect duplicates.
- Voice challan should read back customer, items, quantities, and date before saving.
- Preserve original uploaded document for audit.

## 6.7 Reports
- Daily/weekly/monthly sales and purchases.
- Customer-wise sales.
- Item-wise movement.
- Pending challans and uninvoiced challans.
- Stock on hand and low stock.
- Supplier purchase history.
- Rate change history.
- Receivables/payables if supported by reliable records.
- Export to CSV/XLSX/PDF.
- Every report must disclose filters and date range.
- Totals must reconcile to underlying records.

## 6.8 Business data protection
- Role-based access: owner, manager, staff, read-only.
- Separate user accounts; no shared password.
- Approval for invoice issue, deletion, stock adjustment, and financial changes.
- Daily encrypted backups and tested restore process.
- Export and migration capability.
- Audit log for edits and approvals.
- No financial records in browser local storage as the only database.
- Use a proper database with access controls and server-side validation.

---

# 7. Security, privacy, and trust

## 7.1 Secrets
- Gemini API key and OAuth client secrets belong in server-side environment secrets/secret manager.
- Never commit `.env`, tokens, private keys, or service credentials.
- Add `.env.example` containing names only, never real values.
- Scan git history for leaked credentials; rotate any exposed key.
- Restrict CORS to expected origins.
- Apply server-side authorization on every private endpoint.

## 7.2 Authentication
- Use a mature authentication provider or secure, reviewed implementation.
- Secure session cookies where applicable.
- CSRF protection where applicable.
- Rate-limit login and sensitive endpoints.
- Session expiry and revocation.
- Avoid storing long-lived tokens in localStorage.
- Do not invent a custom cryptography scheme.

## 7.3 Authorization and approvals
Classify actions:

**Low risk:** local draft, search, summarize, calculate.  
**Medium risk:** create calendar draft, create business draft, modify noncritical preferences.  
**High risk:** send email/message, issue invoice, share file, change financial records, alter stock.  
**Critical:** delete records, make payment, expose sensitive data, revoke major access.

Rules:
- Low-risk actions may proceed within granted permissions.
- Medium-risk actions should show a review step where appropriate.
- High-risk and critical actions require explicit, specific approval.
- Approval must display exact target and parameters.
- Approval expires and cannot be reused for a different action.
- Never interpret a vague “yes” as approval for an unspecified action.
- No silent send, delete, payment, sharing, or financial posting.

## 7.4 Audit trail
Record:
- User and session identifier.
- Action requested.
- Proposed parameters.
- Approval decision and timestamp.
- Service/device used.
- Result, error code, and timestamp.
- Correlation/request ID.

Do not log passwords, API keys, access tokens, full sensitive document contents, or unnecessary private data.

## 7.5 Emergency stop
- Stop future queued actions immediately.
- Cancel cancellable in-flight tasks.
- Do not claim already completed external actions have been reversed.
- Show what was stopped and what could not be cancelled.
- Require deliberate user action to resume.

## 7.6 Privacy controls
- Clear privacy explanation.
- Data export.
- Delete conversations and saved preferences.
- Disconnect services and revoke tokens.
- Configurable retention.
- Explain whether data is sent to Gemini and which data is included.
- Minimize personal data sent to the model.
- Do not use private business/customer data for unrelated model training.

---

# 8. Reliability, performance, and maintainability

## 8.1 Reliability
- Loading, empty, success, partial-success, offline, permission-denied, and error states for every workflow.
- Idempotency keys for actions that could otherwise duplicate.
- Safe retry rules.
- Network timeout and cancellation.
- Queue state persisted server-side when a task must survive browser closure.
- Reconciliation for uncertain external outcomes.
- Never retry a payment/send/issue operation blindly.
- Error messages should explain what happened and the next safe step.

## 8.2 Performance
Set and measure targets on a representative mid-range Android phone:
- Initial interactive view should feel fast on a normal mobile connection.
- Avoid large unnecessary libraries and assets.
- Lazy-load nonessential screens.
- Compress images and use responsive sizes.
- Avoid repeated API calls and excessive polling.
- Keep animation and rendering battery-conscious.
- Track bundle size and performance regressions.
- Use real measurements; do not claim a score without a test report.

## 8.3 Code quality
- Use strict typing if the stack supports it.
- Separate UI, domain logic, API clients, persistence, and permission policy.
- Avoid giant components and duplicated business rules.
- Validate all input on client and server.
- Use decimal-safe money calculations.
- Add schema migrations.
- Keep dependencies maintained and minimal.
- Add meaningful tests for critical calculations and permissions.
- Document architecture and local development.

---

# 9. Mandatory test plan

Tests must be run, not merely written. Attach logs or reports.

## 9.1 Functional tests
- Every navigation link opens the correct screen.
- Every button performs the action shown by its label.
- Forms validate required fields and invalid values.
- Reload does not corrupt or unexpectedly lose saved data.
- Back navigation works.
- Search, filters, sort, pagination, and export work.
- No placeholder action is presented as functional.

## 9.2 Gemini tests
- Valid prompt.
- Empty prompt.
- Very long prompt.
- Hindi, English, mixed-language prompt.
- Malformed model output.
- Gemini timeout.
- Invalid API key.
- Quota exceeded.
- Network disconnected.
- Prompt injection in user-provided documents.
- Model asks for unauthorized action.
- Model proposes dangerous or ambiguous action.
- Provider remains Gemini only; no hidden fallback.

## 9.3 Approval and security tests
- No approval: high-risk action is blocked.
- Approval for wrong target: blocked.
- Expired approval: blocked.
- Replayed approval: blocked.
- User without role: blocked.
- Disconnected integration: action blocked.
- Emergency stop: pending queue halted.
- Secrets absent from built frontend bundle and git history.
- Unauthorized API request: rejected.
- XSS, CSRF, injection, and insecure direct object reference checks appropriate to the stack.
- Audit log records both success and failure without leaking secrets.

## 9.4 Business tests
- Challan with one item and multiple items.
- Zero, negative, fractional, and very large quantities.
- Duplicate challan number.
- Duplicate invoice prevention.
- Partial invoice and return.
- Customer-specific rate selection.
- Rate effective-date boundary.
- Tax calculation and rounding.
- CGST/SGST versus IGST conditions verified by accountant.
- Stock in/out/return/damage.
- Concurrent stock updates.
- CSV/XLSX import with invalid rows and duplicates.
- OCR low-confidence review.
- Restore backup and reconcile records.

## 9.5 Mobile and accessibility tests
- 320px, 360px, 390px, and tablet layouts.
- Android Chrome current supported version.
- Portrait and landscape.
- Keyboard open does not hide submit controls.
- Permission denied and permission revoked.
- Slow network and offline.
- Screen reader labels.
- Keyboard focus and visible focus.
- Reduced motion.
- Color contrast.
- No horizontal scrolling caused by layout defects.

## 9.6 PWA tests
- Install prompt/installation path where supported.
- Correct app icon and launch name.
- Offline shell.
- No false claim of offline AI.
- Service-worker update.
- Cache invalidation after deployment.
- Recovery from failed update.
- HTTPS and correct manifest paths.

## 9.7 Release gates
Do not call AURIX production-ready until:
- Production build passes.
- Critical flows pass automated tests.
- No known critical/high security defect remains.
- Gemini calls are server-side.
- Approval policy is enforced server-side.
- Secrets scan is clean.
- Backup and restore have been tested for business data.
- Mobile smoke tests pass on a real Android device.
- All unavailable features are clearly labelled.
- Release notes and rollback plan exist.

---

# 10. Prioritized delivery plan

## Phase 1 — Stabilize the foundation
- Audit existing source and baseline.
- Fix build, routing, layout, accessibility, and dead controls.
- Remove misleading demo states.
- Establish tests and CI.
- Deliver audit report.

## Phase 2 — Real Gemini assistant
- Add secure backend.
- Connect Gemini.
- Add streaming chat, error handling, context, and memory controls.
- Add server-side policy engine and activity log.
- Verify no client-side secret exposure.

## Phase 3 — Voice
- Add opt-in speech input and output.
- Add Hindi/English support.
- Add transcript review and read-back for critical fields.
- Test on Android.

## Phase 4 — Integrations
- Build OAuth connection framework.
- Add Calendar, Gmail, and Drive in that order.
- Implement least-privilege scopes.
- Draft-first and approval-first behavior.
- Add disconnect/revoke and connection health.

## Phase 5 — Sheetal Trading
- Design data model and migration.
- Build item/customer masters.
- Build challan workflow.
- Build invoice draft and accountant-verified tax logic.
- Build stock and purchase records.
- Add OCR, reports, exports, and backup/restore.

## Phase 6 — Native Android companion (only if needed)
- Define exact Android features that the PWA cannot provide.
- Build native companion with transparent permissions.
- Do not promise unrestricted app control.
- Test battery, privacy, lifecycle, and Play policy compliance.

## Phase 7 — Hardening and release
- Full regression, security, performance, accessibility, and device tests.
- Fix all critical/high defects.
- Verify production deployment.
- Confirm live URLs, backend health, and rollback.
- Publish a truthful release report.

---

# 11. Definition of done for every feature

A feature is not complete merely because its screen exists.

For each feature, require:
1. User story and acceptance criteria.
2. UI states: loading, empty, success, failure, offline, permission denied.
3. Real backend/service implementation where required.
4. Server-side validation and authorization.
5. Approval flow for consequential actions.
6. Unit and integration tests.
7. Mobile test.
8. Accessibility check.
9. Logging without sensitive data.
10. Documentation and known limitations.

If any of these are missing, mark the feature `Partially implemented` or `Demo only`.

---

# 12. Required deliverables from the developer or coding agent

The completed upgrade must include:
- `AUDIT_REPORT.md` — evidence-based existing-project audit.
- `IMPLEMENTATION_PLAN.md` — chosen architecture and staged plan.
- `SECURITY.md` — threat model, secrets, permissions, approvals, data handling.
- `TEST_REPORT.md` — commands run, results, failures, device/browser coverage.
- `CHANGELOG.md` — exact changes made.
- `.env.example` — variable names only, no secrets.
- Updated README — setup, deployment, integrations, limitations, recovery.
- Database schema and migrations, if a backend/database is added.
- Automated tests and CI workflow.
- Working application source.
- Deployment instructions and rollback steps.

The final report must clearly distinguish:
- Implemented and tested.
- Implemented but not tested.
- Partially implemented.
- Not implemented.
- Blocked by credentials, permissions, external service, or device limitation.

---

# 13. Copy-paste master instruction for the coding agent

You are the senior engineer responsible for upgrading the existing AURIX repository. Read this entire specification and inspect the actual repository before making changes. Do not ask the user to repeat requirements already stated here. Do not replace the project with a superficial mockup. Preserve working features and make incremental, reviewable changes.

The AI provider must be Google Gemini only. Never use ChatGPT/OpenAI or silently fall back to another model. Keep all production secrets server-side. The frontend may be hosted on GitHub Pages, but any private Gemini calls and privileged operations must use a secure backend. Enforce authorization and approval rules on the server, not only in the UI.

Start by inventorying the repository and running baseline checks. Write `AUDIT_REPORT.md` with evidence. Then implement the highest-priority defects and features in phases. Every visible control must work or be clearly labelled unavailable/demo. Never fabricate live status, integration connections, action results, test results, or deployment success.

Build a polished, mobile-first, accessible assistant experience; real Gemini chat; opt-in Hindi/English voice; transparent connection and permission management; approval queue; audit history; emergency stop; and a practical Sheetal Trading workspace for customers, items, company-specific rates, challans, invoice drafts, stock, OCR review, and reports. Treat GST/accounting rules as configurable and require qualified review before production.

Do not promise unrestricted Android control from a PWA. Use official APIs and a separately permissioned native Android companion only where required. No silent sending, deletion, payments, sharing, invoice issue, or financial posting.

Write and run meaningful unit, integration, security, accessibility, and mobile tests. Fix failures and rerun. Verify production build and deployment only if credentials and access are actually available. Provide all deliverables listed in this specification and a final evidence-based report. If blocked, state the exact blocker and what remains unfinished. Never claim completion without proof.

**First action:** inspect the real repository and produce the audit report. Do not begin by drawing a new dashboard.
