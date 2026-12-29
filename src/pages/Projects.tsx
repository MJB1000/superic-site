import { useState } from "react";
import { ArrowRight, ArrowUpRight, ImageOff, Lock } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import NextExit from "@/components/NextExit";
import Kicker from "@/components/Kicker";
import { PixelArrow, PixelRule } from "@/components/BitGraphics";
import { BIT_GREEN } from "@/lib/bit-palette";
import PageHeader from "@/components/PageHeader";
import { isLiveBuild, projects, type ProjectItem } from "@/lib/projects";

const BLOG_URL = "/blog";

export default function Projects() {
  return (
    <>
      <SEOHead
        title="Live builds"
        description="Live marketing tools and web apps I built while learning AI — try them, take the idea, and build your own version."
      />

      <PageHeader
        section="/projects"
        title="Live builds"
        intro="The software I'm building right now. The live ones are a click away, and the private ones are tools I use every day. The build notes explain what each does, why it exists and how it works."
      >
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 bg-signal-green-light px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-terminal-black shadow-[3px_3px_0_0_hsl(var(--signal-green-deep))]"
          >
            See the builds <ArrowRight size={14} />
          </a>
          <a
            href={BLOG_URL}
            className="inline-flex items-center gap-2 border border-signal-green/50 px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-signal-green-light hover:border-signal-green-light"
          >
            Read the workflows <ArrowUpRight size={14} />
          </a>
        </div>
      </PageHeader>

      <div className="bg-background">
        {/* PROJECTS */}
        <section id="projects" className="relative isolate scroll-mt-16">
          <div className="mx-auto max-w-[1180px] px-5 pb-16 pt-6 sm:px-8">
            <div className="mb-10">
              <Kicker>the work</Kicker>
              <h2 className="mt-3 text-[clamp(26px,3.6vw,40px)] font-extrabold leading-[1.1] tracking-[-0.035em] text-foreground">
                Have a look. Then go make yours.
              </h2>
              <p className="mt-3 max-w-[560px] text-[15px] leading-relaxed text-secondary-text">
                Real screenshots, live demos, honest notes. The list grows every
                time I learn something new.
              </p>
              <div className="mt-6 max-w-[220px]">
                <PixelRule />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {projects.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        </section>

        {/* AUTHOR BAND */}
        <section>
          <div className="mx-auto grid max-w-[1180px] items-start gap-4 border-t border-border px-5 py-12 sm:px-8 md:grid-cols-[minmax(0,220px)_1fr] md:gap-10">
            <Kicker className="whitespace-nowrap">who's behind this</Kicker>
            <p className="m-0 max-w-[62ch] text-[17px] leading-[1.65] text-foreground">
              I'm Matthew — a marketer learning to build with AI, in public. Each
              project here started as something I needed, then became something I
              could share. I write up the how and why on{" "}
              <a
                href="/"
                className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
              >
                supereyesee
              </a>
              .
            </p>
          </div>
        </section>

      </div>
      <NextExit from="/projects" />
    </>
  );
}


function ProjectCard({ project }: { project: ProjectItem }) {
  const { name, desc, guide, details, tags = [], demo, demoLabel, code, url, reserved, secondary, screenshot } = project;
  const live = isLiveBuild(project);
  return (
    <article className="flex flex-col gap-5 rounded-2xl border border-border bg-card/40 p-5 transition-colors hover:bg-card/60">
      <BrowserFrame url={url}>
        <ScreenshotCover screenshot={screenshot} name={name} reserved={reserved} live={live} />
      </BrowserFrame>
      <div className="flex flex-1 flex-col gap-3.5 px-1 pb-1">
        <div className="flex flex-wrap items-center gap-2.5">
          <h3 className="m-0 font-sans text-[21px] font-extrabold tracking-[-0.02em] text-foreground">
            {name}
          </h3>
          {reserved ? (
            <span className="inline-flex h-6 items-center rounded-full border border-border bg-muted/40 px-2.5 font-mono text-[10px] uppercase tracking-wider text-muted-text">
              reserved
            </span>
          ) : live ? (
            <span
              className="inline-flex h-6 items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2.5 font-mono text-[10px] uppercase tracking-wider text-primary"
            >
              <span
                className="h-1.5 w-1.5 rounded-full bg-primary"
                style={{ boxShadow: "0 0 6px hsl(var(--primary) / 0.6)" }}
              />
              live
            </span>
          ) : (
            <span className="inline-flex h-6 items-center gap-1.5 rounded-full border border-border bg-muted/40 px-2.5 font-mono text-[10px] uppercase tracking-wider text-secondary-text">
              <Lock size={10} aria-hidden />
              private build
            </span>
          )}
        </div>
        <p className="m-0 max-w-[52ch] font-sans text-[15px] leading-[1.55] text-body">
          {desc}
        </p>
        {details && (
          <details className="group/details rounded-lg border border-border bg-background/40 px-3.5 py-2.5 text-[14px] leading-[1.6] text-body">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-primary [&::-webkit-details-marker]:hidden">
              <span>Build notes — what it is, why, how</span>
              <span className="transition-transform group-open/details:rotate-90">→</span>
            </summary>
            <div className="mt-3 max-h-[420px] overflow-y-auto whitespace-pre-line pr-2 text-secondary-text">
              {details}
            </div>
          </details>
        )}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.map((t) => (
              <span
                key={t}
                className="inline-flex h-6 items-center rounded-md border border-border bg-background/60 px-2 font-mono text-[11px] text-secondary-text"
              >
                {t}
              </span>
            ))}
          </div>
        )}
        <div className="mt-auto flex flex-wrap items-center gap-4 pt-2">
          {reserved ? (
            <span className="inline-flex items-center gap-2 font-mono text-[13px] text-muted-text">
              <span className="h-1.5 w-1.5 rounded-full bg-muted-text" /> in the lab
            </span>
          ) : live ? (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-primary hover:text-foreground"
            >
              {demoLabel ?? "Try the live demo"}
              <PixelArrow color={BIT_GREEN} size={7} />
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-text">
              <span className="h-1.5 w-1.5 rounded-full bg-muted-text" /> in daily use
            </span>
          )}
          {guide && <CardLink href={`/blog/${guide}`}>Read the walkthrough</CardLink>}
          {secondary && !reserved && <CardLink href={secondary.href}>{secondary.label}</CardLink>}
          {code && !reserved && <CardLink href={code}>Read the code</CardLink>}
        </div>
      </div>
    </article>
  );
}

/** A quiet text link on a card; external addresses open in a new tab. */
function CardLink({ href, children }: { href: string; children: React.ReactNode }) {
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="inline-flex items-center gap-1 font-mono text-[12px] tracking-wide text-muted-text hover:text-foreground"
    >
      {children}
      {external && <ArrowUpRight size={12} aria-hidden />}
    </a>
  );
}

/* ------------------------------ Browser frame ---------------------------- */
function BrowserFrame({
  url = "app.example.com",
  children,
}: {
  url?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-background">
      <div className="flex h-[34px] items-center gap-2.5 border-b border-border bg-card/60 px-3">
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-2 w-2 rounded-full bg-muted" />
          ))}
        </div>
        <div className="flex flex-1 justify-center">
          <span className="inline-flex h-5 max-w-[78%] items-center gap-1.5 overflow-hidden text-ellipsis whitespace-nowrap rounded-full border border-border bg-background px-3 font-mono text-[11px] text-muted-text">
            <span className="text-[9px] text-primary">▲</span>
            {url}
          </span>
        </div>
        <span className="w-[30px]" />
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">{children}</div>
    </div>
  );
}

/* ------------------------------ Screenshot cover ------------------------- */
function ScreenshotCover({
  screenshot,
  name,
  reserved,
  live,
}: {
  screenshot?: string;
  name: string;
  reserved?: boolean;
  live?: boolean;
}) {
  if (reserved) {
    return (
      <div
        className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-background"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent 0 23px, hsl(var(--foreground) / 0.02) 23px 24px)",
        }}
      >
        <div className="font-mono text-[11px] text-muted-text">&gt; awaiting next drop</div>
        <div className="font-mono text-[12px] text-primary">$ init {name.toLowerCase().replace(/\s+/g, "_")}</div>
      </div>
    );
  }
  return <ScreenshotImage screenshot={screenshot} name={name} live={live} />;
}

/* A screenshot, or a CRT "no signal" card when it's missing or fails to load,
 * so a visitor never sees a broken image or a developer note. A private build
 * without a cover says so, rather than promising a screenshot. */
function ScreenshotImage({ screenshot, name, live = true }: { screenshot?: string; name: string; live?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (!screenshot || failed) {
    return (
      <div className="panel-dark absolute inset-0 flex flex-col items-center justify-center gap-2">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, transparent 0 3px, hsl(var(--terminal-white) / 0.04) 3px 4px)",
          }}
        />
        {live ? (
          <ImageOff size={20} className="text-signal-green-light" aria-hidden />
        ) : (
          <Lock size={20} className="text-signal-green-light" aria-hidden />
        )}
        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-signal-green-light">
          {live ? "no signal" : "private channel"}
        </div>
        <div className="font-mono text-[10px] text-terminal-white/50">
          {live ? `${name}: screenshot coming soon` : `${name}: behind a password`}
        </div>
      </div>
    );
  }
  return (
    <img
      src={screenshot}
      alt={`${name} — product screenshot`}
      loading="lazy"
      onError={() => setFailed(true)}
      className="absolute inset-0 h-full w-full object-cover object-top"
    />
  );
}

