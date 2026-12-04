# AURIX target architecture

## Two separated areas
1. **Vault / Policy Plane:** identity, device registration, sessions, authorization policies, approval challenges, audit events, emergency pause and credential revocation.
2. **Intelligence / Work Plane:** model gateway, research retrieval, project workspace, task planner, connectors and reminder scheduler.

The Work Plane must never grant itself permissions. It submits a proposed action to the Policy Plane. The Policy Plane checks identity, scope, risk, expiry and approval. High-impact actions require fresh step-up authentication and a clear confirmation of the exact target and content.

## Production action lifecycle
`User request → plan → risk classification → preview → server-side authorization → explicit approval → provider API → result verification → audit event`

Reject by default if identity, permission, approval, provider scope or execution result cannot be verified.

## Secrets and privacy
- Never commit secrets to Git or ship them in browser JavaScript.
- Use provider OAuth, least-privilege scopes and refresh-token storage encrypted server-side.
- Do not collect provider passwords or session cookies.
- Provide disconnect/revoke, data export and deletion flows.
- Separate personal memory from provider content; support source attribution and user deletion.
- Do not claim universal access or knowledge completeness.
