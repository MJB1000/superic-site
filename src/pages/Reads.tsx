import { useMemo, useState } from "react";
import { CardGrid, EmptyState, Field, FilterChip, Input, NextExit, PageHeader, Section, Stack, ToolCard } from "@/design-system";
import SEOHead from "@/components/SEOHead";
import { goodReads } from "@/lib/config";

const categories = Array.from(new Set(goodReads.map((r) => r.category))).sort();

export default function Reads() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string | null>(null);

  const found = useMemo(() => {
    const words = search.trim().toLowerCase();
    return goodReads.filter(
      (r) => (!category || r.category === category) && `${r.title} ${r.description} ${r.source}`.toLowerCase().includes(words),
    );
  }, [search, category]);

  return (
    <>
      <SEOHead
        title="Good reads"
        description="Essays and resources that changed how I think about marketing, systems and AI, shared as I find them."
      />
      <PageHeader
        section="/tools"
        title="Good reads"
        intro="Essays and frameworks I keep coming back to. Each one changed how I think about marketing, systems or work."
      />
      <Section>
        {goodReads.length === 0 ? (
          <EmptyState icon="file" title="No reads here yet" action={{ label: "See discoveries", href: "/tools" }}>
            Discoveries has the tools I use.
          </EmptyState>
        ) : (
          <Stack gap={8}>
            <Stack gap={4}>
              <Field label="Search reads" className="ses-measure--form">
                <Input type="search" value={search} onChange={(e) => setSearch(e.target.value)} />
              </Field>
              <Stack row gap={2} role="group" aria-label="Filter by topic">
                <FilterChip pressed={!category} onClick={() => setCategory(null)}>All</FilterChip>
                {categories.map((c) => (
                  <FilterChip key={c} pressed={category === c} onClick={() => setCategory(category === c ? null : c)}>{c}</FilterChip>
                ))}
              </Stack>
            </Stack>
            {found.length > 0 ? (
              <CardGrid>
                {found.map((r) => (
                  <ToolCard key={r.url} level={2} kind="read" title={r.title} desc={r.description} href={r.url} category={r.category} source={r.source} />
                ))}
              </CardGrid>
            ) : (
              <EmptyState icon="search" title="No reads match that">Try another word, or choose All.</EmptyState>
            )}
          </Stack>
        )}
      </Section>
      <NextExit from="/tools" />
    </>
  );
}
