import type { ComponentProps } from "react";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { Callout, Card, CodeBlock, Figure, Heading, Prose, Stack, Text, TextLink } from "@/design-system";
import NewsletterForm from "./NewsletterForm";

/* Paragraphs, lists, bold and inline code need nothing here: Prose styles the plain tags. */
const components: PortableTextComponents = {
  block: {
    // The page already has its h1 (the post's title), so a body h1 steps down.
    h1: ({ children }) => <h2>{children}</h2>,
  },
  marks: {
    link: ({ children, value }) => <TextLink href={value?.href}>{children}</TextLink>,
  },
  types: {
    image: ({ value }) => {
      if (!value?.asset?._ref) return null;
      const file = value.asset._ref.replace(/^image-/, "").replace(/-(\w+)$/, ".$1");
      return (
        <Figure src={`https://cdn.sanity.io/images/qs95bq7w/production/${file}`} alt={value.alt || ""} caption={value.caption} />
      );
    },
    // An image from public/, used by the posts in src/lib/posts.ts.
    localImage: ({ value }) => <Figure src={value.src} alt={value.alt} caption={value.caption} />,
    callout: ({ value }) => <Callout type={value.type || "tip"}>{value.text}</Callout>,
    codeBlock: ({ value }) => <CodeBlock code={value.code} filename={value.filename} />,
    newsletterCta: ({ value }) => (
      <Card>
        <Stack gap={3}>
          <Heading level={3}>{value.heading || "Follow the build"}</Heading>
          <Text tone="secondary">{value.body || "What I built, how it works, and how to run it yourself."}</Text>
          <NewsletterForm source="post" />
        </Stack>
      </Card>
    ),
  },
};

interface PortableTextRendererProps {
  content: ComponentProps<typeof PortableText>["value"];
}

export default function PortableTextRenderer({ content }: PortableTextRendererProps) {
  if (!content) return null;
  return (
    <Prose>
      <PortableText value={content} components={components} />
    </Prose>
  );
}
