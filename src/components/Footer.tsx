import { Link } from "react-router-dom";
import NewsletterForm from "./NewsletterForm";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-[1200px] px-6 py-16">
        {/* Newsletter CTA */}
        <div className="mb-12 text-center">
          <h3 className="mb-2 text-lg font-bold tracking-tight text-foreground">
            The weekly field log
          </h3>
          <p className="mb-6 text-sm text-secondary-text">
            For marketers multiplying their output with AI. One dispatch a week.
          </p>
          <div className="mx-auto max-w-md">
            <NewsletterForm />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <span className="font-mono text-[11px] text-muted-text">
            © {new Date().getFullYear()} Super Eye See (IC)
          </span>
          <div className="flex gap-4">
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-secondary-text transition-colors hover:text-foreground"
            >
              Twitter/X
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-secondary-text transition-colors hover:text-foreground"
            >
              LinkedIn
            </a>
            <Link
              to="/newsletter"
              className="text-xs text-secondary-text transition-colors hover:text-foreground"
            >
              Newsletter
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
