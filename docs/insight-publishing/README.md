# Insight publishing — review package (2026-12-16)
**Not an active production API.** DB security changes require the operator's explicit approval. The SQL is deliberately outside the migration directory. No service_role key, admin session, bypass or credentials are included.

## API contract
Supabase PostgREST RPC `POST /rest/v1/rpc/osmu_publish_new_insight` with the public API key and a dedicated Supabase Auth user's short-lived bearer JWT. Both server-managed app_metadata.role=osmu_insight_publisher and enabled UUID allowlist are required. The function owner is NOLOGIN/NOBYPASSRLS. No edit, delete or admin permission. Response CMS-created is not deployment-complete. Same request UUID and identical JSON retry returns already_created; conflicting request, slug or KST day fails. Existing drafts/publication rows checked, DB unique public slug enforced. Current manual CMS publisher is separate; simultaneous manual publishing on same date with different slug can race. A shared atomic date guard with manual CMS would require a separate approved policy; meanwhile daily runner must be sole automated writer and check live inventory before submission.

## Deployment runner — sequencing
1. Read live /insights/, sitemap.xml, the current CMS public list, latest Git main HEAD and release. Reject existing KST day, slug, or matching intent. Check Git-only entries (Dec 15 and 16 are not CMS rows).
2. Verify current source URLs, metadata and image alt, exact logo, public assets. Use authenticated narrow RPC. Git assets must be deployed for CMS links before publishing; stage assets-only commit and avoid forcing refs.
3. Check actual CMS public row ID and timestamp. Run existing sync-cms build path; request Vercel production deployment for latest Git commit if missing. Do not declare publication on RPC success or commit.
4. Wait READY; verify alias points to correct deployment, run `python3 scripts/verify-insight.py SLUG EXPECTED.json`. Verify error-free, report URL/schema. Fail closed; retain draft/response and retry same ID or inspect deployment. Never create a second post to retry deploy.
5. Do not store auth tokens in a chat prompt, GitHub, public assets, or logs. Use a secure runtime secret store. Before enabling, separately authorize creation of a narrowly scoped machine identity, credential storage and rotation. If a secure automated runner is unavailable, do not activate; keep existing GitHub/Vercel fallback.

## Staging tests required before enabling
- anon, ordinary authenticated user, admin without publisher claim, publisher with no allowlist and disabled publisher: denied.
- authorized publisher: insert one new article and audit event; same UUID identical returns existing; same UUID changed body, same date/slugs concurrently fail; no edit/delete or other table privileges.
- invalid JSON, oversized body, empty sources, missing alt, bad date, invalid URL/slug fail and roll back.
- confirm existing admin UI and policies unchanged; test existing publish guard and constraints, role grants including trigger privileges and event identity sequence. If any test fails, do not apply in production.
- verify CMS schema sync, source assets, live list/HTML/JSON-LD/sitemap and failure recovery. This package has not run SQL against production or staging.
