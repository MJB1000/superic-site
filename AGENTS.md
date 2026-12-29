# Project rules

- Render the homepage from `src/pages/Index.tsx` at `/`: the 8-bit "SUPER EYE SEE" CRT night-drive design, ported from the SuperEyeSee V2 Lovable project on 2026-12-15. It is the only homepage: alternate variants (`/v3`, `/v4`, `/v4-matrix`) stay removed — do not reintroduce them.
- Every signup form reuses the existing subscription transport (`NewsletterForm` → `/api/subscribe` → Google Sheet). A `source` label distinguishes each form's purpose; do not introduce another service.
- Keep the site's four sections (Live builds, Systems & workflows, Reels & training, Discoveries) defined once in `src/lib/nav.ts`. The sidebar, mobile menu, homepage card bar, homepage "follow the build" steps and every page header read from it; do not hard-code section names or numbers elsewhere. A section with nothing in it is `hidden` there and drops out of all of them: Reels & training stays hidden until `src/lib/social.ts` lists a reel.
- Link only to real profiles and pages. Social addresses live in `src/lib/social.ts`; one left empty shows nothing.
- Follow `memory/style/visual-direction.md`: one looping header scene per page (from the section's `motif` in `src/lib/nav.ts`, drawn in `src/components/scenes`), static `SectionIcon`s in content, no metaphors in content sections, and every animation off under reduced motion.
