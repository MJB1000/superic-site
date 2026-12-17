import SEOHead from "@/components/SEOHead";
import NewsletterForm from "@/components/NewsletterForm";
import PageHeader from "@/components/PageHeader";
import { PixelStep } from "@/components/BitGraphics";
import { STAY_UPDATED } from "@/lib/nav";

const INSIDE = [
  { n: "01", title: "The build", desc: "What I shipped this week, and where the project is up to." },
  { n: "02", title: "The workflow", desc: "How it runs, with enough detail to rebuild it for your own brand." },
  { n: "03", title: "One find", desc: "A tool or read worth your time, and what I took from it." },
];

export default function Newsletter() {
  return (
    <>
      <SEOHead
        title="The newsletter"
        description="Project updates on the marketing workflows I'm building: what shipped, how it runs, and how to run it yourself. Weekly."
      />

      <PageHeader
        kicker="the newsletter"
        scene="postcard"
        title="Projects and insights you can act on"
        intro="Follow the build by email. Each week: what I built, the workflow behind it, and how to run it yourself. No noise, nothing gated."
      >
        <div className="mt-7 max-w-[440px]">
          <NewsletterForm source="newsletter" buttonLabel={STAY_UPDATED} tone="dark" />
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-terminal-white/55">
            weekly · unsubscribe anytime
          </p>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-[1180px] px-5 pb-16 pt-4 sm:px-8">
        <h2 className="mb-5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
          what's in each email
        </h2>
        <ol className="grid gap-4 md:grid-cols-3">
          {INSIDE.map((item) => (
            <li key={item.n} className="border border-border bg-card p-5">
              <PixelStep n={item.n} />
              <h3 className="mt-3 text-[15px] font-bold tracking-tight text-foreground">{item.title}</h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-secondary-text">{item.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
