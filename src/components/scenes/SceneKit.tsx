/* Shared bits for the header scenes: palette, a fixed starfield, and a
 * side-on road. Scenes are 480x220 SVGs drawn on a pixel grid. */
import { C } from "./scene-palette";

export function SceneSvg({ className = "", children, label }: { className?: string; children: React.ReactNode; label: string }) {
  return (
    <svg
      aria-hidden
      data-scene={label}
      className={className}
      viewBox="0 0 480 220"
      preserveAspectRatio="xMidYMax meet"
      shapeRendering="crispEdges"
      style={{ imageRendering: "pixelated", overflow: "hidden" }}
    >
      {children}
    </svg>
  );
}

export function Stars({ n = 22, seed = 1, maxY = 120 }: { n?: number; seed?: number; maxY?: number }) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const x = (i * 97 * seed + 13) % 480;
        const y = (i * 53 * seed + 7) % maxY;
        return <rect key={i} x={x} y={y} width="2" height="2" fill={C.star} opacity={0.2 + (i % 5) / 9} />;
      })}
    </g>
  );
}

/** Side-on road strip from x to x+w at height y. */
export function SideRoad({ x = 0, y, w, h = 26 }: { x?: number; y: number; w: number; h?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={C.road} />
      <rect x={x} y={y - 2} width={w} height="2" fill={C.g} opacity="0.8" />
      <rect x={x} y={y + h} width={w} height="2" fill={C.g} opacity="0.8" />
    </g>
  );
}
