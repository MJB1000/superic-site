/* BitSprites — tiny animated 8-bit sprites used as section mascots.
 * Pure SVG + CSS keyframes, crispEdges, brand green phosphor palette.
 */
const G = "hsl(160 84% 39%)";
const GL = "hsl(160 73% 52%)";
const GD = "hsl(160 90% 30%)";

const CSS = `
@keyframes bit-bob { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-3px) } }
@keyframes bit-roll { 0% { transform: translateX(0) } 100% { transform: translateX(-8px) } }
@keyframes bit-blink { 0%,45% { opacity: 1 } 50%,95% { opacity: 0.15 } }
@keyframes bit-rise { 0% { transform: translateY(2px); opacity: 0 } 30% { opacity: 1 } 100% { transform: translateY(-8px); opacity: 0 } }
@keyframes bit-flag { 0%,100% { transform: scaleX(1) } 50% { transform: scaleX(0.82) } }
.bit-bob { animation: bit-bob 1.1s steps(2, end) infinite; }
.bit-roll { animation: bit-roll .5s steps(4, end) infinite; }
.bit-blink { animation: bit-blink 1.4s steps(1, end) infinite; }
.bit-flag { animation: bit-flag 1s steps(3, end) infinite; transform-origin: left center; }
.bit-p1 { animation: bit-rise 2.1s steps(6, end) infinite; }
.bit-p2 { animation: bit-rise 2.1s steps(6, end) .7s infinite; }
.bit-p3 { animation: bit-rise 2.1s steps(6, end) 1.4s infinite; }
@media (prefers-reduced-motion: reduce) {
  .bit-bob,.bit-roll,.bit-blink,.bit-flag,.bit-p1,.bit-p2,.bit-p3 { animation: none; }
}
`;

function Frame({
  children,
  size = 72,
  vb = "0 0 32 24",
}: {
  children: React.ReactNode;
  size?: number;
  vb?: string;
}) {
  return (
    <svg
      width={size}
      height={(size * 24) / 32}
      viewBox={vb}
      shapeRendering="crispEdges"
      style={{ display: "block", imageRendering: "pixelated", overflow: "visible" }}
      aria-hidden
    >
      <style>{CSS}</style>
      {children}
    </svg>
  );
}

/* 03 — community: two sprites with rising chat pixels */
export function SpriteCommunity({ size = 76 }: { size?: number }) {
  return (
    <Frame size={size}>
      <rect x="2" y="20" width="28" height="2" fill={G} opacity="0.5" />
      <g fill={G}>
        <rect x="5" y="9" width="5" height="4" />
        <rect x="4" y="14" width="7" height="6" />
        <rect x="21" y="9" width="5" height="4" />
        <rect x="20" y="14" width="7" height="6" />
      </g>
      <g fill={GL}>
        <rect x="6" y="10" width="1" height="1" />
        <rect x="8" y="10" width="1" height="1" />
        <rect x="22" y="10" width="1" height="1" />
        <rect x="24" y="10" width="1" height="1" />
      </g>
      <g fill={GL}>
        <rect className="bit-p1" x="13" y="12" width="2" height="2" />
        <rect className="bit-p2" x="16" y="12" width="2" height="2" />
        <rect className="bit-p3" x="19" y="12" width="2" height="2" />
      </g>
    </Frame>
  );
}
