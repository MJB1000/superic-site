import { useQuery } from "@tanstack/react-query";
import { NextExit, PageHeader, Section, Skeleton, Stack } from "@/design-system";
import PostItem from "@/components/PostItem";
import SEOHead from "@/components/SEOHead";
import { withLocalPosts } from "@/lib/posts";
import { queries, sanityClient, type PostSummary } from "@/lib/sanity";

export default function Blog() {
  const { data: allPosts, isLoading } = useQuery<PostSummary[]>({
    queryKey: ["allPosts"],
    queryFn: () => sanityClient.fetch(queries.latestPosts(0, 50)),
  });

  return (
    <>
      <SEOHead
        title="Systems & workflows"
        description="Step-by-step marketing workflows using AI, written for people who don't code. Includes what broke and what each can't do."
      />
      <PageHeader section="/blog" intro="Write-ups of the workflows and tools behind the builds, newest first." />
      <Section>
        <Stack gap={5} className="ses-measure--prose">
          {/* Posts kept in the code show at once; Sanity's join them when they arrive. */}
          {withLocalPosts(allPosts).map((post) => <PostItem key={post._id} post={post} />)}
          {isLoading && <Skeleton lines={3} />}
        </Stack>
      </Section>
      <NextExit from="/blog" />
    </>
  );
}
