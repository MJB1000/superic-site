# Super Eye See design system

The brand library: colours, type, the Hook Turn font, logo, icons, components
and motion. Copied from the design system delivered on 2026-12-30. Import from
`@/design-system`; every component and its props are plain React.

- `tokens.css`: every colour, size and font. Light is the default; anything inside
  `data-theme="dark"` uses the dark values.
- `css/`: one file per layer. `src/`: the components.
- ESLint skips this folder, so keep edits small and list them here.

## Changed from the delivered copy

- `navigation.tsx` reads the section list from `src/lib/nav.ts` instead of holding its own.
- `motion.tsx` has a fourth road scene, `reels` (from `src/lib/road-loops`), for the hidden Reels page.
- `NightDrive summit` adds a mountain with the logo's eye on top, looking left and
  right like the logo does (`motion-drive.ts`, `summitEye` in `logo-art.ts`,
  `.ses-summit-eye` in `40-motion.css`). The mountain is a far landmark: it, the
  stars, the hills and the road's far end swing together as the road bends, and the hills
  stream outwards from the road's end (`sway` and the hill layers in `motion-drive.ts`).
  The eye stops with the pause button and under reduced motion.
- `motion-roads.ts` is not type-checked.
