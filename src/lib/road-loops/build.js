import { lerp, clamp, hash, rgb, BG, mix, poly, line, stars } from "./kit";

/* 01 LIVE BUILDS: slabs fall out of the sky and lock in just ahead of you */
export function build(g, w, h, t, cx) {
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
