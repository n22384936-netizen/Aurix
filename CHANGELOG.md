# Changelog

## AURIX Gemini beta rebuild
- Replaced the scaffold Worker with a Cloudflare Module Worker.
- Added `/health`, `/status`, `/auth/session`, and `/v1/chat`.
- Added server-side Gemini Developer API integration with configurable model (`GEMINI_MODEL`, default `gemini-3.8-flash`).
- Added short-lived signed sessions; secrets are read from `env` bindings.
- Added frontend Gemini sign-in and chat integration.
- Added bounded chat history and payload limits.
- Added Hindi/English voice language selection.
- Documented single-owner beta limitations, security gaps, deployment, and next phases.
