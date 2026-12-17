/* Header scenes: one looping pixel scene per stop on the night drive.
 * See memory/style/visual-direction.md for what each one means. Motion lives
 * in index.css (.scene-*) and is off for reduced-motion visitors. */
import { useId } from "react";
import type { SceneMotif } from "@/lib/nav";
import { SceneSvg, SideRoad, Stars } from "./SceneKit";
import { C, v } from "./scene-palette";

/* 01 Live builds — road works: the road is laid as I build. */
export function RoadWorksScene({ className }: { className?: string }) {
  return (
    <SceneSvg className={className} label="roadworks">
      <Stars n={18} seed={3} maxY={110} />
      <g transform="translate(-196 -74) scale(1.4)">
      {/* finished road behind the roller */}
      <SideRoad y={168} w={258} h={28} />
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} x={8 + i * 28} y="181" width="12" height="3" fill={C.gl} opacity="0.85" />
      ))}
      {/* unbuilt road ahead: a wireframe, tiles laid one by one */}
      <rect x="258" y="167" width="221" height="30" fill="none" stroke={C.g} strokeDasharray="4 4" opacity="0.5" />
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          className="scene-fade"
          style={v({ "--dur": "4.8s", "--delay": `${i * 0.8}s` })}
          x={262 + i * 40}
          y="170"
          width="36"
          height="24"
          fill={C.road}
        />
      ))}
      {/* steamroller, nudging forward */}
      <g className="scene-move" style={{ ...v({ "--tx": "6px", "--dur": "1.4s" }), animationDirection: "alternate" }}>
        <rect x="236" y="146" width="3" height="12" fill={C.steel} />
        {[0, 0.5, 1].map((d) => (
          <rect key={d} className="scene-puff" style={v({ "--delay": `${d}s` })} x="236" y="138" width="5" height="5" fill={C.steel} opacity="0.6" />
        ))}
        <rect x="240" y="140" width="20" height="20" fill={C.amber} />
        <rect x="244" y="144" width="12" height="8" fill={C.ink} />
        <rect x="230" y="158" width="34" height="24" fill={C.amber} />
        <rect x="230" y="166" width="34" height="3" fill="#b45309" />
        <rect x="210" y="174" width="26" height="22" fill="#4b5563" />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={213 + i * 8} y="176" width="3" height="18" fill="#6b7280" />
        ))}
        <rect x="252" y="182" width="14" height="14" fill={C.ink} />
        <rect x="257" y="187" width="4" height="4" fill="#555" />
      </g>
      {/* cones with blinking lamps */}
      {[410, 448].map((x, i) => (
        <g key={x}>
          <polygon points={`${x + 7},150 ${x + 11},150 ${x + 17},194 ${x + 1},194`} fill={C.orange} />
          <rect x={x + 5} y="164" width="8" height="5" fill="#fafafa" />
          <rect x={x + 3} y="178" width="12" height="5" fill="#fafafa" />
          <rect x={x - 2} y="194" width="22" height="4" fill="#ea580c" />
          <rect className="scene-blink" style={v({ "--delay": `${i * 0.6}s` })} x={x + 6} y="144" width="6" height="6" fill={C.amber} />
        </g>
      ))}
      </g>
    </SceneSvg>
  );
}

/* 02 Systems & workflows — the interchange: work flows through stations, with a review loop. */
export function InterchangeScene({ className }: { className?: string }) {
  const nodes = [
    { x: 64, label: "IN" },
    { x: 180, label: "AI" },
    { x: 300, label: "EDIT" },
    { x: 420, label: "SHIP" },
  ];
  return (
    <SceneSvg className={className} label="interchange">
      {/* faint map grid */}
      <g opacity="0.06" fill={C.gl}>
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={`v${i}`} x={i * 40} y="0" width="1" height="220" />
        ))}
        {Array.from({ length: 6 }, (_, i) => (
          <rect key={`h${i}`} x="0" y={i * 40} width="480" height="1" />
        ))}
      </g>
      {/* main route */}
      <rect x="24" y="102" width="432" height="16" fill={C.road} />
      <rect x="24" y="100" width="432" height="2" fill={C.g} opacity="0.8" />
      <rect x="24" y="118" width="432" height="2" fill={C.g} opacity="0.8" />
      {Array.from({ length: 24 }, (_, i) => (
        <rect key={i} x={30 + i * 18} y="109" width="8" height="2" fill={C.gl} opacity="0.5" />
      ))}
      {/* review loop: AI → down → across → back up before EDIT/SHIP */}
      <rect x="174" y="118" width="12" height="68" fill={C.road} />
      <rect x="174" y="174" width="172" height="12" fill={C.road} />
      <rect x="334" y="118" width="12" height="68" fill={C.road} />
      <text x="260" y="204" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="9" fill={C.gl} opacity="0.7">
        REVIEW LOOP
      </text>
      {/* traffic */}
      <rect className="scene-move" style={v({ "--tx": "340px", "--dur": "5s" })} x="70" y="104" width="10" height="5" fill={C.gl} />
      <rect className="scene-move" style={v({ "--tx": "340px", "--dur": "5s", "--delay": "-2.5s" })} x="70" y="104" width="10" height="5" fill={C.gl} />
      <rect className="scene-bypass" style={v({ "--dur": "6s" })} x="177" y="118" width="6" height="9" fill="#fde68a" />
      {/* stations */}
      {nodes.map((n, i) => (
        <g key={n.label}>
          <rect x={n.x - 14} y="96" width="28" height="28" fill={C.ink} stroke={C.gl} strokeWidth="2" />
          <rect className="scene-blink" style={v({ "--dur": "1.6s", "--delay": `${i * 0.4}s` })} x={n.x - 4} y="106" width="8" height="8" fill={C.gl} />
          <text x={n.x} y="86" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="10" fontWeight="700" fill={C.gl}>
            {n.label}
          </text>
        </g>
      ))}
    </SceneSvg>
  );
}

/* 03 Reels & training — the drive-in: a reel playing on a tall screen. */
export function DriveInScene({ className }: { className?: string }) {
  const clip = useId().replace(/:/g, "");
  return (
    <SceneSvg className={className} label="drivein">
      <Stars n={20} seed={5} maxY={120} />
      {/* projector beam */}
      <g opacity="0.08">
        <polygon className="scene-flicker" points="50,150 314,18 314,160" fill={C.gl} />
      </g>
      <rect x="26" y="140" width="26" height="22" fill="#374151" />
      <rect x="50" y="146" width="4" height="7" fill={C.gl} />
      {/* the screen: a vertical reel on posts */}
      <rect x="326" y="160" width="5" height="40" fill={C.steel} />
      <rect x="384" y="160" width="5" height="40" fill={C.steel} />
      <rect x="310" y="12" width="96" height="152" fill="#d4d4d8" />
      <rect x="314" y="16" width="88" height="144" fill={C.ink} />
      <clipPath id={clip}>
        <rect x="314" y="16" width="88" height="144" />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        <polygon points="356,58 360,58 400,160 316,160" fill={C.road} />
        <line x1="356" y1="58" x2="316" y2="160" stroke={C.g} strokeWidth="2" />
        <line x1="360" y1="58" x2="400" y2="160" stroke={C.g} strokeWidth="2" />
        <g className="scene-move" style={v({ "--ty": "26px", "--dur": "0.8s" })}>
          {[40, 66, 92, 118, 144].map((y, i) => (
            <rect key={y} x={357 - i * 0.6} y={y} width={2 + i} height={6 + i * 2} fill={C.gl} opacity={0.5 + i * 0.1} />
          ))}
        </g>
        <rect x="314" y="16" width="88" height="40" fill={C.ink} opacity="0.85" />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={320 + i * 26} y="22" width="24" height="2" fill="#fafafa" opacity="0.3" />
        ))}
        <rect className="scene-fill" style={v({ "--dur": "4s" })} x="320" y="22" width="24" height="2" fill="#fafafa" />
        <polygon points="352,36 352,48 362,42" fill={C.gl} />
      </g>
      {/* parked cars, rear view */}
      {[118, 206].map((x) => (
        <g key={x}>
          <rect x={x + 10} y="166" width="36" height="12" fill="#1f2937" />
          <rect x={x} y="176" width="56" height="18" fill="#1f2937" />
          <rect x={x + 3} y="182" width="8" height="4" fill={C.red} />
          <rect x={x + 45} y="182" width="8" height="4" fill={C.red} />
          <rect x={x + 4} y="194" width="10" height="6" fill={C.ink} />
          <rect x={x + 42} y="194" width="10" height="6" fill={C.ink} />
        </g>
      ))}
    </SceneSvg>
  );
}

/* 04 Discoveries — the roadside: finds pass by as you drive. */
function RoadsideTile({ dx }: { dx: number }) {
  return (
    <g transform={`translate(${dx} 0)`}>
      {/* signpost */}
      <rect x="46" y="128" width="4" height="60" fill={C.steel} />
      <rect x="18" y="112" width="60" height="18" fill={C.sign} stroke="#fafafa" strokeWidth="2" />
      <text x="48" y="125" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="9" fontWeight="700" fill="#fafafa">
        TOOLS ▸
      </text>
      {/* cactus */}
      <rect x="122" y="148" width="8" height="40" fill={C.gd} />
      <rect x="112" y="158" width="10" height="5" fill={C.gd} />
      <rect x="112" y="150" width="5" height="10" fill={C.gd} />
      <rect x="130" y="164" width="9" height="5" fill={C.gd} />
      <rect x="135" y="156" width="5" height="10" fill={C.gd} />
      {/* billboard with an open book */}
      <rect x="186" y="140" width="4" height="48" fill={C.steel} />
      <rect x="226" y="140" width="4" height="48" fill={C.steel} />
      <rect x="170" y="96" width="76" height="46" fill={C.ink} stroke={C.gl} strokeWidth="2" />
      <polygon points="186,108 206,112 206,132 186,128" fill="#fafafa" />
      <polygon points="230,108 210,112 210,132 230,128" fill="#e5e7eb" />
      <rect x="206" y="112" width="4" height="20" fill={C.amber} />
      {/* lamp post */}
      <rect x="292" y="100" width="3" height="88" fill={C.steel} />
      <rect x="292" y="100" width="16" height="3" fill={C.steel} />
      <rect x="304" y="103" width="8" height="4" fill="#fde68a" />
      <g opacity="0.07">
        <polygon points="304,107 312,107 326,188 290,188" fill="#fde68a" />
      </g>
      {/* motel neon */}
      <rect x="378" y="134" width="4" height="54" fill={C.steel} />
      <rect x="348" y="108" width="66" height="28" fill={C.ink} stroke={C.amber} strokeWidth="2" />
      <text className="scene-flicker" x="381" y="127" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="12" fontWeight="700" fill={C.amber}>
        OPEN
      </text>
      <rect x="444" y="180" width="14" height="8" fill={C.gd} opacity="0.8" />
    </g>
  );
}

export function RoadsideScene({ className }: { className?: string }) {
  return (
    <SceneSvg className={className} label="roadside">
      <Stars n={22} seed={7} maxY={90} />
      <rect x="420" y="18" width="14" height="14" fill="#e5e7eb" />
      <rect x="426" y="22" width="4" height="4" fill="#cbd5e1" />
      <g className="scene-move" style={v({ "--tx": "-480px", "--dur": "20s" })}>
        <RoadsideTile dx={0} />
        <RoadsideTile dx={480} />
      </g>
      <SideRoad y={190} w={480} h={22} />
      <g className="scene-move" style={v({ "--tx": "-28px", "--dur": "0.6s" })}>
        {Array.from({ length: 19 }, (_, i) => (
          <rect key={i} x={i * 28} y="200" width="12" height="3" fill={C.gl} opacity="0.85" />
        ))}
      </g>
    </SceneSvg>
  );
}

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

/** The header scene for a section's motif. */
export default function SectionScene({ motif, className }: { motif: SceneMotif; className?: string }) {
  switch (motif) {
    case "roadworks":
      return <RoadWorksScene className={className} />;
    case "interchange":
      return <InterchangeScene className={className} />;
    case "drivein":
      return <DriveInScene className={className} />;
    case "roadside":
      return <RoadsideScene className={className} />;
    case "postcard":
      return <PostcardScene className={className} />;
  }
}
