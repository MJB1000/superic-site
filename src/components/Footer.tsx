import { Link, useLocation } from "react-router-dom";
import NewsletterForm from "./NewsletterForm";
import BitBand from "./BitBand";
import { PixelRule } from "./BitGraphics";
import { STAY_UPDATED, siteSections } from "@/lib/nav";
import { useFooterTone } from "./FooterTone";

/** Pages that already end with a signup form, so the footer doesn't repeat it. */
const PAGES_WITH_SIGNUP = new Set(["/", "/newsletter"]);
/** Pages whose last section is already the dark plate, so no light-to-dark horizon is needed. */
const PAGES_ENDING_DARK = new Set(["/"]);

/**
 * The page drives into the night: BitBand fades the light page into the dark
 * plate, and the whole footer stays on that plate, full width, so there is no
 * seam or boxed gradient under the horizon.
 */
export default function Footer() {
  const { pathname } = useLocation();
  const showSignup = !PAGES_WITH_SIGNUP.has(pathname);
  const pageSaysDark = useFooterTone();
  const endsDark = pageSaysDark || PAGES_ENDING_DARK.has(pathname);

  return (
    <footer className="panel-dark relative">
      {!endsDark && <BitBand height={128} />}
      <div className="mx-auto max-w-[1180px] px-5 pb-12 pt-6 sm:px-8">
        {showSignup && (
          <div className="mb-12 max-w-[520px]">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-signal-green-light">
              Follow the build, weekly
            </h2>
            <p className="mb-5 mt-2 max-w-[44ch] text-[14px] leading-relaxed text-terminal-white/70">
              Project updates by email: what I built, the workflow behind it, and how to run it yourself.
            </p>
            <NewsletterForm compact source="footer" buttonLabel={STAY_UPDATED} tone="dark" />
          </div>
        )}

        <div className="opacity-60">
          <PixelRule />
        </div>
        <div className="mt-7 flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.12em]">
            {siteSections.map((s) => (
              <Link key={s.to} to={s.to} className="text-terminal-white/60 transition-colors hover:text-signal-green-light">
                {s.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.12em]">
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-terminal-white/60 transition-colors hover:text-signal-green-light"
            >
              Twitter/X
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-terminal-white/60 transition-colors hover:text-signal-green-light"
            >
              LinkedIn
            </a>
            <Link to="/newsletter" className="text-terminal-white/60 transition-colors hover:text-signal-green-light">
              Newsletter
            </Link>
          </div>
        </div>
        <p className="mt-8 font-mono text-[11px] text-terminal-white/45">
          © {new Date().getFullYear()} Super Eye See (IC) · building in the open
        </p>
      </div>
    </footer>
  );
}
