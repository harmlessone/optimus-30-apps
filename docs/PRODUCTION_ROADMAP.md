# Production Roadmap

The first release is a portfolio MVP suite. The following controls are required before any app handles real customer data.

## Shared foundation

1. Replace local storage with versioned server APIs and PostgreSQL.
2. Add authenticated organizations, invitations and role-based permissions.
3. Validate and authorize every operation on the server.
4. Add migrations, backups, retention rules and tested restore procedures.
5. Store secrets only in managed environment variables or a secret manager.
6. Add rate limiting, secure headers, CSRF protection where applicable and dependency scanning.
7. Add structured logs, error tracking, uptime monitoring and alert ownership.
8. Add unit, integration, end-to-end and accessibility tests in CI.
9. Define privacy notices, consent flows and deletion/export procedures.
10. Run a threat model and security review before launch.

## Mobile foundation

- Expo/React Native clients with typed navigation and APIs;
- encrypted on-device storage for tokens and sensitive cache data;
- offline queues with retry, idempotency and conflict handling;
- explicit permissions for camera, notifications and location;
- store signing, release channels, crash reporting and update policy.

## AI and automation foundation

- human approval for sensitive or irreversible actions;
- prompt and model versioning with regression tests;
- redaction of personal and secret data before model calls;
- cost, latency and failure monitoring;
- deterministic fallbacks, escalation and complete audit trails;
- vendor-specific data-processing and retention review.

## Release gates

An app can be labelled production-ready only when its production requirements are implemented, its tests pass in CI, the deployed environment is monitored, security and privacy controls are reviewed, and a rollback plan is documented.
