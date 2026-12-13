import { expect, test } from "@playwright/test";

test("catalog is the homepage and legacy routes redirect", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Good interfaces");
  await expect(page.locator("#components .ds-section").first()).toBeAttached();
  const external = await page.locator("a[href], img[src], iframe[src], video[src]").evaluateAll(nodes =>
    nodes.map(node => node.getAttribute("href") ?? node.getAttribute("src")!)
      .filter(url => new URL(url, document.baseURI).origin !== location.origin));
  expect(external).toEqual([]);
  await expect(page.locator("main")).not.toContainText(/\b(?:react|radix|github|microlink|phosphor|lucide|vercel|shadcn|aceternity|recharts|tailwind(?:css)?|base ui|npm)\b/i);
  await page.getByRole("link", { name: "Explore AI analytics" }).press("Enter");
  await expect(page).toHaveURL(/\/analytics$/);
  await page.getByRole("link", { name: "Component library" }).press("Enter");
  await expect(page).toHaveURL(/\/$/);
  await page.goto("/design-system");
  await expect(page).toHaveURL(/\/$/);
  await page.goto("/design-system/analytics");
  await expect(page).toHaveURL(/\/analytics$/);
});
