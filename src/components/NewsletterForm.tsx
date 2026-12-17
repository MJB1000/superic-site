import { useId, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { STAY_UPDATED } from "@/lib/nav";
import { PixelCar, RoadStrip } from "./RoadBits";

/** Where a form sits. Saved in the signup sheet's "Form" column so signups can be told apart. */
export type SignupSource = "hero" | "home-newsletter" | "footer" | "post" | "newsletter";

interface NewsletterFormProps {
  compact?: boolean;
  buttonLabel?: string;
  emailLabel?: string;
  source: SignupSource;
  /** "dark" when the form sits on a dark CRT panel, so messages stay readable. */
  tone?: "light" | "dark";
}

type Status = "idle" | "loading" | "success" | "invalid" | "error";

/**
 * Every signup form posts to /api/subscribe (api/subscribe.ts), which saves
 * the email to the Google signup sheet server-side — the browser never learns
 * where signups are stored.
 */
export default function NewsletterForm({
  compact,
  buttonLabel = STAY_UPDATED,
  emailLabel = "Email address",
  source,
  tone = "light",
}: NewsletterFormProps) {
  const okText = tone === "dark" ? "text-signal-green-light" : "text-primary";
  const errText = tone === "dark" ? "text-red-300" : "text-destructive";
  const emailId = useId();
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState(""); // honeypot — real people never see it
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email || status === "loading") return;
    setStatus("loading");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source, company }),
      });
      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus(res.status === 400 ? "invalid" : "error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div role="status" className={`font-mono text-sm ${okText}`}>
        <p>You're in. See you down the road.</p>
        {/* the car drives off (parked for reduced-motion visitors) */}
        <RoadStrip height={22} className="mt-3 max-w-[420px]">
          <PixelCar px={2} className="road-drive-off absolute bottom-[2px] left-[8%]" />
        </RoadStrip>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap gap-2">
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company
          <input
            type="text"
            name="company"
            tabIndex={-1}
            autoComplete="off"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </label>
      </div>
      <label htmlFor={emailId} className="sr-only">{emailLabel}</label>
      <input
        id={emailId}
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@company.com"
        required
        className={`min-w-0 flex-[1_1_160px] border border-border bg-card px-4 font-sans text-sm text-foreground placeholder:text-muted-text transition-colors duration-200 focus:border-signal-green focus:outline-none focus:ring-2 focus:ring-signal-green-light ${
          compact ? "py-2.5" : "py-3.5"
        }`}
      />
      <Button
        type="submit"
        disabled={status === "loading"}
        className={`h-auto bg-signal-green-light font-mono font-bold uppercase tracking-[0.12em] text-terminal-black shadow-[3px_3px_0_0_hsl(var(--signal-green-deep))] transition-transform duration-150 hover:-translate-y-px hover:bg-signal-green-light active:translate-y-0 disabled:opacity-50 ${
          compact ? "px-4 py-2.5 text-[11px]" : "px-5 py-3.5 text-[12px]"
        }`}
      >
        {status === "loading" ? "Sending…" : buttonLabel}
      </Button>
      {status === "invalid" && (
        <p role="alert" className={`mt-2 w-full font-mono text-xs ${errText}`}>That email doesn't look right — check it and try again.</p>
      )}
      {status === "error" && (
        <p role="alert" className={`mt-2 w-full font-mono text-xs ${errText}`}>Something went wrong. Try again.</p>
      )}
    </form>
  );
}
