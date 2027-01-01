import * as React from 'react';
import { outline, solid as solidArt, sections } from './icon-art';

const cx = (...c: any[]) => c.filter(Boolean).join(' ');

/** Turn a bitmap into one path per ink, whole cells only. */
const cache: Record<string, Record<string, string>> = {};
const toPaths = (art: string) => {
  if (cache[art]) return cache[art];
  const out: Record<string, string> = {};
  art.trim().split('\n').forEach((row, y) => {
    for (const m of row.matchAll(/([^.])\1*/g)) out[m[1]] = (out[m[1]] || '') + `M${m.index} ${y}h${m[0].length}v1h-${m[0].length}z`;
  });
  return (cache[art] = out);
};
/** Only whole multiples of the 16 cell grid stay sharp. */
const snap = (size: any) => Math.max(1, Math.round((Number(size) || 16) / 16)) * 16;
const a11y = (label?: string) => (label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true as const });
const svgBase = { shapeRendering: 'crispEdges' as const, focusable: false as any };

export const iconNames: string[] = Object.keys(outline);

export function Icon({ name, size = 16, solid, label, className, children, ...rest }: any) {
  const art = (solid && solidArt[name]) || outline[name];
  if (!art) return null;
  const px = snap(size);
  return (
    <svg {...rest} {...svgBase} {...a11y(label)} className={cx('ses-icon', name === 'loader' && 'ses-icon--loader', className)} width={px} height={px} viewBox="0 0 16 16">
      <path fill="currentColor" d={toPaths(art)['#']} />
    </svg>
  );
}

const inks: Record<string, string> = {
  g: 'var(--primary)', n: 'var(--foreground)', w: 'var(--primary-foreground)',
  o: 'var(--scene-orange)', b: 'var(--scene-blue)', t: 'var(--scene-timber)', r: 'var(--scene-red)',
};

export function SectionIcon({ name = 'build', size = 32, label, className, ...rest }: any) {
  const art = sections[name];
  if (!art) return null;
  const px = snap(size);
  return (
    <svg {...rest} {...svgBase} {...a11y(label)} className={cx('ses-icon', className)} width={px} height={px} viewBox="0 0 16 16">
      {Object.entries(toPaths(art)).map(([ink, d]) => <path key={ink} fill={inks[ink]} d={d} />)}
    </svg>
  );
}

/* Hills: a 160 cell tile that repeats sideways without a join. */
const hillCols = 160;
const hillRows = 14;
const ridge = (base: number, waves: number[][]) => {
  let d = '';
  let from = 0;
  const top = (x: number) => hillRows - Math.round(base + waves.reduce((s, [k, amp, ph]) => s + amp * Math.sin((2 * Math.PI * k * x) / hillCols + ph), 0));
  for (let x = 1; x <= hillCols; x++) {
    if (x === hillCols || top(x) !== top(from)) {
      d += `M${from} ${top(from)}h${x - from}V${hillRows}h-${x - from}z`;
      from = x;
    }
  }
  return d;
};
const hills = [
  { d: ridge(8.5, [[3, 2.6, 0.4], [7, 1.6, 1.9], [13, 0.7, 0]]), fill: 'var(--signal-green-deep)', o: 0.45 },
  { d: ridge(5, [[4, 1.6, 2.2], [9, 1.2, 0.6]]), fill: 'var(--signal-green)', o: 0.3 },
  { d: ridge(2.2, [[5, 0.9, 1.1], [11, 0.8, 2.6]]), fill: 'var(--signal-green-light)', o: 0.22 },
];

export function PixelHills({ cell = 4, opacity, className, style, ...rest }: any) {
  const id = 'ses-hills-' + React.useId().replace(/[^\w-]/g, '');
  const px = Math.max(1, Math.round(cell));
  return (
    <svg {...rest} {...svgBase} aria-hidden className={cx('ses-pixel-hills', className)} width="100%" height={hillRows * px} style={{ opacity, ...style }}>
      <defs>
        <pattern id={id} width={hillCols} height={hillRows} patternUnits="userSpaceOnUse" patternTransform={`scale(${px})`}>
          {hills.map((h, i) => <path key={i} d={h.d} style={{ fill: h.fill }} opacity={h.o} />)}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/* Road: 80 x 30 cells, every row a whole number of cells wide. */
const roadRows = Array.from({ length: 30 }, (_, y) => ({ y, half: 3 + Math.round((y * 34) / 29), edge: y < 10 ? 1 : y < 21 ? 2 : 3 }));
const roadDashes = [[1, 1, 1], [4, 2, 1], [9, 3, 1], [16, 5, 2], [25, 5, 3]];

export function PixelRoad({ cell = 4, opacity, className, style, ...rest }: any) {
  const px = Math.max(1, Math.round(cell));
  const row = (x: number, y: number, w: number) => `M${x} ${y}h${w}v1h-${w}z`;
  return (
    <svg {...rest} {...svgBase} aria-hidden className={cx('ses-pixel-road', className)} width={80 * px} height={30 * px} viewBox="0 0 80 30" style={{ opacity, ...style }}>
      <path d={roadRows.map((r) => row(40 - r.half, r.y, r.half * 2)).join('')} style={{ fill: 'var(--scene-road)' }} />
      <path d={roadRows.map((r) => row(40 - r.half, r.y, r.edge) + row(40 + r.half - r.edge, r.y, r.edge)).join('')} style={{ fill: 'var(--signal-green)' }} />
      <path d={roadDashes.map(([y, h, w]) => `M${40 - w} ${y}h${w * 2}v${h}h-${w * 2}z`).join('')} style={{ fill: 'var(--signal-green-light)' }} />
    </svg>
  );
}

export function PixelRule({ className, ...rest }: any) {
  return <div {...rest} aria-hidden="true" className={cx('ses-pixel-rule', className)} />;
}

const arrowWidths = [1, 3, 4, 5, 7, 8, 8, 7, 5, 4, 3, 1];

export function PixelArrow({ dir = 'right', scale = 1, className, ...rest }: any) {
  const flat = dir === 'up' || dir === 'down';
  const back = dir === 'left' || dir === 'up';
  const k = Math.max(1, Math.round(scale));
  const d = arrowWidths.map((w, i) => {
    const at = back ? 8 - w : 0;
    return flat ? `M${i} ${at}h1v${w}h-1z` : `M${at} ${i}h${w}v1h-${w}z`;
  }).join('');
  return (
    <svg {...rest} {...svgBase} aria-hidden className={cx('ses-pixel-arrow', className)} width={(flat ? 12 : 8) * k} height={(flat ? 8 : 12) * k} viewBox={flat ? '0 0 12 8' : '0 0 8 12'}>
      <path fill="currentColor" d={d} />
    </svg>
  );
}

export function PixelCorners({ always, className, ...rest }: any) {
  return <span {...rest} aria-hidden="true" className={cx('ses-pixel-corners', always && 'ses-pixel-corners--always', className)} />;
}

const carParts: [number, number, number, number, string][] = [
  [3, 1, 8, 1, 'signal-green-light'], [2, 2, 10, 1, 'signal-green-light'], [4, 2, 3, 1, 'scene-glass'], [8, 2, 3, 1, 'scene-glass'],
  [0, 3, 15, 3, 'signal-green-light'], [15, 4, 1, 1, 'scene-headlight'], [0, 4, 1, 1, 'scene-red'], [1, 6, 14, 1, 'signal-green-deep'],
  [2, 6, 3, 3, 'terminal-black'], [11, 6, 3, 3, 'terminal-black'], [3, 7, 1, 1, 'scene-steel'], [12, 7, 1, 1, 'scene-steel'],
];

export function PixelCar({ cell = 3, className, ...rest }: any) {
  const px = Math.max(1, Math.round(cell));
  return (
    <svg {...rest} {...svgBase} aria-hidden className={cx('ses-pixel-car', className)} width={16 * px} height={9 * px} viewBox="0 0 16 9">
      {carParts.map(([x, y, w, h, c], i) => <rect key={i} x={x} y={y} width={w} height={h} style={{ fill: `var(--${c})` }} />)}
    </svg>
  );
}

export function PixelStep({ n, label, className, children, ...rest }: any) {
  const v = n ?? children;
  const text = /^\d$/.test(String(v)) ? `0${v}` : v;
  return <span {...rest} {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })} className={cx('ses-pixel-step', className)}>{text}</span>;
}
