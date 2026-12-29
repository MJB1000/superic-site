import { socialPosts } from "./social";

// One source of truth for the site's four sections. The sidebar, the mobile
// menu, the homepage card bar, the homepage "follow the build" steps and each
// page's header all read from here, so names and numbers always match.

/** The four section routes. Typing them means a wrong path fails the build, not the page. */
export type SectionPath = "/projects" | "/blog" | "/social" | "/tools";

export interface SiteSection {
  to: SectionPath;
  label: string;
  /** One line for the homepage card bar. */
  blurb: string;
  /** The section's stop on the night drive: its header scene and pixel icon (src/components/scenes). */
  motif: RoadMotif;
  /** Left out of every menu, sign and list. The page still opens at its address. */
  hidden?: boolean;
}

/** A section visitors can see, numbered by its place in the list: 01, 02, ... */
export interface ListedSection extends SiteSection {
  step: string;
}

/** Visual direction: the site is one night drive; each section is a stop with one looping scene. */
export type RoadMotif = "roadworks" | "interchange" | "drivein" | "roadside";
export type SceneMotif = RoadMotif | "postcard";

const allSections: SiteSection[] = [
  {
    to: "/projects",
    label: "Live builds",
    blurb: "The software I'm building right now, shipped in public.",
    motif: "roadworks",
  },
  {
    to: "/blog",
    label: "Systems & workflows",
    blurb: "The marketing workflows behind the builds, written up to copy.",
    motif: "interchange",
  },
  {
    to: "/social",
    label: "Reels & training",
    blurb: "Short walkthroughs on Instagram and resources to learn the tools.",
    motif: "drivein",
    // Comes back by itself, renumbered, once src/lib/social.ts lists a reel.
    hidden: socialPosts.length === 0,
  },
  {
    to: "/tools",
    label: "Discoveries",
    blurb: "Tools and reading I keep going back to.",
    motif: "roadside",
  },
];

/** The sections every menu, sign and list shows, in order. */
export const siteSections: ListedSection[] = allSections
  .filter((s) => !s.hidden)
  .map((s, i) => ({ ...s, step: String(i + 1).padStart(2, "0") }));

/** Any section, hidden or not. A hidden one has no step number. */
export function sectionFor(path: SectionPath): SiteSection & { step?: string } {
  // Every SectionPath has an entry above, so this lookup always succeeds.
  return (siteSections.find((s) => s.to === path) ?? allSections.find((s) => s.to === path)) as SiteSection;
}

/** Call to action used on every signup form and the nav. */
export const STAY_UPDATED = "Stay updated";
