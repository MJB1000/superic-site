---
name: Homepage Layout
description: Sections and constraints for the 8-bit homepage
type: feature
---
Design: SuperEyeSee V2 (ported from Lovable 2026-12-15), refined 2026-12-16 into a "follow the project" page.
Order: dark CRT hero (SUPER / EYE / SEE, the promise as the h1, the searching eye on the mountain, "Stay updated" signup, source "hero") → section bar (the four sections from `src/lib/nav.ts`, numbered 01–04) → "Follow the build" (`BuildSteps`, examples in `src/pages/Index.tsx` and `src/components/home`): one row per section, a one-line description plus a real example (`HOMEPAGE_BUILD` from `projects.ts`, the latest write-up, Instagram, the stack + a tool from `tools.ts`) → dark closing panel ("Follow the build", source "home-newsletter", WhatsApp link when it has an address) → footer (its signup block is hidden on / and /newsletter).
Keep sections condensed: one line + one example each. Examples must come from real site content, never invented.
Lead with a tool a marketer can use today, not a game (persona review, 2026-12-29).
Open items: LinkedIn, X and WhatsApp addresses are empty in `src/lib/social.ts`, so those links are hidden; framedrop.app is unreachable, so its card shows a "no signal" placeholder.
