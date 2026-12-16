// One source of truth for the site's four sections. The sidebar, the mobile
// menu, the homepage card bar, the homepage "follow the build" steps and each
// page's header all read from here, so names and numbers always match.

import { FlaskConical, Layers, Instagram, BookOpen, type LucideIcon } from "lucide-react";

/** The four section routes. Typing them means a wrong path fails the build, not the page. */
export type SectionPath = "/projects" | "/blog" | "/social" | "/tools";

export interface SiteSection {
  to: SectionPath;
  /** Journey step shown as a pixel marker: 01, 02, ... */
  step: string;
  label: string;
  /** One line for the homepage card bar. */
  blurb: string;
  icon: LucideIcon;
}

export const siteSections: SiteSection[] = [
  {
    to: "/projects",
    step: "01",
    label: "Live builds",
    blurb: "The software I'm building right now, shipped in public.",
    icon: FlaskConical,
  },
  {
    to: "/blog",
    step: "02",
    label: "Systems & workflows",
    blurb: "The marketing workflows behind the builds, written up to copy.",
    icon: Layers,
  },
  {
    to: "/social",
    step: "03",
    label: "Reels & training",
    blurb: "Short walkthroughs on Instagram and resources to learn the tools.",
    icon: Instagram,
  },
  {
    to: "/tools",
    step: "04",
    label: "Discoveries",
    blurb: "Tools and reading I keep going back to.",
    icon: BookOpen,
  },
];

export function sectionFor(path: SectionPath): SiteSection {
  // Every SectionPath has an entry above, so this lookup always succeeds.
  return siteSections.find((s) => s.to === path) as SiteSection;
}

/** Call to action used on every signup form and the nav. */
export const STAY_UPDATED = "Stay updated";
