import * as React from 'react';
import { ArrowLink, Button, TextLink } from './actions';
import { Icon, PixelArrow, PixelCorners, PixelStep } from './icons';
import { Logo } from './logo';
import { Heading, Kicker, Meta, Text } from './type';

const cx = (...c: any[]) => c.filter(Boolean).join(' ');
const isWeb = (href?: string) => /^https?:\/\//.test(href || '');
const newTab = { target: '_blank', rel: 'noopener noreferrer' };
const hidden = (text: string) => <span className="ses-sr">{text}</span>;
const isText = (v: any) => typeof v === 'string' || typeof v === 'number';
const copyOf = (v: any, props: any = {}) => (v == null || v === false ? null : isText(v) ? <Text tone="secondary" {...props}>{v}</Text> : v);

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** 2026-12-29 reads as 29 Dec 2026. Anything else is shown as typed. */
const niceDate = (date: any) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(date));
  return m ? `${Number(m[3])} ${months[Number(m[2]) - 1]} ${m[1]}` : date;
};
const hostOf = (href?: string) => (/^https?:\/\/(?:www\.)?([^/?#]+)/.exec(href || '') || [])[1];

/* ---- cards ---- */
/** A surface. With `href` the whole box is one link; `linked` is for a box whose title carries the link. */
export function Card({ href, external, linked, padding = 'md', as, className, children, ...rest }: any) {
  const live = href != null || linked;
  const out = href != null && (external ?? isWeb(href));
  const Tag = href != null ? 'a' : as || 'div';
  return (
    <Tag {...(out ? newTab : {})} {...rest} href={href} className={cx('ses-card', `ses-card--${padding}`, live && 'ses-card--live', className)}>
      {children}
      {out && hidden('(opens in a new tab)')}
      {live && <PixelCorners />}
    </Tag>
  );
}

/** The title link stretches over its card, so the card has one link with a short name. */
const CardTitle = ({ href, external, level, look = 4, icon, children }: any) => {
  const out = href != null && (external ?? isWeb(href));
  return (
    <Heading level={look} as={`h${level}`} className="ses-card__title">
      {icon && <Icon name={icon} />}
      {href != null ? <a {...(out ? newTab : {})} href={href} className="ses-card__link">{children}{out && <>{'\u00a0'}<Icon name="external" className="ses-card__out" />{hidden(' (opens in a new tab)')}</>}</a> : <span>{children}</span>}
    </Heading>
  );
};

const CardTags = ({ tags }: any) => (tags && tags.length ? <ul className="ses-tags">{tags.map((t: any, i: number) => <li key={i}>{isText(t) ? <Tag>{t}</Tag> : t}</li>)}</ul> : null);
const CardActions = ({ actions }: any) => {
  if (!actions || (Array.isArray(actions) && !actions.length)) return null;
  const list = Array.isArray(actions) ? actions : [actions];
  return (
    <div className="ses-card__actions">
      {list.map((a: any, i: number) => (a && a.label && !React.isValidElement(a)
        ? <ArrowLink key={i} href={a.href} external={a.external} tone={a.tone || (i ? 'muted' : 'accent')} onClick={a.onClick}>{a.label}</ArrowLink>
        : <React.Fragment key={i}>{a}</React.Fragment>))}
    </div>
  );
};

export function ProjectCard({ name, desc, status = 'live', url, screenshot, alt, notes, notesLabel = 'Build notes', notesOpen, tags, actions, level = 3, className, children, ...rest }: any) {
  return (
    <Card as="article" {...rest} className={cx('ses-project', className)}>
      <BrowserFrame url={url}>
        {screenshot ? <Shot src={screenshot} alt={alt ?? `${name || 'Build'} screenshot`} /> : <NoSignal kind={status === 'private' ? 'private' : status === 'reserved' ? 'reserved' : 'no-signal'} />}
      </BrowserFrame>
      <div className="ses-project__body">
        <div className="ses-project__head">
          <CardTitle level={level} look={3}>{name}</CardTitle>
          <StatusChip status={status} />
        </div>
        {copyOf(desc)}
        {children}
        <CardTags tags={tags} />
        {notes && <Disclosure summary={notesLabel} open={notesOpen}>{notes}</Disclosure>}
        <CardActions actions={actions} />
      </div>
    </Card>
  );
}

/** A screenshot that turns into the no signal card if it fails to load. */
const Shot = ({ src, alt }: any) => {
  const [failed, setFailed] = React.useState(false);
  React.useEffect(() => setFailed(false), [src]);
  return failed ? <NoSignal /> : <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />;
};

export function PostCard({ title, excerpt, category, date, readTime, image, imageAlt = '', href = '#', external, variant = 'feed', level = 3, className, children, ...rest }: any) {
  const grid = variant === 'grid';
  const facts = [date && niceDate(date), typeof readTime === 'number' ? `${readTime} min read` : readTime].filter(Boolean);
  return (
    <Card as="article" linked {...rest} className={cx('ses-post', `ses-post--${grid ? 'grid' : 'feed'}`, className)}>
      {image && <div className="ses-post__media"><img src={image} alt={imageAlt} loading="lazy" /></div>}
      <div className="ses-post__body">
        {category && <Badge>{category}</Badge>}
        <CardTitle href={href} external={external} level={level} look={grid ? 4 : 3}>{title}</CardTitle>
        {copyOf(excerpt, { className: 'ses-clamp' })}
        {children}
        {facts.length > 0 && <Meta>{facts.join(' · ')}</Meta>}
      </div>
    </Card>
  );
}

const toolIcons: Record<string, string> = { repo: 'github', read: 'file' };

export function ToolCard({ title, desc, href = '#', external, kind, category, source, tags, level = 3, className, children, ...rest }: any) {
  const from = source ?? hostOf(href);
  const sort = kind || (/^https?:\/\/(www\.)?github\.com/.test(href) ? 'repo' : 'tool');
  return (
    <Card as="article" linked {...rest} className={cx('ses-tool', className)}>
      {category && <Badge>{category}</Badge>}
      <CardTitle href={href} external={external} level={level} icon={toolIcons[sort]}>{title}</CardTitle>
      {copyOf(desc)}
      {children}
      <div className="ses-tool__foot">
        <CardTags tags={tags} />
        {from && <Meta>{from}</Meta>}
      </div>
    </Card>
  );
}

export function ExampleCard({ label = 'Example', title, desc, media, mediaAlt = '', actions, level = 3, className, children, ...rest }: any) {
  return (
    <Card as="article" {...rest} className={cx('ses-example', media && 'ses-example--media', className)}>
      {media && <div className="ses-example__media">{typeof media === 'string' ? <img src={media} alt={mediaAlt} loading="lazy" /> : media}</div>}
      <div className="ses-example__body">
        {label && <Kicker>{label}</Kicker>}
        {title && <CardTitle level={level}>{title}</CardTitle>}
        {copyOf(desc)}
        {children}
        <CardActions actions={actions} />
      </div>
    </Card>
  );
}

export function AuthorCard({ name = 'Matthew', role, bio, avatar, links, level = 3, className, children, ...rest }: any) {
  return (
    <Card {...rest} className={cx('ses-author', className)}>
      <div className="ses-author__face" data-theme={avatar ? undefined : 'dark'}>
        {avatar ? <img src={avatar} alt="" loading="lazy" /> : <span aria-hidden="true"><Logo variant="icon" scale={1} on="dark" animated={false} /></span>}
      </div>
      <div className="ses-author__body">
        <div>
          <CardTitle level={level}>{name}</CardTitle>
          {role && <Meta>{role}</Meta>}
        </div>
        {copyOf(bio)}
        {children}
        <CardActions actions={(links || []).map((l: any) => ({ tone: 'muted', ...l }))} />
      </div>
    </Card>
  );
}

export function StepCard({ n, title, desc, level = 3, className, children, ...rest }: any) {
  return (
    <Card {...rest} className={cx('ses-step', className)}>
      {n != null && <PixelStep n={n} />}
      {title && <CardTitle level={level}>{title}</CardTitle>}
      {copyOf(desc)}
      {children}
    </Card>
  );
}

/* ---- labels ---- */
export function Badge({ href, className, children, ...rest }: any) {
  const look = cx('ses-badge', className);
  return href != null ? <a {...rest} href={href} className={look}>{children}</a> : <span {...rest} className={look}>{children}</span>;
}

const statuses: Record<string, string> = { live: 'Live', private: 'Private build', reserved: 'Reserved' };

export function StatusChip({ status = 'live', className, children, ...rest }: any) {
  const kind = statuses[status] ? status : 'reserved';
  return (
    <span {...rest} className={cx('ses-status', `ses-status--${kind}`, className)}>
      {kind === 'private' ? <Icon name="lock" /> : <span className="ses-status__block" aria-hidden="true" />}
      {children ?? statuses[kind]}
    </span>
  );
}

export function Tag({ className, children, ...rest }: any) {
  return <span {...rest} className={cx('ses-tag', className)}>{children}</span>;
}

/* ---- frames ---- */
export function BrowserFrame({ url, src, alt = '', ratio = '16 / 10', className, children, ...rest }: any) {
  return (
    <div {...rest} className={cx('ses-browser', className)}>
      <div className="ses-browser__bar">
        <span className="ses-browser__dots" aria-hidden="true"><i /><i /><i /></span>
        {url && <span className="ses-browser__url"><PixelArrow dir="up" /><span>{url}</span></span>}
      </div>
      <div className="ses-browser__view" style={ratio === 'auto' ? undefined : { aspectRatio: String(ratio) }}>
        {children ?? (src ? <Shot src={src} alt={alt} /> : <NoSignal />)}
      </div>
    </div>
  );
}

const signals: Record<string, [string, string, string]> = {
  'no-signal': ['image-missing', 'No signal', 'Screenshot coming soon.'],
  private: ['lock', 'Private build', 'This one runs behind a password.'],
  reserved: ['eye', 'Reserved', 'Nothing here yet.'],
};

export function NoSignal({ kind = 'no-signal', title, children, className, ...rest }: any) {
  const [icon, name, line] = signals[kind] || signals['no-signal'];
  return (
    <div {...rest} data-theme="dark" className={cx('ses-no-signal', className)}>
      <Icon name={icon} size={32} />
      <p className="ses-no-signal__title">{title ?? name}</p>
      {(children ?? line) && <p className="ses-no-signal__line">{children ?? line}</p>}
    </div>
  );
}

/** Notes can be a node, plain text with blank lines, or a list of { title, body }. */
const noteBody = (v: any) => {
  if (Array.isArray(v) && v.every((s) => s && !React.isValidElement(s) && (s.title || s.body))) {
    return v.map((s: any, i: number) => <div key={i} className="ses-note">{s.title && <p className="ses-note__title">{s.title}</p>}{typeof s.body === 'string' ? s.body.split(/\n{2,}/).map((p: string, k: number) => <p key={k}>{p}</p>) : s.body}</div>);
  }
  return typeof v === 'string' ? v.split(/\n{2,}/).map((p, i) => <p key={i}>{p}</p>) : v;
};

export function Disclosure({ summary = 'More detail', open, onToggle, className, children, ...rest }: any) {
  const [shown, setShown] = React.useState(!!open);
  React.useEffect(() => setShown(!!open), [open]);
  return (
    <details {...rest} open={shown} className={cx('ses-disclosure', className)} onToggle={(e: any) => { if (e.target !== e.currentTarget) return; setShown(e.currentTarget.open); onToggle?.(e.currentTarget.open); }}>
      <summary><span>{summary}</span><Icon name={shown ? 'minus' : 'plus'} /></summary>
      <div className="ses-disclosure__body">{noteBody(children)}</div>
    </details>
  );
}

/* ---- article ---- */
const calls: Record<string, string> = { tip: 'Copy this', warning: 'Watch out', info: 'Good to know' };

export function Callout({ type = 'tip', title, copy, className, children, ...rest }: any) {
  const kind = calls[type] ? type : 'info';
  return (
    <div role="note" {...rest} className={cx('ses-callout', `ses-callout--${kind}`, className)}>
      <div className="ses-callout__head">
        <p className="ses-callout__label"><span aria-hidden="true" />{title ?? calls[kind]}</p>
        {copy && <CopyButton text={copy} />}
      </div>
      <div className="ses-callout__body">{isText(children) ? <p>{children}</p> : children}</div>
    </div>
  );
}

const CopyButton = ({ text }: any) => {
  const [state, setState] = React.useState('idle');
  React.useEffect(() => {
    if (state === 'idle') return;
    const t = setTimeout(() => setState('idle'), state === 'failed' ? 6000 : 2000);
    return () => clearTimeout(t);
  }, [state]);
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setState('copied'); } catch { setState('failed'); }
  };
  return (
    <span className="ses-copy">
      <Button variant="quiet" size="sm" icon={state === 'copied' ? 'check' : 'copy'} onClick={copy}>{state === 'copied' ? 'Copied' : 'Copy'}</Button>
      <span role="status" className={state === 'failed' ? 'ses-copy__failed' : 'ses-sr'}>{state === 'failed' ? "That didn't copy. Select the text and copy it by hand." : state === 'copied' ? 'Copied' : ''}</span>
    </span>
  );
};

/** Wide content scrolls inside its own box, which takes focus only when there is something to scroll. */
const useScrolls = () => {
  const ref = React.useRef<any>(null);
  const [scrolls, setScrolls] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const look = () => setScrolls(el.scrollWidth > el.clientWidth + 1);
    const ro = new ResizeObserver(look);
    ro.observe(el);
    if (el.firstElementChild) ro.observe(el.firstElementChild);
    look();
    return () => ro.disconnect();
  }, []);
  return [ref, scrolls] as const;
};

export function CodeBlock({ code, filename, copy = true, wrap, className, children, ...rest }: any) {
  const text = String(code ?? (isText(children) ? children : ''));
  const [ref, scrolls] = useScrolls();
  return (
    <div {...rest} data-theme="dark" className={cx('ses-code', wrap && 'ses-code--wrap', className)}>
      {(filename || copy) && <div className="ses-code__head">{filename ? <Meta as="span">{filename}</Meta> : <span />}{copy && <CopyButton text={text} />}</div>}
      <pre ref={ref} {...(scrolls ? { tabIndex: 0, role: 'region', 'aria-label': filename || 'Code' } : {})}><code>{text || children}</code></pre>
    </div>
  );
}

export function Prose({ as, className, children, ...rest }: any) {
  const Tag = as || 'div';
  return <Tag {...rest} className={cx('ses-prose', className)}>{children}</Tag>;
}

export function Figure({ src, alt = '', caption, frame = 'plain', url, ratio = 'auto', className, children, ...rest }: any) {
  const picture = children ?? (src ? <img src={src} alt={alt} loading="lazy" /> : <NoSignal />);
  return (
    <figure {...rest} className={cx('ses-figure', className)}>
      {frame === 'browser' ? <BrowserFrame url={url} ratio={ratio}>{picture}</BrowserFrame> : <div className="ses-figure__plain">{picture}</div>}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/* ---- waiting and empty ---- */
export function Skeleton({ shape = 'lines', lines = 3, label = 'Loading…', className, ...rest }: any) {
  const n = Math.max(1, Math.min(12, Math.round(Number(lines) || 3)));
  const bars = Array.from({ length: n }, (_, i) => <span key={i} className="ses-bone" style={{ width: i === 0 ? '60%' : i === n - 1 ? '75%' : '100%' }} />);
  return (
    <div {...rest} role="status" className={cx('ses-skeleton', `ses-skeleton--${shape}`, className)}>
      {hidden(label)}
      {shape !== 'lines' && <span className="ses-bone ses-bone--media" />}
      {shape !== 'media' && <span className="ses-skeleton__lines">{bars}</span>}
    </div>
  );
}

export function EmptyState({ icon = 'eye', title = 'Nothing here yet.', action, level = 2, className, children, ...rest }: any) {
  return (
    <div {...rest} className={cx('ses-empty', className)}>
      {typeof icon === 'string' ? <Icon name={icon} size={32} /> : icon}
      <Heading level={4} as={`h${level}`}>{title}</Heading>
      {copyOf(children)}
      {action && (action.label && !React.isValidElement(action) ? <ArrowLink href={action.href} external={action.external} onClick={action.onClick}>{action.label}</ArrowLink> : action)}
    </div>
  );
}

/* ---- data ---- */
export function DataTable({ caption, columns = [], rows = [], hideCaption, className, ...rest }: any) {
  const id = React.useId();
  const [ref, scrolls] = useScrolls();
  const cols = columns.map((c: any) => (typeof c === 'string' ? { key: c, label: c } : c));
  return (
    <div {...rest} className={cx('ses-table', className)}>
      {caption && <p id={id} className={hideCaption ? 'ses-sr' : 'ses-table__caption'}>{caption}</p>}
      <div ref={ref} className="ses-table__scroll" {...(scrolls ? { tabIndex: 0, role: 'region', 'aria-labelledby': caption ? id : undefined, 'aria-label': caption ? undefined : 'Table' } : {})}>
        <table aria-labelledby={caption ? id : undefined}>
          <thead><tr>{cols.map((c: any) => <th key={c.key} scope="col" className={c.numeric ? 'is-number' : undefined}>{c.label}</th>)}</tr></thead>
          <tbody>
            {rows.map((row: any, i: number) => (
              <tr key={row.id ?? i}>
                {cols.map((c: any, k: number) => {
                  const cell = Array.isArray(row) ? row[k] : row[c.key];
                  const look = c.numeric ? 'is-number' : undefined;
                  return k === 0 ? <th key={c.key} scope="row" className={look}>{cell}</th> : <td key={c.key} className={look}>{cell}</td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** No source, no number: without `source` nothing is drawn. */
export function Stat({ value, label, source, sourceHref, className, ...rest }: any) {
  if (!source || (typeof source === 'string' && !source.trim()) || value == null) {
    if (typeof console !== 'undefined') console.warn('Stat needs a value and a source, so it was not shown.');
    return null;
  }
  return (
    <div {...rest} className={cx('ses-stat', className)}>
      <p className="ses-stat__value">{value}</p>
      {label && <Text>{label}</Text>}
      <Text size="small" tone="secondary" className="ses-stat__source">Source: {sourceHref ? <TextLink href={sourceHref}>{source}</TextLink> : source}</Text>
    </div>
  );
}

export function Tabs({ items = [], label = 'Options', value, defaultValue, onChange, className, ...rest }: any) {
  const base = React.useId();
  const list = items.map((t: any, i: number) => ({ ...t, id: String(t.id ?? i) }));
  const [own, setOwn] = React.useState(defaultValue);
  const want = value ?? own;
  const now = list.some((t: any) => t.id === String(want)) ? String(want) : list[0]?.id;
  const strip = React.useRef<HTMLDivElement>(null);
  const pick = (id: string) => { if (value === undefined) setOwn(id); if (id !== now) onChange?.(id); };
  const keys = (e: any) => {
    const at = list.findIndex((t: any) => t.id === now);
    const to = ({ ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: list.length - 1 } as any)[e.key];
    if (to === undefined || !list.length) return;
    e.preventDefault();
    const next = (to + list.length) % list.length;
    pick(list[next].id);
    (strip.current?.children[next] as HTMLElement)?.focus();
  };
  if (!list.length) return null;
  return (
    <div {...rest} className={cx('ses-tabs', className)}>
      <div ref={strip} role="tablist" aria-label={label} className="ses-tabs__list" onKeyDown={keys}>
        {list.map((t: any, i: number) => (
          <button key={t.id} type="button" role="tab" id={`${base}-tab-${i}`} aria-controls={`${base}-panel-${i}`} aria-selected={t.id === now} tabIndex={t.id === now ? 0 : -1} onClick={() => pick(t.id)}>{t.label}</button>
        ))}
      </div>
      {list.map((t: any, i: number) => (
        <div key={t.id} role="tabpanel" id={`${base}-panel-${i}`} aria-labelledby={`${base}-tab-${i}`} hidden={t.id !== now} tabIndex={0} className="ses-tabs__panel">{isText(t.content) ? <Text>{t.content}</Text> : t.content}</div>
      ))}
    </div>
  );
}
