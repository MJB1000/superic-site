import * as React from 'react';
import { Icon, PixelCar } from './icons';
import { summitEye, sign } from './logo-art';
import { nightDrive, summitAt } from './motion-drive';
import { BG, rgb } from './motion-kit';
import { build, city, map } from './motion-roads';
import { reels } from '@/lib/road-loops/reels';

const cx = (...c: any[]) => c.filter(Boolean).join(' ');

/* ---- one switch for all motion ---- */
const storeKey = 'ses-motion';
const reduceQuery = '(prefers-reduced-motion: reduce)';
const inBrowser = typeof window !== 'undefined' && typeof document !== 'undefined';
const media = inBrowser && window.matchMedia ? window.matchMedia(reduceQuery) : null;

const setAttr = (on: boolean) => {
  if (on) document.documentElement.removeAttribute('data-motion');
  else document.documentElement.setAttribute('data-motion', 'off');
};
const remembered = () => {
  try { return window.localStorage.getItem(storeKey); } catch { return null; }
};
if (inBrowser && remembered() === 'off') setAttr(false);

const reduced = () => !!media && media.matches;
const motionOn = () => !reduced() && document.documentElement.getAttribute('data-motion') !== 'off';

const setMotion = (on: boolean) => {
  setAttr(on);
  try {
    if (on) window.localStorage.removeItem(storeKey);
    else window.localStorage.setItem(storeKey, 'off');
  } catch { /* storage blocked: the choice lasts for this page */ }
  window.dispatchEvent(new Event('ses-motion'));
};

/** Calls back on a device setting change, a `ses-motion` event, or data-motion being edited. */
const watchMotion = (cb: () => void) => {
  media?.addEventListener('change', cb);
  window.addEventListener('ses-motion', cb);
  const attr = new MutationObserver(cb);
  attr.observe(document.documentElement, { attributes: true, attributeFilter: ['data-motion'] });
  return () => {
    media?.removeEventListener('change', cb);
    window.removeEventListener('ses-motion', cb);
    attr.disconnect();
  };
};

/** True while motion is welcome. Use it to start and stop anything drawn by script. */
export function useMotion(): boolean {
  return React.useSyncExternalStore(watchMotion, motionOn, () => true);
}
const useReduced = () => React.useSyncExternalStore(watchMotion, reduced, () => false);

/* ---- scene runner ---- */
type Painter = { size: (w: number, h: number) => void; draw: (frame: number) => void };

/** Sizes a scene to its canvas and runs it only on screen, in a visible tab, with motion on. */
function runScene(canvas: HTMLCanvasElement, painter: Painter, opts: { fps: number; still: number; even: boolean; on: boolean }) {
  const gap = 1000 / opts.fps;
  let frame = opts.still, raf = 0, last = 0, seen = false, ready = false;

  const tick = (now: number) => {
    raf = requestAnimationFrame(tick);
    if (!last) last = now;
    // Even scrolling needs whole steps with the remainder carried over; the CRT just waits its turn.
    const steps = opts.even ? Math.floor((now - last) / gap + 0.05) : now - last >= gap ? 1 : 0;
    if (steps < 1) return;
    last = opts.even ? last + steps * gap : now;
    frame += Math.min(steps, 3);
    painter.draw(frame);
  };
  const sync = () => {
    const run = opts.on && seen && ready && !document.hidden;
    if (run && !raf) {
      last = 0;
      raf = requestAnimationFrame(tick);
    } else if (!run && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  };
  const resize = () => {
    const { width, height } = canvas.getBoundingClientRect();
    ready = width > 0 && height > 0;
    if (ready) {
      painter.size(width, height);
      painter.draw(frame);
    }
    sync();
  };
  const sizes = new ResizeObserver(resize);
  const views = new IntersectionObserver((e) => {
    seen = e[e.length - 1].isIntersecting;
    sync();
  });
  sizes.observe(canvas);
  views.observe(canvas);
  document.addEventListener('visibilitychange', sync);
  resize();
  return () => {
    cancelAnimationFrame(raf);
    sizes.disconnect();
    views.disconnect();
    document.removeEventListener('visibilitychange', sync);
  };
}

/** Frame around every scene: a dark ground, the artwork, and the button that stops it. */
function Scene({ kind, toggle = true, className, children, ...rest }: any) {
  return (
    <div {...rest} data-theme="dark" className={cx('ses-scene', `ses-scene--${kind}`, className)}>
      {children}
      {toggle && <MotionToggle className="ses-scene__toggle" />}
    </div>
  );
}

/* ---- scenes ---- */
/** The logo's eye on the drive's mountain. It looks left and right like the logo does, on a loop. */
function SummitEye({ place: ref }: { place: React.RefObject<HTMLDivElement> }) {
  React.useLayoutEffect(() => {
    const scene = ref.current?.parentElement;
    if (!scene) return;
    const place = () => {
      const { width, height } = scene.getBoundingClientRect();
      const at = summitAt(width, height);
      if (ref.current) Object.assign(ref.current.style, {
        left: `${at.x}px`, top: `${at.y}px`, width: `${summitEye.w * at.scale}px`, height: `${summitEye.h * at.scale}px`,
      });
    };
    place();
    const sizes = new ResizeObserver(place);
    sizes.observe(scene);
    return () => sizes.disconnect();
  }, [ref]);
  const ink = (name: string) => ({ fill: `var(--${name})` });
  return (
    <div ref={ref} className="ses-summit-eye" aria-hidden="true">
      <svg viewBox={summitEye.viewBox} shapeRendering="crispEdges" focusable={false as any}>
        <path d={summitEye.rim} style={ink('signal-green-light')} />
        <path d={summitEye.white} style={ink('terminal-black')} />
        <g className="ses-summit-eye__iris">
          <path d={sign.iris} style={ink('signal-green-light')} />
          <path className="ses-summit-eye__pupil" d={sign.pupil} style={ink('terminal-black')} />
        </g>
      </svg>
    </div>
  );
}

export function NightDrive({ motion = true, summit = false, ...rest }: any) {
  const ref = React.useRef<HTMLCanvasElement>(null);
  const eye = React.useRef<HTMLDivElement>(null);
  const on = useMotion() && motion;
  React.useEffect(() => {
    if (!ref.current) return;
    // The scene moves the eye as it draws each frame, so the eye never slips off the mountain.
    const onSway = (px: number) => { if (eye.current) eye.current.style.transform = `translateX(${px}px)`; };
    return runScene(ref.current, nightDrive(ref.current, { summit, onSway }), { fps: 24, still: 40, even: false, on });
  }, [on, summit]);
  return (
    <Scene {...rest} kind="drive">
      <canvas ref={ref} aria-hidden="true" />
      <div className="ses-scene__vignette" aria-hidden="true" />
      {summit && <SummitEye place={eye} />}
      <div className="ses-scene__grille" aria-hidden="true" />
    </Scene>
  );
}

const roads: Record<string, any> = { build, city, map, reels };
const roadGrain = 3;
/** The reels scene carries small lettering, so it is drawn on a finer grid. */
const grains = new Map([[reels, 2]]);
const wideQuery = '(min-width: 768px)';

const roadPainter = (canvas: HTMLCanvasElement, draw: any, focus: () => number): Painter => {
  const grain = grains.get(draw) ?? roadGrain;
  const buf = document.createElement('canvas');
  const g = buf.getContext('2d');
  const out = canvas.getContext('2d');
  return {
    size(width, height) {
      const w = Math.ceil(width / grain), h = Math.ceil(height / grain);
      if (buf.width === w && buf.height === h) return;
      buf.width = w;
      buf.height = h;
      canvas.width = w * grain;
      canvas.height = h * grain;
    },
    draw(frame) {
      if (!g || !out) return;
      g.fillStyle = rgb(BG);
      g.fillRect(0, 0, buf.width, buf.height);
      draw(g, buf.width, buf.height, frame / 30, Math.round(buf.width * focus()));
      out.imageSmoothingEnabled = false;
      out.drawImage(buf, 0, 0, canvas.width, canvas.height);
    },
  };
};

export function RoadLoop({ scene = 'build', focus, motion = true, ...rest }: any) {
  const ref = React.useRef<HTMLCanvasElement>(null);
  const on = useMotion() && motion;
  const draw = roads[scene] || build;
  React.useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    // Beside copy on a wide Plate the subject sits right of centre; anywhere else, in the middle.
    const beside = !!canvas.closest('.ses-plate--scene-side');
    const wide = window.matchMedia(wideQuery);
    const at = () => focus ?? (beside && wide.matches ? 0.72 : 0.5);
    return runScene(canvas, roadPainter(canvas, draw, at), { fps: 30, still: 600, even: true, on });
  }, [on, draw, focus]);
  return (
    <Scene {...rest} kind="road">
      <canvas ref={ref} aria-hidden="true" />
      <div className="ses-scene__lines" aria-hidden="true" />
    </Scene>
  );
}

export function PostcardScene({ motion = true, ...rest }: any) {
  const ref = React.useRef<SVGSVGElement>(null);
  const [seen, setSeen] = React.useState(true);
  React.useEffect(() => {
    if (!ref.current) return;
    const views = new IntersectionObserver((e) => setSeen(e[e.length - 1].isIntersecting));
    views.observe(ref.current);
    return () => views.disconnect();
  }, []);
  const ink = (name: string) => ({ fill: `var(--${name})` });
  return (
    <Scene {...rest} kind="postcard" data-paused={!motion || !seen || undefined} data-still={!motion || undefined}>
      <svg ref={ref} aria-hidden="true" focusable={false as any} viewBox="0 0 480 220" preserveAspectRatio="xMidYMax meet" shapeRendering="crispEdges">
        {Array.from({ length: 18 }, (_, i) => (
          <rect key={i} x={(i * 97 * 9 + 13) % 480} y={(i * 53 * 9 + 7) % 100} width="2" height="2" style={ink('scene-star')} opacity={0.2 + (i % 5) / 9} />
        ))}
        {Array.from({ length: 9 }, (_, i) => {
          const t = (i + 1) / 10;
          return <rect key={i} x={84 + 268 * t} y={78 + 26 * t - 34 * Math.sin(Math.PI * t)} width="3" height="3" style={ink('signal-green-light')} opacity="0.3" />;
        })}
        <rect x="380" y="124" width="8" height="66" style={ink('scene-timber')} />
        <rect x="346" y="88" width="76" height="38" style={{ ...ink('scene-road'), stroke: 'var(--signal-green-light)' }} strokeWidth="2" />
        <rect x="346" y="88" width="12" height="38" fill="#374151" />
        <rect x="350" y="100" width="4" height="12" style={ink('terminal-black')} />
        <g className="ses-postcard-flag">
          <rect x="422" y="78" width="3" height="26" fill="#d4d4d8" />
          <rect x="425" y="78" width="14" height="9" style={ink('scene-red')} />
        </g>
        <g className="ses-postcard-letter">
          <rect x="70" y="72" width="28" height="19" style={ink('terminal-white')} />
          <polygon points="70,72 84,83 98,72" fill="#e5e7eb" />
          <rect x="90" y="75" width="5" height="5" style={ink('signal-green')} />
        </g>
        <rect y="192" width="480" height="18" style={ink('scene-road')} />
        <rect y="190" width="480" height="2" style={ink('signal-green')} opacity="0.8" />
        <rect y="210" width="480" height="2" style={ink('signal-green')} opacity="0.8" />
      </svg>
    </Scene>
  );
}

/* ---- controls and small motion ---- */
export function MotionToggle({ showLabel, className, onClick, ...rest }: any) {
  const on = useMotion();
  // The device already asks for stillness, so there is nothing to stop.
  if (useReduced()) return null;
  const label = on ? 'Pause all motion' : 'Play motion';
  return (
    <button {...rest} type="button" aria-label={showLabel ? undefined : label} title={showLabel ? undefined : label}
      className={cx('ses-motion-toggle', showLabel && 'ses-motion-toggle--text', className)}
      onClick={(e: any) => { setMotion(!on); onClick?.(e); }}>
      <Icon name={on ? 'pause' : 'play'} />
      {showLabel && <span className="label-button">{label}</span>}
    </button>
  );
}

export function BlinkCursor({ className, ...rest }: any) {
  return <span {...rest} aria-hidden="true" className={cx('ses-blink-cursor', className)} />;
}

export function LiveDot({ label, className, ...rest }: any) {
  return (
    <span {...rest} className={cx('ses-live-dot', className)}>
      <span className="ses-live-dot__block" aria-hidden="true" />
      {label && <span className="label">{label}</span>}
    </span>
  );
}

export function DriveOffCar({ play, className, ...rest }: any) {
  return (
    <div {...rest} aria-hidden="true" className={cx('ses-road-strip', className)}>
      <PixelCar cell={2} className={cx('ses-road-strip__car', play && 'ses-road-strip__car--go')} />
    </div>
  );
}

export function RoadLoader({ label = 'Loading', className, ...rest }: any) {
  return (
    <span {...rest} role="status" className={cx('ses-road-loader', className)}>
      <span className="ses-road-loader__road" aria-hidden="true" />
      <span className="text-small">{label}</span>
    </span>
  );
}
