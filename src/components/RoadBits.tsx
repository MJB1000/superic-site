/* RoadBits: the small 8-bit "endless road" pieces used outside the hero.
 * PixelCar: a 16x9 pixel car. RoadStrip: a side-on strip of road with
 * dashes, for a car to drive along. Both are decorative (aria-hidden). */
import type { CSSProperties, ReactNode } from "react";
import { BIT_GREEN, BIT_GREEN_DEEP, BIT_GREEN_LIGHT } from "@/lib/bit-palette";

/** Road surface: a slate a touch lighter than the CRT plate, so the road reads on dark and light. */
export const ROAD_SURFACE = "hsl(220 18% 16%)";

export function PixelCar({ px = 3, className = "", style }: { px?: number; className?: string; style?: CSSProperties }) {
  const body = BIT_GREEN_LIGHT;
  const glass = "hsl(160 60% 12%)";
  return (
    <svg
      aria-hidden
      className={className}
      style={{ display: "block", imageRendering: "pixelated", ...style }}
      width={16 * px}
      height={9 * px}
      viewBox="0 0 16 9"
      shapeRendering="crispEdges"
    >
      <rect x="3" y="1" width="8" height="1" fill={body} />
      <rect x="2" y="2" width="10" height="1" fill={body} />
      <rect x="4" y="2" width="3" height="1" fill={glass} />
      <rect x="8" y="2" width="3" height="1" fill={glass} />
      <rect x="0" y="3" width="15" height="3" fill={body} />
      <rect x="15" y="4" width="1" height="1" fill="#fde68a" />
      <rect x="0" y="4" width="1" height="1" fill="#ef4444" />
      <rect x="1" y="6" width="14" height="1" fill={BIT_GREEN_DEEP} />
      <rect x="2" y="6" width="3" height="3" fill="#0a0a0a" />
      <rect x="11" y="6" width="3" height="3" fill="#0a0a0a" />
      <rect x="3" y="7" width="1" height="1" fill="#555" />
      <rect x="12" y="7" width="1" height="1" fill="#555" />
    </svg>
  );
}

export function RoadStrip({
  height = 28,
  className = "",
  children,
}: {
  height?: number;
  className?: string;
  children?: ReactNode;
}) {
  const dash = Math.max(2, Math.round(height / 9));
  return (
    <div
      aria-hidden
      className={`relative w-full overflow-hidden ${className}`}
      style={{
        height,
        backgroundColor: ROAD_SURFACE,
        borderTop: `2px solid ${BIT_GREEN}`,
        borderBottom: `2px solid ${BIT_GREEN}`,
        backgroundImage: `repeating-linear-gradient(90deg, ${BIT_GREEN_LIGHT} 0 12px, transparent 12px 28px)`,
        backgroundSize: `28px ${dash}px`,
        backgroundRepeat: "repeat-x",
        backgroundPosition: `0 ${Math.round((height - 4) / 2 - dash / 2)}px`,
      }}
    >
      {children}
    </div>
  );
}
