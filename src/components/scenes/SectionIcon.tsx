/* Small static pixel icons, one per motif, so content sections can carry the
 * section's identity without a full scene. 16x16 grid. */
import type { SceneMotif } from "@/lib/nav";
import { C } from "./scene-palette";

export default function SectionIcon({ motif, size = 20, className = "" }: { motif: SceneMotif; size?: number; className?: string }) {
  return (
    <svg
      aria-hidden
      className={className}
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      style={{ display: "block", imageRendering: "pixelated", flexShrink: 0 }}
    >
      {motif === "roadworks" && (
        <>
          <polygon points="7,1 9,1 13,14 3,14" fill={C.orange} />
          <rect x="6" y="5" width="4" height="2" fill="#fafafa" />
          <rect x="5" y="9" width="6" height="2" fill="#fafafa" />
          <rect x="2" y="14" width="12" height="2" fill="#ea580c" />
        </>
      )}
      {motif === "interchange" && (
        <>
          <rect x="1" y="7" width="14" height="2" fill={C.g} />
          <rect x="4" y="9" width="2" height="4" fill={C.g} />
          <rect x="4" y="12" width="9" height="2" fill={C.g} />
          <rect x="11" y="9" width="2" height="4" fill={C.g} />
          <rect x="0" y="5" width="5" height="5" fill={C.ink} stroke={C.g} strokeWidth="1" />
          <rect x="11" y="5" width="5" height="5" fill={C.ink} stroke={C.g} strokeWidth="1" />
          <rect x="2" y="7" width="1" height="1" fill={C.gl} />
          <rect x="13" y="7" width="1" height="1" fill={C.gl} />
        </>
      )}
      {motif === "drivein" && (
        <>
          <rect x="4" y="0" width="8" height="12" fill="#a1a1aa" />
          <rect x="5" y="1" width="6" height="10" fill={C.ink} />
          <polygon points="7,4 7,8 10,6" fill={C.gl} />
          <rect x="5" y="12" width="1" height="4" fill="#a1a1aa" />
          <rect x="10" y="12" width="1" height="4" fill="#a1a1aa" />
        </>
      )}
      {motif === "roadside" && (
        <>
          <rect x="7" y="6" width="2" height="10" fill="#a1a1aa" />
          <rect x="1" y="1" width="13" height="6" fill={C.sign} />
          <rect x="3" y="3" width="7" height="2" fill="#fafafa" />
          <polygon points="10,2 13,4 10,6" fill="#fafafa" />
        </>
      )}
      {motif === "postcard" && (
        <>
          <rect x="7" y="10" width="2" height="6" fill="#8b5e34" />
          <rect x="1" y="4" width="12" height="7" fill={C.road} stroke={C.g} strokeWidth="1" />
          <rect x="2" y="6" width="2" height="3" fill={C.ink} />
          <rect x="13" y="1" width="1" height="6" fill="#d4d4d8" />
          <rect x="14" y="1" width="2" height="2" fill={C.red} />
        </>
      )}
    </svg>
  );
}
