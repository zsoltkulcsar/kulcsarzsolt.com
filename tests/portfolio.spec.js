import { test, expect } from "@playwright/test";

test("visitors can explore actual projects and reach contact destinations", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page).toHaveTitle(/Kulcsár Zsolt.*Backend Engineer/);
  await page.getByRole("link", { name: "Selected work", exact: true }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(
    page.getByRole("heading", { name: "FleetOps", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "FleetOps source code" }),
  ).toHaveAttribute("href", "https://github.com/zsoltkulcsar/fleetops");
  await expect(
    page.getByRole("heading", { name: "Sift//Wire", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Wiser", exact: true }),
  ).toBeVisible();
  await expect(page.locator(".project-status")).toHaveText(
    "AI optimisation in progress",
  );
  await expect(
    page.getByRole("heading", { name: "Pinterio", exact: true }),
  ).toHaveCount(0);
  const screenshotButton = page.getByRole("button", {
    name: "View Wiser screenshot",
  });
  await screenshotButton.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByRole("dialog").getByRole("img")).toHaveAttribute(
    "src",
    "/projects/wiser.png",
  );
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await expect(screenshotButton).toBeFocused();
  await page.getByRole("button", { name: "Open menu" }).click();
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Contact", exact: true })
    .click();
  await expect(page.locator(".contact-email")).toHaveAttribute(
    "href",
    "mailto:kulcsarzsolt15@gmail.com",
  );
  await expect(
    page.locator(".contact-links").getByRole("link", { name: "LinkedIn" }),
  ).toHaveAttribute("href", "https://www.linkedin.com/in/kulcsarzsolt/");
  const missingTargets = await page
    .locator('a[href^="#"]')
    .evaluateAll((links) =>
      links
        .map((link) => link.hash.slice(1))
        .filter((id) => !document.getElementById(id)),
    );
  expect(missingTargets).toEqual([]);
  expect(errors).toEqual([]);
});

test("project screenshots open at full size without scrolling the page behind them", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#projects");
  const opener = page.getByRole("button", {
    name: "View Sift//Wire screenshot",
  });
  await opener.click();
  const dialog = page.getByRole("dialog");
  const close = dialog.getByRole("button", { name: "Close screenshot" });
  await expect(close).toBeFocused();
  await page.keyboard.press("Tab");
  const original = dialog.getByRole("link", {
    name: "Open full-resolution image",
  });
  await expect(original).toBeFocused();
  await expect(original).toHaveAttribute("href", "/projects/sift-wire.png");
  const before = await page.evaluate(() => window.scrollY);
  await page.mouse.wheel(0, 500);
  const after = await page.evaluate(
    () =>
      new Promise((resolve) =>
        requestAnimationFrame(() =>
          requestAnimationFrame(() => resolve(window.scrollY)),
        ),
      ),
  );
  expect(after).toBe(before);
  await close.click();
  await expect(dialog).not.toBeVisible();
  await expect(opener).toBeFocused();
});

test("the navigation menu closes on Escape, outside click, and selection", async ({
  page,
}) => {
  await page.goto("/");
  const menuButton = page.getByRole("button", { name: "Open menu" });
  await menuButton.click();
  await expect(
    page.getByRole("navigation", { name: "Main navigation" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menuButton).toBeFocused();
  await expect(menuButton).toHaveAttribute("aria-expanded", "false");
  await menuButton.click();
  await page.locator(".hello").click();
  await expect(menuButton).toHaveAttribute("aria-expanded", "false");
  await menuButton.click();
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Work", exact: true })
    .click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(menuButton).toHaveAttribute("aria-expanded", "false");
});

test("the animated scroll cue smoothly leads into selected work", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await expect(page.locator(".scroll-wheel")).toHaveCSS(
    "animation-name",
    "scroll-wheel",
  );
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "smooth");
  await page.getByRole("link", { name: "Selected work", exact: true }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(
    page.getByRole("heading", { name: "Selected work", exact: true }),
  ).toBeInViewport();
});

test("the landing stays pinned as the continuous content moves over it", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator(".hero")).toHaveCSS("position", "sticky");
  const start = await page.locator(".hero").boundingBox();
  const firstStoryTop = await page
    .locator(".story-flow")
    .evaluate((element) => element.getBoundingClientRect().top);
  await page.evaluate(() => window.scrollTo({ top: 350, behavior: "instant" }));
  await expect
    .poll(async () => (await page.locator(".hero").boundingBox()).y)
    .toBeCloseTo(start.y, 0);
  await expect
    .poll(() =>
      page
        .locator(".story-flow")
        .evaluate((element) => element.getBoundingClientRect().top),
    )
    .toBeLessThan(firstStoryTop - 300);
  expect(
    await page
      .locator(".hero-scene")
      .evaluate((element) => Number(getComputedStyle(element).opacity)),
  ).toBeLessThan(1);
  await page.screenshot({
    path: "test-results/portfolio-pinned-transition.png",
  });

  await page.getByRole("button", { name: "Open menu" }).click();
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "About", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "About me" }),
  ).toBeInViewport();
  await expect(page.locator(".section-rail [aria-current]")).toHaveText("03");
  await expect(page.locator(".hero")).toHaveAttribute("inert", "");
  await page.locator(".wordmark").click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(2);
  await expect(page.locator(".hero")).not.toHaveAttribute("inert");
});

test("portrait and controls stay reachable on a short phone screen", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 650 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.getByRole("link", { name: "Selected work", exact: true }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(
    page.getByRole("heading", { name: "Selected work", exact: true }),
  ).toBeInViewport();
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByRole("navigation")).toBeInViewport();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});

for (const width of [320, 390, 768, 1280, 1920]) {
  test(`portfolio fits at ${width}px with reduced motion`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator("h1")).toHaveCSS("opacity", "1");
    await expect(page.locator(".scroll-wheel")).toHaveCSS(
      "animation-name",
      "none",
    );
    await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
    await expect(page.locator(".hero")).toHaveCSS("position", "relative");
    expect(
      await page
        .locator(".portrait-window img")
        .evaluate((image) => image.complete && image.naturalWidth > 0),
    ).toBe(true);
    for (const section of ["#projects", "#about", "#contact"]) {
      await page.locator(section).scrollIntoViewIfNeeded();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
      ).toBe(true);
    }
    const screenshots = page.locator(".project-preview > img");
    await expect(screenshots).toHaveCount(3);
    for (const screenshot of await screenshots.all()) {
      await screenshot.scrollIntoViewIfNeeded();
      expect(
        await screenshot.evaluate(
          (image) => image.complete && image.naturalWidth > 0,
        ),
      ).toBe(true);
    }
    const clipped = await page
      .locator("h1, h2, h3, p, a, summary")
      .evaluateAll((elements) =>
        elements
          .filter((element) => {
            const rect = element.getBoundingClientRect();
            return (
              rect.width &&
              !element.classList.contains("skip-link") &&
              (rect.left < -1 || rect.right > window.innerWidth + 1)
            );
          })
          .map((element) => element.textContent),
      );
    expect(clipped).toEqual([]);
    if (width === 390 || width === 1280) {
      await page.evaluate(() =>
        window.scrollTo(
          0,
          document.getElementById("projects").getBoundingClientRect().top +
            window.scrollY -
            112,
        ),
      );
      await page.screenshot({
        path: `test-results/portfolio-work-${width}.png`,
      });
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({
        path: `test-results/portfolio-${width}-full.png`,
        fullPage: true,
      });
      await page.screenshot({
        path: `test-results/portfolio-${width}-hero.png`,
      });
    }
  });
}

test("keyboard visitors can skip to the portfolio content", async ({
  page,
}) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
  await expect(page.locator("main")).toBeFocused();
});
