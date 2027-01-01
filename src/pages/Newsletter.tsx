import { CardGrid, Heading, PageHeader, Section, Stack, StepCard } from "@/design-system";
import NewsletterForm from "@/components/NewsletterForm";
import SEOHead from "@/components/SEOHead";

const INSIDE = [
  { title: "The build", desc: "What I shipped, and where the project is up to." },
  { title: "The workflow", desc: "How it runs, with enough detail to rebuild it for your own brand." },
  { title: "One find", desc: "A tool or read worth your time, and what I took from it." },
];

export default function Newsletter() {
  return (
    <>
      <SEOHead
        title="Newsletter"
        description="Follow the build by email: what I built, the marketing workflow behind it, and how to run it yourself."
      />
      <PageHeader
        kicker="The newsletter"
        title="Follow the build"
        intro="What I built, how it works, and how to run it yourself."
        scene="postcard"
      >
        <NewsletterForm source="newsletter" size="lg" />
      </PageHeader>
      <Section>
        <Stack gap={8}>
          <Heading level={2}>What's in each email</Heading>
          <CardGrid min={260}>{INSIDE.map((item, i) => <StepCard key={item.title} n={i + 1} {...item} />)}</CardGrid>
        </Stack>
      </Section>
    </>
  );
}
