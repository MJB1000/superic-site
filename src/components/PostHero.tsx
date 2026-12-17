import { useEffect, useRef } from "react";
import MatrixRain from "@/lib/matrix-rain.js";
import { sectionFor } from "@/lib/nav";
import { PixelHills, PixelStep } from "./BitGraphics";
import { InterchangeScene } from "./scenes/Scenes";

const blogSection = sectionFor("/blog");

export type HeroAnimationKey =
  /** Default: the Systems & workflows interchange scene, like the section header. */
  | "scene"
  | "matrix"
  | "beams"
  | "grid"
  | "noise"
  | "gradient"
  | "constellation"
  | "waves"
  | "none";

interface PostHeroProps {
  title: string;
  thesis?: string;
  eyebrow?: string;
  animation?: HeroAnimationKey;
  /** Optional fallback still image (e.g. Sanity heroImage URL) shown when animation === "none" */
  fallbackImage?: string;
}

/**
 * Full-bleed thesis-style header for a single post.
 * The background slot is driven by a CMS key so an editor can pick the
 * mood per post. Title + thesis sit over the animation with a dark scrim.
 */
export default function PostHero({
  title,
  thesis,
  eyebrow,
  animation = "scene",
  fallbackImage,
}: PostHeroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Drive any canvas-based variant from here
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let cleanup: (() => void) | undefined;

    if (animation === "matrix") {
      const rain = new MatrixRain(canvas, {
        theme: "green",
        glyphSet: "mixed",
        speed: 0.85,
        density: 0.7,
        trail: 0.09,
        glow: true,
      });
      rain.start();
      cleanup = () => rain.destroy();
    } else if (animation === "constellation") {
      cleanup = runConstellation(canvas);
    } else if (animation === "waves") {
      cleanup = runWaves(canvas);
    } else if (animation === "noise") {
      cleanup = runNoise(canvas);
    }

    return cleanup;
  }, [animation]);

  const usesCanvas =
    animation === "matrix" ||
    animation === "constellation" ||
    animation === "waves" ||
    animation === "noise";

  return (
    <section
      className="panel-dark relative isolate flex w-full flex-col justify-end overflow-hidden"
      style={{ minHeight: 440 }}
    >
      {/* Animation slot */}
      {usesCanvas && (
        <canvas ref={canvasRef} className="absolute inset-0 z-0 block h-full w-full" />
      )}

      {animation === "beams" && <BeamsLayer />}
      {animation === "grid" && <GridLayer />}
      {animation === "gradient" && <GradientLayer />}
      {animation === "none" && fallbackImage && (
        <img
          src={fallbackImage}
          alt=""
          className="absolute inset-0 z-0 h-full w-full object-cover opacity-70"
        />
      )}

      {/* Dark scrim so the copy reads over the animation (same CRT plate as the page headers) */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background: `
            radial-gradient(110% 100% at 10% 90%, hsl(var(--terminal-black) / 0.92) 0%, hsl(var(--terminal-black) / 0.6) 45%, hsl(var(--terminal-black) / 0.25) 75%),
            linear-gradient(180deg, hsl(var(--terminal-black) / 0.5) 0%, hsl(var(--terminal-black) / 0) 30%)
          `,
        }}
      />

      {/* Scanlines */}
      <div
        className="pointer-events-none absolute inset-0 z-20"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent 0 3px, hsl(var(--terminal-white) / 0.03) 3px 4px)",
        }}
      />

      {animation === "scene" && (
        <InterchangeScene className="pointer-events-none absolute bottom-[40px] right-[2%] z-[15] hidden w-[42%] max-w-[500px] opacity-90 md:block" />
      )}

      {/* Horizon + fade into the article, matching PageHeader */}
      <PixelHills className="pointer-events-none absolute inset-x-0 bottom-0 z-20" height={88} transparent opacity={0.55} />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-12"
        style={{
          background:
            "linear-gradient(to top, hsl(var(--background)) 0%, hsl(var(--background) / 0.85) 30%, hsl(var(--background) / 0.35) 65%, hsl(var(--background) / 0) 100%)",
        }}
      />

      {/* Thesis copy */}
      <div className="relative z-30 mx-auto w-full max-w-[1180px] px-5 pb-24 pt-14 sm:px-8">
        <p className="mb-4 inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-signal-green-light">
          <PixelStep n={blogSection.step} />
          {eyebrow ? `${blogSection.label} · ${eyebrow}` : blogSection.label}
        </p>
        <h1
          className={`m-0 max-w-[24ch] ${animation === "scene" ? "md:max-w-[56%]" : ""} font-extrabold leading-[1.02] tracking-[-0.035em] text-signal-green-light`}
          style={{
            fontSize: animation === "scene" ? "clamp(28px, 3.6vw, 46px)" : "clamp(30px, 4.6vw, 58px)",
            textShadow: "0 0 2px hsl(var(--signal-green) / 0.8), 0 0 32px hsl(var(--signal-green) / 0.35)",
            textWrap: "balance",
          }}
        >
          {title}
        </h1>
        {thesis && (
          <p className={`mt-5 max-w-[62ch] ${animation === "scene" ? "md:max-w-[52%]" : ""} text-[clamp(15px,1.4vw,18px)] leading-[1.6] text-terminal-white/80`}>
            {thesis}
          </p>
        )}
      </div>
    </section>
  );
}

/* ---------------- CSS-only background variants ---------------- */

function BeamsLayer() {
  return (
    <div className="absolute inset-0 z-0">
      <div
        className="absolute inset-0"
        style={{
          background:
            "conic-gradient(from 210deg at 30% 110%, hsl(var(--primary) / 0.35), transparent 35%, hsl(var(--primary) / 0.18) 55%, transparent 75%)",
          filter: "blur(40px)",
        }}
      />
      <div className="absolute inset-0 animate-[pulse_6s_ease-in-out_infinite] bg-[radial-gradient(60%_40%_at_70%_20%,hsl(var(--primary)/0.18),transparent_60%)]" />
    </div>
  );
}

function GridLayer() {
  return (
    <div className="absolute inset-0 z-0">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--primary)/0.18) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)/0.18) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage:
            "radial-gradient(ellipse at 30% 80%, black 30%, transparent 75%)",
        }}
      />
    </div>
  );
}

function GradientLayer() {
  return (
    <div
      className="absolute inset-0 z-0"
      style={{
        background:
          "linear-gradient(135deg, hsl(var(--signal-green) / 0.3), hsl(var(--terminal-black)) 55%), radial-gradient(80% 60% at 80% 20%, hsl(var(--signal-green) / 0.2), transparent 70%)",
      }}
    />
  );
}

/* ---------------- Canvas variants ---------------- */

function runConstellation(canvas: HTMLCanvasElement): () => void {
  const ctx = canvas.getContext("2d")!;
  let raf = 0;
  let w = 0, h = 0;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const pts: { x: number; y: number; vx: number; vy: number }[] = [];

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    w = r.width; h = r.height;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.floor((w * h) / 14000);
    pts.length = 0;
    for (let i = 0; i < n; i++) {
      pts.push({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
      });
    }
  };
  resize();
  window.addEventListener("resize", resize);

  const tick = () => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "hsl(160 84% 55% / 0.9)";
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      ctx.beginPath(); ctx.arc(p.x, p.y, 1.2, 0, Math.PI * 2); ctx.fill();
    }
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 120 * 120) {
          ctx.strokeStyle = `hsl(160 84% 55% / ${0.18 * (1 - d2 / 14400)})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke();
        }
      }
    }
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);

  return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
}

function runWaves(canvas: HTMLCanvasElement): () => void {
  const ctx = canvas.getContext("2d")!;
  let raf = 0, t = 0, w = 0, h = 0;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    w = r.width; h = r.height;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener("resize", resize);
  const tick = () => {
    ctx.clearRect(0, 0, w, h);
    for (let k = 0; k < 5; k++) {
      ctx.beginPath();
      ctx.strokeStyle = `hsl(160 84% ${45 + k * 4}% / ${0.18 + k * 0.05})`;
      ctx.lineWidth = 1;
      for (let x = 0; x <= w; x += 6) {
        const y = h * 0.55 + Math.sin(x * 0.012 + t * 0.025 + k) * (16 + k * 6) + k * 14;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    t += 1;
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
}

function runNoise(canvas: HTMLCanvasElement): () => void {
  const ctx = canvas.getContext("2d")!;
  let raf = 0, w = 0, h = 0;
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    w = Math.floor(r.width / 3); h = Math.floor(r.height / 3);
    canvas.width = w; canvas.height = h;
    canvas.style.imageRendering = "pixelated";
  };
  resize();
  window.addEventListener("resize", resize);
  const tick = () => {
    const img = ctx.createImageData(w, h);
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      const v = Math.random() * 40;
      d[i] = 16 + v * 0.1;
      d[i + 1] = 60 + v;
      d[i + 2] = 40 + v * 0.4;
      d[i + 3] = 60;
    }
    ctx.putImageData(img, 0, 0);
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
}
