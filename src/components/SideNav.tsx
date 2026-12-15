import { Link, useLocation } from "react-router-dom";
import { Home, Mail } from "lucide-react";
import { siteSections, STAY_UPDATED } from "@/lib/nav";
import { projects } from "@/lib/projects";
import { PixelCorners, PixelHills, PixelRule, PixelStep } from "./BitGraphics";
import { BIT_GREEN_LIGHT } from "@/lib/bit-palette";

/** The most recent live build, shown as "now building" at the foot of the sidebar. */
const latestBuild = [...projects]
  .filter((p) => !p.reserved)
  .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""))[0];

/**
 * Desktop sidebar: a dark CRT panel that continues the homepage hero, so the
 * quick nav reads as part of the 8-bit site rather than a separate app chrome.
 */
export default function SideNav() {
  const { pathname } = useLocation();
  const isActive = (to: string) => (to === "/" ? pathname === "/" : pathname.startsWith(to));

  const items = [
    { to: "/", label: "Home", marker: <Home size={13} aria-hidden /> },
    ...siteSections.map((s) => ({ to: s.to, label: s.label, marker: <PixelStep n={s.step} /> })),
  ];

  return (
    <aside className="panel-dark sticky top-0 hidden h-screen w-[236px] shrink-0 overflow-hidden border-r border-terminal-white/10 md:block">
      {/* faint scanlines, like the hero tube */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent 0 3px, hsl(var(--terminal-white) / 0.025) 3px 4px)",
        }}
      />

      <div className="relative z-10 flex h-full flex-col px-4 py-5">
        <Link
          to="/"
          className="mb-7 flex items-center gap-2 font-mono text-[12px] font-bold uppercase tracking-[0.18em] text-terminal-white"
        >
          <span style={{ color: BIT_GREEN_LIGHT }}>&gt;</span>
          super eye see
          <span aria-hidden className="h-3 w-[7px] animate-pulse" style={{ backgroundColor: BIT_GREEN_LIGHT }} />
        </Link>

        <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-terminal-white/45">
          // quick nav
        </p>

        <nav aria-label="Quick nav" className="flex flex-col gap-1">
          {items.map(({ to, label, marker }) => {
            const active = isActive(to);
            return (
              <Link
                key={to}
                to={to}
                aria-current={active ? "page" : undefined}
                className={`group relative flex items-center gap-3 whitespace-nowrap px-2.5 py-2 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors ${
                  active
                    ? "bg-terminal-white/[0.06] text-signal-green-light"
                    : "text-terminal-white/65 hover:bg-terminal-white/[0.04] hover:text-terminal-white"
                }`}
              >
                {active && <PixelCorners color={BIT_GREEN_LIGHT} size={5} />}
                <span className="flex w-[26px] shrink-0 justify-center">{marker}</span>
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-5 opacity-70">
          <PixelRule />
        </div>

        <Link
          to="/newsletter"
          className="mt-5 flex items-center justify-center gap-2 bg-signal-green-light px-3 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-terminal-black shadow-[3px_3px_0_0_hsl(var(--signal-green-deep))] transition-transform hover:-translate-y-px"
        >
          <Mail size={13} aria-hidden />
          {STAY_UPDATED}
        </Link>
        <p className="mt-2.5 text-center font-mono text-[10px] leading-relaxed text-terminal-white/45">
          project updates, weekly
        </p>

        {latestBuild && (
          <Link
            to="/projects"
            className="group mt-auto block border border-terminal-white/10 px-3 py-3 transition-colors hover:border-signal-green/50"
          >
            <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-terminal-white/45">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-signal-green" aria-hidden />
              now building
            </span>
            <span className="mt-1.5 block truncate font-mono text-[12px] font-semibold text-terminal-white group-hover:text-signal-green-light">
              {latestBuild.name}
            </span>
          </Link>
        )}
      </div>

      {/* the night drive keeps going under the nav */}
      <PixelHills className="pointer-events-none absolute inset-x-0 bottom-0" height={56} transparent opacity={0.55} />
    </aside>
  );
}
