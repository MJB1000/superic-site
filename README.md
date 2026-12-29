# Super Eye See

One marketer building AI-powered brand and growth systems, written down while
it happens. Blog, projects, tools and reads, with an 8-bit "night drive" homepage.

React 18 · Vite 5 · TypeScript · Tailwind CSS · shadcn/ui · Sanity CMS ·
signups saved to a Google Sheet · hosted on Vercel.

## Quick start

Requires [bun](https://bun.sh) (`bun.lock` is the only lockfile).

```bash
bun install
cp .env.example .env.local   # then add your signup sheet URL
bun run dev                  # http://localhost:8080
```

Without `SIGNUP_SHEET_URL` the site runs normally; signup forms just show
"Something went wrong" because `/api/subscribe` answers 503.

## Environment variables

| Name | Required | What it's for |
| --- | --- | --- |
| `SIGNUP_SHEET_URL` | yes, for signups | The Google Apps Script web-app URL (`https://script.google.com/macros/s/…/exec`) — see [Newsletter signups](#newsletter-signups). Server-side only; treat it like a password and never commit it. |

Locally they live in `.env.local` (git-ignored). On Vercel: Project → Settings →
Environment Variables.

## Scripts

| Command | Does |
| --- | --- |
| `bun run dev` | Vite dev server, including `/api/subscribe` |
| `bun run build` | Production build into `dist/` |
| `bun run preview` | Serve the production build (no `/api`) |
| `bun run test` | Unit tests (Vitest) |
| `bun run test:e2e` | Browser tests (Playwright, desktop + mobile). First run: `bunx playwright install chromium` |
| `bun run lint` | ESLint |

## Where things live

| Path | What |
| --- | --- |
| `src/pages/` | One file per route. `/` is `Index.tsx` (the 8-bit homepage, CRT effect in `src/lib/crt-drive.js`); the others are lazy-loaded (`src/App.tsx`). |
| `public/og-image.png`, `favicon.svg` | Link preview image (1200×630) and pixel-road favicon. |
| `src/lib/nav.ts` | The four site sections (name, link, and whether each is `hidden`). Numbers follow from the order. Sidebar, mobile menu, homepage and page headers all read from it. |
| `src/components/` | Site components; `ui/` is shadcn. `RoadBits` (pixel car + road strip) powers the "next exit" signs (`NextExit`), the signup drive-off and the 404. `PageHeader` is the dark pixel banner every inner page starts with; `home/BuildJourney` is the homepage "follow the build" section. |
| `src/lib/projects.ts`, `tools.ts`, `config.ts` | Code-driven content. `HOMEPAGE_BUILD` in `projects.ts` picks the build the homepage leads with. |
| `src/lib/social.ts` | Reels, and the social links. Adding a reel brings the Reels & training section back; adding a LinkedIn, X or WhatsApp address shows that link. |
| `src/lib/posts.ts` | Write-ups kept in the code, listed with the Sanity posts. |
| `src/lib/sanity.ts` | Sanity client, GROQ queries and content types. Most blog posts come from Sanity. |
| `api/subscribe.ts` | The only server code: saves signups from every form to the Google Sheet. |
| `google-apps-script/signups.gs` | The script that lives inside the signup sheet and writes the rows. |
| `e2e/` | Playwright tests. |
| `AGENTS.md` | Rules for anyone (human or AI) changing the code. |
| `CONTEXT-DECISIONS.md` | Why things look the way they do, and what was rejected. |
| `memory/` | Brand, tone, design-system and feature notes. |
| `docs/` | Design plans and the original Lovable export record (`docs/lovable-export-2026-11-26.md`). |

## Newsletter signups

Every form uses `src/components/NewsletterForm.tsx`, which posts
`{ email, source }` to `/api/subscribe`. The function validates the email and
appends a row to a Google Sheet you own — **Signed up | Email | Form** — via a
small Google Apps Script web app. `Form` is the `source` (`hero`, `training`,
`community`, `footer`, `post`, `newsletter`), so you can filter by form. An email
that's already listed isn't added twice, and a hidden honeypot field drops bot
submissions. No newsletter service and no cost; export the sheet as CSV whenever
you pick a tool to send newsletters with.

### Setting up the sheet (once, ~5 minutes)

1. Create a blank Google Sheet (sheets.new) and name it, e.g. "SuperIC signups".
2. **Extensions → Apps Script.** Delete what's in the editor, paste the whole of
   `google-apps-script/signups.gs`, and click **Save**.
3. **Deploy → New deployment →** gear icon → **Web app**. Set *Execute as*:
   **Me**, *Who has access*: **Anyone**. Click **Deploy**.
4. Google asks you to authorise. Because the script is yours and unpublished it
   shows "Google hasn't verified this app": choose **Advanced → Go to … (unsafe)
   → Allow**. It can only touch this one spreadsheet (`@OnlyCurrentDoc`).
5. Copy the **Web app URL** (ends in `/exec`). Opening it in a browser should
   show `{"ok":true,"service":"superic-signups"}`.
6. In Vercel → `superic-site` → Settings → Environment Variables, add
   `SIGNUP_SHEET_URL` with that URL for Production and Preview, then redeploy.

If you later edit the script, use **Deploy → Manage deployments → Edit → New
version** so the URL stays the same.

## Versions and rolling back

| Version | What | Saved as |
| --- | --- | --- |
| v1 | The site before the persona-review fixes | branch `v1`, commit `5997bd4` |
| v2 | The persona-review fixes, one commit each | branch `v2`, once it is live |

**Fastest, no code:** in Vercel open `superic-site` → Deployments, find the
production deployment of commit `5997bd4` and choose **Instant Rollback**. New
pushes to `main` then stay off the live site until you undo the rollback there.

**In git, all of v2:**

```bash
git revert --no-edit origin/v1..origin/v2
```

**One fix only:**

| To bring back | Do this |
| --- | --- |
| Reels & training in the menus | remove the `hidden` line in `src/lib/nav.ts` |
| Dune Rider on the homepage | set `HOMEPAGE_BUILD` to `"dune-rider"` in `src/lib/projects.ts` |
| The site without the countdown walkthrough | `git revert` the commit "add a plain-English walkthrough" |
| The old social links | not recommended: they opened front pages. Add real addresses in `src/lib/social.ts` |

The first two each have a browser test in `e2e/routes.spec.ts` to update.

Push `main` afterwards and Vercel deploys the result. Don't force-push `main`,
and don't move or delete the `v1` branch.

## Deploying to Vercel

1. The Vercel project `superic-site` is linked to this repo: pushes to `main`
   deploy to production, other branches and PRs get preview URLs. `vercel.json`
   sets bun, the build and SPA rewrites — no other settings needed.
2. Add `SIGNUP_SHEET_URL` under Environment Variables (Production and Preview) —
   see [Setting up the sheet](#setting-up-the-sheet-once-5-minutes).
3. **Sanity CORS:** in sanity.io/manage → project `qs95bq7w` → API → CORS
   origins, add every origin the site is served from — the production domain,
   your `*.vercel.app` URLs, and `http://localhost:8080` for local dev. Without
   this the browser blocks Sanity and the blog / field notes render empty.
4. Point the domain at Vercel, then submit one real signup and confirm a row
   appears on the sheet's "Signups" tab.
