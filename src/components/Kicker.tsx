// Shared section kicker in the pixel style used across the site: a small
// pixel block and a mono label in the house green.

interface KickerProps {
  children: React.ReactNode;
  className?: string;
}

export default function Kicker({ children, className = "" }: KickerProps) {
  return (
    <p
      className={`inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-primary ${className}`}
    >
      <span aria-hidden className="inline-block h-2 w-2 bg-signal-green shadow-[2px_2px_0_0_hsl(var(--signal-green-deep))]" />
      {children}
    </p>
  );
}
