// Site-wide configuration
export const siteConfig = {};

// Good Reads — curated content you recommend
// Edit this list to add/remove/reorder your picks
export interface GoodRead {
  title: string;
  url: string;
  source: string;
  description: string;
  category: string;
}

export const goodReads: GoodRead[] = [
  {
    title: "How to Do Great Work",
    url: "https://paulgraham.com/greatwork.html",
    source: "Paul Graham",
    description:
      "The best essay on finding and doing meaningful work. Required reading for any operator building something from scratch.",
    category: "Thinking",
  },
  {
    title: "The Arc Product-Market Fit Framework",
    url: "https://www.sequoiacap.com/article/pmf-framework/",
    source: "Sequoia Capital",
    description:
      "A structured way to evaluate product-market fit across three dimensions. Useful for solo marketers trying to position clearly.",
    category: "Strategy",
  },
  {
    title: "Building a Second Brain: An Overview",
    url: "https://fortelabs.com/blog/basboverview/",
    source: "Tiago Forte",
    description:
      "The knowledge management system that powers everything. If you're a solo operator, your PKM is your competitive edge.",
    category: "Systems",
  },
  {
    title: "Why Content Marketing Is Not Networking",
    url: "https://tomtunguz.com/content-marketing-is-not-networking/",
    source: "Tom Tunguz",
    description:
      "A sharp distinction between broadcasting and relationship-building that changes how you allocate your time as a solo marketer.",
    category: "Growth",
  },
  {
    title: "The Adjacent User Theory",
    url: "https://andrewchen.com/the-adjacent-user-theory/",
    source: "Andrew Chen",
    description:
      "How to think about the next cohort of users you need to unlock. Essential for anyone doing growth without a team.",
    category: "Growth",
  },
  {
    title: "Aggregation Theory",
    url: "https://stratechery.com/2015/aggregation-theory/",
    source: "Ben Thompson",
    description:
      "The foundational essay on how the internet reshapes value chains. Trains your brain to think in platform dynamics.",
    category: "Strategy",
  },
];
