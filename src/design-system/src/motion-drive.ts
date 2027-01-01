/* The hero: an 8-bit night drive on a CRT tube. Frame n is always the same picture,
 * snow and stars included, so the still frame never changes. */
const tint = [150, 255, 205];
const noise = 0.16;
const grain = 4;

/** Small seeded random source. */
const seeded = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/** Where the eye sits while the road runs straight: its top left corner in CSS pixels, on the scene's own pixel grid. */
export function summitAt(width: number, height: number) {
  const wide = width >= 700;
  const scale = wide ? 4 : 2;
  const snap = (v: number) => Math.round(v / grain) * grain;
  const peakX = snap(width * (wide ? 0.76 : 0.82));
  const peakY = snap(height * (wide ? 0.23 : 0.2));
  return { scale, peakX, peakY, x: peakX - 16 * scale, y: peakY - 18 * scale };
}

export function nightDrive(canvas: HTMLCanvasElement, { summit = false, onSway }: { summit?: boolean; onSway?: (px: number) => void } = {}) {
  const ctx = canvas.getContext('2d', { alpha: false });
  const buf = document.createElement('canvas');
  const bctx = buf.getContext('2d');
  let img: ImageData | null = null;
  let cssW = 0, cssH = 0;
  let stars: { x: number; y: number; b: number }[] = [];

  const size = (width: number, height: number) => {
    cssW = canvas.width = Math.max(1, Math.floor(width));
    cssH = canvas.height = Math.max(1, Math.floor(height));
    const w = (buf.width = Math.ceil(cssW / grain));
    const h = (buf.height = Math.ceil(cssH / grain));
    img = bctx ? bctx.createImageData(w, h) : null;
    const rnd = seeded(7);
    const horizon = Math.floor(h * 0.46);
    stars = Array.from({ length: Math.floor((w * horizon) / 900) }, () => ({ x: rnd() * w, y: rnd() * (horizon - 2), b: 0.35 + rnd() * 0.65 }));
  };

  const draw = (n: number) => {
    if (!img || !ctx || !bctx) return;
    const d = img.data, W = buf.width, H = buf.height;
    const rnd = seeded(n * 7919);
    const horizon = Math.floor(H * 0.46);
    const z = n * 1.1, xdrift = n * 0.9;
    // The view turns with the road: everything on or above the horizon swings by this much together.
    const sway = Math.round(Math.sin(z * 0.01) * W * 0.06);
    onSway?.(sway * grain);
    const px = (x: number, y: number, lum: number) => {
      const i = (y * W + x) * 4, v = lum * 255;
      d[i] = (v * tint[0]) / 255;
      d[i + 1] = (v * tint[1]) / 255;
      d[i + 2] = (v * tint[2]) / 255;
      d[i + 3] = 255;
    };

  // Sky gradient (very dark, brightening a touch at the horizon).
  for (var y = 0; y < horizon; y++) {
    var t = y / horizon;
    var lum = 0.015 + t * t * 0.075;
    for (var x = 0; x < W; x++) px(x, y, lum + rnd() * noise * 0.25);
  }

  // Stars (twinkle).
  for (var s = 0; s < stars.length; s++) {
    var st = stars[s];
    var sx = (Math.floor(st.x) + sway + W) % W;
    var sy = Math.floor(st.y);
    if (sy >= 0 && sy < horizon) px(sx, sy, st.b * (0.6 + rnd() * 0.4));
  }

  // Ground base.
  for (var gy = horizon; gy < H; gy++) {
    for (var gx = 0; gx < W; gx++) px(gx, gy, 0.03 + rnd() * noise * 0.35);
  }

  // The mountain the eye sits on: too far off to get closer, so it only swings with the view.
  // Lit on the left, in shade on the right, and lost in the dark towards its foot.
  if (summit) {
    const at = summitAt(cssW, cssH);
    const mx0 = Math.round(at.peakX / grain) + sway, my0 = Math.round(at.peakY / grain);
    const rise = Math.max(1, horizon - my0);
    const reach = Math.round(rise * 1.3);
    const flat = Math.round((at.scale * 5) / grain);
    for (let dx = -reach; dx <= reach; dx++) {
      const mx = mx0 + dx;
      if (mx < 0 || mx >= W) continue;
      const step = Math.floor(Math.max(0, Math.abs(dx) - flat) / 2);
      const jag = step ? [0, 1, 0, 2, 1, 0, 2, 1][(step + (dx < 0 ? 0 : 3)) % 8] : 0;
      const top = my0 + Math.floor((step * 2 * rise) / reach) + jag;
      for (let my = Math.max(0, top); my < horizon; my++) {
        const deep = my - my0;
        const lit = dx < Math.round(Math.sin(deep * 0.9) * 2 + deep * 0.12);
        const cap = deep < rise * 0.34 + [0, 2, 4, 2, 1, 3][Math.abs(dx >> 1) % 6];
        const haze = 1 - 0.75 * Math.min(1, deep / rise);
        px(mx, my, haze * (my < top + 1 ? 1 : cap ? (lit ? 0.95 : 0.5) : lit ? 0.5 : 0.24));
      }
    }
  }

  // Hill layers: three bands of sine ridges. They rise out of the road's far end and stream
  // outwards to both sides, faster the nearer they are, so the car drives between them for ever.
  var layers = [
    { amp: H * 0.13, freq: 0.018, off: 0.0, par: 0.10, lum: 0.16 },
    { amp: H * 0.09, freq: 0.030, off: 40.0, par: 0.22, lum: 0.10 },
    { amp: H * 0.055, freq: 0.052, off: 90.0, par: 0.38, lum: 0.06 },
  ];
  const far = W / 2 + sway, spreadAt = Math.max(40, W * 0.3);
  for (var L = 0; L < layers.length; L++) {
    var la = layers[L];
    for (var hx = 0; hx < W; hx++) {
      const away = Math.abs(hx - far);
      const near = Math.min(1, away / spreadAt);
      const grow = near * (2 - near);
      var u = 1.8 * (spreadAt * Math.log(1 + away / spreadAt) - xdrift * la.par) + la.off + (hx < far ? 0 : 130);
      var ridge =
        Math.sin(u * la.freq) * la.amp +
        Math.sin(u * la.freq * 2.3 + 1.7) * la.amp * 0.35;
      var top = Math.floor(horizon - Math.abs(ridge) * grow * 0.9 - 1);
      if (top < 0) top = 0;
      // silhouette edge is brighter (phosphor rim), body darker
      for (var yy = top; yy < horizon; yy++) {
        var edge = yy < top + 2 ? la.lum + 0.42 : la.lum;
        px(hx, yy, edge);
      }
    }
  }

  // Perspective road.
  var cx = W / 2;
  var roadTopHalf = Math.max(1, W * 0.012);
  var roadBotHalf = W * 0.62;
  for (var ry = horizon; ry < H; ry++) {
    var p = (ry - horizon) / Math.max(1, H - horizon);   // 0 at horizon, 1 bottom
    var pers = p * p;                                     // perspective easing
    var half = roadTopHalf + (roadBotHalf - roadTopHalf) * pers;
    var bend = Math.sin((z * 0.01) + p * 1.4) * W * 0.06 * (1 - p);
    var center = cx + bend;
    var l = Math.floor(center - half), r = Math.floor(center + half);

    // asphalt with alternating scan bands rushing toward viewer
    var band = Math.floor((1 / Math.max(0.02, p)) * 6 + z * 0.55) % 2;
    var base = 0.055 + (band ? 0.03 : 0) + p * 0.02;
    for (var ax = Math.max(0, l); ax <= Math.min(W - 1, r); ax++) {
      px(ax, ry, base + rnd() * noise * 0.4);
    }
    // shoulders / edge lines
    var ew = Math.max(1, Math.floor(half * 0.05));
    for (var e = 0; e < ew; e++) {
      if (l + e >= 0 && l + e < W) px(l + e, ry, 0.55 + rnd() * 0.15);
      if (r - e >= 0 && r - e < W) px(r - e, ry, 0.55 + rnd() * 0.15);
    }
    // dashed centre line
    var dash = Math.floor((1 / Math.max(0.02, p)) * 3 + z * 0.5) % 2 === 0;
    if (dash) {
      var dw = Math.max(1, Math.floor(half * 0.035));
      for (var dx = -dw; dx <= dw; dx++) {
        var mx = Math.floor(center + dx);
        if (mx >= 0 && mx < W) px(mx, ry, 0.7);
      }
    }
  }

  // Headlight cone glow near the bottom centre.
  for (var cy = horizon; cy < H; cy++) {
    var cp = (cy - horizon) / Math.max(1, H - horizon);
    var spread = W * (0.04 + cp * 0.5);
    for (var gx2 = Math.max(0, Math.floor(cx - spread)); gx2 < Math.min(W, cx + spread); gx2++) {
      var i2 = (cy * W + gx2) * 4;
      var falloff = (1 - Math.abs(gx2 - cx) / spread) * cp * 0.22;
      d[i2] = Math.min(255, d[i2] + falloff * tint[0] * 0.5);
      d[i2 + 1] = Math.min(255, d[i2 + 1] + falloff * tint[1] * 0.7);
      d[i2 + 2] = Math.min(255, d[i2 + 2] + falloff * tint[2] * 0.6);
    }
  }

  // TV snow mixed over everything.
  if (noise > 0) {
    for (var i3 = 0; i3 < d.length; i3 += 4) {
      var n = rnd() * noise * 190;
      d[i3] = Math.min(255, d[i3] + (n * tint[0]) / 255);
      d[i3 + 1] = Math.min(255, d[i3 + 1] + (n * tint[1]) / 255);
      d[i3 + 2] = Math.min(255, d[i3 + 2] + (n * tint[2]) / 255);
    }
  }

  bctx.putImageData(img, 0, 0);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(buf, 0, 0, cssW, cssH);

  // Slow roll bar, then scanlines.
  const bandH = Math.max(40, cssH * 0.14);
  const yb = ((n * 6) % (cssH + bandH)) - bandH;
  const grad = ctx.createLinearGradient(0, yb, 0, yb + bandH);
  grad.addColorStop(0, 'rgba(255,255,255,0)');
  grad.addColorStop(0.5, 'rgba(255,255,255,0.05)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, yb, cssW, bandH);
  ctx.fillStyle = 'rgba(0,0,0,0.32)';
  for (let y = 0; y < cssH; y += 3) ctx.fillRect(0, y, cssW, 1);
  };

  return { size, draw };
}
