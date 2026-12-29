// Shared page header for every inner page: a short dark CRT banner that
// continues the homepage's 8-bit night drive (pixel hills, scanlines, green
// phosphor title), then fades into the light page body. Pages pass `section`
// so the step number and label match the sidebar and the homepage.

import type { ReactNode } from "react";
import { sectionFor, type SceneMotif, type SectionPath } from "@/lib/nav";
import { PixelHills, PixelStep } from "./BitGraphics";
import RoadScene from "./scenes/RoadScene";
import { PostcardScene } from "./scenes/Scenes";

interface PageHeaderProps {
  /** One of the paths in src/lib/nav.ts; supplies the step number and kicker. */
  section?: SectionPath;
  /** Kicker text when the page is not one of the four sections. */
  kicker?: string;
  title: string;
  intro?: ReactNode;
  children?: ReactNode;
  /** Header scene; defaults to the section's motif. Pass null for none. */
  scene?: SceneMotif | null;
}

export default function PageHeader({ section, kicker, title, intro, children, scene }: PageHeaderProps) {
  const s = section ? sectionFor(section) : undefined;
  const motif = scene === undefined ? s?.motif : scene ?? undefined;
  // The four sections each have an endless road loop, which runs clean to the bottom edge.
  const road = motif && motif !== "postcard" ? motif : undefined;

  return (
    <header className="panel-dark relative isolate overflow-hidden">
      {/* scanlines */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent 0 3px, hsl(var(--terminal-white) / 0.03) 3px 4px)",
        }}
      />
      {/* phosphor bloom behind the title */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 90% at 20% 30%, hsl(var(--signal-green) / 0.12) 0%, transparent 70%)",
        }}
      />
      {motif === "postcard" && (
        <PostcardScene className="pointer-events-none absolute bottom-[40px] right-[2%] z-[15] hidden w-[46%] max-w-[540px] md:block" />
      )}
      {!road && (
        <>
          <PixelHills
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10"
            height={96}
            transparent
            opacity={0.6}
          />
          {/* fade into the light page */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-12"
            style={{
              background:
                "linear-gradient(to top, hsl(var(--background)) 0%, hsl(var(--background) / 0.85) 30%, hsl(var(--background) / 0.35) 65%, hsl(var(--background) / 0) 100%)",
            }}
          />
        </>
      )}

      <div className={`relative z-30 mx-auto max-w-[1180px] px-5 pt-12 sm:px-8 md:pt-16 ${road ? "pb-6 md:pb-16" : "pb-28"} ${motif ? "md:min-h-[360px]" : ""}`}>
        <div className={motif ? "md:max-w-[52%]" : undefined}>
          <p className="mb-4 inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-signal-green-light">
            {s?.step && <PixelStep n={s.step} />}
            {s ? s.label : kicker}
          </p>
          <h1
            className="text-[clamp(32px,5vw,56px)] font-extrabold leading-[1.02] tracking-[-0.035em] text-signal-green-light"
            style={{ textShadow: "0 0 2px hsl(var(--signal-green) / 0.8), 0 0 32px hsl(var(--signal-green) / 0.35)" }}
          >
            {title}
          </h1>
          {intro && (
            <p className="mt-4 max-w-[60ch] text-[15px] leading-relaxed text-terminal-white/75 md:text-[16px]">{intro}</p>
          )}
          {children}
          {/* phones: the scene sits under the copy instead of behind it */}
          {motif === "postcard" && <PostcardScene className="pointer-events-none -mb-16 mt-8 block w-full max-w-[420px] md:hidden" />}
        </div>
      </div>
      {road && <RoadScene motif={road} className="z-10" />}
    </header>
  );
}
