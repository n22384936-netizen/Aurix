# AURIX Mobile Starter

A mobile-first, installable web-app prototype for AURIX.

## What works in this starter
- Futuristic mobile command-centre interface
- Local approval request queue
- Approve/deny controls for individual requests
- Emergency stop for new requests
- Local activity history
- PWA manifest and offline app-shell cache

## Important limitations
This is a UI prototype, not a connected autonomous AI. Approving a request records approval only; it does not execute the requested task. It does not connect to Instagram, WhatsApp, Gmail, files, or device controls. No account credentials are collected.

## Install on Android
For the install prompt to work, host this folder on an HTTPS static host (for example, a GitHub Pages site you control), open the HTTPS address in Chrome on Android, then use Chrome menu > Install app or Add to Home screen.

Opening `index.html` directly from a file manager may show the interface, but PWA installation/offline service-worker features require HTTPS or localhost.

## Turn it into an APK
This project can be packaged with a trusted PWA-to-Android packaging workflow such as PWABuilder after it is hosted on HTTPS. Review all requested Android permissions; do not grant accessibility or device-admin permissions unless a specific feature truly needs them.

## Security design
The prototype uses browser localStorage for demo requests and logs. Do not store passwords, API keys, or private account tokens in it. A production version should use encrypted credential storage, official OAuth integrations, per-action approvals, audit logs, and a server-side kill switch.
