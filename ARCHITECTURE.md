# AURIX architecture — current beta and target

## Current beta

```text
Redmi A5 / Chrome / GitHub Pages PWA
        |
        | HTTPS + exact Origin allowlist
        v
Cloudflare Worker (existing Service Worker script format)
        |-- /health and /status
        |-- /auth/session: bootstrap token -> 8-hour signed session
        |-- /v1/chat: validate session + bounded input
        |
        v
Google Gemini Developer API (server-side API key)
```

The browser never receives the Gemini API key. The user enters the AURIX bootstrap token into the connection panel. The Worker validates it against the Cloudflare Secret and returns a signed, expiring session token. The frontend keeps that session in memory only; a page reload requires sign-in again.

The current implementation is single-owner beta authentication. It does not yet have a user database, durable session revocation, multi-user identity, persistent server-side conversation history, a distributed rate limiter, or a durable audit log.

## Target architecture

```text
PWA / native Android companion
        |
        v
Identity provider (OAuth / passkeys) + per-device sessions
        |
        v
Cloudflare API gateway / Workers
        |-- policy and permission engine
        |-- Gemini orchestration (Gemini only)
        |-- approved connector adapters
        |-- action proposal / approval / execution pipeline
        |-- audit events and observability
        |
        +--> D1 / durable database / encrypted token storage
        +--> Google Calendar / Gmail / Drive via official OAuth APIs
        +--> Sheetal Trading business database and document storage
        +--> Android companion APIs with explicit user permissions
```

## Trust boundaries
- Gemini output is untrusted and cannot directly execute actions.
- Every external action must pass server-side authorization and approval rules.
- Business calculations are deterministic code, not model arithmetic.
- Browser localStorage is for non-sensitive UI preferences/demo state only.
- The Android companion cannot bypass Android permission prompts or background execution rules.
