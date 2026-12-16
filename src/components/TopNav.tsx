import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, Menu, X } from "lucide-react";
import { siteSections, STAY_UPDATED } from "@/lib/nav";
import { PixelStep } from "./BitGraphics";
import { BIT_GREEN_LIGHT } from "@/lib/bit-palette";

/** Mobile top bar: the same dark CRT styling and the same items as the desktop sidebar. */
export default function TopNav() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const isActive = (to: string) => (to === "/" ? pathname === "/" : pathname.startsWith(to));

  return (
    <header className="panel-dark sticky top-0 z-50 border-b border-terminal-white/10 md:hidden">
      <div className="mx-auto flex h-[58px] max-w-[1180px] items-center justify-between px-5 sm:px-8">
        <Link
          to="/"
          className="flex items-center gap-2 font-mono text-[12px] font-bold uppercase tracking-[0.18em] text-terminal-white"
        >
          <span style={{ color: BIT_GREEN_LIGHT }}>&gt;</span>
          super eye see
        </Link>

        <div className="flex items-center gap-2">
          <Link
            to="/newsletter"
            className="hidden bg-signal-green-light px-3.5 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-terminal-black sm:inline-flex"
          >
            {STAY_UPDATED}
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="p-2 text-terminal-white/70 hover:text-terminal-white"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Quick nav" className="border-t border-terminal-white/10 px-5 py-3">
          <Link
            to="/"
            onClick={() => setOpen(false)}
            aria-current={isActive("/") ? "page" : undefined}
            className={`flex items-center gap-3 py-2.5 font-mono text-[12px] uppercase tracking-[0.14em] ${
              isActive("/") ? "text-signal-green-light" : "text-terminal-white/70 hover:text-terminal-white"
            }`}
          >
            <span className="flex w-[22px] justify-center">
              <Home size={13} aria-hidden />
            </span>
            Home
          </Link>
          {siteSections.map((s) => (
            <Link
              key={s.to}
              to={s.to}
              onClick={() => setOpen(false)}
              aria-current={isActive(s.to) ? "page" : undefined}
              className={`flex items-center gap-3 py-2.5 font-mono text-[12px] uppercase tracking-[0.14em] ${
                isActive(s.to) ? "text-signal-green-light" : "text-terminal-white/70 hover:text-terminal-white"
              }`}
            >
              <PixelStep n={s.step} />
              {s.label}
            </Link>
          ))}
          <Link
            to="/newsletter"
            onClick={() => setOpen(false)}
            className="mt-2 block bg-signal-green-light py-2.5 text-center font-mono text-[12px] font-bold uppercase tracking-[0.14em] text-terminal-black"
          >
            {STAY_UPDATED}
          </Link>
        </nav>
      )}
    </header>
  );
}
