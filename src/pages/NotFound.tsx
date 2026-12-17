import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import SEOHead from "@/components/SEOHead";
import { PixelHills, PixelStep } from "@/components/BitGraphics";
import { siteSections } from "@/lib/nav";
import { BIT_GREEN, BIT_GREEN_LIGHT } from "@/lib/bit-palette";
import { ROAD_SURFACE } from "@/components/RoadBits";
import { usePageEndsDark } from "@/components/FooterTone";

/** Fixed star positions so the sky doesn't reshuffle on every render. */
const STARS = Array.from({ length: 38 }, (_, i) => ({ x: (i * 97) % 600, y: (i * 53) % 170, o: 0.25 + (i % 5) / 8 }));

/* The night road ends at a barrier, with a detour sign: the 8-bit drive's dead end. */
function DeadEndRoad({ className = "" }: { className?: string }) {
  const dashes = [0.18, 0.3, 0.45, 0.62, 0.82];
  return (
    <svg aria-hidden className={className} viewBox="0 0 600 340" preserveAspectRatio="xMidYMax meet" shapeRendering="crispEdges">
      {STARS.map((s, i) => (
        <rect key={i} x={s.x} y={s.y} width="2" height="2" fill="#e5fff5" opacity={s.o} />
      ))}
      {/* road to the horizon */}
      <polygon points="378,150 382,150 560,340 200,340" fill={ROAD_SURFACE} />
      <line x1="378" y1="150" x2="200" y2="340" stroke={BIT_GREEN} strokeWidth="3" />
      <line x1="382" y1="150" x2="560" y2="340" stroke={BIT_GREEN} strokeWidth="3" />
      {dashes.map((t, i) => {
        const y = 150 + 190 * t * t + 20;
        const h = 4 + t * 16;
        const w = 2 + t * 6;
        return <rect key={i} x={380 - w / 2} y={y} width={w} height={h} fill={BIT_GREEN_LIGHT} opacity={0.45 + t * 0.5} />;
      })}
      {/* barrier across the road */}
      <rect x="318" y="226" width="124" height="12" fill="#f97316" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={318 + i * 26} y="226" width="12" height="12" fill="#fafafa" />
      ))}
      <rect x="326" y="238" width="5" height="26" fill="#9ca3af" />
      <rect x="429" y="238" width="5" height="26" fill="#9ca3af" />
      {/* detour sign */}
      <rect x="486" y="128" width="5" height="96" fill="#9ca3af" />
      <polygon points="488,72 532,116 488,160 444,116" fill="#f59e0b" stroke="#111113" strokeWidth="3" />
      <text x="488" y="120" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="12" fontWeight="700" fill="#111113">
        DETOUR
      </text>
    </svg>
  );
}

const NotFound = () => {
  const location = useLocation();
  usePageEndsDark();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <>
      <SEOHead title="Wrong turn" description="This road doesn't go anywhere yet." />
      <section className="panel-dark relative isolate flex min-h-[72vh] items-center overflow-hidden">
        <DeadEndRoad className="pointer-events-none absolute bottom-0 right-0 h-full w-full opacity-35 md:w-[68%] md:opacity-100" />
        <PixelHills className="pointer-events-none absolute inset-x-0 bottom-0 z-10" height={80} transparent opacity={0.55} />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10"
          style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent 0 3px, hsl(var(--terminal-white) / 0.03) 3px 4px)" }}
        />

        <div className="relative z-30 mx-auto w-full max-w-[1180px] px-5 pb-28 pt-16 sm:px-8">
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-signal-green-light">error 404</p>
          <h1
            className="text-[clamp(40px,7vw,80px)] font-extrabold leading-none tracking-[-0.04em] text-signal-green-light"
            style={{ textShadow: "0 0 2px hsl(var(--signal-green) / 0.8), 0 0 32px hsl(var(--signal-green) / 0.35)" }}
          >
            Wrong turn.
          </h1>
          <p className="mt-4 max-w-[34ch] text-[16px] leading-relaxed text-terminal-white/80">
            This road doesn't go anywhere yet.
          </p>
          <Link
            to="/"
            className="mt-7 inline-flex items-center gap-2 bg-signal-green-light px-5 py-3 font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-terminal-black shadow-[3px_3px_0_0_hsl(var(--signal-green-deep))] transition-transform hover:-translate-y-px"
          >
            <span aria-hidden>↶</span> U-turn to home
          </Link>
          <nav aria-label="Other exits" className="mt-8">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-terminal-white/50">or take another exit</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2.5">
              {siteSections.map((s) => (
                <Link
                  key={s.to}
                  to={s.to}
                  className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-terminal-white/70 hover:text-signal-green-light"
                >
                  <PixelStep n={s.step} />
                  {s.label}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </section>
    </>
  );
};

export default NotFound;
