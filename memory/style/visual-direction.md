---
name: Visual direction
description: The night-drive metaphor, one looping scene per stop, and where metaphors are not used
type: preference
---
# The site is one night drive

The homepage hero sets the direction: a looping 8-bit drive on a CRT, green phosphor on black, with one clear metaphor (the journey). Every other page follows the same thinking, sparingly.

## Rules
- **One looping scene per page, in the header, nowhere else.** Scenes live in `src/components/scenes/Scenes.tsx` (480x220 pixel SVGs) and animate only through the `.scene-*` classes in `src/index.css`, which switch off under reduced motion.
- **Content sections get no metaphor.** Cards, lists, examples and forms stay plain and readable. A section can carry its identity with its static 16x16 pixel icon (`SectionIcon`) next to its step number, and that's all.
- **Each section has exactly one motif**, set in `src/lib/nav.ts` (`motif`). Header scene and icon always come from that motif, so the sidebar, cards, steps and page header agree.
- **Palette:** greens from `bit-palette.ts`, road slate `ROAD_SURFACE`, plus the construction accents amber `#f59e0b` and orange `#f97316` for signs and cones only. No new hues.
- **On phones** the scene sits under the header copy, never behind text.

## The stops
| Where | Motif | Scene | Means |
|---|---|---|---|
| Home hero | (hero) | CRT night drive (`crt-drive.js`) | the journey |
| 01 Live builds | `roadworks` | a steamroller lays road tiles; cones blink | the road is built as I go |
| 02 Systems & workflows (+ posts, categories) | `interchange` | top-down route: traffic flows IN → AI → EDIT → SHIP with a review loop | a workflow is a route |
| 03 Reels & training | `drivein` | a tall reel playing on a drive-in screen | watch the short version |
| 04 Discoveries (+ Good reads) | `roadside` | signposts, a book billboard, a neon OPEN sign pass by | finds along the way |
| Newsletter | `postcard` | a letter lands in a roadside mailbox; the flag pops up | postcards from the road |
| 404 | dead end | the road ends at a barrier and a detour sign | wrong turn |

Small road touches that are not scenes: the "next exit" signs between sections, the signup car driving off, the footer horizon.
