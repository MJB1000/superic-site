import { useQuery } from "@tanstack/react-query";
import SEOHead from "@/components/SEOHead";
import ToolCard from "@/components/ToolCard";
import { sanityClient, queries } from "@/lib/sanity";

interface Tool {
  title: string;
  slug: string;
  url: string;
  description: string;
  category?: string;
  language?: string;
  tags?: string[];
  displayOrder?: number;
}

export default function Tools() {
  const { data: tools, isLoading } = useQuery<Tool[]>({
    queryKey: ["tools"],
    queryFn: () => sanityClient.fetch(queries.tools),
  });

  return (
    <>
      <SEOHead
        title="Tools — Super Eye See"
        description="GitHub repos and open source tools I use to accelerate AI-powered work as a solo operator."
      />

      <div className="mx-auto max-w-[1200px] px-6 py-16">
        <p className="mb-4 font-mono text-xs text-primary opacity-80">// tools</p>
        <h1 className="mb-2 text-3xl font-extrabold tracking-[-0.03em] text-foreground md:text-4xl">
          Tools
        </h1>
        <p className="mb-8 max-w-lg text-sm leading-relaxed text-secondary-text">
          GitHub repos I'm using to accelerate AI in my day-to-day as an operator.
        </p>

        {isLoading && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="rounded-xl border border-border bg-card p-5">
                <div className="mb-3 h-4 w-2/3 animate-pulse rounded bg-muted" />
                <div className="mb-2 h-3 w-full animate-pulse rounded bg-muted" />
                <div className="h-3 w-1/2 animate-pulse rounded bg-muted" />
              </div>
            ))}
          </div>
        )}

        {tools && tools.length > 0 && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {tools.map((t) => (
              <ToolCard
                key={t.slug}
                title={t.title}
                description={t.description}
                url={t.url}
                category={t.category}
                language={t.language}
                tags={t.tags}
              />
            ))}
          </div>
        )}

        {tools && tools.length === 0 && (
          <div className="rounded-xl border border-dashed border-border bg-card p-8 text-center">
            <p className="font-mono text-sm text-muted-text">No tools yet. Add some in the Sanity Studio.</p>
          </div>
        )}
      </div>
    </>
  );
}
