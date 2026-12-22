import { mod, clamp, hash, rgb, BG, line } from "./kit";

/* 04 DISCOVERIES: a survey map unrolling forever, your route drawn across it */
export function map(g, w, h, t, cx) {
  const L = [214, 206, 184],
    GR = [45, 220, 163],
    OR = [255, 150, 54],
    scroll = t * 10,
    s0 = Math.floor(scroll),
    W = w + 1;
  const H = (x, y) =>
    Math.sin(x * 0.021 + y * 0.013) +
    Math.sin(x * 0.011 - y * 0.034 + 2) +
    0.6 * Math.sin(x * 0.047 + y * 0.041 + Math.sin(x * 0.009) * 2) +
    0.5 * Math.cos(y * 0.062 - x * 0.016);
  let prev = new Int8Array(W);
  for (let x = 0; x < W; x++) prev[x] = Math.floor((H(x + s0, -1) + 4) * 2.7);
  for (let y = 0; y < h; y++) {
    let l = Math.floor((H(s0 - 1, y) + 4) * 2.7);
    for (let x = 0; x < w; x++) {
      const c = Math.floor((H(x + s0, y) + 4) * 2.7);
      if (c !== l || c !== prev[x]) {
        const m = Math.max(c, l, prev[x]);
        g.fillStyle = rgb(L, m % 4 === 0 ? 0.62 : 0.27);
        g.fillRect(x, y, 1, 1);
      }
      l = c;
      prev[x] = c;
    }
  }
  g.fillStyle = rgb(L, 0.1);
  for (let x = -mod(s0, 40); x < w; x += 40) g.fillRect(x, 0, 1, h);
  for (let y = 20; y < h; y += 40) g.fillRect(0, y, w, 1);
  const ry = (x) => h * 0.52 + h * 0.19 * Math.sin(x * 0.024) + h * 0.1 * Math.sin(x * 0.053 + 1.3);
  for (let x = 0; x < w; x++) {
    const y = ry(x + s0),
      n = ry(x + s0 + 1),
      y0 = Math.round(Math.min(y, n)),
      k = Math.max(1, Math.round(Math.abs(y - n)));
    g.fillStyle = rgb(BG);
    g.fillRect(x, y0 - 3, 1, k + 7);
    if (x <= cx) {
      g.fillStyle = rgb(GR);
      g.fillRect(x, y0 - 1, 1, k + 2);
    } else if (mod(x + s0, 9) < 5) {
      g.fillStyle = rgb(GR, 0.62);
      g.fillRect(x, y0, 1, k + 1);
    }
  }
  const D = 78;
  for (let i = Math.floor(s0 / D) - 1; i < (s0 + w) / D + 1; i++) {
    const wx = i * D + hash(i, 2) * 26,
      x = Math.round(wx - s0),
      up = mod(i, 2) ? 1 : -1,
      y0 = ry(wx),
      y1 = Math.round(clamp(y0 + up * h * (0.2 + hash(i, 4) * 0.08), 14, h - 10)),
      found = x <= cx,
      since = (cx - x) / 10;
    line(g, x, Math.round(y0 + up * 4), x, y1 - up * 4, rgb(found ? OR : L, found ? 0.9 : 0.45), 2);
    const c = found ? rgb(OR) : rgb(L, 0.75);
    g.fillStyle = rgb(BG);
    g.fillRect(x - 5, y1 - 5, 11, 11);
    if (found) {
      const pop = since < 0.35 ? 1 : 0;
      g.fillStyle = c;
      g.fillRect(x - 3 - pop, y1 - 3 - pop, 7 + pop * 2, 7 + pop * 2);
      g.fillStyle = rgb(BG);
      g.fillRect(x - 1, y1 - 1, 3, 3);
      if (since < 1.4) {
        const r = Math.round(5 + since * 9);
        g.fillStyle = rgb(OR, 1 - since / 1.5);
        for (const [a, b] of [
          [r, 0],
          [-r, 0],
          [0, r],
          [0, -r],
        ])
          g.fillRect(x + a - (a ? 0 : 1), y1 + b - (b ? 0 : 1), a ? 2 : 3, b ? 2 : 3);
      }
    } else
      for (let k = -3; k <= 3; k++) {
        g.fillStyle = c;
        g.fillRect(x + k, y1 + k, 1, 1);
        g.fillRect(x + k, y1 - k, 1, 1);
      }
  }
  const y = Math.round(ry(cx + s0));
  g.fillStyle = rgb(BG);
  g.fillRect(cx - 5, y - 5, 11, 11);
  g.fillStyle = rgb([255, 255, 255]);
  g.fillRect(cx - 4, y - 4, 9, 9);
  g.fillStyle = rgb(GR);
  g.fillRect(cx - 2, y - 2, 5, 5);
}
