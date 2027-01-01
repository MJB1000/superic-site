import { format } from "date-fns";
import { PostCard } from "@/design-system";
import { urlFor, type PostSummary } from "@/lib/sanity";
import { readingTime } from "@/lib/posts";

/** A post from Sanity or src/lib/posts.ts as a design system PostCard. */
export default function PostItem({ post, variant = "feed", level = 2 }: { post: PostSummary; variant?: "feed" | "grid"; level?: number }) {
  return (
    <PostCard
      variant={variant}
      level={level}
      title={post.title}
      excerpt={post.excerpt}
      category={post.categories?.[0]?.title}
      date={format(new Date(post.publishedAt), "yyyy-MM-dd")}
      readTime={readingTime(post)}
      image={post.heroImage ? urlFor(post.heroImage).width(640).height(400).url() : undefined}
      href={`/blog/${post.slug}`}
    />
  );
}
