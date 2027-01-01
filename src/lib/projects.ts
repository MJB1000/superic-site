// Shared source of truth for /projects page, the homepage build example and
// the sidebar's "now building" line. Add a high-resolution cover on every
// non-reserved project (files live in /public/projects/).
//
// A project with a `demo` is a live build anyone can try. One without is a
// private build: a tool in daily use with no public front door, shown with its
// build notes and, when the source is public, a link to the code.

export interface ProjectItem {
  slug: string;
  name: string;
  url: string;           // displayed in the browser-frame URL bar
  desc: string;          // short pitch shown on the card
  guide?: string;        // slug of its write-up on /blog
  pitch?: string;        // plain-English version of desc for the homepage
  details?: string;      // long-form build notes: "## Heading" lines with text under each
  tags?: string[];
  demo?: string;         // public live link; leave out for a private build
  demoLabel?: string;    // overrides "Try it"
  code?: string;         // public source repository
  secondary?: { label: string; href: string };
  reserved?: boolean;
  /** REQUIRED for every non-reserved project. High-res cover (1200px+ wide). */
  screenshot?: string;
  date?: string;         // ISO date for sorting in homepage feed
}

export const projects: ProjectItem[] = [
  {
    slug: "dune-rider",
    name: "Dune Rider",
    url: "mjb1000.github.io/dune-rider",
    desc:
      "A dirt bike on an endless field of sand dunes, in the browser. No images, no 3D models, no sound files, no game engine: the whole game is one 111 KB index.html.",
    details: `## What it is
A dirt bike game on procedurally generated sand dunes, drawn in WebGPU. You start with just the bike, and clean air time is the currency. As your total grows the kit opens up: a rocket boost, then wings, a tail fin and a second set of wings, until the bike can glide, stoop like a falcon and fly as a jet. Banked air buys upgrades (boost tank, wing spars, suspension, engine, paddle tyres). Five landmarks are hidden out in the sand, and a Daily Dune grows a new world from today's date, the same for everyone, for a three-minute scored run.

## Why it was built
To see how far "everything made by code" can go. The rule from the start was no assets at all: the sand, the sky, the bike, the rider and the sound are all generated, so the whole thing stays one file you can open in a browser.

## How it's built
It sits on the WebGPU groundwork of Abyssal Garden by Maksymilian Dendura (MIT): the single-file build, the mesh helpers and the no-engine approach come from there. The sun runs a full day and night cycle starting at your local time, and the dune shadows for every hour are looked up from two baked maps instead of being recalculated. It plays with keyboard, gamepad or touch: on a phone it switches to a thumb stick and buttons, asks to be held sideways and starts on low detail.

## The showcase
A companion page has every form of the bike riding itself (ride, boost, wings, second wings, stoop, jet), plus every version of the game since the first underwater scene, each with a small autopilot so none of them touch a player's save.

## Needs
A browser with WebGPU: recent Chrome or Edge, Safari on iOS 26, recent Chrome on Android.`,
    tags: ["WebGPU", "JavaScript", "Procedural", "Game"],
    demo: "https://mjb1000.github.io/dune-rider/",
    demoLabel: "Ride it",
    secondary: { label: "Watch it ride itself", href: "https://mjb1000.github.io/dune-rider-showcase/" },
    code: "https://github.com/MJB1000/dune-rider",
    screenshot: "/projects/dune-rider.jpg",
    date: "2026-12-17",
  },
  {
    slug: "framedrop",
    name: "Framedrop",
    url: "framedrop-navy.vercel.app",
    desc:
      "One link for creators: they fill in a few details, drop their files, and the content lands straight in Frame.io in an auto-named folder. Everyone gets a receipt.",
    tags: ["Next.js", "Frame.io", "Resend", "Vercel"],
    demo: "https://framedrop-navy.vercel.app/",
    demoLabel: "See the live portal",
    screenshot: "/projects/framedrop.png",
    date: "2026-06-20",
  },
  {
    slug: "countdown-studio",
    guide: "replace-paid-countdown-timer-klaviyo",
    name: "Countdown.Studio",
    url: "countdown-timer-smoky-phi.vercel.app",
    desc:
      "A countdown timer for emails and web pages. Pick one of nine designs, match your colours and paste it in. Free, with no sign-up.",
    pitch:
      "A countdown timer for emails and web pages. A brand was paying for a third-party widget in its Klaviyo emails, so I built a replacement. Use it free, with no sign-up.",
    details: `## What it is
A self-hosted, brand-agnostic countdown tool, a replacement for paid SaaS countdown widgets. It produces three things: (1) server-rendered countdown images for email (Klaviyo and any ESP), because email can't run code; (2) a live, forever-ticking JavaScript countdown for web pages like a Shopify hype page, driven by the same config; and (3) a dashboard to create, save, edit and delete unlimited timers, choose from 9 designs, set the deadline and timezone, colours, font and units, and copy a paste-ready embed. One tool, two surfaces, identical look in both.

## Why it was built
DiggerLid was paying for a third-party countdown widget in its Klaviyo emails and wanted something self-hosted, on-brand, free to run, and fully controllable. The brief was explicit: it had to be on-brand, light, mobile and desktop responsive, fast-rendering, and accurate. Partway through it was productised into "Countdown.Studio" (de-branded, neutral defaults, reusable Brand Kits) so it works for any brand, not just DiggerLid.

## The core problem (and the key insight)
Email clients strip JavaScript, so a live ticking script clock is impossible in the inbox. The countdown therefore can't be code running on the recipient's machine. It has to be an image that the server re-renders on every open, computing the time left to one fixed UTC instant. That makes it the same moment for everyone, in every country. To create the illusion of ticking, the image is an animated GIF where each frame is one second of the countdown. The web companion is the opposite case: a web page can run JS, so there it renders a real DOM clock that ticks forever, reading the same deadline, so email and web always agree.

## How it's built (architecture)
Platform: Vercel serverless functions (Node, ESM). Rendering: @napi-rs/canvas (server-side Canvas) draws each frame.

The clever bit, lightweight GIFs: a naïve 2-minute animated GIF is about 350 KB, far too heavy for email. Instead it uses dirty-rectangle encoding: it diffs each frame against the previous one and re-encodes only the changed pixels (the ticking digits) as a small offset sub-frame, leaving everything else transparent. This is built on omggif's GifWriter (which supports offset sub-frames), with gifenc for palette quantisation and a custom exact nearest-colour palette mapper that does no dithering (dithering would smear the diff across the whole row and destroy the savings). Digits sit in fixed-width slots so the row never reflows frame-to-frame. The result: a 2-minute GIF is about 65 KB, and a static PNG fallback is about 14 KB.

One config schema everywhere: a single normalizeConfig() is shared by the stateless renderer, the saved-timer renderer, and the dashboard, so a URL, a stored record, and the UI all produce byte-identical output.

Storage and "blank slate": timers and brand kits persist in Vercel Blob (one JSON per record). The dashboard is also cache-based using localStorage, so any visitor gets a private, empty workspace with no sign-up, and embeds are self-contained URLs / data-attributes that need no server state to render.

Timezones: IANA and DST-aware via Intl.DateTimeFormat. You pick "Sydney/Melbourne" and it converts wall-time to UTC correctly. Accuracy: render endpoints send no-store headers and recompute on every open, with an optional CDN-cache window for very large sends.

## The 9 designs
Bars (columns + accent underline), Tiles (rounded cards), Hazard (yellow caution-tape), Flip (flip-clock), Minimal (colon clock), Gold Rush (gold-dig sale theme), Strip (condensed single line for header/announcement bars), Rings (circular ring per unit), and Badge (solid accent chips). All nine render in both the email image and the web companion. Brand Kits let you save colours and font once and one-click apply them to every timer.

## Endpoints
GET /api/t/<id> renders a saved timer (missing or deleted ones return a neutral "ended" image, never a broken 404). GET /api/countdown?… is a stateless render with config in the URL. GET/POST /api/timers and /api/brands are CRUD (soft-delete keeps rendering; one-step undo). GET /api/health is a health check, and /embed.js is the web companion script.

## Roadblocks solved
The GIF encoder fight: gifenc's default palette dithered and smeared the changed region to about 514 px wide, so it was swapped for omggif plus a custom no-dither exact palette. The diff dropped to about 34 px and the GIF went from 153 KB to 65 KB. The strip skin re-centred every frame because of proportional digit widths; fixed-width slots brought it from 130 KB to 32 KB. Gold Rush was heavy at 207 KB with gradient gold, so it was flattened to solid gold on a dark "trench" band, down to 126 KB. Supabase was blocked by its free-tier two-project cap, so storage moved to Vercel Blob. A denormalised index.json drifted under Blob's eventual consistency and was removed; the list now reads per-record blobs directly.

## Known limits (true of every email countdown)
Apple Mail Privacy Protection pre-fetches and caches images at delivery, freezing the timer at send time for those opens; a per-recipient cache-buster (&cb={{ person.id }}) stops Gmail's proxy sharing one frozen image across recipients. Outlook's Windows/Word engine shows only the first GIF frame, but that first frame is still the correct time at open, so it degrades to an accurate static number rather than breaking.`,
    tags: ["Vercel", "Node", "Canvas", "GIF", "Klaviyo"],
    demo: "https://countdown-timer-smoky-phi.vercel.app/",
    screenshot: "/projects/countdown-studio.png",
    date: "2026-06-25",
  },
  {
    slug: "personal-ad-library",
    name: "Ad Library",
    url: "private · ad library",
    desc:
      "A private, phone-first library of competitor ads from the Meta Ad Library, plus Instagram posts I save to it. Swipe to vote, search the copy and transcripts, filter by AI tags.",
    details: `## What it is
A swipe-and-browse library of other brands' ads. New ads arrive in a vote queue: upvote or downvote, and downvoted ads stay out of future pulls. The full library can be browsed by brand, searched by copy, headline and video transcript, and filtered by tags for hook, angle, offer, format and production style. Near-duplicate creatives are grouped so each variant set shows as one card. Instagram posts and reels can be shared straight into it, and favourites go to an "AD DROP" queue that exports them with copy, transcript, tags and links.

## Why it was built
The Meta Ad Library is a great source and a terrible place to work: no saving, no tagging, no search across transcripts. This keeps the ads worth learning from in one place I can open on my phone.

## How it's built
A standard Next.js app with the creatives in a private S3-compatible bucket (Cloudflare R2), streamed through a route that checks the viewer's session. Capture, transcription (faster-whisper), OCR and tagging run on my own machine with free local tools; the only paid service is the Apify scraping, and it's capped per run.

## Why there's no demo
It holds other brands' ads, so the app sits behind a password. The code is public if you want to run your own.`,
    tags: ["Next.js", "Cloudflare R2", "Whisper", "Python"],
    code: "https://github.com/MJB1000/PERSONAL-AD-LIBRARY",
    date: "2026-12-20",
  },
  {
    slug: "knowledge-vault",
    name: "Knowledge Vault",
    url: "mcp · knowledge library",
    desc:
      "My marketing and business bookshelf, plugged into AI. Ask Claude or ChatGPT a question and the answer comes with the book and the chapter.",
    details: `## What it is
An MCP server (the standard way to plug tools into AI assistants) that holds a library of books, guides, reports, transcripts and my own notes. Each source is summarised chapter by chapter, and concept pages compare what different authors say about the same idea: positioning, hook strategy, creative testing and so on. Any AI connected to it can search the library, read a chapter summary, pull an exact quote, or ask for every source on a concept.

## Why it was built
AI answers about marketing tend to be confident and generic. With the library plugged in, the answer comes back with the book, the author and the chapter, and I can check it.

## How it's built
A Node server on Vercel with a Postgres database (Supabase). Every document keeps its raw full text as the source of truth, an auto-generated structured summary that drives concept matching, and ~500-token chunks with vectors for when a question needs the actual passage. A fast file-search endpoint covers most questions; the database tools handle exact quotes and the concept graph. The cover shows a real query: four Ries and Trout chapters back in 4 ms.

## Why there's no demo
It's my own library, connected to my own assistants.`,
    tags: ["MCP", "Node", "Supabase", "Vercel"],
    screenshot: "/projects/knowledge-vault.png",
    date: "2026-12-18",
  },
  {
    slug: "repo-radar",
    name: "Repo Radar",
    url: "github actions · mon / wed / sat",
    desc:
      "Finds new projects on GitHub that are gaining stars fast in the areas I work in. Three times a week it ranks them and emails me the list.",
    details: `## What it is
A trend radar for GitHub. It watches fourteen interest lanes (AI agents, marketing and analytics tech, ads and paid growth, short-form video, Shopify, brand systems and more), finds repos created in the last 120 days that are picking up stars, and writes a digest: the top three in each lane by stars per day, plus a "rising fast" group of small repos gaining stars over the past week. Anything it has already shown is dropped, so every digest is only new.

## Why it was built
The useful new tools turn up on GitHub weeks before anyone writes about them. This puts them in my inbox without me going looking.

## How it's built
A scheduled GitHub Action runs a Python script against the GitHub Search API on Monday, Wednesday and Saturday mornings (Sydney time). It keeps a rolling star-count history in the repo to measure the seven-day risers, commits each digest back as Markdown and emails it. An optional Claude routine reads the fresh digest and sends a shorter, opinionated pick of what matters for my work.

## Why there's no demo
It runs itself and lands in my inbox. The cover is a real digest from 21 December 2026.`,
    tags: ["Python", "GitHub Actions", "GitHub API", "Claude"],
    screenshot: "/projects/repo-radar.png",
    date: "2026-06-15",
  },
  {
    slug: "shortform-storyboard",
    name: "Shortform Storyboard",
    url: "storyboard.json → reel",
    desc:
      "Turns one shot list into a vertical video storyboard: sketched frames, a PDF and a moving draft of the whole reel, ready to brief a shoot.",
    details: `## What it is
A storyboard pipeline for vertical video ads. One manifest describes the project, the beats and every frame. From it the pipeline renders black-and-white sketch frames, builds a screen page and an A4 PDF, turns each frame into a 1080×1920 motion clip (pans, zooms, a 2.5D depth parallax), and stitches the clips into a full animatic reel with transitions. A web version can go straight to Vercel for sharing.

## Why it was built
Briefing a short-form shoot with words alone loses things. A storyboard with motion shows the presenter, the machine and the timing before anyone picks up a camera, and changing one shot is an edit to one line, not a redraw.

## How it's built
Python scripts packaged as a Claude Code skill. Frames are generated with Gemini image models from a locked prompt scaffold plus each frame's visual note; the PDF comes from headless Chrome; the motion clips and the reel are built with ffmpeg, with depth maps from MiDaS for the parallax shots. Brand colours, fonts and logo are set in the manifest, so the same pipeline works for any brand. The cover is a real storyboard: a walkthrough of a DiggerLid excavator enclosure.

## Why there's no demo
It runs from Claude Code on my machine, and the boards it makes are for real shoots.`,
    tags: ["Python", "Gemini", "ffmpeg", "Claude Code"],
    screenshot: "/projects/shortform-storyboard.jpg",
    date: "2026-06-22",
  },
];

/** A project's notes as the titled parts ProjectCard shows. */
export const buildNotes = ({ details }: ProjectItem) =>
  details
    ?.split(/^## /m)
    .filter((part) => part.trim())
    .map((part) => {
      const end = part.indexOf("\n");
      return { title: part.slice(0, end), body: part.slice(end + 1).trim() };
    });

/** A live build has a public demo; anything else is a private build. */
export const isLiveBuild = (p: ProjectItem) => !p.reserved && Boolean(p.demo);

const newestFirst = (a: ProjectItem, b: ProjectItem) =>
  (b.date ?? "").localeCompare(a.date ?? "");

/** The most recently worked-on project, live or private ("now building"). */
export const latestBuild = projects.filter((p) => !p.reserved).sort(newestFirst)[0];

/** The build the homepage leads with. Chosen by hand: the one a marketer can use today, not the newest. */
const HOMEPAGE_BUILD = "countdown-studio";
export const homepageBuild = projects.find((p) => p.slug === HOMEPAGE_BUILD);
