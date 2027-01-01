// @ts-nocheck
import { mod, lerp, clamp, hash, rgb, BG, mix, poly, line, stars } from './motion-kit';

/* 01 LIVE BUILDS: slabs fall out of the sky and lock in just ahead of you */
export function build(g: any, w: number, h: number, t: number, cx: number) {
  const A = [255, 176, 56],
    hz = Math.round(h * 0.4),
    F = h * 0.62,
    HALF = 1.25,
    L = 1.15,
    travel = t * 1.5;
  stars(g, w, hz - 6, A, 46);
  const X = (x, z) => cx + (x * F * 1.25) / z,
    Y = (z, lift = 0) => hz + ((1 - lift) * F) / z;
  for (let i = -14; i <= 14; i++) line(g, X(i * 1.6, 26), Y(26), X(i * 1.6, 0.9), Y(0.9), rgb(A, 0.13));
  const first = Math.floor(travel / L);
  for (let i = first + 22; i >= first; i--) {
    const z = (i + 1) * L - travel + 0.55;
    if (z < 0.6) continue;
    const y = Math.round(Y(z));
    g.fillStyle = rgb(A, clamp(0.34 - z * 0.012, 0.07, 0.3));
    g.fillRect(0, y, w, 1);
  }
  g.fillStyle = rgb(A, 0.6);
  g.fillRect(0, hz, w, 1);
  line(g, X(-HALF, 26), Y(26), X(-HALF, 1), Y(1), rgb(A, 0.5), 2);
  line(g, X(HALF, 26), Y(26), X(HALF, 1), Y(1), rgb(A, 0.5), 2);
  const LAND = 2.5,
    FALL = 8;
  for (let i = first + 12; i >= first - 1; i--) {
    const zn = i * L - travel + 0.62,
      zf = zn + L * 0.93;
    if (zf < 0.62) continue;
    const z = Math.max(zn, 0.62);
    const p = clamp((FALL - zn) / (FALL - LAND));
    if (p <= 0) continue;
    const e = p * p * (3 - 2 * p),
      lift = (1 - e) * 2.3,
      side = (hash(i, 9) - 0.5) * (1 - e) * 3;
    const P = [
      [X(-HALF + side, zf), Y(zf, lift)],
      [X(HALF + side, zf), Y(zf, lift)],
      [X(HALF + side, z), Y(z, lift)],
      [X(-HALF + side, z), Y(z, lift)],
    ];
    const flash = clamp(1 - Math.abs(zn - LAND + 0.25) / 0.55),
      k = lerp(0.75, 0.27, e) + flash * 0.55;
    poly(
      g,
      P.map(([x, y]) => [x, y + Math.max(1, (3 / z) * 1.2)]),
      rgb(A, k * 0.45),
    );
    poly(g, P, rgb(mix(BG, A, clamp(k))));
    line(g, ...P[0], ...P[3], rgb(A, 0.95));
    line(g, ...P[1], ...P[2], rgb(A, 0.95));
    line(g, ...P[0], ...P[1], rgb(A, 0.55 + flash * 0.45));
    const m = (z + zf) / 2;
    if (e > 0.6)
      poly(
        g,
        [
          [X(side - 0.05, zf), Y(zf, lift)],
          [X(side + 0.05, zf), Y(zf, lift)],
          [X(side + 0.05, lerp(z, zf, 0.45)), Y(lerp(z, zf, 0.45), lift)],
          [X(side - 0.05, lerp(z, zf, 0.45)), Y(lerp(z, zf, 0.45), lift)],
        ],
        rgb([255, 232, 190]),
      );
  }
}

/* 02 SYSTEMS: an isometric grid that never ends, traffic routing itself */
export function city(g: any, w: number, h: number, t: number, cx: number) {
  const B = [110, 185, 255],
    GR = [45, 220, 163],
    S = 7,
    P = 8,
    R = 3,
    cu = t * 1.5,
    cv = t * 0.5,
    oy = h * 0.52;
  const sx = (u, v) => cx + (u - cu - (v - cv)) * S,
    sy = (u, v, z = 0) => oy + (u - cu + (v - cv)) * S * 0.5 - z * S;
  g.fillStyle = rgb([14, 20, 31]);
  g.fillRect(0, 0, w, h);
  const N = Math.ceil((w / S + (h * 2) / S) / P / 1.5) + 2,
    bu = Math.floor(cu / P),
    bv = Math.floor(cv / P),
    far = Math.hypot(w, h);
  const vis = (u, v) => {
    const x = sx(u, v),
      y = sy(u, v);
    return x > -90 && x < w + 90 && y > -60 && y < h + 90;
  };
  const cells = [];
  for (let a = -N; a <= N; a++)
    for (let b = -N; b <= N; b++) {
      const i = bu + a,
        j = bv + b;
      if (vis(i * P + P / 2, j * P + P / 2)) cells.push([i, j]);
    }
  cells.sort((p, q) => p[0] + p[1] - (q[0] + q[1]));
  for (const [i, j] of cells) {
    const u = i * P,
      v = j * P;
    const q = (a, b, c, d) => [
      [sx(a, b), sy(a, b)],
      [sx(c, b), sy(c, b)],
      [sx(c, d), sy(c, d)],
      [sx(a, d), sy(a, d)],
    ];
    poly(g, q(u, v, u + P + 0.1, v + R), rgb([34, 42, 56]));
    poly(g, q(u, v, u + R, v + P + 0.1), rgb([34, 42, 56]));
    for (const [a, b, c, d] of [
      [u + R, v, u + P, v],
      [u + R, v + R, u + P, v + R],
      [u, v + R, u, v + P],
      [u + R, v + R, u + R, v + P],
    ])
      line(g, sx(a, b), sy(a, b), sx(c, d), sy(c, d), rgb(B, 0.5));
  }
  for (const [i, j] of cells) {
    const u = i * P,
      v = j * P;
    for (let k = R + 0.4; k < P - 0.4; k += 1.6) {
      for (const [a, b, c, d] of [
        [u + k, v + R / 2, u + k + 0.7, v + R / 2],
        [u + R / 2, v + k, u + R / 2, v + k + 0.7],
      ])
        line(g, sx(a, b), sy(a, b), sx(c, d), sy(c, d), rgb([200, 215, 235], 0.75));
    }
  }
  const cars = (i, j) => {
    const out = [];
    for (const ax of [0, 1])
      for (let n = 0; n < 2; n++) {
        const lane = ax ? i : j;
        if (hash(lane, ax * 7 + n) < 0.12) continue;
        const dir = n ? 1 : -1,
          sp = (2.6 + hash(lane, n + 4) * 2) * dir,
          pos = mod(hash(lane, n + 11) * 24 + t * sp, P * 3),
          idx = ax ? j : i;
        const along = mod(idx, 3) * P;
        if (pos >= along && pos < along + P) {
          const q = (ax ? j : i) * P + pos - along,
            off = n ? 0.75 : 2.25;
          out.push(ax ? [i * P + off, q, ax, dir] : [q, j * P + off, ax, dir]);
        }
      }
    return out;
  };
  for (const [i, j] of cells) {
    for (const [u, v, ax, dir] of cars(i, j)) {
      for (let k = 9; k >= 0; k--) {
        const uu = ax ? u : u - dir * k * 0.3,
          vv = ax ? v - dir * k * 0.3 : v;
        g.fillStyle = k ? rgb(GR, 0.75 - k * 0.07) : rgb([190, 255, 228]);
        g.fillRect(Math.round(sx(uu, vv)) - 1, Math.round(sy(uu, vv)) - (k ? 0 : 2), k ? 2 : 4, k ? 1 : 3);
      }
    }
    const m = R + 0.55,
      u = i * P + m,
      v = j * P + m,
      s = P - m - 0.55,
      ht = 0.5 + Math.floor(hash(i, j) * 4) * 0.55 + (hash(i, j + 50) > 0.88 ? 1.2 : 0);
    const T = [
        [sx(u, v), sy(u, v, ht)],
        [sx(u + s, v), sy(u + s, v, ht)],
        [sx(u + s, v + s), sy(u + s, v + s, ht)],
        [sx(u, v + s), sy(u, v + s, ht)],
      ],
      G = [
        [sx(u + s, v), sy(u + s, v)],
        [sx(u + s, v + s), sy(u + s, v + s)],
        [sx(u, v + s), sy(u, v + s)],
      ];
    poly(g, [T[1], T[2], G[1], G[0]], rgb([21, 38, 64]));
    poly(g, [T[3], T[2], G[1], G[2]], rgb([31, 57, 94]));
    poly(g, T, rgb([44, 80, 128]));
    for (let q = 0; q < 4; q++) line(g, ...T[q], ...T[(q + 1) % 4], rgb(B, q === 0 || q === 3 ? 0.55 : 0.95));
    if (hash(i, j + 20) > 0.45) {
      const c = (k) => [lerp(T[0][0], T[2][0], 0.5), lerp(T[0][1], T[2][1], 0.5)],
        [x, y] = c();
      const on = mod(t * 0.8 + hash(i, j) * 5, 2) < 1;
      g.fillStyle = on ? rgb(GR) : rgb(B, 0.7);
      g.fillRect(Math.round(x) - 1, Math.round(y) - 1, 3, 2);
    }
  }
}

/* The map's contour lines never change, only scroll. Each world column is drawn once
 * into a strip as wide as the view and used until it leaves. */
const height = (x: number, y: number) =>
  Math.floor((Math.sin(x * 0.021 + y * 0.013) + Math.sin(x * 0.011 - y * 0.034 + 2) + 0.6 * Math.sin(x * 0.047 + y * 0.041 + Math.sin(x * 0.009) * 2) + 0.5 * Math.cos(y * 0.062 - x * 0.016) + 4) * 2.7);
const strips = new WeakMap<object, any>();
function contours(g: any, w: number, h: number, s0: number, ink: number[]) {
  let s = strips.get(g.canvas);
  if (!s || s.w !== w || s.h !== h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    strips.set(g.canvas, (s = { w, h, c, g: c.getContext('2d'), from: 0, to: 0 }));
  }
  if (!s.g) return;
  const fresh = s0 < s.from || s0 >= s.to;
  for (let wx = fresh ? s0 : s.to; wx < s0 + w; wx++) {
    const x = mod(wx, w);
    s.g.clearRect(x, 0, 1, h);
    let up = height(wx, -1);
    for (let y = 0; y < h; y++) {
      const c = height(wx, y), l = height(wx - 1, y);
      if (c !== l || c !== up) {
        s.g.fillStyle = rgb(ink, Math.max(c, l, up) % 4 === 0 ? 0.62 : 0.27);
        s.g.fillRect(x, y, 1, 1);
      }
      up = c;
    }
  }
  s.from = s0;
  s.to = s0 + w;
  const cut = mod(s0, w);
  g.drawImage(s.c, cut, 0, w - cut, h, 0, 0, w - cut, h);
  if (cut) g.drawImage(s.c, 0, 0, cut, h, w - cut, 0, cut, h);
}

/* 03 DISCOVERIES: a survey map unrolling forever, your route drawn across it */
export function map(g: any, w: number, h: number, t: number, cx: number) {
  const L = [214, 206, 184],
    GR = [45, 220, 163],
    OR = [255, 150, 54],
    scroll = t * 10,
    s0 = Math.floor(scroll);
  contours(g, w, h, s0, L);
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
