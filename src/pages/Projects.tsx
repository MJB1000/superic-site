import { ArrowLink, CardGrid, Heading, Kicker, NextExit, PageHeader, ProjectCard, Section, Stack, Text } from "@/design-system";
import SEOHead from "@/components/SEOHead";
import { buildNotes, isLiveBuild, projects, type ProjectItem } from "@/lib/projects";

/** Main link first. Private builds have no demo, so theirs starts with the notes or the code. */
const actionsFor = ({ demo, demoLabel, guide, secondary, code }: ProjectItem) =>
  [
    demo && { label: demoLabel ?? "Try it", href: demo },
    guide && { label: "Read the walkthrough", href: `/blog/${guide}` },
    secondary,
    code && { label: "Read the code", href: code },
  ].filter(Boolean);

export default function Projects() {
  return (
    <>
      <SEOHead
        title="Live builds"
        description="Marketing tools I built with AI. Try the live ones, read how each works, then make your own version."
      />
      <PageHeader
        section="/projects"
        intro="The software I'm building right now. The live ones are a click away, and the private ones are tools I use every day."
      >
        <ArrowLink href="/blog">Read the workflows</ArrowLink>
      </PageHeader>

      <Section>
        <Stack gap={3} className="ses-section-intro">
          <Kicker>The work</Kicker>
          <Heading level={2}>Have a look. Then go make yours.</Heading>
          <Text tone="secondary">
            Real screenshots, live demos and honest notes. The list grows every time I learn something new.
          </Text>
        </Stack>
        <CardGrid min={440}>
          {projects.map((p) => (
            <ProjectCard
              key={p.slug}
              name={p.name}
              desc={p.desc}
              status={p.reserved ? "reserved" : isLiveBuild(p) ? "live" : "private"}
              url={p.url}
              screenshot={p.screenshot}
              notes={buildNotes(p)}
              tags={p.tags}
              actions={p.reserved ? undefined : actionsFor(p)}
            />
          ))}
        </CardGrid>
      </Section>

      <Section rule>
        <Stack gap={3}>
          <Kicker>Who's behind this</Kicker>
          <Text>
            I'm Matthew, a marketer learning to build with AI, in public. Each project here started as something I
            needed, then became something I could share.
          </Text>
        </Stack>
      </Section>
      <NextExit from="/projects" />
    </>
  );
}
