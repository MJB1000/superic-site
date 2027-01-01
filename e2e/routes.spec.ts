import { expect, test, type Page } from "@playwright/test";

/**
 * Every route renders a heading without uncaught errors. Guards the lazily
 * loaded pages in App.tsx. Sanity-backed content may be empty locally
 * (Sanity only answers allow-listed origins), so this checks the page shell.
 */
const routes = ["/", "/blog", "/newsletter", "/projects", "/tools", "/reads", "/social"];

for (const route of routes) {
  test(`${route} renders without errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));

    await page.goto(route);
    await expect(page.locator("h1").first()).toBeVisible();
    expect(errors).toEqual([]);
  });
}

test("unknown deep links show the 404 page", async ({ page }) => {
  await page.goto("/v4-matrix");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/wrong turn/i);
  await expect(page.getByRole("link", { name: /u-turn to home/i })).toHaveAttribute("href", "/");
});

test("every project cover served from public/projects loads", async ({ page }) => {
  await page.goto("/projects");
  const covers = page.locator('img[src^="/projects/"]');
  await expect(covers.first()).toBeAttached(); // the page is lazy-loaded; count() alone does not wait
  const count = await covers.count();
  expect(count).toBeGreaterThanOrEqual(6);
  for (let i = 0; i < count; i++) {
    const img = covers.nth(i);
    await img.scrollIntoViewIfNeeded();
    await expect(img).toBeVisible();
    await expect
      .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0))
      .toBe(true);
  }
});

test("private builds show as private, with no demo link", async ({ page }) => {
  await page.goto("/projects");
  const card = page.locator("article", { has: page.getByRole("heading", { name: "Repo Radar" }) });
  await expect(card.getByText("Private build", { exact: true })).toBeVisible();
  await expect(card.getByRole("link", { name: /try it/i })).toHaveCount(0);
  // A live build keeps its demo link, opening in a new tab.
  const live = page.locator("article", { has: page.getByRole("heading", { name: "Dune Rider" }) });
  await expect(live.getByRole("link", { name: /^ride it/i })).toHaveAttribute("target", "_blank");
});

test("homepage shows the SUPER EYE SEE hero with the night drive running", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".ses-hero__name")).toHaveText(/super\s*eye\s*see/i);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("I build the AI systems that do the boring marketing work");
  const canvas = page.locator("header .ses-scene--drive canvas");
  await expect(canvas).toBeVisible();
  // The drive sizes its canvas to the hero once it starts drawing.
  await expect.poll(() => canvas.evaluate((el: HTMLCanvasElement) => el.width)).toBeGreaterThan(300);
});

test("the eye sits on the mountain clear of the hero copy, and looks around", async ({ page }) => {
  await page.goto("/");
  const eye = page.locator(".ses-summit-eye");
  await expect(eye).toBeVisible();
  // It swings with the road, so hold it to the whole width it can reach: 6% of the scene each way.
  const box = await eye.evaluate((el: HTMLElement) => {
    const scene = el.parentElement!.getBoundingClientRect();
    const reach = scene.width * 0.06 + 4;
    return { x: scene.x + el.offsetLeft - reach, y: scene.y + el.offsetTop, width: el.offsetWidth + reach * 2, height: el.offsetHeight };
  });
  for (const other of [".ses-hero__name > span", ".ses-hero__promise", ".ses-scene--drive .ses-motion-toggle"]) {
    const rects = await page.locator(other).evaluateAll((els) =>
      els.map((el) => {
        const range = document.createRange();
        range.selectNodeContents(el);
        const r = range.getBoundingClientRect();
        return { x: r.x, y: r.y, width: r.width, height: r.height };
      }),
    );
    expect(rects.length).toBeGreaterThan(0);
    for (const r of rects) {
      const apart = r.x + r.width <= box.x || box.x + box.width <= r.x || r.y + r.height <= box.y || box.y + box.height <= r.y;
      expect(apart, other).toBe(true);
    }
  }
  const glance = () => eye.locator("g").evaluate((g) => g.getAnimations().length);
  expect(await glance()).toBe(1);
  const swing = () => eye.evaluate((el: HTMLElement) => el.style.transform);
  const start = await swing();
  await expect.poll(swing).not.toBe(start);
  await page.getByRole("button", { name: "Pause all motion" }).click();
  await expect.poll(glance).toBe(0);
});

test("the homepage leads with a marketing tool people can open", async ({ page }) => {
  await page.goto("/");
  const example = page.locator("li", { hasText: "See all live builds" }).locator("article");
  await expect(example.getByRole("heading", { level: 3 })).toHaveText("Countdown.Studio");
  await expect(example.getByRole("link", { name: /try it/i })).toHaveAttribute("href", /countdown/);
});

test("the countdown walkthrough opens from the homepage and the workflows list", async ({ page }) => {
  const url = "/blog/replace-paid-countdown-timer-klaviyo";
  await page.goto("/");
  await page.getByRole("link", { name: "Read the walkthrough" }).click();
  await expect(page).toHaveURL(new RegExp(`${url}$`));
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/replace a paid countdown timer/i);
  await expect(page.getByRole("heading", { name: "Build your own copy" })).toBeVisible();
  const shot = page.locator("article img");
  await shot.scrollIntoViewIfNeeded();
  await expect.poll(() => shot.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);

  await page.goto("/blog");
  await expect(page.locator(`a[href="${url}"]`)).toBeVisible();
});

test("quick nav lists the sections with something in them, in homepage order, with matching page headers", async ({ page }) => {
  // Mobile keeps its menu closed until tapped, so only check the desktop sidebar here.
  test.skip((page.viewportSize()?.width ?? 1280) < 768, "sidebar is desktop-only");
  await page.goto("/projects");
  const nav = page.getByRole("navigation", { name: "Main" }).first();
  const labels = (await nav.getByRole("link").allInnerTexts()).map((t) => t.replace(/\s+/g, " ").trim().toLowerCase());
  expect(labels).toEqual(["home", "01 live builds", "02 systems & workflows", "03 discoveries"]);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Live builds");
  await expect(nav.getByRole("link", { name: /live builds/i })).toHaveAttribute("aria-current", "page");
});

test("each section ends with a next-exit sign that drives on to the next section", async ({ page }) => {
  const chain: [string, string, RegExp][] = [
    ["/projects", "/blog", /next exit/i],
    ["/blog", "/tools", /next exit/i],
    ["/tools", "/projects", /back to the start/i],
  ];
  for (const [from, to, label] of chain) {
    await page.goto(from);
    const sign = page.getByRole("navigation", { name: "Next section" }).getByRole("link");
    await expect(sign).toHaveAttribute("href", to);
    await expect(sign).toContainText(label);
  }
});

test("the empty Reels page is linked from nowhere, but still opens at its address", async ({ page }) => {
  for (const path of ["/", "/projects", "/blog", "/tools", "/newsletter", "/no-such-page"]) {
    await page.goto(path);
    await expect(page.locator("h1").first()).toBeVisible();
    await expect(page.locator("footer, main").first()).toBeAttached();
    await expect(page.locator('a[href="/social"]'), path).toHaveCount(0);
  }
  await page.goto("/social");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Reels & training");
});

test("no link leads to a social network's front page", async ({ page }) => {
  for (const path of ["/", "/projects", "/newsletter"]) {
    await page.goto(path);
    await expect(page.locator("footer")).toBeVisible();
    const hrefs = await page.locator('a[href^="http"]').evaluateAll((els) => els.map((a) => (a as HTMLAnchorElement).href));
    const bare = hrefs.filter((h) => /(twitter|x|linkedin|whatsapp|instagram)\.com$/.test(new URL(h).hostname) && new URL(h).pathname === "/");
    expect(bare, path).toEqual([]);
  }
});

test("links move between pages without a reload, starting at the top with focus on the content", async ({ page }) => {
  await page.goto("/projects");
  await page.evaluate(() => Object.assign(window, { stillHere: true }));
  await page.getByRole("navigation", { name: "Next section" }).getByRole("link").click();
  await expect(page).toHaveURL(/\/blog$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Systems & workflows");
  expect(await page.evaluate(() => "stillHere" in window)).toBe(true);
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
  await expect(page.locator("#main")).toBeFocused();
});

test("no page scrolls sideways or has more than one main heading", async ({ page }) => {
  for (const path of [...routes, "/blog/replace-paid-countdown-timer-klaviyo", "/no-such-page"]) {
    await page.goto(path);
    await expect(page.locator("h1"), path).toHaveCount(1);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(over, path).toBeLessThanOrEqual(0);
  }
});

test("the link preview image and favicon are served", async ({ request }) => {
  for (const path of ["/og-image.png", "/favicon.svg", "/favicon.ico"]) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
  }
});

/** Two reads of a canvas, far enough apart that a running loop must have changed it. */
async function canvasMoves(page: Page, selector: string) {
  const canvas = page.locator(selector);
  await expect(canvas).toBeVisible();
  await page.waitForTimeout(600); // let it size, draw and (if allowed) start
  const read = () => canvas.evaluate((c: HTMLCanvasElement) => c.toDataURL());
  const before = await read();
  await page.waitForTimeout(900);
  return before !== (await read());
}

const ROAD = "header .ses-scene--road canvas";
const DRIVE = "header .ses-scene--drive canvas";

for (const path of ["/projects", "/blog", "/social", "/tools"]) {
  test(`the ${path} road loop runs`, async ({ page }) => {
    await page.goto(path);
    expect(await canvasMoves(page, ROAD)).toBe(true);
  });
}

test("the newsletter page shows the postcard scene", async ({ page }) => {
  await page.goto("/newsletter");
  await expect(page.locator("header .ses-scene--postcard")).toBeVisible();
});

test("the pause button stops the motion and is remembered", async ({ page }) => {
  await page.goto("/projects");
  await page.getByRole("button", { name: "Pause all motion" }).click();
  expect(await canvasMoves(page, ROAD)).toBe(false);
  await page.goto("/");
  expect(await canvasMoves(page, DRIVE)).toBe(false);
});

test.describe("reduced motion", () => {
  test("every scene stands still, the eye included", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const [path, scene] of [["/projects", ROAD], ["/social", ROAD], ["/", DRIVE]]) {
      await page.goto(path);
      expect(await canvasMoves(page, scene), path).toBe(false);
    }
    expect(await page.locator(".ses-summit-eye g").evaluate((g) => g.getAnimations().length)).toBe(0);
  });
});
