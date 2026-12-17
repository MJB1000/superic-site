import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { sanityClient, queries } from "@/lib/sanity";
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
        intro={
          <>
            Every workflow and build write-up, newest first. Most have a{" "}
            <Link to="/social" className="text-signal-green-light underline-offset-4 hover:underline">
              short walkthrough on Instagram
            </Link>
            .
          </>
        }
      />

      <div className="mx-auto max-w-[1180px] px-5 pb-14 pt-4 sm:px-8">
        <div className="max-w-[760px]">
        {isLoading ? (
          <div className="space-y-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex gap-5 border-b border-border py-6">
                <div className="flex-1 space-y-3">
                  <div className="h-3 w-20 animate-pulse rounded bg-card" />
                  <div className="h-5 w-3/4 animate-pulse rounded bg-card" />
                  <div className="h-3 w-full animate-pulse rounded bg-card" />
                </div>
                <div className="h-[120px] w-[180px] animate-pulse rounded-lg bg-card" />
              </div>
            ))}
          </div>
        ) : (
          <div>
            {(allPosts || []).map((post: PostSummary) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        )}
        </div>
      </div>
      <NextExit from="/blog" />
    </>
  );
}
