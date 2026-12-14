---
name: Newsletter Integration
description: Signup transport (Google Sheet) and subscriber count copy
type: feature
---
Storage: a Google Sheet the owner controls (Beehiiv was dropped on 2026-12-14 — no paid or third-party newsletter service).
Transport: every signup form posts to `/api/subscribe` (`api/subscribe.ts`, a Vercel Function), which validates the email and POSTs it to the sheet's Apps Script web app (`google-apps-script/signups.gs`) using the server-side `SIGNUP_SHEET_URL`. Each form passes a `source` (hero, training, community, footer, post, newsletter) that lands in the sheet's "Form" column. Duplicate emails are not re-added. Local dev: put the URL in `.env.local`.
Social Proof: Hardcode subscriber count as "12 operators" in all trust lines/CTAs (e.g., "Join 12 operators — shipped every Tuesday").
