import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { sanityClient, queries, type PostSummary } from "@/lib/sanity";
import { withLocalPosts } from "@/lib/posts";
import { ArrowLink, ExampleCard } from "./BuildJourney";

/** Step 02's example: the latest systems & workflows post. */
export default function WorkflowExample() {
  const { data, isLoading } = useQuery<PostSummary[]>({
    queryKey: ["latestPosts", 0, 1],
    queryFn: () => sanityClient.fetch(queries.latestPosts(0, 1)),
  });
  const post = withLocalPosts(data)[0];
  return (
    <ExampleCard>
      {isLoading && !post ? (
        <div className="space-y-2" aria-busy="true">
          <div className="h-4 w-3/4 bg-muted" />
          <div className="h-3 w-full bg-muted" />
          <div className="h-3 w-2/3 bg-muted" />
        </div>
      ) : post ? (
        <>
          {post.publishedAt && (
            <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-primary">
              {format(new Date(post.publishedAt), "MMM d, yyyy")}
            </p>
          )}
          <h3 className="text-[16px] font-bold leading-snug tracking-tight text-foreground">{post.title}</h3>
          {post.excerpt && (
            <p className="mt-2 line-clamp-2 text-[14px] leading-relaxed text-secondary-text">{post.excerpt}</p>
          )}
          <div className="mt-4">
            <ArrowLink to={`/blog/${post.slug}`}>Read the workflow</ArrowLink>
          </div>
        </>
      ) : (
        <ArrowLink to="/blog">Browse systems &amp; workflows</ArrowLink>
      )}
    </ExampleCard>
  );
}
