# Reliability targets (proposed, adjust to your needs)

| Target | Value | What it means |
|---|---|---|
| **SLO** (website availability) | 99.9% per month | About 43 minutes of downtime allowed per month |
| **Error budget** | 0.1% | If it is used up, stop shipping features and fix reliability first |
| **RTO** (time to be back) | 30 minutes | Roll back to the last good deployment in Vercel (a few minutes); restore the database if needed |
| **RPO** (data you can lose) | 24 hours | Matches a daily database backup. Tighten it by enabling Atlas Cloud Backup / continuous backup |

Measure it: add an uptime monitor (UptimeRobot, Better Stack) on `https://www.mitravya.com/api/health` with 1-minute checks and an email/WhatsApp alert, then read the monthly uptime figure against the SLO.

## Deployments
Vercel deploys are atomic: the new version goes live only after it builds, and the old one keeps serving until then. That is blue-green behaviour without extra setup. A bad release is undone with *Promote* on the previous deployment.

## Recovery drill (twice a year)
1. Roll back one deployment in Vercel and confirm the site still works.
2. Restore the latest database backup into a scratch database and open the app against it.
3. Write down the real times; update the table above.
