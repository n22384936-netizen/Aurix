# AURIX final beta setup — Redmi A5 + Cloudflare + GitHub Pages

## Before you start
- Keep the Gemini API key and AURIX token private.
- Rotate both credentials if they were pasted into a chat, screenshot, public code or ordinary Cloudflare Variable.
- Add both as Cloudflare **Secrets**, not normal Variables.
- This package uses the same Cloudflare Service Worker format as the current `aurix-api` script. Cloudflare supports it, but recommends Module Workers for new projects.

## 1. Cloudflare Worker
1. Open Cloudflare Dashboard → Workers & Pages → `aurix-api` → Edit code.
2. Select all existing code and replace it with the complete `worker.js` from this package.
3. Save and Deploy.
4. Open Settings → Variables and Secrets.
5. Confirm Secret `GEMINI_API_KEY` exists and contains your newly rotated Google AI Studio key.
6. Confirm Secret `AURIX_TOKEN` exists and contains a newly generated random high-entropy value (at least 32 random bytes). Do not use a token that appeared in chat.
7. Optional: create a normal text Variable named `GEMINI_MODEL` with value `gemini-3.8-flash`. If omitted, the Worker uses that default.
8. Deploy again after changing secrets/variables.

## 2. Check Worker
- Open `https://aurix-api.n22384936.workers.dev/health`. Expected JSON contains `"status":"online"`.
- Open `https://aurix-api.n22384936.workers.dev/status`. Expected booleans: `"geminiConfigured":true` and `"authenticationConfigured":true`.
- The status endpoint does not reveal secret values.

## 3. Update GitHub Pages
1. Open the repository `https://github.com/n22384936-netizen/Aurix`.
2. Upload the contents of the `Aurix-main` folder from this ZIP to the repository root.
3. Keep the `icons/` folder intact and replace the old `index.html`, `sw.js`, `manifest.webmanifest`, and `worker.js`.
4. Commit the changes and wait for GitHub Pages deployment.
5. Open `https://n22384936-netizen.github.io/Aurix/` in Chrome. If an old version remains, clear the site's cached data and reopen it.

## 4. Sign in to Gemini from AURIX
1. On the AURIX home screen, find **Connect Gemini securely**.
2. Enter the new AURIX token in the password field and tap **Connect Gemini**.
3. The page sends it over HTTPS to the Worker. The Worker returns an eight-hour signed session token. The password field is cleared and the session token stays in page memory, not localStorage.
4. Ask: `Reply exactly: AURIX Gemini connection works.`
5. A reply from Gemini is the end-to-end success test. A status page alone does not prove a live Gemini request succeeded.

## If something fails
- `geminiConfigured:false`: secret name/type is wrong or the Worker was not redeployed after adding it.
- `authenticationConfigured:false`: check the `AURIX_TOKEN` Secret.
- Sign-in rejected: the entered token does not match the Cloudflare Secret. Do not send the token to anyone; rotate it if lost.
- Gemini API error: inspect Cloudflare Worker logs, check the Google API key status, billing/quota and model availability.
- CORS error: ensure the site is loaded from exactly `https://n22384936-netizen.github.io` and the Worker allowlist matches it.
- Syntax error: paste the complete `worker.js`, not a fragment. This file intentionally uses `addEventListener` and no `export default`, matching the current Service Worker script format.

## 5. Protect it before wider use
Create Cloudflare rate-limiting/WAF rules for `/auth/session` and `/v1/chat`, and set Google usage/billing alerts. The current beta is single-owner and does not include multi-user OAuth, durable token revocation, a distributed rate limiter, or an audit database. Do not add privileged phone/business actions until those controls exist.
