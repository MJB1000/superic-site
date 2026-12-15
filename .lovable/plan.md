

## Warm Complementary Tint — Lighten the Dark Palette

Shift all neutral grey CSS variables in `src/index.css` from pure neutral (hue 0, saturation 0%) to a subtle warm amber tint (hue ~35, saturation 3-6%). Lightness bumps ~1% across the board. Signal Green stays untouched as the accent.

### Changes (single file: `src/index.css`)

| Token | Current | New |
|---|---|---|
| `--background`, `--terminal-black`, `--sidebar-background` | `0 0% 7%` | `35 5% 8%` |
| `--card`, `--secondary`, `--popover`, `--surface`, `--sidebar-accent` | `0 0% 11%` | `35 4% 12%` |
| `--muted`, `--input` | `0 0% 15%` | `35 3% 16%` |
| `--border`, `--surface-border` | `0 0% 18%` | `35 5% 20%` |
| `--sidebar-border` | `0 0% 10%` | `35 4% 11%` |
| `--body-text` | `0 0% 75%` | `35 3% 76%` |
| `--secondary-text` | `0 0% 55%` | `35 2% 57%` |
| `--muted-text` | `0 0% 38%` | `35 2% 40%` |

Everything else (Signal Green tokens, foreground whites, destructive red) stays as-is. No other files need changes — Tailwind already references these variables.

