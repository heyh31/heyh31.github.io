const { test, expect } = require("@playwright/test");
const { preparePage } = require("./helpers");

test("gallery views preserve order, selection and lightbox navigation", async ({ page }) => {
  await preparePage(page, "dark");
  // The checked-in gallery entries are examples. Keep the test independent of R2.
  const image = { contentType: "image/svg+xml", body: '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"></svg>' };
  await page.route("https://hyh31.top/cdn-cgi/image/**", (route) => route.fulfill(image));
  await page.route("https://photos.hyh31.top/**", (route) => route.fulfill(image));
  await page.goto("/al-folio/gallery/");
  const gallery = page.locator(".photo-gallery");
  const photos = gallery.locator(".photo-wall a");
  const order = () => photos.evaluateAll((links) => links.map((link) => link.href));
  const initial = await order();
  expect(initial.length).toBeGreaterThan(1);

  for (const mode of ["masonry", "grid", "mosaic", "filmstrip"]) {
    const button = gallery.locator(`[data-mode="${mode}"]`);
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(gallery).toHaveAttribute("data-view", mode);
    expect(await order()).toEqual(initial);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  }

  await gallery.getByRole("button", { name: "Next photo" }).click();
  await expect(photos.nth(1)).toHaveAttribute("aria-current", "true");
  await gallery.locator(".gallery-zoom").click();
  await expect(page.locator(".al-lightbox-image")).toHaveAttribute("src", initial[1]);
  await page.keyboard.press("ArrowLeft");
  await expect(page.locator(".al-lightbox-image")).toHaveAttribute("src", initial[0]);
  await expect(photos.nth(1)).toHaveAttribute("aria-current", "true");
  await page.keyboard.press("Escape");

  await page.goto("/al-folio/gallery/");
  await expect(gallery).toHaveAttribute("data-view", "filmstrip");
  await page.goto("/al-folio/gallery/?view=mosaic");
  await expect(gallery).toHaveAttribute("data-view", "mosaic");
});
