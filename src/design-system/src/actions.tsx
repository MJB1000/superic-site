import * as React from 'react';
import { Icon, PixelArrow } from './icons';
import { DriveOffCar } from './motion';

const cx = (...c: any[]) => c.filter(Boolean).join(' ');
const glyph = (icon: any, solid?: boolean) => (typeof icon === 'string' ? <Icon name={icon} solid={solid} /> : icon || null);
const newTab = { target: '_blank', rel: 'noopener noreferrer' };
const isWeb = (href?: string) => /^https?:\/\//.test(href || '');
const hidden = (text: string) => <span className="ses-sr">{text}</span>;
const join = (...ids: any[]) => ids.filter(Boolean).join(' ') || undefined;

/* ---- actions ---- */
export function Button({ variant = 'primary', size = 'md', icon, iconEnd, loading, loadingLabel, disabled, href, external, fullWidth, type = 'button', className, children, onClick, ...rest }: any) {
  const off = disabled || loading;
  const look = cx('ses-button', `ses-button--${variant}`, `ses-button--${size}`, fullWidth && 'ses-button--full', loading && 'is-loading', disabled && 'is-disabled', className);
  const press = (e: any) => { if (off) { e.preventDefault(); e.stopPropagation(); return; } onClick?.(e); };
  const inner = (
    <>
      <span className="ses-button__label">{glyph(icon)}{children != null && <span>{children}</span>}{glyph(iconEnd)}</span>
      {(loading || loadingLabel) && (
        <span className="ses-button__busy">
          <span className="ses-button__dashes" aria-hidden="true"><i /><i /><i /></span>
          {loadingLabel ? <span>{loadingLabel}</span> : hidden('Loading')}
        </span>
      )}
    </>
  );
  if (href != null) {
    return (
      <a {...rest} {...(external ? newTab : {})} className={look} href={off ? undefined : href} role={off ? 'link' : undefined} aria-disabled={off || undefined} onClick={press}>
        {inner}{external && hidden(' (opens in a new tab)')}
      </a>
    );
  }
  // A loading button keeps focus, so it is aria-disabled rather than disabled.
  return <button {...rest} type={type} className={look} disabled={!!disabled} aria-disabled={loading || undefined} aria-busy={loading || undefined} onClick={press}>{inner}</button>;
}

export function IconButton({ icon = 'menu', label = '', size = 'md', pressed, className, type = 'button', ...rest }: any) {
  return (
    <button title={label} {...rest} type={type} aria-label={label} aria-pressed={pressed == null ? undefined : !!pressed} className={cx('ses-icon-button', size === 'sm' && 'ses-icon-button--sm', className)}>
      {glyph(icon, !!pressed)}
    </button>
  );
}

export function ArrowLink({ href = '#', external, tone = 'accent', className, children, ...rest }: any) {
  const out = external ?? isWeb(href);
  return (
    <a {...(out ? newTab : {})} {...rest} href={href} className={cx('ses-arrow-link', tone === 'muted' && 'ses-arrow-link--muted', className)}>
      <span>{children}</span>
      {out ? <Icon name="external" /> : <PixelArrow />}
      {out && hidden('(opens in a new tab)')}
    </a>
  );
}

export function TextLink({ href = '#', external, className, children, ...rest }: any) {
  const out = external ?? isWeb(href);
  return <a {...(out ? newTab : {})} {...rest} href={href} className={cx('ses-text-link', className)}>{children}{out && hidden(' (opens in a new tab)')}</a>;
}

export function FilterChip({ pressed, className, children, ...rest }: any) {
  return (
    <button {...rest} type="button" aria-pressed={!!pressed} className={cx('ses-filter-chip', className)}>
      <span className="ses-filter-chip__block" aria-hidden="true" />{children}
    </button>
  );
}

/* ---- form controls ---- */
const Problem = ({ id, children }: any) => <p id={id} className="ses-field__error"><Icon name="error" /><span>{children}</span></p>;

export function Field({ label, hint, error, optional, group, id, className, children, ...rest }: any) {
  const auto = React.useId();
  const own = id || (React.isValidElement(children) && (children.props as any).id) || auto;
  const hintId = hint ? `${own}-hint` : undefined, errorId = error ? `${own}-error` : undefined;
  const name = <>{label}{optional && <span className="ses-field__optional"> (optional)</span>}</>;
  const notes = hint && <p id={hintId} className="ses-field__hint">{hint}</p>;
  const problem = error && <Problem id={errorId}>{error}</Problem>;
  if (group) {
    return (
      <fieldset {...rest} id={own} className={cx('ses-field ses-field--group', className)} aria-describedby={join(hintId, errorId)}>
        <legend className="ses-field__label">{name}</legend>
        {notes}<div className="ses-field__choices">{children}</div>{problem}
      </fieldset>
    );
  }
  const control = React.isValidElement(children)
    ? React.cloneElement(children as any, { id: own, invalid: error ? true : (children.props as any).invalid, 'aria-describedby': join((children.props as any)['aria-describedby'], hintId, errorId) })
    : children;
  return (
    <div {...rest} className={cx('ses-field', className)}>
      <label htmlFor={own} className="ses-field__label">{name}</label>
      {notes}{control}{problem}
    </div>
  );
}

export function Input({ size = 'md', invalid, type = 'text', inputRef, className, ...rest }: any) {
  return <input {...rest} ref={inputRef} type={type} aria-invalid={invalid || undefined} className={cx('ses-input', size === 'lg' && 'ses-input--lg', className)} />;
}

export function Textarea({ invalid, rows = 4, className, ...rest }: any) {
  return <textarea {...rest} rows={rows} aria-invalid={invalid || undefined} className={cx('ses-input ses-input--area', className)} />;
}

export function Select({ options, placeholder, invalid, size = 'md', className, children, ...rest }: any) {
  const start = placeholder && rest.value === undefined && rest.defaultValue === undefined ? { defaultValue: '' } : {};
  return (
    <span className={cx('ses-select', className)}>
      <select {...start} {...rest} aria-invalid={invalid || undefined} className={cx('ses-input', size === 'lg' && 'ses-input--lg')}>
        {placeholder && <option value="" disabled>{placeholder}</option>}
        {options ? options.map((o: any) => { const v = typeof o === 'string' ? { value: o, label: o } : o; return <option key={v.value} value={v.value} disabled={v.disabled}>{v.label}</option>; }) : children}
      </select>
      <Icon name="chevron-down" />
    </span>
  );
}

const choice = (kind: string) => function Choice({ label, hint, error, invalid, indeterminate, className, children, id, ...rest }: any) {
  const auto = React.useId();
  const own = id || auto;
  const ref = React.useRef<HTMLInputElement>(null);
  React.useEffect(() => { if (ref.current && kind === 'checkbox') ref.current.indeterminate = !!indeterminate; });
  const hintId = hint ? `${own}-hint` : undefined, errorId = error ? `${own}-error` : undefined;
  return (
    <div className={cx('ses-choice', `ses-choice--${kind}`, className)}>
      <label className="ses-choice__row" htmlFor={own}>
        <span className="ses-choice__box">
          <input {...rest} ref={ref} id={own} type={kind === 'radio' ? 'radio' : 'checkbox'} role={kind === 'switch' ? 'switch' : undefined}
            aria-invalid={kind === 'radio' ? undefined : (error ? true : invalid) || undefined} aria-describedby={join(rest['aria-describedby'], hintId, errorId)} />
          {kind === 'radio' ? <span className="ses-choice__dot" /> : kind === 'switch' ? <span className="ses-choice__knob"><Icon name="check" /></span> : <Icon name={indeterminate ? 'minus' : 'check'} />}
        </span>
        <span className="ses-choice__label">{label ?? children}</span>
      </label>
      {hint && <p id={hintId} className="ses-field__hint">{hint}</p>}
      {error && <Problem id={errorId}>{error}</Problem>}
    </div>
  );
};
const checkbox = choice('checkbox'), radio = choice('radio'), toggle = choice('switch');
export function Checkbox(props: any) { return React.createElement(checkbox, props); }
export function Radio(props: any) { return React.createElement(radio, props); }
export function Switch(props: any) { return React.createElement(toggle, props); }

/* ---- sign-up ---- */
const problems: Record<string, string> = {
  invalid: "That email doesn't look right. Check it and try again.",
  error: "That didn't save. It's my end, not your email. Try again in a minute.",
};
const looksRight = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export function SignupForm({ onSubmit, state, size = 'md', buttonLabel = 'Stay updated', emailLabel = 'Email address', placeholder = 'you@company.com', note, defaultEmail = '', className, ...rest }: any) {
  const id = React.useId();
  const [live, setLive] = React.useState('idle');
  const [email, setEmail] = React.useState(defaultEmail);
  const [company, setCompany] = React.useState('');
  const field = React.useRef<HTMLInputElement>(null);
  const done = React.useRef<HTMLParagraphElement>(null);
  const now = state || live;
  const bad = now === 'invalid' || now === 'error';

  const fail = (kind: string) => { setLive(kind); field.current?.focus(); };
  const send = async (e: any) => {
    e.preventDefault();
    if (now === 'sending') return;
    if (!looksRight(email.trim())) return fail('invalid');
    if (!onSubmit) return;
    setLive('sending');
    try {
      await onSubmit(email.trim(), { company });
      setLive('success');
    } catch (why: any) {
      fail(why?.code === 'invalid' ? 'invalid' : 'error');
    }
  };
  // The form the visitor was using has gone, so hand them the message.
  React.useEffect(() => { if (live === 'success' && !state) done.current?.focus(); }, [live, state]);

  if (now === 'success') {
    return (
      <div {...rest} className={cx('ses-signup', className)}>
        <p ref={done} tabIndex={-1} role="status" className="ses-signup__done"><Icon name="check" /><span>You're in. See you down the road.</span></p>
        <DriveOffCar play />
      </div>
    );
  }
  return (
    <form {...rest} noValidate onSubmit={send} className={cx('ses-signup', className)}>
      <div className="ses-signup__trap" aria-hidden="true">
        <label>Company<input type="text" name="company" tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} /></label>
      </div>
      <label className="ses-sr" htmlFor={id}>{emailLabel}</label>
      <div className="ses-signup__row">
        <Input id={id} inputRef={field} type="email" name="email" autoComplete="email" size={size} required placeholder={placeholder} value={email} readOnly={now === 'sending'}
          invalid={now === 'invalid'} aria-describedby={join(bad && `${id}-error`, note && `${id}-note`)}
          onChange={(e: any) => { setEmail(e.target.value); if (live !== 'idle') setLive('idle'); }} />
        <Button type="submit" size={size} loading={now === 'sending'} loadingLabel="Sending…">{buttonLabel}</Button>
      </div>
      <div role="alert">{bad && <Problem id={`${id}-error`}>{problems[now]}</Problem>}</div>
      {note && <p id={`${id}-note`} className="ses-field__hint">{note}</p>}
    </form>
  );
}

/* ---- feedback ---- */
const tones: Record<string, [string, string]> = { info: ['info', 'Good to know'], success: ['check', 'Done'], warning: ['warning', 'Watch out'], danger: ['error', "That didn't work"] };
const toneOf = (tone: string) => (tone === 'error' ? 'danger' : tones[tone] ? tone : 'info');

export function Alert({ tone = 'info', title, className, children, ...rest }: any) {
  const t = toneOf(tone);
  return (
    <div role={t === 'danger' ? 'alert' : 'status'} {...rest} className={cx('ses-alert', `ses-alert--${t}`, className)}>
      <Icon name={tones[t][0]} />
      <div className="ses-alert__copy">
        <p className="ses-alert__title">{title ?? tones[t][1]}</p>
        {children != null && <div className="ses-alert__body">{children}</div>}
      </div>
    </div>
  );
}

export function Toast({ tone = 'success', duration, floating, onClose, className, children, ...rest }: any) {
  const t = toneOf(tone);
  const [held, setHeld] = React.useState(false);
  const close = React.useRef(onClose);
  close.current = onClose;
  // Errors stay until they are closed.
  const wait = duration ?? (t === 'danger' ? 0 : 6000);
  React.useEffect(() => {
    if (!wait || held) return;
    const timer = setTimeout(() => close.current?.(), wait);
    return () => clearTimeout(timer);
  }, [wait, held]);
  return (
    <div {...rest} data-theme="dark" className={cx('ses-toast', `ses-toast--${t}`, floating && 'ses-toast--floating', className)}
      onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)} onFocus={() => setHeld(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setHeld(false); }}>
      <Icon name={tones[t][0]} />
      <div role={t === 'danger' ? 'alert' : 'status'} className="ses-toast__copy">{children}</div>
      {onClose && <IconButton icon="close" label="Close message" size="sm" onClick={() => onClose()} />}
    </div>
  );
}

const reach = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),summary,[tabindex]:not([tabindex="-1"])';

export function Dialog({ open, title, onClose, actions, inline, className, children, ...rest }: any) {
  const ref = React.useRef<HTMLDialogElement>(null);
  const id = React.useId();
  React.useEffect(() => {
    const el = ref.current;
    if (!el || inline) return;
    // showModal makes the page behind inert; close() hands focus back to whatever opened it.
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open, inline]);
  React.useEffect(() => () => { if (ref.current?.open) ref.current.close(); }, []);

  const keys = (e: any) => {
    if (inline) { if (e.key === 'Escape') onClose?.(); return; }
    if (e.key !== 'Tab') return;
    const stops = [...ref.current!.querySelectorAll<HTMLElement>(reach)].filter((n) => n.getClientRects().length);
    if (!stops.length) return e.preventDefault();
    const first = stops[0], last = stops[stops.length - 1], at = document.activeElement;
    if (e.shiftKey ? at === first || at === ref.current : at === last) { e.preventDefault(); (e.shiftKey ? last : first).focus(); }
  };
  const panel = (
    <div className="ses-dialog__panel">
      <div className="ses-dialog__head">
        <h2 id={id} className="ses-dialog__title">{title}</h2>
        {onClose && <IconButton icon="close" label="Close" onClick={() => onClose()} />}
      </div>
      <div className="ses-dialog__body">{children}</div>
      {actions && <div className="ses-dialog__actions">{actions}</div>}
    </div>
  );
  if (inline) {
    if (!open) return null;
    return <div {...rest} className={cx('ses-dialog-inline', className)} onKeyDown={keys}><div role="dialog" aria-labelledby={id}>{panel}</div></div>;
  }
  return (
    <dialog {...rest} ref={ref} aria-labelledby={id} className={cx('ses-dialog', className)} onKeyDown={keys}
      onCancel={(e) => { if (e.target !== ref.current) return; e.preventDefault(); onClose?.(); }}
      onClose={(e) => { if (e.target === ref.current && open) onClose?.(); }}
      onClick={(e) => { if (e.target === ref.current) onClose?.(); }}>
      {panel}
    </dialog>
  );
}
