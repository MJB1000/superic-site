---
name: Visual direction
description: The night-drive metaphor, one looping scene per stop, and where metaphors are not used
type: preference
---
# The site is one night drive

The homepage hero sets the direction: a looping 8-bit drive on a CRT, green phosphor on black, with one clear metaphor (the journey). Every other page follows the same thinking, sparingly.

## Rules
- **One looping scene per page, in the header, nowhere else.** Each section is a different take on the same endless road: canvas loops drawn by `RoadLoop` in `src/design-system`. The newsletter keeps its small SVG scene (`PostcardScene`). Everything holds a still frame under reduced motion.
- **Each loop has one idea, one steady forward motion and no visible join.** Scenes are pure functions of time. Reels repeats every `LOOP_SECONDS`, so every motion in it must complete whole cycles in that time; the others never repeat.
- **What ties the loops together:** chunky hard-edged pixels, the dark panel behind them, green titles, clean bottom edge.
- **Content sections get no metaphor.** Cards, lists, examples and forms stay plain and readable. A section can carry its identity with its static 16x16 pixel icon (`SectionIcon`) next to its step number, and that's all.
- **Each section has exactly one motif**, set in `src/lib/nav.ts` (`scene` and `icon`). Header scene and icon always come from there, so the sidebar, cards, steps and page header agree.
- **Palette:** greens from `tokens.css`, road slate, amber and orange across the site. Header loops may each add their own look (amber wireframe, blue isometric, dusk colours, map ivory); those hues stay inside the header.
- **On phones** the scene sits under the header copy, never behind text.

## The stops
| Where | Scene name | Scene | Means |
|---|---|---|---|
| Home hero | (hero) | night drive (`NightDrive summit`) with the logo's eye on the mountain, searching left and right | the journey, and someone keeping watch |
| 01 Live builds | `build` | the road builds itself: slabs drop and lock in ahead of you | the road is built as I go |
| 02 Systems & workflows (+ posts, categories) | `city` | an endless isometric city with traffic routing through it | a workflow is a system of roads |
| 03 Reels & training | `reels` | driver's seat at dusk, thumb scrolling reels of one person giving one talk; the car drives itself | AI does the boring driving while you watch |
| 04 Discoveries (+ Good reads) | `map` | a survey map unrolling; the route draws itself and marks each find | finds along the way |
| Newsletter | `postcard` | a letter lands in a roadside mailbox; the flag pops up | postcards from the road |
| 404 | dead end | the road ends at a barrier and a detour sign | wrong turn |

Small road touches that are not scenes: the "next exit" signs between sections, the signup car driving off, the footer horizon.
