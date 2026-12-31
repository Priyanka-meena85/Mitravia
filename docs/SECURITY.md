# Security, incident response and recovery

How the 8 security layers map to this site, what the code already does, and what must be done in dashboards.

## Layer map

| # | Layer | In code (done) | Needs a dashboard / person |
|---|---|---|---|
| 1 | Firewall | HTTPS redirect, CSP, security headers, scanner paths (`/wp-login.php`, `/.env`, `/.git`...) return 404 and are logged | Turn on **Vercel Firewall** (Project > Firewall): managed rules, rate limit, block bad IPs/countries if needed |
| 2 | IDS / IPS | Rate limits on login, contact, captcha; blocked requests logged as `security` events | Vercel Firewall "Attack Challenge Mode" during an attack; optional bot protection |
| 3 | IAM / RBAC / MFA | One admin role, HttpOnly + SameSite=Strict session (12 h), CSRF check, **optional TOTP 2-step login** (`ADMIN_TOTP_SECRET`) | Set `ADMIN_TOTP_SECRET`; turn on 2FA on GitHub, Vercel, MilesWeb, MongoDB Atlas, Resend, Google; use a password manager |
| 4 | EDR / patches / encryption | Dependabot weekly PRs, `npm audit` in CI (prod deps: 0 known vulnerabilities), TLS everywhere | Keep your laptop OS updated, disk encryption (BitLocker), antivirus; no EDR product for a solo studio is required |
| 5 | App security | Input validation, CAPTCHA, rate limits, CSP, no inline user HTML, CodeQL (SAST) in CI, unit tests | Run an occasional DAST (OWASP ZAP baseline scan) against the staging URL; Vercel Firewall is the WAF |
| 6 | Data + backup | Secrets only in env vars, `.env*` git-ignored, admin writes validated | **MongoDB Atlas**: enable backups (Cloud Backup on paid tier, or a weekly `mongodump`), restrict network access, enable encryption at rest (default on Atlas) |
| 7 | SIEM | JSON `security` events on stdout (login ok/fail, MFA fail, rate limit, CSRF, probes, unauthenticated admin hits) | Vercel > Observability > Log Drains to Axiom / Better Stack / Datadog; add alerts on `admin_login_fail` spikes and any `admin_login_ok` at odd hours |
| 8 | IR + DR | This runbook; code is in git; deploys are reproducible | Practise the restore once; keep the contacts below current |

## Incident response: Detect, Contain, Remove, Recover

1. **Detect** - alert from logs/uptime monitor, a customer report, or an odd admin login (`admin_login_ok` you did not make).
2. **Contain** (first 30 minutes)
   - Vercel: enable **Attack Challenge Mode**; block the offending IPs in Firewall.
   - Rotate `ADMIN_SECRET` (this signs out every admin session at once) and `ADMIN_PASSWORD`; rotate `ADMIN_TOTP_SECRET`.
   - If a key may have leaked: rotate `RESEND_API_KEY`, `MONGODB_URI` password, `CAPTCHA_SECRET`, then redeploy.
3. **Remove** - find the cause (logs, `git log`, Vercel deployment list). Remove the bad post/media/account; patch the hole; merge via PR.
4. **Recover** - redeploy from a known-good commit (Vercel > Deployments > Promote / Rollback); restore the database from backup if data changed; confirm `/api/health` is green.
5. **Learn** - write 5 lines: what happened, how detected, how fixed, what changes. If customer personal data was exposed, tell the affected people.

## Disaster recovery

- **Site code:** GitHub is the source of truth. Vercel can roll back to any earlier deployment in one click.
- **Content:** blog/admin content lives in MongoDB. Restore from Atlas backup, or from the latest `mongodump` kept off-site.
- **Domain/DNS:** keep MilesWeb/Vercel logins in the password manager; DNS records are listed in the README.
- **Test it:** twice a year restore a backup into a scratch database and open the site against it.

## Contacts (fill in)

- Owner: ______  Phone: ______
- Vercel / MilesWeb / MongoDB Atlas support links: ______
- Security reports: https://www.mitravya.com/.well-known/security.txt

## Staging first, then production

The site runs on Vercel, which already separates the two:

1. Work on a branch and push it. Vercel builds a **Preview** deployment with its own URL.
2. In Vercel > Settings > Environment Variables, give the **Preview** environment its own values: a separate `MONGODB_URI` (a different database such as `mitravya-staging`, never the production one), `RESEND_API_KEY` or none, a different `ADMIN_SECRET` and `CAPTCHA_SECRET`, and no `REDIRECT_TO_SITE_URL`.
3. Test on the preview URL: contact form, admin login, a post save and delete (try Undo), `/api/health`.
4. Open a PR, review, merge to `main`. Vercel promotes it to **Production**.
5. If production misbehaves: Vercel > Deployments > pick the last good one > Promote to Production (instant rollback).

Staging can never write to production data as long as the Preview environment never receives the production `MONGODB_URI`. Check this list whenever you add a variable.

## Audit trail

Every admin change (`POST/PUT/PATCH/DELETE` on `/api/admin/*`) is logged as `{"type":"security","event":"admin_action","method","path","user"}`, with sign-ins and failures. This is a log, not a tamper-proof ledger: for that, send the logs to an external service through a Log Drain (see layer 7) so they cannot be edited from the app.
