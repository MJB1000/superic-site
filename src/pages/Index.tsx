import { useQuery } from "@tanstack/react-query";
import { sanityClient, queries } from "@/lib/sanity";
import SEOHead from "@/components/SEOHead";
import MatrixHeader from "@/components/MatrixHeader";
import { Link } from "react-router-dom";
import { format } from "date-fns";
import {
  Layers,
  FlaskConical,
  BookOpen,
  FileText,
  Wrench,
  ExternalLink,
} from "lucide-react";
import { goodReads } from "@/lib/config";
import { urlFor } from "@/lib/sanity";

type FeedItem = {
  id: string;
  kind: "post" | "lab" | "tool" | "read";
  title: string;
  excerpt?: string;
  date?: string;
  href: string;
  external?: boolean;
  meta?: string;
  image?: any;
};

const kindMeta: Record<FeedItem["kind"], { label: string; icon: any; color: string }> = {
  post: { label: "Post", icon: FileText, color: "#10B981" },
  lab: { label: "Lab", icon: FlaskConical, color: "#F59E0B" },
  tool: { label: "Tool", icon: Wrench, color: "#A855F7" },
  read: { label: "Read", icon: BookOpen, color: "#3B82F6" },
};

export default function Index() {
  const { data: posts } = useQuery({
    queryKey: ["homePosts"],
    queryFn: () => sanityClient.fetch(queries.latestPosts(0, 20)),
  });

  const { data: labs } = useQuery({
    queryKey: ["homeLabs"],
    queryFn: () =>
      sanityClient.fetch(
        `*[_type == "labProject"] | order(coalesce(_updatedAt, _createdAt) desc) {
          title, "slug": slug.current, url, description, status, _createdAt, _updatedAt
        }`
      ),
  });

  const { data: tools } = useQuery({
    queryKey: ["homeTools"],
    queryFn: () =>
      sanityClient.fetch(
        `*[_type == "tool"] | order(coalesce(_updatedAt, _createdAt) desc) {
          title, "slug": slug.current, url, description, category, _createdAt, _updatedAt
        }`
      ),
  });

  const feed: FeedItem[] = [
    ...((posts || []) as any[]).map((p) => ({
      id: `post-${p._id}`,
      kind: "post" as const,
      title: p.title,
      excerpt: p.excerpt,
      date: p.publishedAt,
      href: `/blog/${p.slug}`,
      meta: p.categories?.[0]?.title,
      image: p.heroImage,
    })),
    ...((labs || []) as any[]).map((l) => ({
      id: `lab-${l.slug}`,
      kind: "lab" as const,
      title: l.title,
      excerpt: l.description,
      date: l._updatedAt || l._createdAt,
      href: l.url || "/labs",
      external: !!l.url,
      meta: l.status,
    })),
    ...((tools || []) as any[]).map((t) => ({
      id: `tool-${t.slug}`,
      kind: "tool" as const,
      title: t.title,
      excerpt: t.description,
      date: t._updatedAt || t._createdAt,
      href: t.url,
      external: true,
      meta: t.category,
    })),
    ...goodReads.map<FeedItem>((r) => ({
      id: `read-${r.url}`,
      kind: "read",
      title: r.title,
      excerpt: r.description,
      href: r.url,
      external: true,
      meta: r.source,
    })),
  ].sort((a, b) => {
    if (a.date && b.date) return new Date(b.date).getTime() - new Date(a.date).getTime();
    if (a.date) return -1;
    if (b.date) return 1;
    return 0;
  });

  const isLoading = !posts && !labs && !tools;

  return (
    <>
      <SEOHead
        title="Super Eye See (IC) — AI brand and growth systems for marketers"
        description="A field log for marketers learning to use AI to multiply output, sharpen craft, and build brand and growth systems that once took a full team."
      />

      <MatrixHeader />

      <div className="mx-auto max-w-[1080px] px-[clamp(20px,5vw,68px)] py-[clamp(28px,4vw,44px)]">
        {/* Icon nav */}
        <section className="mb-12">
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { icon: Layers, label: "Systems & Guides For Digital Brands" },
              { icon: FlaskConical, label: "Personal Workflow Experiments" },
              { icon: BookOpen, label: "New Reads And Research" },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-3 rounded-lg border border-border bg-card/40 p-6 text-center"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-background text-primary">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-[14px] font-medium text-foreground">{label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Unified feed */}
        <section>
          <div className="mb-4 flex items-baseline justify-between border-b border-border pb-3">
            <h2 className="text-[20px] font-semibold text-foreground">Latest</h2>
            <Link
              to="/blog"
              className="font-mono text-[14px] text-muted-text transition-colors hover:text-primary"
            >
              Archive →
            </Link>
          </div>

          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex gap-4 border-b border-border py-5">
                  <div className="h-10 w-10 animate-pulse rounded bg-card" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3 w-20 animate-pulse rounded bg-card" />
                    <div className="h-4 w-3/4 animate-pulse rounded bg-card" />
                    <div className="h-3 w-full animate-pulse rounded bg-card" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <ul>
              {feed.map((item) => {
                const { label, icon: Icon, color } = kindMeta[item.kind];
                const inner = (
                  <article className="flex gap-4 border-b border-border py-5 transition-colors group-hover:bg-card/30">
                    <div
                      className="mt-0.5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-md border border-border"
                      style={{ backgroundColor: `${color}14`, color }}
                    >
                      <Icon size={18} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="mb-1 flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wide text-muted-text">
                        <span style={{ color }}>{label}</span>
                        {item.meta && (
                          <>
                            <span className="text-border">·</span>
                            <span className="normal-case">{item.meta}</span>
                          </>
                        )}
                        {item.date && (
                          <>
                            <span className="text-border">·</span>
                            <span>{format(new Date(item.date), "MMM d, yyyy")}</span>
                          </>
                        )}
                      </div>
                      <h3 className="mb-1 flex items-start gap-1.5 text-[16px] font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-primary md:text-[17px]">
                        <span>{item.title}</span>
                        {item.external && (
                          <ExternalLink
                            size={13}
                            className="mt-1 flex-shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
                          />
                        )}
                      </h3>
                      {item.excerpt && (
                        <p className="line-clamp-2 text-[13.5px] leading-relaxed text-secondary-text">
                          {item.excerpt}
                        </p>
                      )}
                    </div>
                    {item.image && (
                      <div className="hidden h-[80px] w-[120px] flex-shrink-0 overflow-hidden rounded-md bg-muted/50 sm:block">
                        <img
                          src={urlFor(item.image).width(360).height(240).url()}
                          alt={item.title}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                      </div>
                    )}
                  </article>
                );
                return (
                  <li key={item.id}>
                    {item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block"
                      >
                        {inner}
                      </a>
                    ) : (
                      <Link to={item.href} className="group block">
                        {inner}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
