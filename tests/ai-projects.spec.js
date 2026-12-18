import { expect, test } from "@playwright/test";

test("AI case studies and the project index stay collapsed until requested", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#projects");
  await page.getByRole("link", { name: "AI engineering projects" }).click();
  await expect(page).toHaveURL(/#ai-projects$/);

  const portfolio = page.getByRole("region", { name: "AI engineering projects" });
  const knowledge = portfolio.locator("summary").filter({
    hasText: "Project knowledge assistant",
  });
  const evalHarness = portfolio.locator("summary").filter({
    hasText: "LLM evaluation harness",
  });
  await expect(portfolio.getByText("How I’ll measure it").first()).toBeHidden();
  await knowledge.focus();
  await page.keyboard.press("Enter");
  await expect(portfolio.getByText(/same 30-question golden set/)).toBeVisible();
  await expect(portfolio.getByRole("link", { name: "Project knowledge assistant on GitHub" }))
    .toHaveAttribute("href", "https://github.com/zsoltkulcsar/fleetops-knowledge-assistant");
  await evalHarness.click();
  await expect(portfolio.getByText(/same 30-question golden set/)).toBeHidden();
  await expect(portfolio.getByText(/two models against two prompt versions/)).toBeVisible();

  const index = portfolio.locator("summary").filter({ hasText: "7 more project briefs" });
  await expect(portfolio.getByRole("listitem")).toHaveCount(0);
  await index.click();
  await expect(portfolio.getByRole("listitem")).toHaveCount(7);
  await expect(portfolio.getByRole("heading", { name: "LLM gateway on YARP" })).toBeVisible();
  await expect(portfolio.getByRole("link", { name: "LLM gateway on YARP on GitHub" }))
    .toHaveAttribute("href", "https://github.com/zsoltkulcsar/llm-gateway-yarp");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});
