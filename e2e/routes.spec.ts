import { expect, test } from "@playwright/test";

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
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/not found/i);
});

test("project screenshots served from public/projects load", async ({ page }) => {
  await page.goto("/projects");
  const img = page.locator('img[src="/projects/countdown-studio.png"]').first();
  await img.scrollIntoViewIfNeeded();
  await expect(img).toBeVisible();
  expect(await img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
});

test("homepage shows the 8-bit SUPER EYE SEE hero with the CRT drive running", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/SUPER\s*EYE\s*SEE/);
  const canvas = page.locator("section canvas").first();
  await expect(canvas).toBeVisible();
  // The CRT effect sizes its canvas to the hero once it starts drawing.
  await expect.poll(() => canvas.evaluate((el: HTMLCanvasElement) => el.width)).toBeGreaterThan(0);
});

test("quick nav lists exactly the four sections, in homepage order, with matching page headers", async ({ page }) => {
  // Mobile keeps its menu closed until tapped, so only check the desktop sidebar here.
  test.skip((page.viewportSize()?.width ?? 1280) < 768, "sidebar is desktop-only");
  await page.goto("/projects");
  const nav = page.getByRole("navigation", { name: "Quick nav" }).first();
  const labels = (await nav.getByRole("link").allInnerTexts()).map((t) => t.replace(/\s+/g, " ").trim().toLowerCase());
  expect(labels).toEqual(["home", "01 live builds", "02 systems & workflows", "03 reels & training", "04 discoveries"]);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Live builds");
  await expect(nav.getByRole("link", { name: /live builds/i })).toHaveAttribute("aria-current", "page");
});
