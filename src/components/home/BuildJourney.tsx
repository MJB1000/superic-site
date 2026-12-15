/* "Follow the build": the homepage's condensed project journey. Each step is
 * one of the site's four sections (src/lib/nav.ts), told in one line, then
 * shown with a real example pulled from the site's own content. */
import { lazy, Suspense, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Instagram } from "lucide-react";
import { siteSections, sectionFor } from "@/lib/nav";
import { projects } from "@/lib/projects";
import { localTools } from "@/lib/tools";
import { INSTAGRAM_URL, INSTAGRAM_HANDLE, socialPosts } from "@/lib/social";
import { BIT_GREEN } from "@/lib/bit-palette";
import { PixelArrow, PixelCorners, PixelRule, PixelStep, PixelDither } from "@/components/BitGraphics";
import { SpriteOperator } from "@/components/BitSprites";

const latestBuild = [...projects]
  .filter((p) => !p.reserved)
  .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""))[0];

/** The platforms used day to day (shown with the Discoveries example). */
const STACK = ["Shopify", "Claude", "Codes", "Notion", "Lovable"];

const STEP_LINES: Record<string, string> = {
  "/projects": "Real software for real brands, built in public, with the build notes attached.",
  "/blog": "The marketing workflows behind each build, written up so you can run them yourself.",
  "/social": "Short walkthroughs on Instagram, plus the training resources to learn the tools.",
  "/tools": "The stack I open every day and the tools and reading I keep going back to.",
};

export function ExampleCard({ children }: { children: ReactNode }) {
  return (
    <div className="group relative border border-border bg-card p-5 transition-colors hover:border-signal-green/60 sm:p-6">
      <span className="opacity-0 transition-opacity group-hover:opacity-100">
        <PixelCorners color={BIT_GREEN} />
      </span>
      <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-text">example</p>
      {children}
    </div>
  );
}

export function ArrowLink({ to, href, children }: { to?: string; href?: string; children: ReactNode }) {
  const className =
    "inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-primary hover:text-foreground";
  const inner = (
    <>
      {children}
      <PixelArrow color={BIT_GREEN} size={7} />
    </>
  );
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {inner}
    </a>
  ) : (
    <Link to={to ?? "/"} className={className}>
      {inner}
    </Link>
  );
}

function BuildExample() {
  if (!latestBuild) return null;
  return (
    <ExampleCard>
      <div className="grid gap-5 sm:grid-cols-[minmax(0,180px)_1fr]">
        {latestBuild.screenshot && (
          <img
            src={latestBuild.screenshot}
            alt={`${latestBuild.name} screenshot`}
            className="aspect-[16/10] w-full border border-border object-cover object-top"
            loading="lazy"
          />
        )}
        <div>
          <h3 className="font-mono text-[15px] font-bold tracking-tight text-foreground">{latestBuild.name}</h3>
          <p className="mt-2 text-[14px] leading-relaxed text-secondary-text">{latestBuild.desc}</p>
          <div className="mt-4 flex flex-wrap gap-4">
            {latestBuild.demo && <ArrowLink href={latestBuild.demo}>Try it</ArrowLink>}
            <ArrowLink to="/projects">Build notes</ArrowLink>
          </div>
        </div>
      </div>
    </ExampleCard>
  );
}

function ReelsExample() {
  const reel = socialPosts[0];
  return (
    <ExampleCard>
      <div className="flex items-start gap-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-primary/10 text-primary">
          <Instagram size={18} aria-hidden />
        </span>
        <div>
          <h3 className="text-[16px] font-bold leading-snug tracking-tight text-foreground">
            {reel ? reel.title : `@${INSTAGRAM_HANDLE} on Instagram`}
          </h3>
          <p className="mt-1.5 text-[14px] leading-relaxed text-secondary-text">
            {reel?.caption ?? "Each build, cut down to a short walkthrough you can follow along with."}
          </p>
          <div className="mt-4 flex flex-wrap gap-4">
            <ArrowLink href={reel?.url ?? INSTAGRAM_URL}>{reel ? "Watch the reel" : "Follow along"}</ArrowLink>
            <ArrowLink to="/social">All reels</ArrowLink>
          </div>
        </div>
      </div>
    </ExampleCard>
  );
}

function DiscoveryExample() {
  const tool = localTools[0];
  return (
    <ExampleCard>
      <div className="flex flex-wrap gap-2">
        {STACK.map((name) => (
          <span
            key={name}
            className="border border-border bg-background px-2.5 py-1 font-mono text-[11px] font-semibold text-foreground"
          >
            {name}
          </span>
        ))}
      </div>
      {tool && (
        <div className="mt-5 border-t border-border pt-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-primary">latest find</p>
          <h3 className="mt-1 text-[15px] font-bold tracking-tight text-foreground">{tool.title}</h3>
          <p className="mt-1 text-[14px] leading-relaxed text-secondary-text">{tool.description}</p>
          <div className="mt-3">
            <ArrowLink href={tool.url}>Open it</ArrowLink>
          </div>
        </div>
      )}
    </ExampleCard>
  );
}

// The workflow example reads Sanity; load it after first paint so the hero
// never waits on the CMS client.
const WorkflowExampleLazy = lazy(() => import("./WorkflowExample"));
function WorkflowExample() {
  return (
    <Suspense
      fallback={
        <ExampleCard>
          <div className="space-y-2" aria-busy="true">
            <div className="h-4 w-3/4 bg-muted" />
            <div className="h-3 w-full bg-muted" />
          </div>
        </ExampleCard>
      }
    >
      <WorkflowExampleLazy />
    </Suspense>
  );
}

const EXAMPLES: Record<string, () => JSX.Element | null> = {
  "/projects": BuildExample,
  "/blog": WorkflowExample,
  "/social": ReelsExample,
  "/tools": DiscoveryExample,
};

export default function BuildJourney() {
  return (
    <section aria-labelledby="follow-the-build" className="relative isolate overflow-hidden bg-background">
      <PixelDither style={{ opacity: 0.35 }} />
      <div className="relative mx-auto max-w-[1180px] px-5 py-16 sm:px-8 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[560px]">
            <div className="mb-3">
              <SpriteOperator size={60} />
            </div>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
              follow the build
            </p>
            <h2
              id="follow-the-build"
              className="text-[clamp(26px,3.6vw,40px)] font-extrabold tracking-[-0.035em] text-foreground"
            >
              One marketer. One AI stack. Building in public.
            </h2>
          </div>
          <p className="max-w-[340px] text-[14px] leading-relaxed text-secondary-text">
            Four parts to the project, each with a real example from it.
          </p>
        </div>
        <div className="mt-6 max-w-[220px]">
          <PixelRule />
        </div>

        <ol className="mt-10 space-y-5">
          {siteSections.map(({ to }) => {
            const s = sectionFor(to);
            const Example = EXAMPLES[to];
            return (
              <li
                key={to}
                className="grid gap-5 border-t border-border pt-5 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-10"
              >
                <div>
                  <p className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
                    <PixelStep n={s.step} />
                    {s.label}
                  </p>
                  <p className="mt-3 max-w-[40ch] text-[16px] leading-relaxed text-foreground">{STEP_LINES[to]}</p>
                  <div className="mt-4">
                    <ArrowLink to={to}>All {s.label.toLowerCase()}</ArrowLink>
                  </div>
                </div>
                <Example />
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
