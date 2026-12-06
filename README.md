# AURIX — Gemini-connected mobile web assistant (single-user beta)

AURIX is a mobile-first PWA with local browser shortcuts and an authenticated Cloudflare Worker connection to Google Gemini. This is a functional first integration, not a complete phone-control agent or business ERP.

## What this build does

- Sends general questions to Google Gemini through the Cloudflare Worker.
- Uses a server-side Gemini API key; the key is never included in the web page.
- Requires the user to enter the private AURIX bootstrap token to create an 8-hour signed session.
- Keeps the short-lived session token in page memory only; a page reload requires sign-in again.
- Supports short conversational context during the current page session.
- Supports local date/time answers, opening Google and launching a Google search.
- Supports browser speech input/output where the browser exposes the relevant Web Speech APIs.
- Keeps the PWA shell, icon paths, emergency-stop demo state, notes and project demo screens.

## What it does NOT do

- It does not read notifications, messages, contacts, Gmail, Calendar or Drive.
- It does not control arbitrary Android apps or device settings.
- It does not have reliable background “Hey AURIX” wake-word listening.
- It does not perform live web search or verify live gold prices from inside Gemini chat.
- It does not execute send/delete/pay/share/invoice/stock actions.
- It is not a secure password vault, multi-user authentication platform, production ERP, or GST accounting system.
- The emergency stop currently pauses the app's local command handler; it is not a remote kill switch for external integrations.

## Cloudflare Worker setup

This version deliberately uses the **existing Service Worker format** (`addEventListener`) so it can replace the current `aurix-api` Worker that successfully ran that format during setup. Cloudflare still supports this format, although it recommends Module Workers for new projects. In this format, Worker bindings are available as global names. A later migration to Module Worker syntax should be done deliberately, not mixed into this paste.

In Cloudflare Dashboard → Workers & Pages → `aurix-api` → Settings → Variables and Secrets:

1. Add `GEMINI_API_KEY` as a **Secret**. Create/rotate the key in Google AI Studio. Never paste it into chat or GitHub.
2. Add `AURIX_TOKEN` as a **Secret**. Generate a fresh random value of at least 32 bytes using a password manager or cryptographically secure generator. The old value was exposed during setup; do not reuse it.
3. Optional: add `GEMINI_MODEL` as a normal text variable with value `gemini-3.8-flash`. The Worker uses this default if the variable is absent.
4. Deploy the Worker after changing code or secrets.

The Worker exposes:

- `GET /health` — basic liveness.
- `GET /status` — reports whether the required secrets exist; never returns their values.
- `POST /auth/session` — accepts `{ "bootstrapToken": "..." }` over HTTPS and returns an 8-hour signed session token.
- `POST /v1/chat` — requires `Authorization: Bearer <session-token>` and accepts `{ "message": "...", "history": [] }`.

Only this GitHub Pages origin is allowed by CORS: `https://n22384936-netizen.github.io`. If you change the website domain, update `ALLOWED_ORIGINS` in `worker.js` and redeploy.

## Required Cloudflare protection before wider/public use

This is a single-owner beta bootstrap flow, not a finished multi-user identity system. Configure Cloudflare rate limiting/WAF rules for `/auth/session` and `/v1/chat`; set spending/quota alerts in Google AI Studio/Google Cloud; monitor Worker logs without logging secrets or private prompts; and rotate credentials immediately if exposed. The current Worker has input-size limits and signed expiring sessions, but no durable per-user database, revocation table, distributed rate limiter, audit database, OAuth login, or multi-device identity system.

Do not embed `AURIX_TOKEN` in `index.html`, GitHub, screenshots, or a public URL. Enter it only into the password field on the AURIX site. It is sent to the Worker over HTTPS and cleared from the input after session creation. The returned short-lived token remains in JavaScript memory until reload/expiry.

## GitHub Pages deployment

Upload the contents of the `Aurix-main` directory to the root of the existing repository. Preserve the `icons/` directory. Commit to the branch configured for GitHub Pages and wait for deployment. Open the site in Chrome and refresh after the service-worker update. If stale UI remains, clear the site's cached data and reopen.

## First test

1. Open `https://aurix-api.n22384936.workers.dev/health` and confirm JSON says `status: online`.
2. Open `https://aurix-api.n22384936.workers.dev/status` and confirm both `geminiConfigured` and `authenticationConfigured` are `true`.
3. Open `https://n22384936-netizen.github.io/Aurix/`.
4. In the Gemini connection panel, enter the new AURIX token and tap Connect Gemini.
5. Ask “Reply exactly: AURIX Gemini connection works.”
6. Confirm a Gemini reply appears. This is the actual end-to-end connection test.

If the status booleans are false, recheck Cloudflare Secret names exactly. If chat returns a Gemini API error, check Worker logs and Google API quota/model access. Never send secret values to support or chat.

## Security and product roadmap

For production, replace the shared bootstrap token with Google OAuth or a mature identity provider, use per-user/device sessions with revocation, add durable rate limiting and audit events, and move user data into a database with access controls and backups. Add Gmail/Calendar/Drive only through official OAuth scopes and server-side adapters. Build a native Android companion only for phone functions a PWA cannot perform, with explicit permissions and Android foreground-service restrictions. Build Sheetal Trading as a separate audited business module with validated item/customer data, challans, invoice drafts, stock ledger, OCR review, and accountant-verified tax calculations.
