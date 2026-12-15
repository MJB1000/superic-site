import SEOHead from "@/components/SEOHead";
import NewsletterForm from "@/components/NewsletterForm";

export default function About() {
  return (
    <>
      <SEOHead
        title="About — Super Eye See (IC)"
        description="One person. Full-stack marketing. Real workflows, real architectures, real outputs."
      />

      <div className="mx-auto max-w-[720px] px-6 py-16">
        <p className="mb-4 font-mono text-xs text-primary opacity-80">// about</p>

        <h1 className="mb-8 text-3xl font-extrabold tracking-[-0.03em] text-foreground md:text-4xl">
          A field log for AI-powered marketers.
        </h1>

        {/* Why this exists */}
        <section className="mb-12">
          <h2 className="mb-4 text-xl font-bold tracking-tight text-foreground">
            Why this exists
          </h2>
          <div className="space-y-4 text-base leading-[1.7] text-body-text">
            <p>
              Super Eye See is my field log for marketers learning how to use AI to multiply
              their output, sharpen their craft, and build brand and growth systems that once
              took a full team.
            </p>
            <p>
              You're the marketer doing the work of brand, content, lifecycle, paid and ops —
              and you're using AI to do it without losing taste. You don't need motivation; you
              need the systems that actually hold up in production.
            </p>
            <p>
              This site is the open notebook. Real workflows, real architectures, real outputs.
              Every post is designed to be lifted and shipped within a week.
            </p>
          </div>
        </section>

        {/* What you'll find */}
        <section className="mb-12">
          <h2 className="mb-4 text-xl font-bold tracking-tight text-foreground">
            What you'll find here
          </h2>
          <div className="space-y-3">
            {[
              { label: "AI Marketing Stack", desc: "Building your personal AI team" },
              { label: "Automation Systems", desc: "Reporting, backstops, and retros that run themselves" },
              { label: "Strategic Frameworks", desc: "Impact analysis, escalation, human elements" },
              { label: "Brand Intelligence", desc: "Brand bots, messaging strategy, voice of customer" },
              { label: "Customer Intelligence", desc: "Interviews, journey mapping, golden paths" },
              { label: "Competitive Intel", desc: "Market monitoring, competitor tracking" },
            ].map((pillar) => (
              <div key={pillar.label} className="rounded-lg border border-border bg-card p-4">
                <h3 className="text-sm font-semibold text-foreground">{pillar.label}</h3>
                <p className="mt-1 text-[13px] text-secondary-text">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="rounded-xl border border-border bg-card p-8 text-center">
          <h2 className="mb-2 text-lg font-bold text-foreground">
            Get the operator's briefing
          </h2>
          <p className="mb-5 text-sm text-secondary-text">
            Every week: one strategic insight, one system you can steal, one link worth your time.
          </p>
          <div className="mx-auto max-w-sm">
            <NewsletterForm />
          </div>
        </section>
      </div>
    </>
  );
}
