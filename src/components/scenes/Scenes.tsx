/* The newsletter's header scene. The four sections use the road loops instead
 * (RoadScene.tsx). Motion lives in index.css (.scene-*), off for reduced motion. */
import { SceneSvg, SideRoad, Stars } from "./SceneKit";
import { C, v } from "./scene-palette";

/* Newsletter — postcards from the road: a letter lands, the flag pops up. */
export function PostcardScene({ className }: { className?: string }) {
  return (
    <SceneSvg className={className} label="postcard">
      <Stars n={18} seed={9} maxY={100} />
      {/* flight path hint */}
      {Array.from({ length: 9 }, (_, i) => {
        const t = (i + 1) / 10;
        return <rect key={i} x={84 + 268 * t} y={78 + 26 * t - 34 * Math.sin(Math.PI * t)} width="3" height="3" fill={C.gl} opacity="0.3" />;
      })}
      {/* mailbox */}
      <rect x="380" y="124" width="8" height="66" fill="#8b5e34" />
      <rect x="346" y="88" width="76" height="38" fill={C.road} stroke={C.gl} strokeWidth="2" />
      <rect x="346" y="88" width="12" height="38" fill="#374151" />
      <rect x="350" y="100" width="4" height="12" fill={C.ink} />
      <g className="scene-flag">
        <rect x="422" y="78" width="3" height="26" fill="#d4d4d8" />
        <rect x="425" y="78" width="14" height="9" fill={C.red} />
      </g>
      {/* the letter */}
      <g className="scene-letter" style={v({ "--tx": "264px", "--ty": "24px" })}>
        <rect x="70" y="72" width="28" height="19" fill="#fafafa" />
        <polygon points="70,72 84,83 98,72" fill="#e5e7eb" />
        <rect x="90" y="75" width="5" height="5" fill={C.g} />
      </g>
      <SideRoad y={192} w={480} h={18} />
    </SceneSvg>
  );
}
