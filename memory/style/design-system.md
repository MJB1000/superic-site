---
name: Design System
description: Where the site's look comes from, and the rules that are easy to break
type: design
---
The look is `src/design-system` (delivered 2026-12-30, applied to the site 2027-01-01). Its README lists what differs from the delivered copy.

- Build from its components and tokens. Square corners, no shadows on cards, nothing moves on card hover.
- Hook Turn only for signs and titles up to 30 characters; longer titles switch to Inter by themselves. Smallest text is 12px.
- One looping scene per page, in the header, with a pause button. Everything stops under reduced motion.
- One main button per view.
- Each section page ends with a green "next exit" sign; signups end with "You're in. See you down the road." and a car driving off; the 404 is "Wrong turn."
- Tailwind is still installed for layout and `components/ui`. Its colours point at the same tokens and its base reset is off.
