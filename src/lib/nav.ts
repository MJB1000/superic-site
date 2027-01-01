import { socialPosts } from "./social";

// One source of truth for the site's four sections. The sidebar, the phone
// menu, the homepage card bar, the homepage "follow the build" steps, each
// page's header, the next-exit signs, the footer and the 404 page all read
// from here, so names and numbers always match.

/** The four section routes. Typing them means a wrong path fails the build, not the page. */
export type SectionPath = "/projects" | "/blog" | "/social" | "/tools";

export interface SiteSection {
  href: SectionPath;
  label: string;
  /** One line for the homepage card bar, the next-exit sign and the page's header. */
  blurb: string;
  /** One line for its homepage "follow the build" step. */
  line: string;
  /** Pixel icon (SectionIcon) and looping header scene (RoadLoop) in the design system. */
  icon: "build" | "workflows" | "reels" | "discoveries";
  scene: "build" | "city" | "reels" | "map";
  /** Other addresses filed under this section, so the menu marks it there too. */
  also?: string[];
  /** Left out of every menu, sign and list. The page still opens at its address. */
  hidden?: boolean;
}

/** In order. Numbers (01, 02, ...) come from the place in the list, skipping hidden ones. */
export const siteSections: SiteSection[] = [
  {
    href: "/projects",
    label: "Live builds",
    blurb: "The software I'm building right now, shipped in public.",
    line: "Real software for real brands, built in public, with the build notes attached.",
    icon: "build",
    scene: "build",
  },
  {
    href: "/blog",
    label: "Systems & workflows",
    blurb: "The marketing workflows behind the builds, written up to copy.",
    line: "The marketing workflows behind each build, written up so you can run them yourself.",
    icon: "workflows",
    scene: "city",
    also: ["/category"],
  },
  {
    href: "/social",
    label: "Reels & training",
    blurb: "Short walkthroughs on Instagram and resources to learn the tools.",
    line: "Short walkthroughs on Instagram, plus the training resources to learn the tools.",
    icon: "reels",
    scene: "reels",
    // Comes back by itself, renumbered, once src/lib/social.ts lists a reel.
    hidden: socialPosts.length === 0,
  },
  {
    href: "/tools",
    label: "Discoveries",
    blurb: "Tools and reading I keep going back to.",
    line: "The stack I open every day and the tools and reading I keep going back to.",
    icon: "discoveries",
    scene: "map",
    also: ["/reads"],
  },
];

/** Any section, hidden or not. */
export const sectionFor = (path: SectionPath) => siteSections.find((s) => s.href === path) as SiteSection;
