# AURIX Ultimate Starter

A mobile-first PWA starter for the AURIX personal command-centre project.

## Included
- Dashboard with Security Vault, Intelligence, Projects and Connections areas
- Local request queue, project notes and research-note storage
- Local emergency-stop demo control
- Responsive mobile layout and installable PWA manifest
- Basic offline app-shell cache
- Cloudflare Worker backend scaffold and SQL schema

## Critical security limitations
This repository is a **front-end prototype**, not a secure production agent. The Vault screen is an explanatory UI only. It does not authenticate a user, protect a PIN, enforce authorization on a server, connect external accounts, or execute approved actions. Browser localStorage is not a secure vault. Do not enter real passwords, PINs, API keys, recovery codes, private messages or account tokens.

Because GitHub Pages is public static hosting, never put secrets or private data in this repository. A production system needs a private backend, server-side identity and authorization, encrypted secret storage, per-action approvals, audit logs, rate limits, revocation and security testing.

## Deploy on GitHub Pages using a phone
1. Extract this ZIP on your phone.
2. Open your repository on GitHub.
3. Upload the **contents** of `AURIX_ULTIMATE` to the repository root. Keep the `icons` folder and `backend`, `migrations`, and `docs` folders.
4. Commit the files.
5. In repository Settings → Pages, choose **Deploy from a branch**, branch `main`, folder `/(root)`, then Save.
6. Wait for deployment, then open `https://YOUR-USERNAME.github.io/Aurix/` in Chrome.
7. Chrome menu → Install app / Add to Home screen, if offered.

## Backend scaffold
See `backend/cloudflare/` and `migrations/`. The Worker intentionally has no account-control endpoints. It returns safe placeholder responses until authentication, database binding, authorization policies and provider integrations are implemented and reviewed.

## Known boundaries
- No live AI model is connected.
- No Google, social-media, email or messaging accounts are connected.
- No automatic reminders/notifications are scheduled.
- No unrestricted Android/computer control is provided.
- The local request queue is a demo log, not an execution engine.
- A web app cannot guarantee error-free operation on every device/browser. Test after deployment.
