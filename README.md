# CIVIL — Pilot delivery
**Status: HOLD — no real user access or public cloud portal.**

This repository is a delivery boundary, not a fork or second CIVIL codebase. It builds the immutable accepted public source commit [722cc2e](https://github.com/armshokri-debug/Civil-App/commit/722cc2e6bae99408a188ff36f12b8473b8d114e0), reusing its already-approved SFP quality recipe and its locked dependencies. The existing demo remains independent.

Approved intended pilot URL: https://armshokri-debug.github.io/Civil-App-Pilot/
This URL is not asserted to be deployed. The workflow has read-only permissions, synthetic loopback configuration, no deployment job, no hosted credentials, no live signup or email, and disabled invitation sending. Never publish its fixture artifact as a usable pilot.

Before enabling a hosted build and Pages publication:
- Confirm exact CIVIL project identity and Auth site URL / explicit redirect allow-list; verify exposed API schemas, confirmation/recovery templates, authorized mailbox and sender.
- Prove actual hosted authorization, cross-account denials, private Storage and Realtime with separately authorized synthetic accounts. Approve the verified-email first-administrator candidate.
- Establish approved recovery custody, independent restore, monitoring, and pilot release decision.
- Keep the invitation server disabled until its separately reviewed same-origin server/proxy, mail provider, and delivery acceptance are ready. GitHub Pages is static hosting, not that server.
- Only a publishable client key may be used in a later authorized build. Never add service-role keys, passwords, private mail keys or any Pure Function credentials here.

The CIVIL source repository remains the single source of truth. No private SFP material is copied. Update the pinned revision only after source-owned acceptance.
