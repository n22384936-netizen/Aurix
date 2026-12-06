# AURIX Worker v5 — final targeted backend correction

## What this release changes
- Preserves the existing Cloudflare Service Worker format (`addEventListener("fetch", ...)`).
- Preserves `/health`, `/status`, `/auth/session`, and `/v1/chat` routes and the existing JSON response shape (`reply`, `success`, `error`).
- Keeps the existing secret names: `GEMINI_API_KEY` and `AURIX_TOKEN`.
- Keeps the 8-hour signed session design.
- Sets Gemini 3.8 Flash `thinkingConfig.thinkingLevel` to `LOW` for ordinary chat latency.
- Sets a 30-second per-attempt timeout. A timeout is not automatically retried because the first generation may still be processing.
- Retries one fast HTTP 503 once after a short jittered delay. Does not retry 400/401/403/404/429.
- Corrects the v4 diagnostic typo that logged `mapped.code` instead of `mapped.errorCode`.
- Returns sanitized provider status, request ID, elapsed time and retry-after information; never returns or logs credentials or provider error bodies.
- Validates the signed session header and bounds request-body reading while streaming it into memory.
- Distinguishes safety blocks, empty responses, output-budget exhaustion, invalid JSON, rate limits, model errors, upstream errors and timeouts.
- Logs token counts and finish reason only, not user prompts or generated response text.

## Why this is the final judgment for the current milestone
The Cloudflare event provided by the user shows `wallTimeMs: 45001`, `status: 504`, and `cpuTimeMs: 2`. The earlier Worker source used a 45-second AbortController deadline. This is consistent with the Worker aborting while waiting for the upstream Gemini response; it is not evidence of Worker CPU exhaustion or an expired 8-hour session.

The earlier v4 change from 45 to 55 seconds only lengthened the wait; it did not address model thinking latency or improve diagnosis. v5 instead uses Gemini 3.8 Flash's documented LOW thinking level for routine turns, a shorter bounded timeout, one limited retry for fast 503 overload responses, and clearer diagnostics. Deep-reasoning controls, streaming, durable memory, tools, OAuth, Android wake-word support and the Sheetal Trading ERP should be separate coordinated milestones, not mixed into this backend repair.

## Deploy
1. Open Cloudflare Dashboard → Workers & Pages → `aurix-api` → Edit code.
2. Replace the entire Worker source with `worker.js` from this package.
3. Deploy.
4. Do not change or reveal `GEMINI_API_KEY` or `AURIX_TOKEN`.
5. Open `/health`; expect `version: "5.0"`.
6. Open `/status`; expect both configuration booleans true, `thinkingLevel: "LOW"`, and `requestTimeoutMs: 30000`.
7. Open the AURIX website and send a short real question. Check Cloudflare Observability for the matching `requestId`.

## Interpretation of logs
- `upstream_success`: Google returned a usable answer.
- `upstream_timeout`: no response before the 30-second per-attempt deadline.
- `upstream_http_error` with `upstreamStatus: 503`: Google temporarily unavailable; one quick retry is attempted.
- `upstream_http_error` with `upstreamStatus: 429`: quota/rate limit; check Google AI Studio usage and limits.
- `GEMINI_AUTH_OR_PERMISSION`: check secret value and Gemini API key restrictions in Cloudflare/Google AI Studio; never paste the key into chat.
- `GEMINI_MODEL_NOT_FOUND`: verify `GEMINI_MODEL` is exactly `gemini-3.8-flash` or unset the optional variable to use the default.

## Not included / not claimed
- No live Google request was made from this build environment; the API key is not available here.
- No Cloudflare deployment was performed.
- No frontend streaming changes were made; the current frontend expects a complete JSON response.
- No durable rate limiting is included. Add Cloudflare rate limiting / abuse controls before sharing the service publicly.
- The 8-hour session remains stateless and is not individually revocable before expiry unless `AURIX_TOKEN` is rotated.
- This is a single-owner beta backend, not a production multi-user authentication system.
