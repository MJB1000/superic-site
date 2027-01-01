import * as React from 'react';
import { PixelStep } from './icons';

const cx = (...c: any[]) => c.filter(Boolean).join(' ');

export function Heading({ level = 2, title, as, className, children, ...rest }: any) {
  const Tag = as || `h${level}`;
  return <Tag {...rest} className={cx(title ? 'ses-heading-title' : `ses-heading-${level}`, className)}>{children}</Tag>;
}

export function Display({ size = 'lg', as, glow, tone, className, children, ...rest }: any) {
  const Tag = as || (size === 'hero' || size === 'xl' || size === 'lg' ? 'h1' : size === 'xs' ? 'span' : 'p');
  return <Tag {...rest} className={cx(`ses-display-${size}`, tone && `ses-display--${tone}`, glow && 'ses-display--glow', className)}>{children}</Tag>;
}

export function Text({ size = 'body', tone = 'body', strong, as, className, children, ...rest }: any) {
  const Tag = as || 'p';
  return <Tag {...rest} className={cx(`ses-text-${size}`, strong && 'ses-text--strong', tone !== 'body' && `ses-text--${tone}`, className)}>{children}</Tag>;
}

export function Kicker({ step, as, className, children, ...rest }: any) {
  const Tag = as || 'p';
  return (
    <Tag {...rest} className={cx('ses-kicker', className)}>
      {step != null ? <PixelStep n={step} /> : <span className="ses-kicker__block" aria-hidden="true" />}
      <span>{children}</span>
    </Tag>
  );
}

export function Meta({ as, className, children, ...rest }: any) {
  const Tag = as || 'p';
  return <Tag {...rest} className={cx('ses-meta', className)}>{children}</Tag>;
}
