import * as React from 'react';
import { sign, road, monoLogo, monoIcon, tiny } from './logo-art';
import { NightDrive, RoadLoop, useMotion } from './motion';

const cx = (...c: any[]) => c.filter(Boolean).join(' ');
const brand = 'Super Eye See';
const playFor = 4000;
const pixels = { shapeRendering: 'crispEdges' as const, focusable: false as any };
const ink = (name: string) => ({ fill: `var(--${name})` });
const green = ink('signal-green-light');
const black = ink('terminal-black');

/** Plays about 4s on load, holds, then replays when the logo or the link around it is hovered or focused. */
const usePlay = (ref: React.RefObject<HTMLElement>, animated: boolean | undefined, can: boolean) => {
  const motion = useMotion();
  const [run, setRun] = React.useState(0);
  const active = can && motion && animated !== false;
  React.useEffect(() => {
    const el = ref.current;
    if (!active || !el) return setRun(0);
    let timer: any;
    let busy = false;
    const play = () => {
      if (busy) return;
      busy = true;
      setRun((n) => Math.abs(n) + 1);
      timer = setTimeout(() => { busy = false; setRun((n) => -Math.abs(n)); }, playFor);
    };
    // A road scene is the moving thing on its page, so the logo waits to be asked.
    if (animated || !document.querySelector('.ses-scene')) play();
    const host = el.closest('a, button') || el;
    host.addEventListener('pointerenter', play);
    host.addEventListener('focusin', play);
    return () => {
      clearTimeout(timer);
      host.removeEventListener('pointerenter', play);
      host.removeEventListener('focusin', play);
    };
  }, [active, animated]);
  return run;
};

export function Logo({ variant = 'full', scale = 1, on = 'dark', animated, label = brand, className, children, ...rest }: any) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const k = Math.max(1, Math.round(Number(scale) || 1));
  const mono = on === 'green';
  const nav = variant === 'nav';
  const small = variant === 'tiny' && !mono;
  const full = variant === 'full';
  const run = usePlay(ref, animated, !mono && !small);
  const a11y = nav || !label ? { 'aria-hidden': true as const } : { role: 'img', 'aria-label': label };

  const art = small ? (
    <svg {...pixels} {...a11y} width={16 * k} height={16 * k} viewBox="0 0 16 16">
      <path d={tiny[0][1]} style={green} />
      <path d={tiny[1][1]} style={black} />
    </svg>
  ) : mono ? (
    <svg {...pixels} {...a11y} width={(full ? 95 : 46) * k} height={46 * k} viewBox={full ? '0 0 95 46' : '1 1 46 46'}>
      <path d={full ? monoLogo : monoIcon} style={black} />
    </svg>
  ) : (
    <svg {...pixels} {...a11y} width={(full ? 95 : 46) * k} height={46 * k} viewBox={full ? '0 0 95 46' : '0 0 46 46'}>
      <path d={sign.green} style={green} />
      <path d={sign.black} style={black} />
      {full && <path className="ses-logo__letters" d={sign.letters} style={ink(on === 'light' ? 'terminal-black' : 'terminal-white')} />}
      <g key={Math.abs(run)} className={run > 0 ? 'ses-logo__play' : undefined}>
        <g className="ses-logo__eye">
          <path d={sign.iris} style={green} />
          <path className="ses-logo__pupil" d={sign.pupil} style={black} />
        </g>
        {road.map((d, i) => <path key={i} className="ses-logo__road" d={d} style={{ ...green, '--ses-frame': i } as any} />)}
      </g>
    </svg>
  );
  return (
    <span {...rest} ref={ref} className={cx('ses-logo', `ses-logo--${variant}`, `ses-logo--on-${on}`, className)}>
      {art}
      {nav && <span className="ses-logo__name label-brand"><span>Super </span><span>Eye See</span></span>}
    </span>
  );
}

/* ---- Off-site templates: drawn at export size, shrunk to fit the space they are shown in ---- */
function Sheet({ w, h, name, exact, className, children, style, ...rest }: any) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = React.useState(1);
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el || exact) return setZoom(1);
    const fit = () => setZoom(el.clientWidth / w || 1);
    fit();
    const sizes = new ResizeObserver(fit);
    sizes.observe(el);
    return () => sizes.disconnect();
  }, [w, exact]);
  return (
    <div {...rest} ref={ref} data-theme="dark" className={cx('ses-sheet', className)}
      style={{ ...style, aspectRatio: `${w} / ${h}`, ...(exact ? { width: w } : { maxWidth: w }) }}>
      <div className={cx('ses-sheet__page', `ses-sheet__page--${name}`)} style={{ width: w, height: h, transform: zoom === 1 ? undefined : `scale(${zoom})` }}>{children}</div>
    </div>
  );
}
const drawScene = (scene: any) => (
  React.isValidElement(scene) ? scene
    : scene === 'drive' ? <NightDrive motion={false} toggle={false} />
      : <RoadLoop scene={scene} motion={false} toggle={false} />
);

export function SocialPost({ headline = 'Stay updated', support, handle = '@supereyesee', scene = 'build', children, ...rest }: any) {
  return (
    <Sheet {...rest} w={1080} h={1350} name="social">
      <Logo scale={3} animated={false} />
      <div className="ses-sheet__copy">
        <p className="ses-sheet__display">{headline}</p>
        {support && <p className="ses-sheet__support">{support}</p>}
        {children}
      </div>
      <div className="ses-sheet__scene">{drawScene(scene)}</div>
      <p className="ses-sheet__handle">{handle}</p>
    </Sheet>
  );
}

export function LinkPreview({ kind = 'site', headline, kicker, scene, children, ...rest }: any) {
  const post = kind === 'post';
  return (
    <Sheet {...rest} w={1200} h={630} name={post ? 'link-post' : 'link-site'}>
      <div className="ses-sheet__copy">
        <Logo scale={post ? 2 : 4} animated={false} />
        <div>
          {post && kicker && <p className="ses-sheet__kicker">{kicker}</p>}
          <p className="ses-sheet__headline">{headline || 'I build the AI systems that do the boring marketing work'}</p>
        </div>
        {children}
      </div>
      <div className="ses-sheet__scene">{drawScene(scene || (post ? 'city' : 'drive'))}</div>
    </Sheet>
  );
}

export function EmailHeader({ label = 'Building in the open', children, ...rest }: any) {
  return (
    <Sheet {...rest} w={600} h={200} name="email">
      <Logo scale={2} animated={false} />
      <p className="ses-sheet__label">{children || label}</p>
    </Sheet>
  );
}

export function Slide({ kind = 'content', title = brand, subtitle, kicker, page, scene = 'drive', children, ...rest }: any) {
  if (kind === 'title') {
    return (
      <Sheet {...rest} w={1920} h={1080} name="slide-title">
        <div className="ses-sheet__scene">{drawScene(scene)}</div>
        <Logo scale={4} animated={false} />
        <div className="ses-sheet__copy">
          <p className="ses-sheet__display">{title}</p>
          {subtitle && <p className="ses-sheet__support">{subtitle}</p>}
        </div>
      </Sheet>
    );
  }
  return (
    <Sheet {...rest} w={1920} h={1080} name="slide-content">
      <div>
        {kicker && <p className="ses-sheet__kicker">{kicker}</p>}
        <p className="ses-sheet__title">{title}</p>
      </div>
      <div className="ses-sheet__body">{children}</div>
      <div className="ses-sheet__foot">
        <Logo variant="icon" scale={2} animated={false} />
        {page != null && <span>{page}</span>}
      </div>
    </Sheet>
  );
}
