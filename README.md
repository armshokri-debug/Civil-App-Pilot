# CIVIL — Pilot delivery
**Status: HOLD — no real user access or public cloud portal.**

This repository is a delivery boundary, not a fork or second CIVIL codebase. It builds the immutable accepted public source commit [a08c7f8](https://github.com/armshokri-debug/Civil-App/commit/a08c7f8bc2cde0ece8ccc218ea0c6b4e33364826), reusing its already-approved SFP quality recipe and its locked dependencies. The existing demo remains independent.

Approved intended pilot URL: https://armshokri-debug.github.io/Civil-App-Pilot/
This URL is not asserted to be deployed. The workflow has read-only permissions, synthetic loopback configuration, no deployment job, no hosted credentials, no live signup or email, and disabled invitation sending. Never publish its fixture artifact as a usable pilot.

Before enabling a hosted build and Pages publication:
- Confirm exact CIVIL project identity and Auth site URL / explicit redirect allow-list; verify exposed API schemas, confirmation/recovery templates, authorized mailbox and sender.
- Prove actual hosted authorization, cross-account denials, private Storage and Realtime with separately authorized synthetic accounts. Approve the verified-email first-administrator candidate.
- Establish approved recovery custody, independent restore, monitoring, and pilot release decision.
- Keep the invitation server disabled until its separately reviewed same-origin server/proxy, mail provider, and delivery acceptance are ready. GitHub Pages is static hosting, not that server.
- Only a publishable client key may be used in a later authorized build. Never add service-role keys, passwords, private mail keys or any Pure Function credentials here.

The CIVIL source repository remains the single source of truth. No private SFP material is copied. Update the pinned revision only after source-owned acceptance.

## Accepted revision and release boundary

The source commit is the exact tested tree of merged [CIVIL PR #10](https://github.com/armshokri-debug/Civil-App/pull/10), with six successful non-deployment jobs and 129 unit tests: [consumer quality](https://github.com/armshokri-debug/Civil-App/actions/runs/50071995702), [preview](https://github.com/armshokri-debug/Civil-App/actions/runs/50071995948), [database and build](https://github.com/armshokri-debug/Civil-App/actions/runs/50071995800), [isolated Supabase](https://github.com/armshokri-debug/Civil-App/actions/runs/50071995685). Post-merge CI is separate; PR evidence alone does not establish demo deployment. The latest AI Studio sync preserves Git history, both locks, and secure preview settings; actual AI Studio proxy acceptance remains separate. The fixture artifact is verified against a separate SHA-256 inventory and an exact source/tree receipt. It is not a hosted release artifact, and is never published by this workflow.

The approved independent CIVIL project passed the read-only empty-target security preflight on the PR revision; this is a database-only result, not hosted login, SMTP, API exposure, backup or cross-account acceptance. Keep public registrations and real account provisioning on HOLD until hosted Auth settings have been verified. In particular, do not replay the migration or run the destructive fixture rollback. The tested first-admin procedure is a separate authorized operation after the candidate's email and password are verified.

## Hosted anonymous preflight (manual, no account creation)

`hosted-readonly.yml` uses only a modern CIVIL publishable key, entered by the operator at dispatch (a publishable key is public by design; **never use a secret/service-role key or password**). The exact project origin is pinned; the probe uses GET, refuses redirects, sends no user JWT, checks email provider and disabled public signup, denied anonymous access to the seven business tables and access RPC, and a non-exposed private schema. Unknown responses, network failures, or a generic error do not establish authorization denial. The default fixture CI exercises only mock cases. The hosted workflow does not run on push and does not change any hosted configuration or publish anything. Its results cannot replace authenticated isolation, email delivery, recovery or release acceptance. No hosted key is stored in the repository.
