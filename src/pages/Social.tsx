import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { Button, CardGrid, EmptyState, ExampleCard, Meta, NextExit, PageHeader, Section } from "@/design-system";
import SEOHead from "@/components/SEOHead";
import { sectionFor } from "@/lib/nav";
import { queries, sanityClient } from "@/lib/sanity";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, socialPosts, type SocialItem } from "@/lib/social";

const formats = { reel: "Reel", carousel: "Carousel", post: "Post" };

export default function Social() {
  const { data: cmsPosts } = useQuery<SocialItem[]>({
    queryKey: ["socialPosts"],
    queryFn: () => sanityClient.fetch(queries.socialPosts),
  });

  const items: SocialItem[] = [
    ...(cmsPosts || []).filter((p) => p && p.url),
    ...socialPosts.filter((lp) => !(cmsPosts || []).some((cp) => cp?.url === lp.url)),
  ].sort((a, b) => (a.date && b.date ? new Date(b.date).getTime() - new Date(a.date).getTime() : 0));

  // Hidden sections are left out of the numbered list, so hand this page its own.
  const { label, scene } = sectionFor("/social");

  return (
    <>
      <SEOHead
        title={label}
        description="Short walkthroughs on Instagram that go with the longer write-ups here, one for each marketing build."
      />
      <PageHeader
        kicker={label}
        title={label}
        scene={scene}
        intro="Each build cut down to a short walkthrough on Instagram. Watch the quick take, then read the full workflow."
      >
        <Button href={INSTAGRAM_URL} external icon="instagram">@{INSTAGRAM_HANDLE}</Button>
      </PageHeader>
      <Section>
        {items.length === 0 ? (
          <EmptyState icon="instagram" title="Nothing posted here yet" action={{ label: "Open Instagram", href: INSTAGRAM_URL }}>
            Reels will land here as they go up. Until then, the feed is the best place to look.
          </EmptyState>
        ) : (
          <CardGrid>
            {items.map((item) => (
              <ExampleCard
                key={item.url}
                level={2}
                label={formats[item.format ?? "post"] ?? formats.post}
                title={item.title}
                desc={item.caption}
                media={item.thumbnail}
                actions={[
                  { label: "Watch", href: item.url },
                  item.postSlug && { label: "Read the post", href: `/blog/${item.postSlug}` },
                ].filter(Boolean)}
              >
                {item.date && <Meta>{format(new Date(item.date), "d MMM yyyy")}</Meta>}
              </ExampleCard>
            ))}
          </CardGrid>
        )}
      </Section>
      <NextExit from="/social" />
    </>
  );
}
