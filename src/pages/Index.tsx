import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import CRTDrive from "@/lib/crt-drive.js";
import SEOHead from "@/components/SEOHead";

import NewsletterForm from "@/components/NewsletterForm";
import { PixelHills, PixelStep, PixelArrow } from "@/components/BitGraphics";
import { BIT_GREEN, BIT_GREEN_LIGHT } from "@/lib/bit-palette";
import { SpriteCommunity } from "@/components/BitSprites";
import SectionIcon from "@/components/scenes/SectionIcon";
import BuildJourney from "@/components/home/BuildJourney";
import { siteSections, STAY_UPDATED } from "@/lib/nav";
import { WHATSAPP_URL } from "@/lib/social";

const WORDS = ["SUPER", "EYE", "SEE"];

export default function Index() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    const drive = new CRTDrive(canvasRef.current, {
      tint: "green",
      grain: 4,
      noise: 0.16,
      speed: 1,
      fps: 24,
      scanlines: true,
      rollbar: true,
    });
    drive.start();
    return () => drive.destroy();
  }, []);

  return (
    <>
      <SEOHead
        title="Super Eye See | Become an AI Native Super Contributor"
        description="One marketer building AI powered brand and growth systems. AI handles the boring work so there's more time for the fun marketing stuff."
      />

      {/* CRT tube hero */}
      <section className="panel-dark blend-bottom relative isolate flex min-h-[88vh] flex-col justify-center overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 z-0 block h-full w-full" />

        {/* Tube vignette + phosphor bloom */}
        <div
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background: `
              radial-gradient(120% 100% at 50% 50%, hsl(var(--terminal-black) / 0.35) 0%, hsl(var(--terminal-black) / 0.8) 62%, hsl(var(--terminal-black) / 0.97) 100%),
              linear-gradient(180deg, hsl(var(--terminal-black) / 0.65) 0%, hsl(var(--terminal-black) / 0.2) 42%, hsl(var(--terminal-black) / 0.9) 100%)
            `,
          }}
        />

        {/* Aperture grille — fine RGB mask of a real tube */}
        <div
          className="pointer-events-none absolute inset-0 z-20 opacity-[0.18] mix-blend-overlay"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, rgba(255,0,0,.5) 0 1px, rgba(0,255,0,.5) 1px 2px, rgba(0,0,255,.5) 2px 3px)",
          }}
        />

        <div className="relative z-30 mx-auto w-full max-w-[1180px] px-5 py-16 sm:px-8">
          <span
            className="mb-8 inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em]"
            style={{ color: "hsl(var(--signal-green-light))" }}
          >
            <span
              className="h-1.5 w-1.5 animate-pulse rounded-full"
              style={{ backgroundColor: "hsl(var(--signal-green))" }}
            />
            @supereyesee / building in the open
          </span>

          <h1 className="m-0 flex flex-col items-start">
            {WORDS.map((w, i) => (
              <span
                key={w}
                className="block font-extrabold uppercase leading-[0.86] tracking-[-0.045em] animate-fade-in"
                style={{
                  fontSize: "clamp(46px, 11vw, 150px)",
                  animationDelay: `${i * 140}ms`,
                  animationFillMode: "both",
                  color: "hsl(var(--signal-green-light))",
                  textShadow:
                    "0 0 2px hsl(var(--signal-green) / 0.9), 0 0 40px hsl(var(--signal-green) / 0.5), 2px 0 0 rgba(255,0,80,.28), -2px 0 0 rgba(0,180,255,.28)",
                  textWrap: "balance",
                }}
              >
                {w}
              </span>
            ))}
          </h1>

          <div className="mt-10 max-w-[520px]">
            <p className="text-[clamp(15px,1.5vw,18px)] leading-[1.6] text-terminal-white/75">
              I build the AI systems that do the boring marketing work, in
              public. Follow along and steal what works.
            </p>
            <div className="mt-6 max-w-[420px]">
              <NewsletterForm source="hero" buttonLabel={STAY_UPDATED} tone="dark" />
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-terminal-white/55">
                weekly project updates · nothing gated
              </p>
            </div>
          </div>
        </div>

        {/* the drive ends: pixel horizon sits inside the tube, not as a band */}
        <PixelHills
          className="pointer-events-none absolute bottom-0 left-0 right-0 z-20"
          height={120}
          transparent
          opacity={0.5}
        />
      </section>

      {/* Section bar: the same sections as the sidebar, in the same order */}
      <section className="border-b border-border bg-card">
        <div
          className={`mx-auto grid max-w-[1180px] gap-px px-5 sm:px-8 ${
            siteSections.length === 3 ? "lg:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-4"
          }`}
        >
          {siteSections.map(({ to, step, label, blurb, motif }) => (
            <Link
              key={to}
              to={to}
              className={`group relative flex flex-col gap-3 border-border py-8 ${
                siteSections.length === 3
                  ? "lg:border-l lg:px-7 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0"
                  : "sm:border-l sm:px-7 sm:first:border-l-0 sm:first:pl-0 sm:last:pr-0"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <SectionIcon motif={motif} size={22} />
                <PixelStep n={step} />
              </span>
              <h2 className="flex items-center gap-2 text-[16px] font-bold tracking-tight text-foreground group-hover:text-primary">
                {label}
                <span className="opacity-0 transition-opacity group-hover:opacity-100">
                  <PixelArrow color={BIT_GREEN} size={8} />
                </span>
              </h2>
              <p className="max-w-[34ch] text-[14px] leading-relaxed text-secondary-text">{blurb}</p>
            </Link>
          ))}
        </div>
      </section>

      <BuildJourney />

      {/* Newsletter: actionable projects and insights */}
      <section className="panel-dark blend-top relative isolate overflow-hidden">
        <PixelHills className="pointer-events-none absolute inset-x-0 bottom-0 z-10" height={72} transparent opacity={0.45} />
        <div className="relative z-30 mx-auto grid max-w-[1180px] gap-8 px-5 pb-24 pt-32 sm:px-8 md:grid-cols-[minmax(0,1fr)_minmax(0,420px)] md:items-end">
          <div>
            <SectionIcon motif="postcard" size={40} className="mb-5" />
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-signal-green-light">
              the newsletter
            </p>
            <h2 className="text-[clamp(28px,4vw,44px)] font-extrabold tracking-[-0.035em] text-signal-green-light">
              Projects and insights you can act on
            </h2>
            <p className="mt-4 max-w-[52ch] text-[16px] leading-[1.7] text-terminal-white/75">
              One email a week: what I built, the workflow behind it, and how to
              run it yourself. No noise, nothing gated.
            </p>
          </div>
          <div>
            <NewsletterForm source="home-newsletter" buttonLabel={STAY_UPDATED} tone="dark" />
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-terminal-white/55">
              weekly · unsubscribe anytime
            </p>
            {WHATSAPP_URL && (
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-signal-green-light hover:text-terminal-white"
              >
                <SpriteCommunity size={28} />
                Or join the WhatsApp community
                <PixelArrow color={BIT_GREEN_LIGHT} size={7} />
              </a>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

