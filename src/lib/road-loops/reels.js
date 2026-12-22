import { mod, lerp, clamp, hash, rgb, BAY, mix, poly, line } from "./kit";

/* 03 REELS: driver's seat at dusk, phone in one hand, thumb scrolling. The reels
 * are one person giving one speech. Everything is drawn by hand. */
/* The car drives itself: nobody holds the wheel, it glows green and the dash says AUTO.
 * Set to false to put the driver's right hand back on the wheel. */
const SELF_DRIVING = true;
const F5 = {
  A: "01110100011000111111100011000110001",
  B: "11110100011000111110100011000111110",
  C: "01111100001000010000100001000001111",
  D: "11110100011000110001100011000111110",
  E: "11111100001000011110100001000011111",
  F: "11111100001000011110100001000010000",
  G: "01111100001000010011100011000101111",
  H: "10001100011000111111100011000110001",
  I: "11111001000010000100001000010011111",
  K: "10001100101010011000101001001010001",
  L: "10000100001000010000100001000011111",
  M: "10001110111010110101100011000110001",
  N: "10001110011010110011100011000110001",
  O: "01110100011000110001100011000101110",
  P: "11110100011000111110100001000010000",
  R: "11110100011000111110101001001010001",
  S: "01111100001000001110000010000111110",
  T: "11111001000010000100001000010000100",
  U: "10001100011000110001100011000101110",
  W: "10001100011000110101101011101110001",
  Y: "10001100010101000100001000010000100",
};
const F3 = {
  S: "111100111001111",
  U: "101101101101111",
  P: "111101111100100",
  E: "111100110100111",
  R: "110101110101101",
  Y: "101101010010010",
  "@": "111101101100111",
};
let KEEP = {};
function keep(g, key, w, h, fn) {
  const id = key + w + "x" + h;
  let c = KEEP[id];
  if (!c) {
    if (Object.keys(KEEP).length > 24) KEEP = {};
    c = KEEP[id] = document.createElement("canvas");
    c.width = w;
    c.height = h;
    fn(c.getContext("2d"));
  }
  g.drawImage(c, 0, 0);
} // art that never moves is drawn once
const px = (g, x, y, w, h, c) => {
  g.fillStyle = c;
  g.fillRect(Math.round(x), Math.round(y), w, h);
};
function text(g, s, x, y, c, small) {
  const F = small ? F3 : F5,
    W = small ? 3 : 5;
  [...s].forEach((ch, i) => {
    const b = F[ch];
    if (b) {
      g.fillStyle = c;
      for (let k = 0; k < b.length; k++)
        if (b[k] === "1") g.fillRect(x + i * (W + 1) + (k % W), y + Math.floor(k / W), 1, 1);
    }
  });
}
const SK = [228, 180, 152],
  SK2 = [203, 150, 124],
  SK3 = [240, 202, 178],
  HA = [88, 65, 48],
  HA2 = [128, 97, 70],
  HA3 = [60, 44, 34],
  ST = [158, 115, 90],
  JK = [27, 27, 33],
  JK2 = [52, 53, 64],
  JK3 = [14, 14, 18],
  GOLD = [222, 176, 72];
const sk = rgb(SK),
  sk2 = rgb(SK2),
  sk3 = rgb(SK3),
  ha = rgb(HA),
  ha2 = rgb(HA2),
  ha3 = rgb(HA3),
  jk = rgb(JK),
  jk2 = rgb(JK2),
  jk3 = rgb(JK3);
const SPEECH = [
  ["I BUILD", "THE AI", "SYSTEMS"],
  ["THAT DO", "THE BORING", "MARKETING", "WORK"],
  ["IN PUBLIC", "FOLLOW", "ALONG"],
  ["AND STEAL", "WHAT", "WORKS"],
];
const SW = 84,
  SH = 156,
  DS = [3.7, 4.3, 4.2, 4.3],
  SUM = DS.reduce((a, b) => a + b),
  DRAG = 54;
const W = (n) => (2 * Math.PI * n) / SUM; // every motion makes a whole number of cycles per loop, so the end meets the start
const eio = (p) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2),
  eo = (p) => 1 - Math.pow(1 - p, 3),
  seg = (t, a, b) => clamp((t - a) / (b - a));
/* where the thumb is and how far the feed has moved, for reel n at local time lt */
function scroll(n, lt) {
  const D = DS[n],
    REST = [5, 136],
    GO = [27, 138],
    UP = [31, 138 - DRAG];
  let p = REST,
    off = 0,
    touch = 0;
  const mv = (a, b, e) => [lerp(a[0], b[0], e), lerp(a[1], b[1], e)];
  if (lt < 0.4) p = mv(UP, REST, eio(lt / 0.4)); // thumb comes back from the last flick
  if (n === 1 && lt > 1.2 && lt < 2.5) {
    const T = [27, 102];
    p = lt < 1.5 ? mv(REST, T, eio(seg(lt, 1.2, 1.5))) : lt < 2.1 ? T : mv(T, REST, eio(seg(lt, 2.1, 2.5)));
    touch = (lt > 1.55 && lt < 1.66) || (lt > 1.78 && lt < 1.9) ? 1 : 0;
    if (!touch && lt > 1.5 && lt < 2.1) p = [T[0] - 1, T[1] + 3];
  } // double tap
  if (n === 3 && lt > 1.1 && lt < 2.6) {
    const H = [30, 108];
    if (lt < 1.4) p = mv(REST, GO, eio(seg(lt, 1.1, 1.4)));
    else if (lt < 1.75) {
      const e = eio(seg(lt, 1.4, 1.75));
      p = mv(GO, H, e);
      touch = 1;
    } else if (lt < 2.25) {
      const e = eio(seg(lt, 1.9, 2.25));
      p = mv(H, GO, e);
      touch = 1;
    } else p = mv(GO, REST, eio(seg(lt, 2.25, 2.6)));
    if (touch) off = GO[1] - p[1];
  } // starts to scroll, changes their mind
  const a = D - 0.95,
    b = D - 0.68,
    c = D - 0.38;
  if (lt > a && lt <= b) p = mv(REST, GO, eio(seg(lt, a, b)));
  else if (lt > b && lt <= c) {
    const e = Math.pow(seg(lt, b, c), 1.6);
    p = mv(GO, UP, e);
    off = DRAG * e;
    touch = 1;
  } else if (lt > c) {
    p = [UP[0], UP[1] - 3 * Math.sin(seg(lt, c, D) * Math.PI)];
    off = DRAG + (SH - DRAG) * eo(seg(lt, c, D));
  }
  return { x: p[0], y: p[1], off: Math.round(off), touch };
}

function body(g, x, y) {
  // y = chin line
  poly(
    g,
    [
      [x - 9, y - 8],
      [x + 9, y - 8],
      [x + 10, y + 12],
      [x - 10, y + 12],
    ],
    sk2,
  );
  px(g, x - 8, y - 2, 16, 3, rgb(SK2, 0.86));
  poly(
    g,
    [
      [x - 12, y + 6],
      [x + 12, y + 6],
      [x + 34, y + 14],
      [x + 41, y + 26],
      [x + 45, y + 90],
      [x - 45, y + 90],
      [x - 41, y + 26],
      [x - 34, y + 14],
    ],
    jk,
  );
  poly(
    g,
    [
      [x - 10, y + 6],
      [x + 10, y + 6],
      [x + 15, y + 30],
      [x + 17, y + 90],
      [x - 17, y + 90],
      [x - 15, y + 30],
    ],
    rgb([238, 240, 244]),
  );
  poly(
    g,
    [
      [x - 9, y + 4],
      [x + 9, y + 4],
      [x + 7, y + 9],
      [x - 7, y + 9],
    ],
    sk,
  );
  px(g, x - 7, y + 9, 14, 2, rgb([206, 210, 220]));
  px(g, x - 9, y + 6, 2, 4, rgb([206, 210, 220]));
  px(g, x + 7, y + 6, 2, 4, rgb([206, 210, 220]));
  for (let i = 0; i < 9; i++) px(g, x - 11 + hash(i, 2) * 18, y + 22 + i * 7, 4, 1, rgb([214, 218, 228]));
  poly(
    g,
    [
      [x - 13, y + 1],
      [x - 9, y + 5],
      [x - 13, y + 28],
      [x - 20, y + 18],
    ],
    jk2,
  );
  poly(
    g,
    [
      [x + 13, y + 1],
      [x + 9, y + 5],
      [x + 13, y + 28],
      [x + 20, y + 18],
    ],
    jk2,
  ); // ribbed collar
  for (let i = 0; i < 8; i++) {
    px(g, x - 17 + i * 0.6, y + 7 + i * 2.4, 5, 1, jk3);
    px(g, x + 12 - i * 0.2, y + 7 + i * 2.4, 5, 1, jk3);
  }
  line(g, x - 14, y + 28, x - 18, y + 90, rgb([150, 152, 162]), 1);
  line(g, x + 14, y + 28, x + 18, y + 90, rgb([150, 152, 162]), 1);
  line(g, x - 33, y + 15, x - 24, y + 11, jk2);
  line(g, x + 33, y + 15, x + 24, y + 11, jk2);
  line(g, x - 30, y + 34, x - 28, y + 62, jk2);
  line(g, x + 30, y + 34, x + 28, y + 62, jk2);
}

function head(g, x, y, talk, blink, look) {
  // y = top of hair, 52 tall
  const half = (r) =>
    r < 1
      ? 9
      : r < 2
        ? 12
        : r < 4
          ? 14
          : r < 33
            ? 16
            : r < 38
              ? 15
              : r < 42
                ? 14
                : r < 45
                  ? 12
                  : r < 48
                    ? 10
                    : r < 50
                      ? 8
                      : 5;
  px(g, x - 18, y + 24, 3, 9, sk);
  px(g, x - 17, y + 26, 2, 5, rgb([206, 128, 112]));
  px(g, x + 15, y + 24, 3, 9, sk);
  px(g, x + 15, y + 26, 2, 5, rgb([206, 128, 112])); // ears
  for (let r = 4; r < 52; r++) {
    const w = half(r);
    px(g, x - w, y + r, w * 2, 1, sk);
    px(g, x + w - 3, y + r, 3, 1, sk2);
  }
  for (let r = 11; r < 18; r++) px(g, x - 7, y + r, 10, 1, sk3);
  px(g, x - 11, y + 30, 4, 3, sk3);
  px(g, x + 6, y + 30, 4, 3, sk3);
  // stubble: beard line up to the sideburns, dithered where it meets the cheek
  for (let r = 30; r < 52; r++) {
    const w = half(r);
    for (let c = -w; c < w; c++) {
      const a = Math.abs(c + 0.5),
        edge = r < 36 ? w - 2.5 : r < 40 ? w - 6 : 0,
        mo = r >= 37 && r < 39 && a < 9;
      if (r >= 43 || a > edge || mo) {
        const soft = (r < 43 && a < edge + 2) || r === 43 || r < 33;
        if (!soft || (r + c) & 1) px(g, x + c, y + r, 1, 1, rgb(ST, r > 47 ? 0.86 : 1));
      }
    }
  }
  px(g, x - 4, y + 45, 8, 3, rgb(ST, 0.86));
  // hair: short sides, longer on top, swept across from a parting on the left
  for (let r = -2; r < 30; r++) {
    const w = r < 0 ? 9 + r * 2 : half(r) + (r > 2 && r < 16 ? 1 : 0);
    for (let c = -w; c < w; c++) {
      const l = r < 8 ? 99 : r < 9 ? -3 : r < 10 ? -7 : r < 11 ? -10 : r < 13 ? -12 : r < 20 ? -13 : -14,
        rr = r < 8 ? -99 : r < 9 ? 6 : r < 10 ? 9 : r < 11 ? 11 : r < 13 ? 12 : r < 20 ? 13 : 14;
      if (c < l || c >= rr) {
        if (r > 23 && (r + c) & 1) continue;
        px(g, x + c, y + r, 1, 1, r > 13 ? rgb(HA, 1.08) : ha);
      }
    }
  }
  for (const [a, b, c, d] of [
    [-11, 5, -3, 0],
    [-7, 6, 2, 0],
    [-2, 7, 7, 1],
    [4, 7, 11, 3],
    [9, 9, 14, 6],
  ])
    line(g, x + a, y + b, x + c, y + d, ha2);
  for (const [a, b, c, d] of [
    [-9, 7, -1, 1],
    [1, 7, 9, 2],
    [-13, 8, -10, 3],
  ])
    line(g, x + a, y + b, x + c, y + d, ha3);
  px(g, x - 5, y - 3, 11, 1, ha);
  px(g, x + 1, y - 3, 6, 1, ha2);
  // brows, eyes
  const up = talk > 1 ? -1 : 0;
  px(g, x - 12, y + 21 + up, 8, 2, ha);
  px(g, x - 12, y + 22 + up, 2, 1, sk);
  px(g, x + 4, y + 21 + up, 8, 2, ha);
  px(g, x + 10, y + 22 + up, 2, 1, sk);
  for (const e of [-12, 5]) {
    if (blink) {
      px(g, x + e, y + 26, 7, 2, sk2);
      px(g, x + e, y + 28, 7, 1, ha3);
    } else {
      px(g, x + e, y + 25, 7, 1, ha3);
      px(g, x + e, y + 26, 7, 3, rgb([246, 246, 244]));
      px(g, x + e + 2 + look, y + 26, 3, 3, rgb([98, 136, 160]));
      px(g, x + e + 3 + look, y + 27, 1, 1, rgb([20, 28, 38]));
      px(g, x + e + 2 + look, y + 26, 1, 1, rgb([214, 232, 240]));
      px(g, x + e + 1, y + 29, 5, 1, sk2);
    }
  }
  px(g, x + 2, y + 29, 1, 5, sk2);
  px(g, x - 1, y + 27, 2, 7, sk3);
  px(g, x - 3, y + 34, 6, 2, sk);
  px(g, x - 4, y + 35, 2, 1, rgb(SK2, 0.8));
  px(g, x + 2, y + 35, 2, 1, rgb(SK2, 0.8));
  px(g, x - 2, y + 36, 4, 1, sk2);
  const lip = rgb([192, 106, 98]),
    dk = rgb([74, 28, 32]),
    th = rgb([246, 244, 238]);
  if (talk === 0) {
    px(g, x - 5, y + 40, 10, 1, rgb([150, 72, 70]));
    px(g, x - 4, y + 41, 8, 1, lip);
    px(g, x + 5, y + 39, 2, 1, rgb([150, 72, 70]));
    px(g, x - 7, y + 39, 2, 1, rgb([150, 72, 70]));
  } else if (talk === 1) {
    px(g, x - 6, y + 39, 12, 1, lip);
    px(g, x - 5, y + 40, 10, 2, th);
    px(g, x - 5, y + 42, 10, 1, lip);
  } else if (talk === 2) {
    px(g, x - 5, y + 39, 10, 1, lip);
    px(g, x - 5, y + 40, 10, 4, dk);
    px(g, x - 4, y + 40, 8, 1, th);
    px(g, x - 3, y + 43, 6, 1, rgb([180, 84, 84]));
    px(g, x - 4, y + 44, 8, 1, lip);
  } else {
    px(g, x - 3, y + 39, 6, 1, lip);
    px(g, x - 4, y + 40, 8, 3, lip);
    px(g, x - 2, y + 40, 4, 3, dk);
    px(g, x - 3, y + 43, 6, 1, lip);
  }
}

function hand(g, x, y, pose) {
  // open palm or a raised finger, sleeve and gold watch below
  poly(
    g,
    [
      [x - 6, y + 20],
      [x + 6, y + 20],
      [x + 9, y + 80],
      [x - 13, y + 80],
    ],
    jk,
  );
  line(g, x - 6, y + 22, x - 10, y + 70, jk2);
  px(g, x - 6, y + 17, 12, 4, jk2);
  for (let i = 0; i < 6; i++) px(g, x - 6 + i * 2, y + 17, 1, 4, jk3);
  px(g, x - 4, y + 10, 8, 7, sk2);
  px(g, x - 5, y + 12, 10, 4, rgb(GOLD));
  px(g, x - 3, y + 12, 6, 4, rgb(GOLD, 0.62));
  px(g, x - 2, y + 13, 4, 2, rgb([58, 70, 58]));
  px(g, x - 6, y, 11, 11, sk);
  px(g, x - 2, y + 3, 1, 3, sk2);
  px(g, x - 6, y + 8, 11, 2, sk2);
  if (pose) {
    px(g, x - 4, y - 9, 3, 11, sk);
    px(g, x - 4, y - 9, 3, 1, sk3);
    for (let i = 0; i < 3; i++) {
      px(g, x - 1 + i * 2, y + 1, 2, 4, i & 1 ? sk2 : sk);
    }
    px(g, x + 4, y + 4, 2, 4, sk2);
  } else {
    [
      [-6, -5],
      [-3, -8],
      [0, -7],
      [3, -4],
    ].forEach(([a, b]) => {
      px(g, x + a, y + b, 2, 9, sk);
      px(g, x + a + 2, y + b + 2, 1, 6, sk2);
    });
    px(g, x + 5, y + 3, 3, 2, sk);
    px(g, x + 7, y + 1, 2, 3, sk);
  }
}

const SETS = [
  (g) =>
    keep(g, "brick", SW, SH, (g) => {
      px(g, 0, 0, SW, SH, rgb([176, 152, 136]));
      for (let r = 0; r * 7 < SH; r++)
        for (let c = -1; c < 6; c++) {
          const k = hash(r, c);
          px(g, c * 17 + (r % 2) * 8 + 1, r * 7 + 1, 16, 6, rgb([124, 66, 58], 0.86 + k * 0.26));
          if (k > 0.6) px(g, c * 17 + (r % 2) * 8 + 4, r * 7 + 3, 5, 1, rgb([152, 92, 80]));
        }
    }),
  (g) =>
    keep(g, "stage", SW, SH, (g) => {
      px(g, 0, 0, SW, SH, rgb([15, 17, 38]));
      px(g, 8, 14, 68, 42, rgb([26, 34, 66]));
      px(g, 10, 16, 64, 38, rgb([14, 44, 42]));
      [9, 14, 12, 20, 26].forEach((b, i) => px(g, 15 + i * 12, 50 - b, 7, b, rgb([45, 220, 163], 0.45 + i * 0.13)));
      for (let y = 0; y < 120; y++) {
        const w = 6 + y * 0.34;
        for (let x = Math.max(0, Math.round(42 - w)); x < Math.min(SW, 42 + w); x++)
          if ((x + y * 2) % 5 === 0) px(g, x, y, 1, 1, rgb([92, 104, 150]));
      }
    }),
  (g) =>
    keep(g, "desk", SW, SH, (g) => {
      px(g, 0, 0, SW, SH, rgb([24, 22, 34]));
      for (let y = 0; y < 3; y++) {
        px(g, 0, 28 + y * 30, SW, 2, rgb([62, 48, 48]));
        for (let i = 0; i < 9; i++) {
          const q = hash(i, y + 30);
          if (q > 0.25)
            px(
              g,
              i * 10 + 1,
              28 + y * 30 - 8 - q * 9,
              5,
              8 + Math.ceil(q * 9),
              rgb(
                [
                  [70, 120, 150],
                  [190, 96, 70],
                  [210, 180, 120],
                  [86, 76, 120],
                ][Math.floor(q * 3.99)],
                0.62,
              ),
            );
        }
      }
      px(g, 4, 5, SW - 8, 2, rgb([45, 220, 163]));
      px(g, 4, 7, SW - 8, 1, rgb([24, 110, 84]));
      px(g, 2, 8, 1, 130, rgb([190, 80, 170], 0.7));
    }),
  (g, t) => {
    keep(g, "day", SW, SH, (g) => {
      for (let y = 0; y < SH; y++)
        for (let x = 0; x < SW; x += 2)
          px(
            g,
            x,
            y,
            2,
            1,
            rgb(mix([66, 150, 220], [196, 230, 238], clamp((y + (BAY[y & 3][(x >> 1) & 3] - 8) * 1.4) / 90))),
          );
      px(g, 60, 12, 12, 12, rgb([255, 248, 206]));
      px(g, 58, 14, 16, 8, rgb([255, 248, 206]));
    });
    for (let x = 0; x < SW; x++) {
      const a = Math.round(18 + 8 * Math.sin(x * 0.05 + t * W(1)) + 4 * Math.sin(x * 0.15 + t * W(3)));
      px(g, x, 96 - a, 1, a, rgb([88, 164, 140]));
      const b = Math.round(9 + 5 * Math.sin(x * 0.09 + t * W(5) + 2));
      px(g, x, 100 - b, 1, b + 60, rgb([48, 120, 92]));
    }
  },
];

function reel(g, k, lt, t) {
  const n = mod(k, 4),
    DUR = DS[n],
    SWIPE = 0.68;
  g.clearRect(0, 0, SW, SH);
  SETS[n](g, t);
  const words = SPEECH[n],
    wt = clamp(lt / (DUR - SWIPE), 0, 0.999) * words.length,
    wi = Math.floor(wt),
    f = wt - wi,
    talking = lt > 0 && lt < DUR - SWIPE + 0.1 && f < 0.86;
  const talk = talking ? [1, 2, 3, 2, 1, 3, 2, 0][mod(Math.floor((t * 152) / SUM) + n * 3, 8)] : 0,
    bob = Math.round(Math.sin(t * W(8)) * 1.2),
    sway = Math.round(Math.sin(t * W(3) + n) * 2),
    X = 40 + sway,
    Y = n === 1 ? 33 : 27;
  body(g, 40 + Math.round(sway / 2), Y + 53);
  head(g, X, Y + bob, talk, mod(t + n, SUM / 6) < 0.12, mod(t, SUM / 3) < 0.9 ? -1 : 0);
  const beat = Math.round(Math.abs(Math.sin(t * W(9))) * 5);
  hand(g, n === 3 ? 12 : 13, Y + 76 - beat, n === 1 || n === 3 ? 1 : 0);
  if (n === 1) {
    for (let i = 0; i < 8; i++) {
      const q = i * 12 - 3;
      px(g, q + 2, 141 + (i % 3), 8, 16, rgb([24, 28, 58]));
      px(g, q - 1, 148 + (i % 3), 14, 10, rgb([24, 28, 58]));
      px(g, q + 3, 141 + (i % 3), 6, 1, rgb([74, 86, 140]));
    }
    px(g, X + 9, Y + bob + 41, 5, 1, rgb([20, 20, 26]));
    px(g, X + 7, Y + bob + 41, 2, 2, rgb([20, 20, 26]));
  }
  if (n === 2) {
    line(g, 83, 82, 66, 94, rgb([92, 94, 106]));
    px(g, 60, 90, 8, 12, rgb([52, 54, 64]));
    px(g, 61, 91, 6, 5, rgb([132, 136, 148]));
    px(g, 60, 97, 8, 1, rgb([45, 220, 163]));
  }
  // reel chrome: caption, actions, handle, progress
  const w = words[Math.min(wi, words.length - 1)],
    L = w.length * 6 - 1,
    pop = f < 0.12 ? 1 : 0,
    cx = Math.round(41 - L / 2),
    cy = n === 1 ? 121 - pop : 119 - pop;
  px(g, cx - 4, cy - 3, L + 8, 13, rgb([12, 13, 16]));
  text(g, w, cx, cy, rgb(wi === words.length - 1 ? [61, 235, 178] : [255, 255, 255]));
  const like = n === 1 && lt > 1.8,
    hx = 73,
    hy = 70 - (like && lt < 1.95 ? 2 : 0),
    hc = rgb(like ? [255, 72, 104] : [255, 255, 255]);
  ["0110110", "1111111", "1111111", "0111110", "0011100", "0001000"].forEach((r, y) =>
    [...r].forEach((b, x) => {
      if (b === "1") px(g, hx + x, hy + y, 1, 1, hc);
    }),
  );
  if (n === 1 && lt > 1.8 && lt < 2.7) {
    const q = lt < 1.9 ? 2 : lt < 2 ? 4 : 3,
      ly = Math.round(97 - (lt > 2.3 ? (lt - 2.3) * 30 : 0));
    ["0110110", "1111111", "1111111", "0111110", "0011100", "0001000"].forEach((r, y) =>
      [...r].forEach((b, x) => {
        if (b === "1") {
          px(g, 41 + (x - 3.5) * q, ly + (y - 3) * q, q, q, rgb([255, 72, 104]));
          if (y === 1 && x === 1) px(g, 41 + (x - 3.5) * q + 1, ly + (y - 3) * q, q - 1, q - 1, rgb([255, 170, 186]));
        }
      }),
    );
  }
  px(g, 73, 83, 7, 5, "#fff");
  px(g, 74, 88, 2, 2, "#fff");
  ["0000011", "0001111", "0111110", "1111110", "0011100", "0011000", "0001000"].forEach((r, y) =>
    [...r].forEach((b, x) => {
      if (b === "1") px(g, 73 + x, 95 + y, 1, 1, "#fff");
    }),
  );
  px(g, 4, 139, 7, 7, rgb([45, 220, 163]));
  px(g, 6, 141, 3, 3, rgb([12, 13, 16]));
  px(g, 13, 139, 47, 7, rgb([12, 13, 16]));
  text(g, "@SUPEREYESEE", 14, 140, "#fff", 1);
  px(g, 3, 151, SW - 6, 1, rgb([120, 122, 130]));
  px(g, 3, 151, Math.round((SW - 6) * clamp(lt / DUR)), 1, "#fff");
}

let bufs;
const buffers = () =>
  (bufs ??= [0, 1].map(() => {
    const c = document.createElement("canvas");
    c.width = SW;
    c.height = SH;
    return c.getContext("2d");
  }));
export function reels(g, w, h, time, cx) {
  const t = mod(time, SUM),
    RB = buffers(),
    bank = Math.sin(t * W(1));
  const hz = 60,
    vx = Math.min(cx + 94, w - 30),
    dash = (x) => Math.round(116 + Math.pow((x - vx) / 150, 2) * 7),
    F = 62,
    tr = (t * 120) / SUM,
    jolt = mod(t + 1, SUM / 5) < 0.09 ? 1 : 0;
  // dusk outside
  const A = [34, 24, 82],
    B = [122, 48, 120],
    C = [255, 138, 104];
  keep(g, "dusk" + cx + "-", w, h, (g) => {
    for (let y = 0; y < hz; y++)
      for (let x = 0; x < w; x += 2) {
        const v = clamp((y + (BAY[y & 3][(x >> 1) & 3] - 8) * 0.9) / hz),
          q = Math.round(v * 9) / 9;
        g.fillStyle = rgb(q < 0.55 ? mix(A, B, q / 0.55) : mix(B, C, (q - 0.55) / 0.45));
        g.fillRect(x, y, 2, 1);
      }
    const sx = vx - 22;
    for (let y = -14; y <= 14; y++) {
      const q = Math.round(Math.sqrt(200 - y * y));
      if (y > 1 && y % 4 === 0) continue;
      px(g, sx - q, hz - 14 + y, q * 2, 1, rgb(mix([255, 232, 150], [255, 140, 110], (y + 14) / 28)));
    }
  });
  for (let x = 0; x < w; x++) {
    const a = Math.round(9 + 5 * Math.sin((x + bank * 8) * 0.045) + 3 * Math.sin((x + bank * 8) * 0.11));
    px(g, x, hz - a, 1, a, rgb([92, 40, 98]));
    const b = Math.round(4 + 2.5 * Math.sin((x + bank * 14) * 0.09 + 1));
    px(g, x, hz - b, 1, b, rgb([54, 28, 72]));
  }
  for (let y = hz; y < 128; y++) {
    const z = (1.1 * F) / (y - hz + 0.6),
      s = F / z,
      band = mod(Math.floor(z * 0.45 + tr * 0.45), 2);
    px(g, 0, y, w, 1, rgb(band ? [44, 28, 58] : [38, 24, 52]));
    const l = vx - 4.3 * s,
      r = vx + 4.9 * s;
    px(g, l, y, Math.round(r - l), 1, rgb(band ? [42, 42, 58] : [38, 38, 53]));
    px(g, l, y, Math.max(1, Math.round(s * 0.12)), 1, rgb([226, 222, 226]));
    px(g, r, y, Math.max(1, Math.round(s * 0.12)), 1, rgb([226, 222, 226]));
    if (mod(z + tr, 120 / 35) < 60 / 35)
      px(g, vx + 0.85 * s, y, Math.max(1, Math.round(s * 0.13)), 1, rgb([255, 226, 140]));
  }
  for (let i = 9; i >= 0; i--) {
    const z = i * 5 + 5 - mod(tr, 5);
    if (z < 1.1) continue;
    for (const X of [-5.6, 6.4]) {
      const x = vx + (X * F) / z,
        y = hz + (1.1 * F) / z,
        H = (i + Math.floor(tr / 5)) % 3 === 0 ? 4.4 : 1,
        hh = Math.round((H * F) / z),
        tw = Math.max(1, Math.round((0.13 * F) / z));
      px(g, x, y - hh, tw, hh, rgb([24, 17, 38]));
      if (H > 2) {
        const d = X < 0 ? 1 : -1,
          a = Math.round((1.5 * F) / z);
        px(g, d > 0 ? x : x - a, y - hh, a + tw, Math.max(1, tw >> 1), rgb([24, 17, 38]));
        px(g, d > 0 ? x + a : x - a, y - hh + 1, Math.max(1, tw), Math.max(1, tw >> 1), rgb([255, 240, 190]));
      } else px(g, x, y - hh, tw, Math.max(1, Math.round((0.2 * F) / z)), rgb([255, 96, 84]));
    }
  }
  {
    const z = 9 + 2.2 * Math.sin(t * W(1)),
      X = -1.7 + Math.sin(t * W(2)) * 0.25,
      u = F / z,
      x = Math.round(vx + X * u),
      y = Math.round(hz + 1.1 * u),
      cw = Math.round(1.9 * u),
      ch = Math.round(1.25 * u);
    px(g, x - cw / 2, y - ch * 0.62, cw, ch * 0.5, rgb([22, 18, 34]));
    px(g, x - cw * 0.36, y - ch, cw * 0.72, ch * 0.45, rgb([22, 18, 34]));
    px(g, x - cw * 0.27, y - ch * 0.88, cw * 0.54, ch * 0.26, rgb([150, 84, 120]));
    px(g, x - cw / 2, y - ch * 0.5, 2, 2, rgb([255, 72, 72]));
    px(g, x + cw / 2 - 2, y - ch * 0.5, 2, 2, rgb([255, 72, 72]));
  }
  // cabin
  const c1 = rgb([17, 18, 24]),
    c2 = rgb([29, 31, 40]),
    c3 = rgb([46, 49, 62]);
  px(g, 0, 0, w, 6, c1);
  px(g, 0, 6, w, 1, c3);
  for (let y = 0; y < 130; y++) {
    const e = Math.round(w - 3 - (130 - y) * -0.02 - (y < 118 ? (118 - y) * 0.0 : 0) - Math.max(0, 40 - y) * 0.35);
    px(g, e - 6, y, w, 1, c1);
    px(g, e - 7, y, 1, 1, c3);
  }
  px(g, vx - 3, 6, 3, 5, c1);
  px(g, vx - 29, 10, 56, 17, c1);
  px(g, vx - 28, 11, 54, 15, c3);
  px(g, vx - 27, 12, 52, 13, rgb([70, 38, 96]));
  px(g, vx - 27, 19, 52, 6, rgb([40, 26, 56]));
  poly(
    g,
    [
      [vx - 4, 19],
      [vx + 2, 19],
      [vx + 14, 25],
      [vx - 16, 25],
    ],
    rgb([52, 50, 66]),
  );
  px(g, vx - 24, 14, 14, 1, rgb([150, 90, 150]));
  for (let x = 0; x < w; x++) {
    const y = dash(x);
    px(g, x, y + jolt, 1, h, c1);
    px(g, x, y + jolt, 1, 1, c3);
    px(g, x, y + 1 + jolt, 1, 5, c2);
  }
  const dial = h - 37; // dials, AUTO and wheel all hang off the bottom edge
  // cluster, then the wheel with a hand on it
  const wx = Math.min(cx + 104, w - 14),
    wy = h + 22 + jolt,
    turn = bank * 0.07;
  poly(
    g,
    [
      [wx - 42, h - 40],
      [wx - 32, h - 58],
      [wx + 32, h - 58],
      [wx + 42, h - 40],
      [wx + 42, h],
      [wx - 42, h],
    ],
    rgb([10, 11, 15]),
  );
  for (const q of [-17, 17])
    for (let a = 0; a < 22; a++) {
      const an = Math.PI * (0.86 + (a / 21) * 1.28);
      px(g, wx + q + Math.cos(an) * 12, dial + Math.sin(an) * 12, 1, 1, rgb([45, 220, 163], a < 15 ? 1 : 0.4));
    }
  line(
    g,
    wx - 17,
    dial,
    wx - 17 + Math.cos(-0.9 + Math.sin(t * W(2)) * 0.12) * 9,
    dial + Math.sin(-0.9 + Math.sin(t * W(2)) * 0.12) * 9,
    rgb([255, 150, 54]),
  );
  line(g, wx + 17, dial, wx + 17 + Math.cos(-2.2) * 9, dial + Math.sin(-2.2) * 9, rgb([255, 150, 54]));
  keep(g, "rim" + jolt + "-" + cx + "-", w, h, (g) => {
    for (let y = Math.max(0, wy - 74); y < h; y++) {
      for (let x = Math.max(0, wx - 74); x < Math.min(w, wx + 74); x++) {
        const d = Math.hypot(x - wx, y - wy);
        if (d < 72 && d > 62) px(g, x, y, 1, 1, d > 70 ? c3 : d < 64 ? rgb([9, 10, 13]) : c2);
      }
    }
  });
  if (SELF_DRIVING) {
    for (let i = 0; i < 150; i++) {
      const q = Math.PI * (1.2 + (i / 150) * 0.6) + turn * 2.4;
      px(g, wx + Math.cos(q) * 67, wy + Math.sin(q) * 67, 2, 1, rgb([45, 220, 163]));
    }
    text(g, "AUTO", wx - 11, dial + 14 + jolt, rgb([45, 220, 163]));
  } else {
    const an = (w < 300 ? -1.5 : -0.92) + turn,
      hx = Math.round(wx + Math.cos(an) * 67),
      hy = Math.round(wy + Math.sin(an) * 67);
    poly(
      g,
      [
        [hx - 7, hy + 10],
        [hx + 5, hy + 12],
        [hx + 16, h + 4],
        [hx - 12, h + 4],
      ],
      rgb([33, 34, 42]),
    );
    line(g, hx - 7, hy + 13, hx - 11, h, rgb([70, 72, 86]));
    px(g, hx - 7, hy + 9, 13, 4, jk2);
    px(g, hx - 6, hy + 6, 11, 3, sk2);
    px(g, hx - 6, hy - 7, 11, 13, sk2);
    for (let i = 0; i < 4; i++) {
      px(g, hx - 1, hy - 7 + i * 3, 8, 2, sk);
      px(g, hx - 1, hy - 5 + i * 3, 8, 1, rgb(SK2, 0.8));
    }
  }
  // the phone, held in the left hand. Once a cycle the driver looks up and it dips
  let n = 0,
    lt = t;
  while (lt >= DS[n]) {
    lt -= DS[n];
    n++;
  }
  const k = n,
    S = scroll(n, lt),
    push = S.touch && S.off ? 1 : 0;
  const dip = n === 2 ? Math.round(44 * (eio(seg(lt, 1.25, 1.65)) - eio(seg(lt, 2.3, 2.75)))) : 0;
  const PW = SW + 6,
    PH = SH + 10,
    x0 = Math.round(cx - PW / 2 + Math.sin(t * W(2)) * 2 - dip * 0.35),
    y0 = Math.round(9 + Math.max(0, h - 180) / 2 + Math.sin(t * W(4)) * 1.5) + jolt + dip - push;
  const o = rgb([112, 74, 60]),
    dk = rgb(SK2, 0.86);
  // forearm and palm sit behind the phone
  poly(
    g,
    [
      [x0 - 32, h + 50],
      [x0 - 24, y0 + 150],
      [x0 + 8, y0 + 152],
      [x0 + 14, h + 50],
    ],
    rgb([33, 34, 42]),
  );
  line(g, x0 - 24, y0 + 152, x0 - 32, h + 48, rgb([70, 72, 86]));
  poly(
    g,
    [
      [x0 - 22, y0 + 116],
      [x0 - 12, y0 + 98],
      [x0 + 10, y0 + 96],
      [x0 + 10, y0 + 168],
      [x0 - 20, y0 + 168],
    ],
    o,
  );
  poly(
    g,
    [
      [x0 - 20, y0 + 117],
      [x0 - 11, y0 + 100],
      [x0 + 10, y0 + 98],
      [x0 + 10, y0 + 166],
      [x0 - 18, y0 + 166],
    ],
    sk2,
  );
  px(g, x0 - 23, y0 + 154, 30, 7, rgb(GOLD));
  px(g, x0 - 23, y0 + 156, 30, 1, rgb(GOLD, 0.7));
  px(g, x0 - 20, y0 + 155, 14, 5, rgb(GOLD, 0.62));
  px(g, x0 - 18, y0 + 156, 10, 3, rgb([58, 70, 58]));
  px(g, x0 - 25, y0 + 162, 34, 5, jk2);
  px(g, x0 + 2, y0, PW - 4, PH, rgb([88, 92, 106]));
  px(g, x0, y0 + 2, PW, PH - 4, rgb([88, 92, 106]));
  px(g, x0 + 2, y0 + 1, PW - 4, PH - 2, rgb([8, 8, 11]));
  px(g, x0 + 1, y0 + 2, PW - 2, PH - 4, rgb([8, 8, 11]));
  g.save();
  g.beginPath();
  g.rect(x0 + 3, y0 + 5, SW, SH);
  g.clip();
  reel(RB[0], k, lt, t);
  g.drawImage(RB[0].canvas, x0 + 3, y0 + 5 - S.off);
  if (S.off > 0) {
    reel(RB[1], k + 1, 0, t);
    g.drawImage(RB[1].canvas, x0 + 3, y0 + 5 + SH - S.off);
  }
  g.restore();
  px(g, x0 + PW / 2 - 9, y0 + 7, 18, 4, rgb([8, 8, 11]));
  for (const q of [x0 + 3, x0 + SW + 1]) px(g, q, y0 + 5, 2, 1, rgb([8, 8, 11]));
  px(g, x0 + 3, y0 + 5, 1, 2, rgb([8, 8, 11]));
  px(g, x0 + SW + 2, y0 + 5, 1, 2, rgb([8, 8, 11]));
  // fingertips wrap round the far edge
  [
    [84, 0],
    [97, 2],
    [110, 2],
    [122, 0],
  ].forEach(([q, e]) => {
    const fx = x0 + PW - 5 - e,
      fy = y0 + q;
    px(g, fx, fy - 1, 10 + e, 11, o);
    px(g, fx - 1, fy, 1, 9, o);
    px(g, fx, fy, 9 + e, 9, sk);
    px(g, fx, fy + 6, 9 + e, 3, sk2);
    px(g, fx + 1, fy + 1, 3, 4, sk3);
  });
  // the thumb: base on the palm, bending to wherever the scroll puts it
  const tx = x0 + 3 + S.x,
    ty = y0 + 5 + S.y,
    bx = x0 - 7,
    by = lerp(y0 + 128, ty + 8, 0.62),
    dx = tx - bx,
    dy = ty - by,
    L = Math.hypot(dx, dy) || 1,
    mx = bx + dx * 0.45 + (dy / L) * 3,
    my = by + dy * 0.45 - Math.max(3, (46 - L) * 0.35);
  const fat = [
      [0, 11],
      [0.3, 8.6],
      [0.52, 8.9],
      [0.78, 7.8],
      [1, 6.4],
    ],
    wid = (u) => {
      let i = 0;
      while (i < 3 && u > fat[i + 1][0]) i++;
      return lerp(fat[i][1], fat[i + 1][1], (u - fat[i][0]) / (fat[i + 1][0] - fat[i][0]));
    };
  const pts = [];
  for (let i = 0; i <= 30; i++) {
    const u = i / 30,
      v = 1 - u;
    pts.push([v * v * bx + 2 * v * u * mx + u * u * tx, v * v * by + 2 * v * u * my + u * u * ty, wid(u)]);
  }
  const disc = (x, y, q, c) => {
    g.fillStyle = c;
    for (let j = -Math.ceil(q); j <= q; j++) {
      const a = Math.sqrt(Math.max(0, q * q - j * j));
      g.fillRect(Math.round(x - a), Math.round(y + j), Math.max(1, Math.round(a * 2)), 1);
    }
  };
  if (S.touch) disc(tx, ty, 11, "rgba(255,255,255,.35)");
  pts.forEach((p, i) => i > 7 && disc(p[0], p[1], p[2] + 1, o));
  pts.forEach((p, i) => i > 3 && disc(p[0], p[1], p[2], sk2));
  pts.forEach((p, i) => i > 6 && disc(p[0] - 0.6, p[1] - 1.6, p[2] - 1.8, sk));
  const ux = (tx - mx) / (Math.hypot(tx - mx, ty - my) || 1),
    uy = (ty - my) / (Math.hypot(tx - mx, ty - my) || 1);
  for (let i = 0; i < 7; i++) disc(tx + ux * (i - 3.4), ty + uy * (i - 3.4) - 1.5, 4.1, rgb(SK2, 0.94));
  for (let i = 0; i < 7; i++)
    disc(tx + ux * (i - 3.2), ty + uy * (i - 3.2) - 1.5, 3.1, i < 6 ? rgb([250, 214, 204]) : rgb([255, 240, 232]));
  disc(tx - ux * 1.5 - 1, ty - uy * 1.5 - 3, 1, rgb([255, 236, 230]));
  const kx = pts[16][0],
    ky = pts[16][1] - 2;
  for (const q of [-2, 0, 2])
    line(g, kx + ux * q + uy * 3, ky + uy * q - ux * 3, kx + ux * q - uy * 2, ky + uy * q + ux * 2, dk);
}

/** Length of one full loop, in seconds. The frame at t and t + LOOP_SECONDS are identical. */
export const LOOP_SECONDS = SUM;
