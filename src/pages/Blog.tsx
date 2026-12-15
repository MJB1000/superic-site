import { useQuery } from "@tanstack/react-query";
import { useRef, useEffect } from "react";
import anime from "animejs";
import { sanityClient, queries } from "@/lib/sanity";
import SEOHead from "@/components/SEOHead";
import PostCard from "@/components/PostCard";

export default function Blog() {
  const headerRef = useRef<HTMLDivElement>(null);

  const { data: allPosts, isLoading } = useQuery({
    queryKey: ["allPosts"],
    queryFn: () => sanityClient.fetch(queries.latestPosts(0, 50)),
  });

  useEffect(() => {
    if (!headerRef.current) return;
    const children = Array.from(headerRef.current.children);
    anime({
      targets: children,
      opacity: [0, 1],
      translateY: [16, 0],
      duration: 600,
      delay: anime.stagger(80, { start: 100 }),
      easing: "easeOutCubic",
    });
  }, []);

  return (
    <>
      <SEOHead
        title="Archive — Super Eye See (IC)"
        description="Every post, in order. Notes, systems and references for solo marketers."
      />

      <div className="mx-auto max-w-[720px] px-5 py-10 md:py-14">
        <div ref={headerRef} className="mb-8">
          <h1
            className="mb-2 text-3xl font-extrabold tracking-[-0.03em] text-foreground md:text-4xl"
            style={{ opacity: 0 }}
          >
            Archive
          </h1>
          <p
            className="text-[14px] leading-relaxed text-secondary-text"
            style={{ opacity: 0 }}
          >
            Every post, most recent first.
          </p>
        </div>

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
            {(allPosts || []).map((post: any) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
