import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import SEOHead from "@/components/SEOHead";
import LabCard from "@/components/LabCard";
import LabPreviewModal from "@/components/LabPreviewModal";
import { sanityClient, queries } from "@/lib/sanity";

interface LabProject {
  title: string;
  slug: string;
  url?: string;
  previewEnabled?: boolean;
  description?: string;
  status?: string;
  techStack?: string[];
  thumbnail?: unknown;
  displayOrder?: number;
}

export default function Labs() {
  const [preview, setPreview] = useState<{ url: string; title: string } | null>(null);

  const { data: projects, isLoading } = useQuery<LabProject[]>({
    queryKey: ["lab-projects"],
    queryFn: () => sanityClient.fetch(queries.labProjects),
  });

  return (
    <>
      <SEOHead
        title="Labs — Super Eye See (IC)"
        description="Open source tools, experiments, and systems built for single-person marketing teams."
      />

      <div className="mx-auto max-w-[1200px] px-6 py-16">
        <p className="mb-4 font-mono text-xs text-primary opacity-80">// labs</p>
        <h1 className="mb-2 text-3xl font-extrabold tracking-[-0.03em] text-foreground md:text-4xl">
          The Lab
        </h1>
        <p className="mb-8 max-w-lg text-sm leading-relaxed text-secondary-text">
          Live projects you can preview right here.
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

        {projects && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {projects.map((p) => (
              <LabCard
                key={p.slug}
                title={p.title}
                description={p.description}
                status={p.status}
                techStack={p.techStack}
                url={p.url}
                previewEnabled={p.previewEnabled}
                onPreview={
                  p.previewEnabled && p.url
                    ? () => setPreview({ url: p.url!, title: p.title })
                    : undefined
                }
              />
            ))}
          </div>
        )}

        {projects && projects.length === 0 && (
          <div className="rounded-xl border border-dashed border-border bg-card p-8 text-center">
            <p className="font-mono text-sm text-muted-text">No projects yet. Check back soon.</p>
          </div>
        )}
      </div>

      <LabPreviewModal
        url={preview?.url || ""}
        title={preview?.title || ""}
        open={!!preview}
        onClose={() => setPreview(null)}
      />
    </>
  );
}
