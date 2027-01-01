import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import {
  ArticleHeader, AuthorCard, Badge, CardGrid, Heading, NextExit, Section, Skeleton, Stack, WrongTurn,
} from "@/design-system";
import PortableTextRenderer from "@/components/PortableTextRenderer";
import PostItem from "@/components/PostItem";
import SEOHead from "@/components/SEOHead";
import { findLocalPost, readingTime } from "@/lib/posts";
import { queries, sanityClient, urlFor, type Category, type PostSummary } from "@/lib/sanity";

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();

  const local = findLocalPost(slug);
  const { data: sanityPost, isLoading } = useQuery({
    queryKey: ["post", slug],
    queryFn: () => sanityClient.fetch(queries.singlePost, { slug }),
    enabled: !!slug && !local,
  });
  const post = local ?? sanityPost;

  const { data: relatedPosts } = useQuery<PostSummary[]>({
    queryKey: ["relatedPosts", post?.categories?.[0]?.slug, slug],
    queryFn: () =>
      sanityClient.fetch(
        `*[_type == "post" && $categorySlug in categories[]->slug.current && slug.current != $currentSlug] | order(publishedAt desc) [0...3] {
          _id, title, "slug": slug.current, excerpt, publishedAt, heroImage,
          categories[]->{ title, "slug": slug.current, color },
          author->{ name, avatar }
        }`,
        { categorySlug: post.categories[0].slug, currentSlug: slug }
      ),
    enabled: !!post?.categories?.[0]?.slug,
  });

  if (isLoading) {
    return (
      <Section width="prose">
        <Skeleton shape="card" lines={4} style={{ minHeight: "60vh" }} />
      </Section>
    );
  }

  if (!post) {
    return (
      <>
        <SEOHead title="Wrong turn" description="That post has moved or never existed." />
        <WrongTurn line="That post has moved or never existed." />
      </>
    );
  }

  const { author, categories = [] } = post;
  const authorLinks = [
    { label: "X", href: author?.social?.twitter },
    { label: "LinkedIn", href: author?.social?.linkedin },
  ].filter((l) => l.href);

  return (
    <>
      <SEOHead
        title={post.seo?.title || post.title}
        description={post.seo?.description || post.excerpt}
        ogImage={post.heroImage ? urlFor(post.heroImage).width(1200).height(630).url() : undefined}
        ogType="article"
      />

      <article>
        <ArticleHeader
          section="/blog"
          title={post.title}
          thesis={post.thesis || post.excerpt}
          author={author?.name}
          date={format(new Date(post.publishedAt), "yyyy-MM-dd")}
          readTime={readingTime(post)}
        >
          {categories?.length > 0 && (
            <Stack row gap={2}>
              {categories.map((c: Category) => <Badge key={c.slug} href={`/category/${c.slug}`}>{c.title}</Badge>)}
            </Stack>
          )}
        </ArticleHeader>
        <Section width="prose" as="div">
          <PortableTextRenderer content={post.body} />
          {author?.name && (
            <div className="ses-article-author">
              <AuthorCard
                level={2}
                name={author.name}
                role={author.role}
                bio={author.bio}
                avatar={author.avatar ? urlFor(author.avatar).width(128).height(128).url() : undefined}
                links={authorLinks}
              />
            </div>
          )}
        </Section>
      </article>

      {relatedPosts?.length > 0 && (
        <Section rule>
          <Stack gap={8}>
            <Heading level={2}>More like this</Heading>
            <CardGrid>{relatedPosts.map((p) => <PostItem key={p._id} post={p} variant="grid" level={3} />)}</CardGrid>
          </Stack>
        </Section>
      )}
      <NextExit from="/blog" />
    </>
  );
}
