import SEOHead from "@/components/SEOHead";
import NewsletterForm from "@/components/NewsletterForm";

export default function Newsletter() {
  return (
    <>
      <SEOHead
        title="The Field Log — Super Eye See (IC)"
        description="A weekly dispatch for marketers using AI to multiply output, sharpen craft, and build brand and growth systems that once took a full team."
      />

      <div className="mx-auto max-w-[720px] px-6 py-20 text-center">
        <p className="mb-4 font-mono text-xs text-primary opacity-80">
          // the field log
        </p>

        <h1 className="mb-4 text-3xl font-extrabold tracking-[-0.035em] text-foreground md:text-4xl">
          Super Eye See (IC)<br />Field Log
        </h1>

        <p className="mx-auto mb-10 max-w-[520px] text-[15px] leading-relaxed text-secondary-text">
          A weekly dispatch for marketers learning to use AI to multiply output, sharpen
          craft, and build brand and growth systems that once took a full team.
        </p>

        <div className="mx-auto max-w-[420px]">
          <NewsletterForm />
          <p className="mt-4 font-mono text-[11px] text-muted-text">
            Sent every Tuesday — unsubscribe anytime
          </p>
        </div>

        {/* What you get */}
        <div className="mx-auto mt-16 max-w-md text-left">
          <h2 className="mb-5 font-mono text-[11px] font-medium uppercase tracking-widest text-primary opacity-80">
            {">"} what's inside
          </h2>
          <div className="space-y-4">
            {[
              { num: "01", title: "One insight", desc: "The strategic idea or framework — 2-3 paragraphs, no fluff." },
              { num: "02", title: "One system", desc: "A concrete build, automation, or workflow you can steal." },
              { num: "03", title: "One link", desc: "The best thing we read that week, with a sharp take on why." },
            ].map((item) => (
              <div key={item.num} className="flex gap-4 rounded-lg border border-border bg-card p-4">
                <span className="flex-shrink-0 font-mono text-xs text-muted-text">{item.num}</span>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-1 text-[13px] text-secondary-text">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
