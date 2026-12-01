# VNTEZ IAM security and database workflow

## Authority and current boundary

Supabase is the single source of truth for the shared VNTEZ schema. The project owner supplies database architecture and approved SQL and executes it manually in Supabase SQL Editor. Repository SQL is not an independent schema authority. Do not generate additional migrations, auto-provision a database, convert credentials, reset/delete data, deploy, or begin Phase 1C.5. Further schema-dependent implementation waits for the owner's approved schema. Destructive operations require separate explicit approval.

All completed Phase 1C.3/1C.4 application changes are preserved. No SQL or database integration test was executed during this workflow cleanup. No database was reset, migrated, seeded or deployed.

## Completed application protections

| Findings | Implemented behavior |
| --- | --- |
| IAM-01 | Worker management namespaces and Web client-management actions verify Supabase identity and trusted global `admin` membership with `app_id IS NULL`; body identity/email and app-specific roles cannot authorize management. Lookup failure denies access. |
| IAM-02 | Explicit client projections and allowlisted DTOs; no credentials in list/detail. Only versioned `sha256:v1:` credentials are accepted, with timing-safe comparison. No plaintext/hash-as-secret fallback. |
| IAM-06 / IAM-15 | Explicit signing/verification material; no signing-secret fallback. Client registration does not drop unavailable fields and validates write results. |
| IAM-03 | Both token endpoints call `consume_oauth_code_v1` after validating bindings, client authentication and PKCE; signing requires exactly one consumed row. DB errors/replay deny issuance. |
| IAM-04 / IAM-05 | Public/confidential classification is database-derived. All code flows require S256. Confidential clients additionally require valid Basic/post credentials. Redirect registration and use validate safe schemes and exact full strings, including query and port. |
| IAM-07 / IAM-11 | JWT signature/algorithm, issuer, single audience/app binding, subject, integer issued-at/expiration and applicable not-before are validated. App selectors must match audience. Navigation uses safe local paths or exact approved destinations; callback origins ignore forwarded Host headers. |

Flow: validate verified user/client/registered URI/S256 → store bound five-minute random code → validate exchange credentials/verifier → database row lock and conditional consumption → sign once. Consumption must check database time AFTER acquiring the lock. A lost consumption response or signing failure leaves the code spent; restart authorization.

These are implemented application controls, not verification that the deployed database or Supabase policies satisfy them. Required DB behavior remains pending owner review and real integration testing.

## Preserved database dependencies, not approved schema changes

- `supabase/reference/phase1c_security.sql` preserves the existing RPC implementation and table/column/inherited-privilege restrictions extracted from the undeployed drafts. It is a **review reference, not a migration or approved execution script**. The owner may incorporate equivalent security behavior into approved SQL.
- `supabase/preflight/phase1c_preflight.sql` retains read-only schema/grant/constraint and aggregate compatibility queries. It does not print credentials or authorization codes. Its current table/column assumptions also await review; it was not executed here.
- Current runtime assumptions include `apps` security metadata and versioned credential storage, bound/unique `oauth_codes`, and trusted `iam_user_roles` global scope. The RPC signature currently takes `(text,text,text,uuid,text,text,text)` and returns rows containing `user_id`. Service-only execution, single-use serialization, post-lock expiration, exact bindings, and denial of browser access to credentials/codes/membership writes must be preserved when the approved schema is supplied.
- Security invariants from the removed drafts remain review requirements, not approved DDL: explicit classification; NULL public credentials versus versioned confidential hashes; valid status/internal metadata; nonempty registered URI arrays; unique codes with non-NULL client/user/URI/expiry/used bindings; S256 on unconsumed codes; and client references consistent with the runtime registry. The owner determines their canonical schema representation.
- The old repository SQL exposed permissive browser policies and an `oauth_codes` FK to `oauth_clients` while runtime uses `apps`. These are unresolved database compatibility/security questions for the owner, not changes applied to Supabase.

Removed after dependency review: the undeployed `20261201000100_phase1c3_security_expand.sql` and `20261201000200_phase1c4_oauth_enforce.sql` migration drafts, the generated canonical-schema and seed drafts, and four duplicate temporary reports. Older historical migrations remain unchanged. Application runtime did not read the removed drafts; the integration test did and has been decoupled from them. No additional migration files were generated.

## Configuration and current token contract

Both runtimes require the same explicit `VNTEZ_JWT_ISSUER`. `NEXT_PUBLIC_SITE_URL` separately identifies each site's URL, particularly the Web callback origin. Configure server-only Supabase service credentials and either a high-entropy `VNTEZ_JWT_SECRET` (at least 32 UTF-8 bytes) or an RSA PKCS#8 private key (at least 2048 bits), optionally with its matching SPKI public key. No configuration values belong in reports/logs. The existing environment examples document variable names.

Access tokens carry `iss`, nonempty `sub`, single string `aud`, matching `app_id`, integer `iat` and `exp`; default lifetime is one hour. Issuance supports 1–3600 seconds. Verification enforces expiration and applicable `nbf`, with exact expected audience for application-scoped requests. Invalid algorithms, mismatched keys and insecure configuration fail closed. Tokens incompatible with this contract require reissuance; no automatic invalidation/rotation occurred.

Public clients use no client authentication; confidential clients require authentication plus PKCE. Existing equal `app_id`/`app_secret` aliases remain because current URL builders/SSO callers use them; conflicts fail. Redirects permit HTTPS, exact loopback HTTP and supported registered public/native schemes; no wildcard matching or variable-port exception exists. General external navigation requires an exact configured `NEXT_PUBLIC_IAM_ALLOWED_RETURN_URLS` destination or an enumerated trusted VNTEZ home. Compatibility adapters and schema changes will not be added before owner approval.

## Tests and pending verification

- Last application validation: Worker **19 tests / 271 assertions**, Web **21 tests / 205 assertions**, both passed; both typechecks and Worker dry-run bundle passed. These include mocked DB behavior and JWT/redirect/administrative regressions.
- Web production build failed fetching Google Fonts in this restricted environment. A successful full build remains outstanding.
- `../iam/tests/postgres/concurrency.js` preserves real PostgreSQL checks for 32 competing exchanges, replay, expiration during an observed lock wait, bindings and browser-role grants. **It has not run against a real database.** Mocked concurrency is not proof of database atomicity.
- The integration script no longer creates roles/users/tables, applies SQL files, provisions clients, or resets a database. After schema approval, the owner must prepare a dedicated test database, an existing test user and active public client/registered callback. Configuration: `IAM_TEST_DATABASE_URL` (database name ending `_iam_security_test`), `IAM_TEST_USER_ID`, `IAM_TEST_CLIENT_ID`, `IAM_TEST_REDIRECT_URI`, and explicit `IAM_TEST_ALLOW_WRITES=approved-test-fixtures`. Do not run it before approval. It inserts/updates synthetic code rows only and leaves them for separately approved cleanup.
- No live Supabase Auth/RLS, RPC exposure, browser/provider round trip or deployed environment has been verified. Next step: owner-approved schema → review runtime compatibility → separately authorized integration verification. No deployment or Phase 1C.5 work is authorized by this document.

## Unresolved findings

IAM-09: global/app role semantics, fallback permissions and the existing UserInfo email superadmin bypass. IAM-10: account/session/token revocation and UserInfo account-lookup fallback. IAM-12: ownership evaluator trusts caller inputs. IAM-13: Worker/Web permission sources differ. IAM-14: JWKS and key rotation remain incomplete. The audience-selector restriction addresses the scoped JWT requirement but does not resolve all UserInfo/RBAC risks. Full scope/consent and OIDC behavior remain separate work.
