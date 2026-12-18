import { expect, test } from "@playwright/test";

test("FleetOps opens a case study with its own AI roadmap", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#projects");
  await page.getByRole("link", { name: "Read FleetOps case study" }).click();
  await expect(page).toHaveURL(/\/projects\/fleetops$/);
  await expect(page.getByRole("heading", { name: "FleetOps", exact: true })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Case study contents" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Six engineering decisions" })).toBeVisible();

  await page.getByRole("link", { name: "Explore the AI roadmap" }).click();
  await expect(page).toHaveURL(/\/projects\/fleetops\/ai$/);
  const roadmapNavigation = page.getByRole("navigation", { name: "FleetOps AI projects" });
  await expect(roadmapNavigation.getByRole("link")).toHaveCount(6);
  await roadmapNavigation.getByRole("link", { name: "Project knowledge assistant" }).click();
  await expect(page).toHaveURL(/#fleetops-knowledge-assistant$/);
  await expect(page.locator("#fleetops-knowledge-assistant")).toBeInViewport();
  await expect(page.getByRole("link", { name: "Project knowledge assistant on GitHub" }))
    .toHaveAttribute("href", "https://github.com/zsoltkulcsar/fleetops-knowledge-assistant");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);

  await page.reload();
  await expect(page.locator("#fleetops-knowledge-assistant")).toBeInViewport();
  await page.getByRole("link", { name: "FleetOps case study", exact: true }).click();
  await expect(page).toHaveURL(/\/projects\/fleetops$/);
  await page.getByRole("link", { name: "Back to work" }).click();
  await expect(page).toHaveURL(/\/#project-fleetops$/);
  await expect(page.getByRole("heading", { name: "FleetOps", exact: true })).toBeInViewport();
});

test("the four independent AI projects open as separate project pages", async ({ page }) => {
  const projects = [
    ["LLM evaluation harness", "llm-evaluation-harness"],
    ["Invoice to e-Factura extractor", "invoice-to-e-factura"],
    ["Support inbox triage", "support-inbox-triage"],
    ["LLM gateway on YARP", "llm-gateway-yarp"],
  ];
  await page.setViewportSize({ width: 390, height: 780 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#ai-projects");
  const index = page.getByRole("region", { name: "Independent AI projects" });
  await expect(index.getByRole("link")).toHaveCount(4);
  for (const [name, id] of projects) {
    await index.getByRole("link", { name: new RegExp(name, "i") }).click();
    await expect(page).toHaveURL(new RegExp(`/projects/${id}$`));
    await expect(page.getByRole("heading", { name, exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: `${name} on GitHub` }))
      .toHaveAttribute("href", `https://github.com/zsoltkulcsar/${id}`);
    await page.getByRole("link", { name: "All independent AI projects" }).click();
    await expect(index).toBeInViewport();
  }
});

test("the shared menu links project pages back to portfolio sections", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 780 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/projects/fleetops/ai");

  const menu = page.getByRole("button", { name: "Open menu" });
  await menu.click();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await menu.click();
  await page.getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Independent AI projects" }).click();
  await expect(page).toHaveURL(/\/#ai-projects$/);
  await expect(page.getByRole("heading", { name: "Independent AI projects" })).toBeInViewport();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
});
