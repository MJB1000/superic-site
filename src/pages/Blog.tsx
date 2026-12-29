import { useQuery } from "@tanstack/react-query";
import { sanityClient, queries } from "@/lib/sanity";
import { withLocalPosts } from "@/lib/posts";
import SEOHead from "@/components/SEOHead";
import NextExit from "@/components/NextExit";
import PostCard from "@/components/PostCard";
import PageHeader from "@/components/PageHeader";
import { PixelRule } from "@/components/BitGraphics";
import type { PostSummary } from "@/lib/sanity";

export default function Blog() {
  const { data: allPosts, isLoading } = useQuery({
    queryKey: ["allPosts"],
    queryFn: () => sanityClient.fetch(queries.latestPosts(0, 50)),
  });


  return (
    <>
      <SEOHead
        title="Systems & workflows"
        description="Everything I've written, newest first — notes, systems and lessons from learning AI marketing in public."
      />

      <PageHeader
        section="/blog"
        title="Systems & workflows"
        intro="Write-ups of the workflows and tools behind the builds, newest first."
      />

      <div className="mx-auto max-w-[1180px] px-5 pb-14 pt-4 sm:px-8">
        <div className="max-w-[760px]">
        {/* Posts kept in the code show at once; Sanity's join them when they arrive. */}
        {withLocalPosts(allPosts).map((post: PostSummary) => (
          <PostCard key={post._id} post={post} />
        ))}
        {isLoading && (
          <div className="space-y-3 border-b border-border py-6" aria-busy="true">
            <div className="h-3 w-20 animate-pulse rounded bg-card" />
            <div className="h-5 w-3/4 animate-pulse rounded bg-card" />
            <div className="h-3 w-full animate-pulse rounded bg-card" />
          </div>
        )}
        </div>
      </div>
      <NextExit from="/blog" />
    </>
  );
}
