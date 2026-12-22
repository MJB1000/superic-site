/* RoadLoop: runs one of the endless road scenes on a canvas.
 * Each scene is a pure function of time drawn into a small pixel buffer, which is
 * then blown up without smoothing. Scenes: build, city, reels, map. */
import { BG, rgb } from "./kit";
import { build } from "./build";
import { city } from "./city";
import { map } from "./map";
import { reels } from "./reels";

/** grain = screen px per scene pixel. Reels is finer so the face on the phone reads. */
const SCENES = {
  build: { draw: build, grain: 3 },
  city: { draw: city, grain: 3 },
  reels: { draw: reels, grain: 2 },
  map: { draw: map, grain: 3 },
};
const FRAME = 1000 / 30;
/** Where the clock starts, and the frame shown under reduced motion. */
const START = 20;

export default class RoadLoop {
  constructor(canvas, scene, { focus = 0.5 } = {}) {
    this.canvas = canvas;
    this.scene = SCENES[scene];
    this.focus = focus;
    this.time = START;
    this.visible = false;
    this.raf = 0;
    this.last = 0;
    this.buf = document.createElement("canvas");
    this.frame = this.frame.bind(this);
    this.sync = this.sync.bind(this);

    this.motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    this.motion.addEventListener("change", this.sync);
    this.sizes = new ResizeObserver(() => this.resize());
    this.sizes.observe(canvas);
    this.views = new IntersectionObserver(([e]) => {
      this.visible = e.isIntersecting;
      this.sync();
    });
    this.views.observe(canvas);
    this.resize();
  }

  /** Horizontal position (0..1) of the scene's subject. */
  setFocus(focus) {
    if (focus === this.focus) return;
    this.focus = focus;
    this.draw();
  }

  resize() {
    const { width, height } = this.canvas.getBoundingClientRect();
    if (!width || !height) return;
    const { grain } = this.scene;
    const w = Math.ceil(width / grain);
    const h = Math.ceil(height / grain);
    if (this.buf.width !== w || this.buf.height !== h) {
      this.buf.width = w;
      this.buf.height = h;
      this.canvas.width = w * grain;
      this.canvas.height = h * grain;
      this.ready = true;
    }
    this.draw();
  }

  draw() {
    if (!this.ready) return;
    const g = this.buf.getContext("2d");
    const out = this.canvas.getContext("2d");
    if (!g || !out) return;
    const { width: w, height: h } = this.buf;
    g.fillStyle = rgb(BG);
    g.fillRect(0, 0, w, h);
    this.scene.draw(g, w, h, this.time, Math.round(w * this.focus));
    out.imageSmoothingEnabled = false;
    out.drawImage(this.buf, 0, 0, this.canvas.width, this.canvas.height);
  }

  /** Run only when on screen and motion is welcome; otherwise hold the current frame. */
  sync() {
    const run = this.visible && !this.motion.matches;
    if (run && !this.raf) {
      this.last = 0;
      this.raf = requestAnimationFrame(this.frame);
    } else if (!run && this.raf) {
      cancelAnimationFrame(this.raf);
      this.raf = 0;
    }
  }

  frame(now) {
    this.raf = requestAnimationFrame(this.frame);
    if (!this.last) this.last = now;
    // Whole 30fps steps keep scrolling even. After a hidden tab, carry on where it stopped.
    const steps = Math.floor((now - this.last) / FRAME + 0.05);
    if (steps < 1) return;
    this.last += steps * FRAME;
    this.time += (Math.min(steps, 3) * FRAME) / 1000;
    this.draw();
  }

  destroy() {
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.sizes.disconnect();
    this.views.disconnect();
    this.motion.removeEventListener("change", this.sync);
  }
}
