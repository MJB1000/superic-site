import { mod, lerp, hash, rgb, poly, line } from "./kit";

/* 02 SYSTEMS: an isometric grid that never ends, traffic routing itself */
export function city(g, w, h, t, cx) {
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
