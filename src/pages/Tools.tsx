import { useQuery } from "@tanstack/react-query";
import { ArrowLink, CardGrid, NextExit, PageHeader, Section, ToolCard } from "@/design-system";
import SEOHead from "@/components/SEOHead";
import { goodReads } from "@/lib/config";
import { queries, sanityClient } from "@/lib/sanity";
import { localTools, toolCategories } from "@/lib/tools";

interface Tool {
  title: string;
  url: string;
  description: string;
  category?: string;
  language?: string;
  tags?: string[];
}

export default function Tools() {
  const { data: sanityTools } = useQuery<Tool[]>({
    queryKey: ["tools"],
    queryFn: () => sanityClient.fetch(queries.tools),
  });

  // Merge Sanity tools with locally curated tools, de-duped by URL.
  const merged: Tool[] = [
    ...(sanityTools || []),
    ...localTools.filter((lt) => !(sanityTools || []).some((st) => st.url === lt.url)),
  ];

  return (
    <>
      <SEOHead
        title="Discoveries"
        description="The AI and marketing tools I keep going back to, with one plain line on what each is good for."
      />
      <PageHeader
        section="/tools"
        intro="The tools, projects and reading I keep going back to. If one helps you, take it and build something."
      >
        {goodReads.length > 0 && <ArrowLink href="/reads">See good reads</ArrowLink>}
      </PageHeader>
      <Section>
        <CardGrid>
          {merged.map((t) => (
            <ToolCard
              key={t.url}
              level={2}
              title={t.title}
              desc={t.description}
              href={t.url}
              category={toolCategories[t.category ?? ""] ?? t.category}
              tags={[t.language, ...(t.tags ?? [])].filter(Boolean)}
            />
          ))}
        </CardGrid>
      </Section>
      <NextExit from="/tools" />
    </>
  );
}
