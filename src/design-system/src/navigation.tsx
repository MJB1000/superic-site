import * as React from 'react';
import { siteSections } from '@/lib/nav';
import { ArrowLink, Button, IconButton, SignupForm } from './actions';
import { AuthorCard, EmptyState, ExampleCard, PostCard, StepCard } from './content';
import { Icon, PixelArrow, PixelCar, PixelCorners, PixelHills, PixelRule, PixelStep, SectionIcon } from './icons';
import { CardGrid, Container, Plate, Section, Shell, Stack } from './layout';
import { Logo } from './logo';
import { LiveDot, NightDrive, PostcardScene, RoadLoop } from './motion';
import { Display, Heading, Kicker, Meta, Text } from './type';

const cx = (...c: any[]) => c.filter(Boolean).join(' ');
const isText = (v: any) => typeof v === 'string' || typeof v === 'number';

/* ---- one list of sections: src/lib/nav.ts ---- */
const numbered = (list?: any[]) => (list || siteSections).filter((s) => s && !s.hidden).map((s, i) => ({ ...s, step: s.step ?? i + 1 }));
const under = (path: string, base: string) => path === base || path.startsWith(`${base}/`);
/** 'page' on the page itself, 'section' on anything filed under it. */
const place = (s: any, current?: string) => (!current ? undefined : current === s.href ? 'page' : s.href !== '/' && [s.href, ...(s.also || [])].some((b: string) => under(current, b)) ? 'section' : undefined);
const findSection = (section: any, list?: any[]) => (section && typeof section === 'object' ? section : numbered(list).find((s) => place(s, section)));

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const niceDate = (date: any) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(date));
  return m ? `${Number(m[3])} ${months[Number(m[2]) - 1]} ${m[1]}` : date;
};

/** Short fixed titles use Hook Turn. Longer ones switch to Inter. */
const pageTitle = (title: any) => (isText(title) && String(title).length > 30
  ? <Heading level={1} title>{title}</Heading>
  : <Display size="lg" as="h1" glow>{title}</Display>);

const drawScene = (scene: any) => (
  !scene || scene === 'none' ? undefined
    : React.isValidElement(scene) ? scene
      : scene === 'postcard' ? <PostcardScene />
        : scene === 'drive' ? <NightDrive />
          : <RoadLoop scene={scene} />
);

/* ---- moving around ---- */
export function SkipLink({ href = '#main', className, children = 'Skip to content', ...rest }: any) {
  return <a {...rest} href={href} className={cx('ses-skip-link', className)}>{children}</a>;
}

export function NavItem({ href = '#', step, icon, current, label, className, children, ...rest }: any) {
  const here = current === true ? 'page' : current;
  return (
    <a {...rest} href={href} aria-current={here === 'page' ? 'page' : here ? 'true' : undefined} className={cx('ses-nav-item', className)}>
      <span className="ses-nav-item__mark">{step != null ? <PixelStep n={step} /> : icon ? <Icon name={icon} solid={!!here} /> : null}</span>
      <span>{label ?? children}</span>
      {here && <PixelCorners always />}
    </a>
  );
}

const NavList = ({ sections, current, onPick }: any) => (
  <ul className="ses-nav-list">
    <li><NavItem href="/" icon="home" label="Home" current={current === '/' ? 'page' : undefined} onClick={onPick} /></li>
    {numbered(sections).map((s) => <li key={s.href}><NavItem href={s.href} step={s.step} label={s.label} current={place(s, current)} onClick={onPick} /></li>)}
  </ul>
);
const HomeLink = ({ onClick }: any) => <a href="/" aria-label="Super Eye See, home" className="ses-nav-home" onClick={onClick}><Logo variant="nav" /></a>;
const Latest = ({ build }: any) => (build && build.name ? (
  <a href={build.href || '/projects'} className="ses-nav-latest">
    <LiveDot label="Now building" />
    <span className="ses-nav-latest__name">{build.name}</span>
    <PixelCorners />
  </a>
) : null);

export function SideNav({ sections, current, latestBuild, cta = 'Stay updated', ctaHref = '/newsletter', always, className, ...rest }: any) {
  return (
    <div {...rest} data-theme="dark" className={cx('ses-side-nav', always && 'ses-side-nav--always', className)}>
      <HomeLink />
      <nav aria-label="Main"><NavList sections={sections} current={current} /></nav>
      <PixelRule />
      {cta && <Button href={ctaHref} icon="mail" fullWidth>{cta}</Button>}
      <Latest build={latestBuild} />
      <PixelHills cell={3} className="ses-side-nav__hills" />
    </div>
  );
}

export function TopNav({ sections, current, latestBuild, cta = 'Stay updated', ctaHref = '/newsletter', open, onToggle, always, className, ...rest }: any) {
  const ref = React.useRef<HTMLDivElement>(null);
  const id = React.useId();
  const [own, setOwn] = React.useState(false);
  const shown = open ?? own;
  const set = (next: boolean) => { setOwn(next); onToggle?.(next); };
  const latest = React.useRef(set);
  latest.current = set;

  React.useEffect(() => {
    if (!shown) return;
    const outside = (e: Event) => { if (!ref.current?.contains(e.target as Node)) latest.current(false); };
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      latest.current(false);
      ref.current?.querySelector<HTMLElement>('.ses-icon-button')?.focus();
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    document.addEventListener('keydown', key);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      document.removeEventListener('keydown', key);
    };
  }, [shown]);

  const close = () => set(false);
  return (
    <div {...rest} ref={ref} data-theme="dark" className={cx('ses-top-nav', always && 'ses-top-nav--always', className)}>
      <div className="ses-top-nav__bar">
        <HomeLink onClick={close} />
        {cta && <Button href={ctaHref} size="sm" className="ses-top-nav__cta">{cta}</Button>}
        <IconButton icon={shown ? 'close' : 'menu'} label={shown ? 'Close menu' : 'Open menu'} aria-expanded={shown} aria-controls={id} onClick={() => set(!shown)} />
      </div>
      <div id={id} hidden={!shown} className="ses-top-nav__menu">
        <nav aria-label="Main"><NavList sections={sections} current={current} onPick={close} /></nav>
        {cta && <Button href={ctaHref} icon="mail" fullWidth onClick={close}>{cta}</Button>}
        <Latest build={latestBuild} />
      </div>
    </div>
  );
}

export function Breadcrumb({ items = [], label = 'Breadcrumb', className, ...rest }: any) {
  if (!items.length) return null;
  return (
    <nav {...rest} aria-label={label} className={cx('ses-breadcrumb', className)}>
      <ol>
        {items.map((it: any, i: number) => (
          <li key={i}>
            {i > 0 && <PixelArrow />}
            {it.step != null && <PixelStep n={it.step} />}
            {it.href ? <a href={it.href}>{it.label}</a> : <span aria-current="page">{it.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Pagination({ page = 1, pages = 1, hrefFor, onPage, label = 'Pages', className, ...rest }: any) {
  if (!(pages > 1)) return null;
  const go = (n: number) => ({ href: hrefFor ? hrefFor(n) : `?page=${n}`, onClick: onPage && ((e: any) => { e.preventDefault(); onPage(n); }) });
  return (
    <nav {...rest} aria-label={label} className={cx('ses-pagination', className)}>
      {page > 1 ? <Button variant="secondary" icon="chevron-left" rel="prev" {...go(page - 1)}>Newer</Button> : <span />}
      <Meta aria-current="page">Page {page} of {pages}</Meta>
      {page < pages ? <Button variant="secondary" iconEnd="chevron-right" rel="next" {...go(page + 1)}>Older</Button> : <span />}
    </nav>
  );
}

/* ---- page openings ---- */
export function Hero({ kicker = 'Building in the open', name = ['Super', 'Eye', 'See'], promise = 'I build the AI systems that do the boring marketing work', support = 'Follow along and steal what works.', signup = true, onSignup, note, scene = 'drive', className, children, ...rest }: any) {
  const lines = Array.isArray(name) ? name : [name];
  return (
    <Plate {...rest} as="header" scene={drawScene(scene)} sceneFit="full" texture="none" seam="bottom" className={cx('ses-hero', className)}>
      {kicker && <Kicker>{kicker}</Kicker>}
      <Display size="hero" as="p" glow className="ses-hero__name">{lines.map((w: any, i: number) => <span key={i}>{w}{i < lines.length - 1 ? ' ' : ''}</span>)}</Display>
      <Heading level={1} className="ses-hero__promise">{promise}</Heading>
      {support && <Text size="lead">{support}</Text>}
      {children}
      {signup && <SignupForm size="lg" onSubmit={onSignup} note={note} className="ses-hero__signup" />}
    </Plate>
  );
}

export function PageHeader({ section, sections, kicker, title, intro, scene, breadcrumb, className, children, ...rest }: any) {
  const s = findSection(section, sections);
  const art = drawScene(scene === undefined ? s?.scene : scene);
  const over = kicker ?? s?.label;
  return (
    <Plate {...rest} as="header" scene={art} seam="bottom" className={cx('ses-page-header', className)}>
      <Stack gap={4}>
        {breadcrumb ? <Breadcrumb items={breadcrumb} /> : over && <Kicker step={s?.step}>{over}</Kicker>}
        {pageTitle(title ?? s?.label)}
        {intro && (isText(intro) ? <Text size="lead">{intro}</Text> : intro)}
        {children && <div className="ses-page-header__extra">{children}</div>}
      </Stack>
    </Plate>
  );
}

export function ArticleHeader({ title, thesis, section = '/blog', sections, category, date, readTime, author, breadcrumb, scene, className, children, ...rest }: any) {
  const s = findSection(section, sections);
  const crumbs = breadcrumb || (s && [{ label: 'Home', href: '/' }, { label: s.label, href: s.href }]);
  const facts = [author, category, date && niceDate(date), typeof readTime === 'number' ? `${readTime} min read` : readTime].filter(Boolean);
  return (
    <Plate {...rest} as="header" scene={drawScene(scene === undefined ? s?.scene : scene)} seam="bottom" className={cx('ses-article-header', className)}>
      <Stack gap={4}>
        {crumbs && <Breadcrumb items={crumbs} />}
        <Heading level={1} title>{title}</Heading>
        {thesis && <Text size="lead">{thesis}</Text>}
        {facts.length > 0 && <Meta>{facts.join(' · ')}</Meta>}
        {children}
      </Stack>
    </Plate>
  );
}

/* ---- home blocks ---- */
export function SectionBar({ sections, className, ...rest }: any) {
  const list = numbered(sections);
  return (
    <nav {...rest} aria-label="Sections" className={cx('ses-section-bar', className)}>
      <Container>
        <ul data-count={list.length}>
          {list.map((s) => (
            <li key={s.href}>
              <a href={s.href}>
                <span className="ses-section-bar__marks"><SectionIcon name={s.icon} size={32} /><PixelStep n={s.step} /></span>
                <span className="ses-section-bar__title">{s.label}<PixelArrow /></span>
                <span className="ses-section-bar__blurb">{s.blurb}</span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </nav>
  );
}

export function BuildSteps({ kicker = 'Follow the build', title = 'One marketer. One AI stack. Building in public.', intro, sections, examples = {}, className, children, ...rest }: any) {
  return (
    <Section {...rest} className={cx('ses-build-steps', className)}>
      <Stack gap={3} className="ses-build-steps__head">
        {kicker && <Kicker>{kicker}</Kicker>}
        <Heading level={2} className="ses-build-steps__title">{title}</Heading>
        {intro && <Text tone="secondary">{intro}</Text>}
      </Stack>
      <ol>
        {numbered(sections).map((s) => (
          <li key={s.href} className={examples[s.href] ? undefined : 'is-plain'}>
            <div className="ses-build-steps__copy">
              <h3 className="ses-build-steps__label"><SectionIcon name={s.icon} size={16} /><PixelStep n={s.step} /><span>{s.label}</span></h3>
              <Text>{s.line || s.blurb}</Text>
              <ArrowLink href={s.href}>{s.all || `See all ${s.label.toLowerCase()}`}</ArrowLink>
            </div>
            {examples[s.href] && <div>{examples[s.href]}</div>}
          </li>
        ))}
      </ol>
      {children}
    </Section>
  );
}

/* ---- page endings ---- */
export function NextExit({ from, next, sections, label, className, ...rest }: any) {
  const list = numbered(sections);
  const at = list.findIndex((s) => place(s, from));
  const to = next || list[(at + 1) % list.length];
  if (!to) return null;
  const looping = !next && at === list.length - 1;
  return (
    <nav {...rest} aria-label="Next section" className={cx('ses-next-exit', className)}>
      <a href={to.href} className="ses-next-exit__sign">
        <span className="ses-next-exit__panel">
          <span className="ses-next-exit__label">{label ?? (looping ? 'Back to the start' : 'Next exit')}<PixelArrow /></span>
          <Display size="sm" as="span" className="ses-next-exit__name">{to.step != null && <PixelStep n={to.step} />}<span>{to.label}</span></Display>
          {to.blurb && <span className="ses-next-exit__blurb">{to.blurb}</span>}
        </span>
        <span className="ses-next-exit__posts" aria-hidden="true"><i /><i /></span>
      </a>
      <div className="ses-next-exit__road" aria-hidden="true"><PixelCar cell={3} /></div>
    </nav>
  );
}

const profiles = [{ label: 'Instagram', href: 'https://www.instagram.com/supereyesee/' }];

export function Footer({ sections, links = profiles, signup = true, onSignup, note, startsDark, heading = 'Follow the build', support = 'What I built, how it works, and how to run it yourself.', year = new Date().getFullYear(), className, ...rest }: any) {
  return (
    <Plate {...rest} as="footer" texture="none" seam={startsDark ? undefined : 'top'} className={cx('ses-footer', startsDark && 'ses-footer--dark-start', className)}>
      {signup && (
        <div className="ses-footer__signup">
          <Heading level={3} as="h2">{heading}</Heading>
          <Text>{support}</Text>
          <SignupForm onSubmit={onSignup} note={note} />
        </div>
      )}
      <PixelRule />
      <div className="ses-footer__links">
        <nav aria-label="Footer"><ul>{numbered(sections).map((s) => <li key={s.href}><a href={s.href}>{s.label}</a></li>)}</ul></nav>
        <ul>
          <li><a href="/newsletter">Newsletter</a></li>
          {links.map((l: any) => <li key={l.href}><a href={l.href} target="_blank" rel="noopener noreferrer">{l.label}<Icon name="external" /><span className="ses-sr"> (opens in a new tab)</span></a></li>)}
        </ul>
      </div>
      <Meta>© {year} Super Eye See · Building in the open</Meta>
      <PixelHills className="ses-footer__hills" />
    </Plate>
  );
}

const ink = (name: string) => ({ fill: `var(--${name})` });
const pixelRow = (x: number, y: number, w: number, h = 4) => `M${x} ${y}h${w}v${h}h-${w}z`;
/* The road and the sign are built from 4px rows, so every edge is a step. */
const roadHalf = (i: number) => 4 + Math.round((i * 41) / 46) * 4;
const rows = Array.from({ length: 47 }, (_, i) => i);
const DeadEnd = () => (
  <svg aria-hidden="true" focusable={false as any} viewBox="0 0 400 284" preserveAspectRatio="xMidYMax meet" shapeRendering="crispEdges">
    {Array.from({ length: 24 }, (_, i) => <rect key={i} x={((i * 97) % 200) * 2} y={((i * 53) % 44) * 2} width="2" height="2" style={ink('scene-star')} opacity={0.25 + (i % 5) / 8} />)}
    <path d={rows.map((i) => pixelRow(200 - roadHalf(i), 96 + i * 4, roadHalf(i) * 2)).join('')} style={ink('scene-road')} />
    <path d={rows.map((i) => pixelRow(200 - roadHalf(i), 96 + i * 4, 4) + pixelRow(196 + roadHalf(i), 96 + i * 4, 4)).join('')} style={ink('signal-green')} />
    {[[116, 4, 8], [136, 4, 12], [204, 8, 16], [244, 8, 24]].map(([y, w, h]) => <rect key={y} x={200 - w / 2} y={y} width={w} height={h} style={ink('signal-green-light')} />)}
    <rect x="144" y="180" width="6" height="32" style={ink('scene-steel')} />
    <rect x="250" y="180" width="6" height="32" style={ink('scene-steel')} />
    <rect x="136" y="164" width="128" height="16" style={ink('scene-orange')} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={136 + i * 32} y="164" width="16" height="16" style={ink('terminal-white')} />)}
    <rect x="317" y="108" width="6" height="76" style={ink('scene-steel')} />
    <path d={Array.from({ length: 27 }, (_, i) => { const h = (i < 14 ? i + 1 : 27 - i) * 4; return pixelRow(320 - h, 4 + i * 4, h * 2); }).join('')} style={ink('scene-amber')} />
    <text x="320" y="64" textAnchor="middle" fontSize="16" style={{ fontFamily: 'var(--font-display)', ...ink('terminal-black') }}>Detour</text>
  </svg>
);

export function WrongTurn({ sections, title = 'Wrong turn.', line = "This road doesn't go anywhere yet.", homeHref = '/', page, latestBuild, onSignup, className, ...rest }: any) {
  const block = (
    <Plate {...rest} as="section" scene={<DeadEnd />} className={cx('ses-wrong-turn', className)}>
      <Stack gap={4}>
        <Kicker>Error 404</Kicker>
        <Display size="lg" as="h1" glow>{title}</Display>
        {line && <Text size="lead">{line}</Text>}
        <div><Button href={homeHref} icon="arrow-left">U-turn to home</Button></div>
      </Stack>
      <nav aria-label="Other exits" className="ses-wrong-turn__exits">
        <Text size="small" tone="secondary">Or take another exit</Text>
        <ul>{numbered(sections).map((s) => <li key={s.href}><a href={s.href}><PixelStep n={s.step} /><span>{s.label}</span></a></li>)}</ul>
      </nav>
    </Plate>
  );
  if (!page) return block;
  return <PageFrame sections={sections} latestBuild={latestBuild} footer={{ startsDark: true, onSignup }}>{block}</PageFrame>;
}

/* ---- page templates ---- */
const PageFrame = ({ current, sections, latestBuild, footer, children }: any) => (
  <>
    <SkipLink />
    <Shell
      nav={<><SideNav current={current} sections={sections} latestBuild={latestBuild} /><TopNav current={current} sections={sections} latestBuild={latestBuild} /></>}
      footer={<Footer sections={sections} {...footer} />}
    >{children}</Shell>
  </>
);

export function HomePage({ sections, latestBuild, examples = {}, hero, onSignup, note, children }: any) {
  return (
    <PageFrame current="/" sections={sections} latestBuild={latestBuild} footer={{ signup: false, startsDark: true }}>
      <Hero onSignup={onSignup} note={note} {...hero} />
      <SectionBar sections={sections} />
      <BuildSteps sections={sections} examples={examples} />
      {children}
      <Plate seam="top" texture="scanlines" className="ses-closing">
        <div className="ses-closing__row">
          <Stack gap={4}>
            <Display size="md" as="h2">Follow the build</Display>
            <Text size="lead">What I built, how it works, and how to run it yourself.</Text>
          </Stack>
          <SignupForm size="lg" onSubmit={onSignup} note={note} />
        </div>
      </Plate>
    </PageFrame>
  );
}

export function SectionPage({ section = '/projects', sections, title, intro, action, kicker, heading, support, layout, min = 320, page, pages, hrefFor, onPage, latestBuild, onSignup, note, children }: any) {
  const s = findSection(section, sections);
  const path = typeof section === 'string' ? section : s?.href;
  const list = layout === 'list';
  const other = numbered(sections).find((x) => x.href !== s?.href);
  const empty = React.Children.count(children) === 0;
  return (
    <PageFrame current={path} sections={sections} latestBuild={latestBuild} footer={{ startsDark: true, onSignup, note }}>
      <PageHeader section={s || section} title={title} intro={intro ?? s?.blurb}>{action}</PageHeader>
      <Section>
        {(heading || support) && (
          <Stack gap={3} className="ses-section-intro">
            {kicker && <Kicker>{kicker}</Kicker>}
            {heading && <Heading level={2}>{heading}</Heading>}
            {support && <Text tone="secondary">{support}</Text>}
          </Stack>
        )}
        {empty ? <EmptyState action={other && { label: `See ${other.label.toLowerCase()}`, href: other.href }}>{other ? `Have a look at ${other.label} in the meantime.` : null}</EmptyState>
          : list ? <div className="ses-measure--prose">{children}</div> : <CardGrid min={min}>{children}</CardGrid>}
        <Pagination page={page} pages={pages} hrefFor={hrefFor} onPage={onPage} className="ses-section-pages" />
      </Section>
      <NextExit from={s?.href || path} sections={sections} />
    </PageFrame>
  );
}

export function ArticlePage({ title, thesis, section = '/blog', sections, category, date, readTime, author, related = [], next, latestBuild, onSignup, note, children }: any) {
  const s = findSection(section, sections);
  return (
    <PageFrame current={`${s?.href || '/blog'}/post`} sections={sections} latestBuild={latestBuild} footer={{ startsDark: true, onSignup, note }}>
      <article>
        <ArticleHeader title={title} thesis={thesis} section={s || section} category={category} date={date} readTime={readTime} />
        <Section width="prose" as="div">
          {children}
          {author && <div className="ses-article-author"><AuthorCard level={2} {...author} /></div>}
        </Section>
      </article>
      {related.length > 0 && (
        <Section rule>
          <Stack gap={8}>
            <Heading level={2}>More like this</Heading>
            <CardGrid min={320}>{related.slice(0, 3).map((p: any, i: number) => <PostCard key={p.href || i} variant="grid" {...p} />)}</CardGrid>
          </Stack>
        </Section>
      )}
      <NextExit from={s?.href} next={next} sections={sections} />
    </PageFrame>
  );
}

const inside = [
  { title: 'The build', desc: 'What I shipped, and where the project is up to.' },
  { title: 'The workflow', desc: 'How it runs, with enough detail to rebuild it for your own brand.' },
  { title: 'One find', desc: 'A tool or read worth your time, and what I took from it.' },
];

export function SignupPage({ sections, kicker = 'The newsletter', title = 'Follow the build', intro = 'What I built, how it works, and how to run it yourself.', heading = "What's in each email", items = inside, latestBuild, onSignup, note, children }: any) {
  return (
    <PageFrame current="/newsletter" sections={sections} latestBuild={latestBuild} footer={{ signup: false }}>
      <PageHeader kicker={kicker} title={title} intro={intro} scene="postcard"><SignupForm size="lg" onSubmit={onSignup} note={note} /></PageHeader>
      <Section>
        <Stack gap={8}>
          <Heading level={2}>{heading}</Heading>
          <CardGrid min={260}>{items.map((it: any, i: number) => <StepCard key={i} n={i + 1} {...it} />)}</CardGrid>
          {children}
        </Stack>
      </Section>
    </PageFrame>
  );
}
