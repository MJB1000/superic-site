/* One endless road loop per section (src/lib/road-loops), as the header scene.
 * On phones it is a block under the copy; from md up it fills the header behind
 * the copy, masked so the text side stays plain. Still frame under reduced motion. */
import { useEffect, useRef } from "react";
import RoadLoop, { type RoadLoopScene } from "@/lib/road-loops";
import type { RoadMotif } from "@/lib/nav";

const LOOPS: Record<RoadMotif, RoadLoopScene> = {
  roadworks: "build",
  interchange: "city",
  drivein: "reels",
  roadside: "map",
};

const WIDE = "(min-width: 768px)";
const focusFor = (wide: boolean) => (wide ? 0.72 : 0.5);

export default function RoadScene({ motif, className = "" }: { motif: RoadMotif; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const wide = window.matchMedia(WIDE);
    const loop = new RoadLoop(ref.current, LOOPS[motif], { focus: focusFor(wide.matches) });
    const onChange = () => loop.setFocus(focusFor(wide.matches));
    wide.addEventListener("change", onChange);
    return () => {
      wide.removeEventListener("change", onChange);
      loop.destroy();
    };
  }, [motif]);

  return (
    <div
      aria-hidden
      data-scene={motif}
      className={`pointer-events-none relative overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_16%)] md:absolute md:inset-0 md:h-auto md:[mask-image:linear-gradient(90deg,transparent_36%,rgba(0,0,0,0.18)_46%,black_62%)] ${
        motif === "drivein" ? "h-[360px]" : "h-[260px]"
      } ${className}`}
    >
      <canvas ref={ref} className="absolute inset-0 block h-full w-full" style={{ imageRendering: "pixelated" }} />
      <div
        className="absolute inset-0"
        style={{ backgroundImage: "repeating-linear-gradient(0deg, rgba(0,0,0,0.2) 0 1px, transparent 1px 3px)" }}
      />
    </div>
  );
}
