import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { goodReads } from "@/lib/config";
import SEOHead from "@/components/SEOHead";
import NextExit from "@/components/NextExit";
import ToolCard from "@/components/ToolCard";
import PageHeader from "@/components/PageHeader";
import { sanityClient, queries } from "@/lib/sanity";
import { localTools } from "@/lib/tools";

interface Tool {
  title: string;
  slug?: string;
  url: string;
  description: string;
  category?: string;
  language?: string;
  tags?: string[];
  displayOrder?: number;
}

export default function Tools() {
  const { data: sanityTools, isLoading } = useQuery<Tool[]>({
    queryKey: ["tools"],
    queryFn: () => sanityClient.fetch(queries.tools),
  });

  // Merge Sanity tools with locally curated tools, de-duped by URL.
  const merged: Tool[] = [
    ...(sanityTools || []),
    ...localTools.filter(
      (lt) => !(sanityTools || []).some((st) => st.url === lt.url),
    ),
  ];

  return (
    <>
      <SEOHead
        title="Discoveries"
        description="The repos, libraries and open source tools I'm learning with right now — borrow any of them."
      />

      <PageHeader
        section="/tools"
        title="Discoveries"
        intro="The tools, repos and reading I keep going back to. If one helps you, take it and build something."
      >
        {goodReads.length > 0 && (
        <Link
          to="/reads"
          className="mt-6 inline-flex items-center gap-2 border border-signal-green/50 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-signal-green-light hover:border-signal-green-light"
        >
          Good reads too <span aria-hidden>→</span>
        </Link>
        )}
      </PageHeader>

      <div className="mx-auto max-w-[1180px] px-5 pb-14 pt-4 sm:px-8">


        {isLoading && merged.length === 0 && (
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

        {merged.length > 0 && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {merged.map((t) => (
              <ToolCard
                key={t.url}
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
      </div>
      <NextExit from="/tools" />
    </>
  );
}

