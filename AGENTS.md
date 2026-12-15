# Project rules

- Render the homepage from `src/pages/Index.tsx` at `/`: the 8-bit "SUPER EYE SEE" CRT night-drive design, ported from the SuperEyeSee V2 Lovable project on 2026-12-15. It is the only homepage: alternate variants (`/v3`, `/v4`, `/v4-matrix`) stay removed — do not reintroduce them.
- Every signup form reuses the existing subscription transport (`NewsletterForm` → `/api/subscribe` → Google Sheet). A `source` label distinguishes each form's purpose; do not introduce another service.
