// Write-ups that live in the code, listed with the Sanity posts on
// /blog and the homepage, newest first. If one is later published from Sanity
// under the same slug, delete it here: this copy is the one that would show.
import type { ComponentProps } from "react";
import type { PortableText } from "@portabletext/react";
import type { PostSummary } from "./sanity";

type Body = ComponentProps<typeof PortableText>["value"];
type Block = { _type: string; _key: string; [field: string]: unknown };

export interface LocalPost extends PostSummary {
  body: Body;
}

/** One paragraph of text. Supports **bold** and [links](https://...). */
function text(key: string, source: string, extra: Record<string, unknown> = {}): Block {
  const markDefs: { _type: "link"; _key: string; href: string }[] = [];
  const children = source
    .split(/(\*\*.+?\*\*|\[.+?\]\(.+?\))/)
    .filter(Boolean)
    .map((part, i) => {
      const span = { _type: "span", _key: `${key}-${i}` };
      const link = /^\[(.+?)\]\((.+?)\)$/.exec(part);
      if (link) {
        const mark = `${key}-link-${i}`;
        markDefs.push({ _type: "link", _key: mark, href: link[2] });
        return { ...span, text: link[1], marks: [mark] };
      }
      const bold = /^\*\*(.+)\*\*$/.exec(part);
      return bold ? { ...span, text: bold[1], marks: ["strong"] } : { ...span, text: part, marks: [] };
    });
  return { _type: "block", _key: key, style: "normal", markDefs, children, ...extra };
}

const write = (...parts: ((key: string) => Block | Block[])[]) => parts.flatMap((part, i) => part(`b${i}`)) as unknown as Body;
const h2 = (s: string) => (key: string) => text(key, s, { style: "h2" });
const p = (s: string) => (key: string) => text(key, s);
const list = (listItem: "number" | "bullet", ...items: string[]) => (key: string) =>
  items.map((s, i) => text(`${key}-${i}`, s, { listItem, level: 1 }));
const image = (src: string, alt: string, caption: string) => (key: string): Block => ({
  _type: "localImage", _key: key, src, alt, caption,
});

const TIMER = "https://countdown-timer-smoky-phi.vercel.app/";

export const localPosts: LocalPost[] = [
  {
    _id: "local-countdown-timer",
    slug: "replace-paid-countdown-timer-klaviyo",
    title: "How to replace a paid countdown timer in your Klaviyo emails",
    excerpt:
      "DiggerLid was paying for a countdown widget in its emails, so I built a replacement. Use mine without writing code, or copy the build kit and make your own.",
    publishedAt: "2026-12-29T00:00:00",
    readingMinutes: 3,
    body: write(
      p(
        "DiggerLid was paying for a third-party countdown widget in its Klaviyo emails. The brief was a timer that matched the brand, was free to run and could be changed any time. So I built [Countdown.Studio](" + TIMER + "), then took the DiggerLid branding off so it works for anyone.",
      ),
      p("There are two ways to use this. The first needs no code. The second gives you your own copy."),
      list(
        "bullet",
        "**Use mine:** you need a Klaviyo account, or any email tool that lets you paste in HTML.",
        "**Build your own:** you need Claude Code, or another AI coding tool, and a Vercel account to host it. You don't have to write the code, but expect some setup and testing.",
      ),
      h2("Make your timer"),
      list(
        "number",
        "Open [Countdown.Studio](" + TIMER + "). There's no sign-up.",
        "Give the timer a name, then set the end date, time and time zone. Everyone sees it end at the same moment, wherever they are.",
        "Pick one of the nine designs, then open **Colours & font** to match your brand.",
        "Under **Embed code**, choose **Email (image)**. For Klaviyo, tick **Per-recipient cache-buster**. It gives each person their own copy of the image, which helps stop inboxes showing everyone the same old one.",
        "Press **Copy embed**.",
      ),
      image(
        "/projects/countdown-embed.jpg",
        "Countdown.Studio with a timer called Summer sale, a live preview, and the Email (image) embed code ready to copy",
        "The timer on the left, the code to copy on the right.",
      ),
      h2("Put it in Klaviyo"),
      list(
        "number",
        "Open your email in Klaviyo's drag-and-drop editor.",
        "Drag in an **HTML** block where the timer should go, and paste the code into it.",
        "Send yourself a test. Open it on your phone and your computer before it goes to anyone else.",
      ),
      p(
        "For a web page, choose **Web · Shopify (live)** instead and paste that code into the page. In Shopify, a Custom Liquid section works. That version keeps ticking for as long as the page is open.",
      ),
      h2("How it works"),
      p(
        "Emails can't run the code a ticking clock needs. So the timer is a picture, and the server draws a new one each time the email asks for it, with the right time left. The picture is an animated GIF with one frame per second, which is why it looks like it's ticking.",
      ),
      h2("Build your own copy"),
      list(
        "number",
        "Scroll to the bottom of [Countdown.Studio](" + TIMER + ") and press **Copy build kit for Claude Code**. It covers how the tool is put together, how it draws the timer, and the mistakes to avoid.",
        "Paste it into Claude Code and ask it to build the tool. Tell it your brand colours and font while you're there.",
        "Put it online with Vercel, then make a timer and test it the same way as above.",
      ),
      p(
        "I'd do this before relying on it for a big send, so the timer sits on hosting you control. Check your hosting plan first: some free plans have usage limits or don't allow business use.",
      ),
      h2("What went wrong"),
      p(
        "The first timers were too heavy for email. Redrawing the whole picture for every second made a two-minute timer about 350 KB. Saving only the digits that change got it down to about 65 KB. If you build your own, check the file size early.",
      ),
      h2("What it can't do"),
      list(
        "bullet",
        "**Apple Mail** can load images when the email arrives, not when it's opened. For those people the timer can be stuck at the time it was delivered.",
        "**Outlook on Windows** can show only the first frame. The time is right when they open it, but it doesn't tick.",
        "**The email version ticks for two minutes**, then starts that two minutes again until the email is reopened.",
      ),
      p(
        "Paid timers that use images in email face the same limits. So put the end date in words near the timer as well, and nobody has to rely on the clock.",
      ),
    ),
  },
];

export const findLocalPost = (slug?: string) => localPosts.find((post) => post.slug === slug);

/** Sanity's posts and the ones above in a single list, newest first. */
export function withLocalPosts(sanityPosts: PostSummary[] = []): PostSummary[] {
  return [...localPosts, ...sanityPosts.filter((post) => !findLocalPost(post.slug))].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

export function readingTime(post: Pick<PostSummary, "excerpt" | "readingMinutes">): string {
  if (post.readingMinutes) return `${post.readingMinutes} min read`;
  const words = post.excerpt ? post.excerpt.split(/\s+/).length : 0;
  return `${Math.max(3, Math.round(words / 5) + 3)} min read`;
}
