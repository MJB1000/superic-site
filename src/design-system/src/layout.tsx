import * as React from 'react';

const cx = (...c: any[]) => c.filter(Boolean).join(' ');

/** Page frame: navigation on the left from 1024px, on top below that. */
export function Shell({ nav, footer, layout = 'auto', mainId = 'main', className, children, ...rest }: any) {
  return (
    <div {...rest} className={cx('ses-shell', `ses-shell--${layout}`, className)}>
      {nav != null && nav !== false && <header className="ses-shell__nav" data-theme="dark">{nav}</header>}
      <div className="ses-shell__page">
        <main id={mainId} tabIndex={-1} className="ses-shell__main">{children}</main>
        {footer}
      </div>
    </div>
  );
}

/** Centred column with gutters. Narrow widths keep the page's left edge. */
export function Container({ width = 'page', align = 'start', as, className, children, ...rest }: any) {
  const Tag = as || 'div';
  return (
    <Tag {...rest} className={cx('ses-container', className)}>
      {width === 'page' ? children : (
        <div className={cx('ses-measure', `ses-measure--${width}`, align === 'center' && 'ses-measure--center')}>{children}</div>
      )}
    </Tag>
  );
}

/** Vertical rhythm for one band of a page. */
export function Section({ as, width = 'page', rule, className, children, ...rest }: any) {
  const Tag = as || 'section';
  return (
    <Tag {...rest} className={cx('ses-section', className)}>
      <Container width={width}><div className={rule ? 'ses-section__rule' : undefined}>{children}</div></Container>
    </Tag>
  );
}

/** Equal columns that drop as the space narrows. */
export function CardGrid({ min = 320, as, className, style, children, ...rest }: any) {
  const Tag = as || 'div';
  const size = typeof min === 'number' ? `${min}px` : min;
  return <Tag {...rest} className={cx('ses-card-grid', className)} style={{ ...style, '--ses-grid-min': size } as any}>{children}</Tag>;
}

/** Stepped pixel dither between a dark plate and the page. */
export function Seam({ to = 'light', className, ...rest }: any) {
  return <div {...rest} aria-hidden="true" className={cx('ses-seam', `ses-seam--${to}`, className)} />;
}

/** Dark panel. Sets its own dark theme, holds the copy above scene and texture. */
export function Plate({ as, scene, sceneFit = 'side', texture = 'scanlines', seam, className, innerClassName, children, ...rest }: any) {
  const Tag = as || 'section';
  const bottom = seam === true || seam === 'bottom' || seam === 'both';
  const top = seam === 'top' || seam === 'both';
  return (
    <div className={cx('ses-plate-page', className)}>
      <Tag {...rest} data-theme="dark" className={cx('ses-plate', scene && `ses-plate--scene ses-plate--scene-${sceneFit}`, top && 'ses-plate--seam-top', bottom && 'ses-plate--seam-bottom')}>
        <Container className="ses-plate__box"><div className={cx('ses-plate__copy', innerClassName)}>{children}</div></Container>
        {scene && <div className="ses-plate__scene">{scene}</div>}
        {texture !== 'none' && <div className={`ses-texture ses-texture--${texture}`} aria-hidden="true" />}
        {top && <Seam to="dark" className="ses-seam--edge ses-seam--at-top" />}
        {bottom && <Seam to="light" className="ses-seam--edge ses-seam--at-bottom" />}
      </Tag>
    </div>
  );
}

const gaps = ['px', '1', '2', '3', '4', '5', '6', '8', '10', '12', '16', '20', '24', '32'];

/** Even gaps between siblings, in a column or a wrapping row. */
export function Stack({ gap = 4, row, align, justify, as, className, style, children, ...rest }: any) {
  const Tag = as || 'div';
  const step = gaps.includes(String(gap)) ? String(gap) : '4';
  return <Tag {...rest} className={cx('ses-stack', row && 'ses-stack--row', className)} style={{ gap: `var(--space-${step})`, alignItems: align, justifyContent: justify, ...style }}>{children}</Tag>;
}
