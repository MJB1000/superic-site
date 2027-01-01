import { lazy, Suspense } from "react";
import {
  BuildSteps, Display, ExampleCard, Hero, NightDrive, Plate, SectionBar, SignupForm, Skeleton, Stack, Tag, Text, TextLink,
} from "@/design-system";
import SEOHead from "@/components/SEOHead";
import { homepageBuild } from "@/lib/projects";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, WHATSAPP_URL, socialPosts } from "@/lib/social";
import { subscribe } from "@/lib/subscribe";
import { localTools } from "@/lib/tools";

/** The platforms used day to day (shown with the Discoveries example). */
const STACK = ["Shopify", "Claude", "Codes", "Notion", "Lovable"];

const BuildExample = () =>
  homepageBuild && (
    <ExampleCard
      title={homepageBuild.name}
      desc={homepageBuild.pitch ?? homepageBuild.desc}
      media={homepageBuild.screenshot}
      mediaAlt={`${homepageBuild.name} screenshot`}
      actions={[
        homepageBuild.demo && { label: "Try it", href: homepageBuild.demo },
        homepageBuild.guide
          ? { label: "Read the walkthrough", href: `/blog/${homepageBuild.guide}` }
          : { label: "Read the build notes", href: "/projects" },
      ].filter(Boolean)}
    />
  );

// This one reads Sanity, so it loads after the hero, which never waits on the CMS client.
const WorkflowExample = lazy(() => import("@/components/home/WorkflowExample"));

function ReelsExample() {
  const reel = socialPosts[0];
  return (
    <ExampleCard
      title={reel?.title ?? `@${INSTAGRAM_HANDLE} on Instagram`}
      desc={reel?.caption ?? "Each build, cut down to a short walkthrough you can follow along with."}
      actions={[{ label: reel ? "Watch the reel" : "Follow along", href: reel?.url ?? INSTAGRAM_URL }]}
    />
  );
}

function DiscoveryExample() {
  const tool = localTools[0];
  return (
    <ExampleCard label="Latest find" title={tool.title} desc={tool.description} actions={[{ label: "Open it", href: tool.url }]}>
      <Stack row gap={2}>
        {STACK.map((name) => <Tag key={name}>{name}</Tag>)}
      </Stack>
    </ExampleCard>
  );
}

const examples = {
  "/projects": <BuildExample />,
  "/blog": <Suspense fallback={<Skeleton lines={3} />}><WorkflowExample /></Suspense>,
  "/social": <ReelsExample />,
  "/tools": <DiscoveryExample />,
};

export default function Index() {
  return (
    <>
      <SEOHead />
      {/* `summit` puts the logo's eye on the mountain, looking left and right. */}
      <Hero scene={<NightDrive summit />} onSignup={subscribe("hero")} />
      <SectionBar />
      <BuildSteps examples={examples} />
      <Plate seam="top" texture="scanlines" className="ses-closing">
        <div className="ses-closing__row">
          <Stack gap={4}>
            <Display size="md" as="h2">Follow the build</Display>
            <Text size="lead">What I built, how it works, and how to run it yourself.</Text>
            {WHATSAPP_URL && <Text>Or <TextLink href={WHATSAPP_URL}>join the WhatsApp community</TextLink>.</Text>}
          </Stack>
          <SignupForm size="lg" onSubmit={subscribe("home-newsletter")} />
        </div>
      </Plate>
    </>
  );
}
