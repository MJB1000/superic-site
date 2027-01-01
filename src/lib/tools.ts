// Curated tools list rendered on /tools alongside any Sanity-managed tools.
// Edit this list to add, remove, or reorder.

export interface LocalTool {
  title: string;
  url: string;
  description: string;
  category?: "agents" | "rag" | "automation" | "devtools" | "data" | "other";
  language?: string;
  tags?: string[];
}

/** What each category is called on the card. */
export const toolCategories: Record<string, string> = {
  agents: "AI agents",
  rag: "AI search",
  automation: "Automation",
  devtools: "Build tools",
  data: "Data",
  other: "Worth a look",
};

export const localTools: LocalTool[] = [
  {
    title: "Claude Agent Teams",
    url: "https://code.claude.com/docs/en/agent-teams",
    category: "agents",
    description: "Anthropic's guide to running several Claude agents on one job at the same time.",
    tags: ["claude", "docs", "multi-agent"],
  },
  {
    title: "Open Generative AI",
    url: "https://github.com/Anil-matcha/Open-Generative-AI",
    category: "other",
    description:
      "Open collection of generative AI tools, references, and starter projects.",
    tags: ["genai", "collection"],
  },
  {
    title: "beads",
    url: "https://github.com/gastownhall/beads",
    category: "devtools",
    description: "Small building blocks from Gastown Hall for stringing AI agent workflows together.",
    tags: ["agents", "workflows"],
  },
  {
    title: "open-cowork",
    url: "https://github.com/OpenCoworkAI/open-cowork",
    category: "agents",
    description: "An open-source workspace where people and AI agents work side by side.",
    tags: ["cowork", "agents"],
  },
  {
    title: "gastown",
    url: "https://github.com/gastownhall/gastown",
    category: "devtools",
    description: "Gastown Hall's main project: tools and experiments for running AI agents.",
    tags: ["agents"],
  },
  {
    title: "diagram-design",
    url: "https://github.com/cathrynlavery/diagram-design",
    category: "devtools",
    description: "Cathryn Lavery's tool for making diagrams and system drawings from a prompt.",
    tags: ["diagrams", "design"],
  },
  {
    title: "banana-claude",
    url: "https://github.com/AgriciDaniel/banana-claude",
    category: "agents",
    description: "A Claude skill and agent kit for making and editing images.",
    tags: ["claude", "skills"],
  },
  {
    title: "HeyGen HyperFrames",
    url: "https://hyperframes.heygen.com/",
    category: "other",
    description: "Make AI video one frame at a time, from HeyGen.",
    tags: ["video", "ai"],
  },
  {
    title: "last30days-skill",
    url: "https://github.com/mvanhorn/last30days-skill",
    category: "agents",
    description:
      "Claude skill that surfaces what you actually did over the last 30 days from your activity sources.",
    tags: ["claude", "skills"],
  },
  {
    title: "claude-video-vision",
    url: "https://github.com/jordanrendric/claude-video-vision",
    category: "agents",
    description: "Lets Claude watch a video: it pulls out the frames and reads them.",
    tags: ["claude", "video", "vision"],
  },
  {
    title: "SuperData",
    url: "https://superdata.com.au/",
    category: "data",
    description: "An Australian data and analytics tool.",
    tags: ["analytics"],
  },
  {
    title: "Swishy",
    url: "https://www.swishy.ai/",
    category: "other",
    description: "An AI tool for marketers.",
    tags: ["marketing", "ai"],
  },
  {
    title: "You're Just a Text File",
    url: "https://ruben.substack.com/p/youre-just-a-text-file",
    category: "other",
    description: "Ruben's essay on describing yourself in a text file, the way AI models read you.",
    tags: ["essay", "llm"],
  },
  {
    title: "Saved video",
    url: "https://youtu.be/YsD7e-bv77k",
    category: "other",
    description: "A video I saved to come back to.",
    tags: ["video"],
  },
  {
    title: "r/claudeskills thread",
    url: "https://www.reddit.com/r/claudeskills/s/NDo5jw8bmy",
    category: "agents",
    description: "A Reddit thread from r/claudeskills on a Claude skill people are sharing.",
    tags: ["claude", "skills", "reddit"],
  },
  {
    title: "Web Profits Academy",
    url: "https://webprofitsacademy.com.au/",
    category: "other",
    description: "An Australian performance marketing program.",
    tags: ["marketing"],
  },
  {
    title: "ShaderGradient",
    url: "https://github.com/ruucm/shadergradient",
    category: "devtools",
    language: "TypeScript",
    description: "Moving colour gradients you can drop into a React site.",
    tags: ["shader", "react", "gradient"],
  },
  {
    title: "liquid-logo",
    url: "https://github.com/paper-design/liquid-logo",
    category: "devtools",
    description: "Paper Design's effect that makes a logo look like liquid metal.",
    tags: ["shader", "logo", "design"],
  },
  {
    title: "liquid-glass-js",
    url: "https://github.com/dashersw/liquid-glass-js",
    category: "devtools",
    language: "JavaScript",
    description: "An Apple-style liquid glass effect in plain JavaScript.",
    tags: ["effect", "ui"],
  },
  {
    title: "react-three-fiber",
    url: "https://github.com/pmndrs/react-three-fiber",
    category: "devtools",
    language: "TypeScript",
    description: "Build 3D scenes inside a React site, using Three.js.",
    tags: ["three.js", "react", "3d"],
  },
  {
    title: "open-design",
    url: "https://github.com/nexu-io/open-design",
    category: "devtools",
    description: "Nexu's open building blocks for designing interfaces with AI.",
    tags: ["design", "ui"],
  },
  {
    title: "r/AskVibecoders thread",
    url: "https://www.reddit.com/r/AskVibecoders/s/xpJYf8ZHeN",
    category: "other",
    description: "A Reddit thread from r/AskVibecoders with a way of building worth pulling apart.",
    tags: ["reddit", "vibecoding"],
  },
  {
    title: "claude-skills (alirezarezvani)",
    url: "https://github.com/alirezarezvani/claude-skills",
    category: "agents",
    description: "A curated pack of Claude skills.",
    tags: ["claude", "skills"],
  },
  {
    title: "Google Antigravity 2.0",
    url: "https://antigravity.google/blog/introducing-google-antigravity-2/",
    category: "agents",
    description: "Google's desktop app for working with AI agents directly, on Mac, Windows and Linux.",
    tags: ["agents", "google"],
  },
  {
    title: "LLM Wiki v2",
    url: "https://gist.github.com/rohitg00/2067ab416f7bbe447c1977edaaa681e2",
    category: "agents",
    description:
      "Extension of Karpathy's LLM Wiki pattern, with lessons from building agent memory.",
    tags: ["llm", "wiki", "memory"],
  },
  {
    title: "cookiy-ai",
    url: "https://github.com/cookiy-ai",
    category: "agents",
    description: "Cookiy AI's projects on GitHub: agent and automation experiments to watch.",
    tags: ["agents", "org"],
  },
  {
    title: "mindmap-markmap-viewer",
    url: "https://github.com/Jaderson-bit/mindmap-markmap-viewer",
    category: "devtools",
    description: "Viewer for markmap-style mindmaps generated from Markdown.",
    tags: ["mindmap", "markdown"],
  },
];
