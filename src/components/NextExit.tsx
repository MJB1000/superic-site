/* "Next exit" motorway sign at the end of each section page, so the four
 * sections read as one drive: 01 → 02 → 03 → 04 → back to 01. Names,
 * numbers and blurbs come from src/lib/nav.ts. */
import { Link } from "react-router-dom";
import { siteSections, type SectionPath } from "@/lib/nav";
import { PixelStep } from "./BitGraphics";
import { PixelCar, RoadStrip } from "./RoadBits";

export default function NextExit({ from }: { from: SectionPath }) {
  const i = siteSections.findIndex((s) => s.to === from);
  const next = siteSections[(i + 1) % siteSections.length];
  const looping = i === siteSections.length - 1;

  return (
    <nav aria-label="Next section" className="mt-6">
      <div className="mx-auto flex max-w-[1180px] justify-center px-5 sm:px-8">
        <Link to={next.to} className="group flex flex-col items-center text-center">
          <span className="block border-4 border-background bg-primary px-6 py-4 text-white shadow-[6px_6px_0_0_rgba(0,0,0,0.18)] outline outline-[3px] outline-primary transition-transform group-hover:-translate-y-0.5 sm:px-9">
            <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-white/85">
              {looping ? "back to the start ▸" : "next exit ▸"}
            </span>
            <span className="mt-2 flex items-center justify-center gap-2.5 text-[19px] font-extrabold tracking-[-0.02em] sm:text-[22px]">
              <PixelStep n={next.step} />
              {next.label}
            </span>
            <span className="mt-1.5 block max-w-[38ch] font-mono text-[10px] uppercase tracking-[0.12em] text-white/70">
              {next.blurb}
            </span>
          </span>
          {/* sign posts */}
          <span aria-hidden className="flex w-[60%] justify-between">
            <span className="h-10 w-2 bg-neutral-400" />
            <span className="h-10 w-2 bg-neutral-400" />
          </span>
        </Link>
      </div>
      <RoadStrip height={30}>
        <PixelCar px={3} className="absolute bottom-[3px] left-[14%]" />
      </RoadStrip>
    </nav>
  );
}
