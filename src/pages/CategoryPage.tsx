import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { CardGrid, EmptyState, NextExit, PageHeader, Section, Skeleton } from "@/design-system";
import PostItem from "@/components/PostItem";
import SEOHead from "@/components/SEOHead";
import { queries, sanityClient, type Category, type PostSummary } from "@/lib/sanity";

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();

  const { data: category } = useQuery<Category>({
    queryKey: ["category", slug],
    queryFn: () => sanityClient.fetch(queries.category, { slug }),
    enabled: !!slug,
  });

  const { data: posts = [], isLoading } = useQuery<PostSummary[]>({
    queryKey: ["categoryPosts", slug],
    queryFn: () => sanityClient.fetch(queries.postsByCategory, { categorySlug: slug }),
    enabled: !!slug,
  });

  const name = category?.title || "Category";

  return (
    <>
      <SEOHead title={name} description={category?.description || `Workflows and write-ups filed under ${name}.`} />
      <PageHeader section="/blog" title={name} intro={category?.description} />
      <Section>
        {isLoading ? (
          <CardGrid>{[1, 2, 3].map((i) => <Skeleton key={i} shape="card" />)}</CardGrid>
        ) : posts.length > 0 ? (
          <CardGrid>{posts.map((post) => <PostItem key={post._id} post={post} variant="grid" />)}</CardGrid>
        ) : (
          <EmptyState icon="file" action={{ label: "See all workflows", href: "/blog" }}>
            Nothing is filed here yet.
          </EmptyState>
        )}
      </Section>
      <NextExit from="/blog" />
    </>
  );
}
