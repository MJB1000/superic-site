import { useEffect, useRef } from "react";
import MatrixRain from "@/lib/matrix-rain.js";

interface MatrixHeaderProps {
  eyebrow?: string;
  title?: string;
  highlight?: string;
  subtitle?: string;
  theme?: "green" | "amber" | "mono";
  glyphSet?: "matrix" | "binary" | "words" | "mixed";
  speed?: number;
  density?: number;
  trail?: number;
  glow?: boolean;
  scanlines?: boolean;
}

export default function MatrixHeader({
  eyebrow = "@supereyesee  —  brand + growth systems",
  title = "Super Eye See",
  highlight = "(IC)",
  subtitle = "My field log for marketers learning how to use AI to multiply their output, sharpen their craft, and build brand and growth systems that once took a full team.",
  theme = "green",
  glyphSet = "matrix",
  speed = 1,
  density = 0.9,
  trail = 0.08,
  glow = true,
  scanlines = true,
}: MatrixHeaderProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    const rain = new (MatrixRain as any)(canvasRef.current, {
      theme,
      glyphSet,
      speed,
      density,
      trail,
      glow,
    });
    rain.start();
    return () => rain.destroy();
  }, [theme, glyphSet, speed, density, trail, glow]);

  return (
    <section className="relative isolate flex min-h-[460px] items-end overflow-hidden border-b border-border bg-background"
             style={{ height: "56vh", maxHeight: 620 }}>
      <canvas ref={canvasRef} className="absolute inset-0 z-0 block h-full w-full" />

      {/* Scrim */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background: `
            radial-gradient(120% 100% at 18% 78%, hsl(var(--background) / 0.92) 0%, hsl(var(--background) / 0.55) 38%, hsl(var(--background) / 0) 70%),
            linear-gradient(180deg, hsl(var(--background) / 0.45) 0%, hsl(var(--background) / 0) 22%),
            linear-gradient(0deg, hsl(var(--background)) 2%, hsl(var(--background) / 0) 34%)
          `,
        }}
      />

      {/* Scanlines */}
      {scanlines && (
        <div
          className="pointer-events-none absolute inset-0 z-20 opacity-30 mix-blend-multiply"
          style={{
            background:
              "repeating-linear-gradient(0deg, rgba(0,0,0,0) 0, rgba(0,0,0,0) 2px, rgba(0,0,0,0.22) 3px, rgba(0,0,0,0) 4px)",
          }}
        />
      )}

      <div className="relative z-30 w-full max-w-[1080px] px-[clamp(28px,5vw,68px)] pb-[clamp(34px,5vw,56px)]">
        <span className="mb-4 inline-flex items-center gap-3 font-mono text-[clamp(12px,1.3vw,14px)] tracking-wide text-primary">
          <span className="h-px w-[30px] bg-primary" />
          <span className="h-2 w-2 animate-pulse rounded-full bg-primary shadow-[0_0_12px_hsl(var(--primary))]" />
          {eyebrow}
        </span>
        <h1
          className="m-0 font-bold leading-[0.98] tracking-[-0.02em] text-foreground"
          style={{
            fontSize: "clamp(40px, 6.4vw, 84px)",
            textShadow: "0 2px 44px rgba(0,0,0,.9)",
            textWrap: "balance" as any,
          }}
        >
          {title} <span className="text-primary">{highlight}</span>
        </h1>
        <p
          className="mt-5 max-w-[56ch] text-[clamp(16px,1.6vw,20px)] leading-[1.5] text-body-text"
          style={{ textShadow: "0 1px 18px rgba(0,0,0,.8)" }}
        >
          {subtitle}
        </p>
      </div>
    </section>
  );
}
