/* Drawing kit for the road scenes: hard-edged pixels, no antialiasing. */
const mod = (a: number, n: number) => ((a % n) + n) % n,
  lerp = (a: number, b: number, t: number) => a + (b - a) * t,
  clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const hash = (a: number, b = 0) => {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const rgb = (c: number[], k = 1) => `rgb(${c.map((v) => Math.round(clamp(v * k, 0, 255))).join()})`;
/** The header panel colour (--terminal-black), so scenes melt into the copy side. */
const BG = [17, 17, 19];

const mix = (a: number[], b: number[], t: number) => a.map((v, i) => lerp(v, b[i], t));

/* hard-edged convex polygon fill: no antialiasing, so pixels stay pixels */
function poly(g: any, pts: number[][], col: string) {
  let y0 = Infinity,
    y1 = -Infinity;
  for (const p of pts) {
    y0 = Math.min(y0, p[1]);
    y1 = Math.max(y1, p[1]);
  }
  y0 = Math.max(0, Math.round(y0));
  y1 = Math.min(g.canvas.height, Math.round(y1));
  g.fillStyle = col;
  for (let y = y0; y < y1; y++) {
    const c = y + 0.5;
    let a = Infinity,
      b = -Infinity;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i],
        q = pts[(i + 1) % pts.length];
      if (p[1] <= c !== q[1] <= c) {
        const x = p[0] + ((c - p[1]) / (q[1] - p[1])) * (q[0] - p[0]);
        a = Math.min(a, x);
        b = Math.max(b, x);
      }
    }
    if (b >= a) {
      const xa = Math.round(a);
      g.fillRect(xa, y, Math.max(1, Math.round(b) - xa), 1);
    }
  }
}
function line(g: any, x0: number, y0: number, x1: number, y1: number, col: string, dash = 0) {
  g.fillStyle = col;
  const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)));
  if (n > 3000) return;
  for (let i = 0; i <= n; i++) {
    if (dash && i % (dash * 2) >= dash) continue;
    g.fillRect(Math.round(lerp(x0, x1, i / n)), Math.round(lerp(y0, y1, i / n)), 1, 1);
  }
}
function stars(g: any, w: number, h: number, col: number[], n = 40) {
  for (let i = 0; i < n; i++) {
    g.fillStyle = rgb(col, 0.25 + hash(i, 3) * 0.5);
    g.fillRect(Math.floor(hash(i, 1) * w), Math.floor(hash(i, 2) * h), 1, 1);
  }
}

export { mod, lerp, clamp, hash, rgb, BG, mix, poly, line, stars };
