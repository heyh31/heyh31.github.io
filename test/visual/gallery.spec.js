const { test, expect } = require("@playwright/test");
const { preparePage } = require("./helpers");

test("Masonry and Collage preserve photo order and support lightbox navigation", async ({ page }, testInfo) => {
  await preparePage(page, "dark");
  // The checked-in gallery entries are examples. Keep the test independent of R2.
  const image = { contentType: "image/svg+xml", body: '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"></svg>' };
  await page.route("https://hyh31.top/cdn-cgi/image/**", (route) => route.fulfill(image));
  await page.route("https://photos.hyh31.top/**", (route) => route.fulfill(image));
  const path = "/al-folio/gallery/";
  await page.goto(path);
  const gallery = page.locator(".photo-gallery");
  const navbar = page.locator("#navbar");
  const modes = navbar.locator(".gallery-modes");
  const photos = gallery.locator(".photo-wall a");
  const order = () => photos.evaluateAll((links) => links.map((link) => link.href));
  const initial = await order();
  expect(initial.length).toBeGreaterThan(1);
  await expect(navbar.locator(".navbar-brand")).toBeVisible();
  await expect(modes.locator("[data-mode]")).toHaveCount(2);
  const masonry = modes.getByRole("button", { name: "Masonry" });
  const collage = modes.getByRole("button", { name: "Collage" });
  await expect(masonry).toBeVisible();
  await expect(collage).toBeVisible();

  if (testInfo.project.name === "mobile") {
    const toggle = navbar.locator(".navbar-toggler");
    const menu = navbar.locator(".navbar-collapse");
    await toggle.click();
    await expect(menu).toHaveClass(/\bshow\b/);
    await toggle.click();
    await expect(menu).toBeHidden();
  }

  async function checkView(mode) {
    await expect(gallery).toHaveAttribute("data-view", mode);
    await expect(modes.locator('[data-mode][aria-pressed="true"]')).toHaveAttribute("data-mode", mode);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  }

  await checkView("collage");
  await masonry.click();
  await checkView("masonry");
  expect(await order()).toEqual(initial);
  await collage.click();
  await checkView("collage");
  await expect(page).toHaveURL(/\?view=collage$/);
  expect(await order()).toEqual(initial);
  const [left, right] = await Promise.all([photos.first().boundingBox(), photos.nth(1).boundingBox()]);
  expect(left.width).toBeCloseTo(left.height, 0);
  expect(right.x).toBeCloseTo(left.x + left.width, 0);
  expect(right.y).toBeCloseTo(left.y, 0);

  const lightbox = page.locator(".al-lightbox-image");
  await photos.first().click();
  await expect(lightbox).toHaveAttribute("src", initial[0]);
  await page.keyboard.press("ArrowRight");
  await expect(lightbox).toHaveAttribute("src", initial[1]);
  await page.keyboard.press("Escape");
  await expect(lightbox).toBeHidden();

  await masonry.click();
  await page.goto(path);
  await checkView("masonry");
  await page.goto(path + "?view=collage");
  await checkView("collage");
  await page.goto(path + "?view=filmstrip");
  await checkView("collage");
  await page.evaluate(() => localStorage.setItem("gallery.layout", "cinema"));
  await page.goto(path);
  await checkView("collage");
});
