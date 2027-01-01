import { useQuery } from "@tanstack/react-query";
import { ExampleCard } from "@/design-system";
import { withLocalPosts } from "@/lib/posts";
import { queries, sanityClient, type PostSummary } from "@/lib/sanity";

/** The latest systems & workflows post. */
export default function WorkflowExample() {
  const { data } = useQuery<PostSummary[]>({
    queryKey: ["latestPosts", 0, 1],
    queryFn: () => sanityClient.fetch(queries.latestPosts(0, 1)),
  });
  // Posts kept in the code mean there is always one to show.
  const post = withLocalPosts(data)[0];
  return (
    <ExampleCard title={post.title} desc={post.excerpt} actions={[{ label: "Read the workflow", href: `/blog/${post.slug}` }]} />
  );
}
