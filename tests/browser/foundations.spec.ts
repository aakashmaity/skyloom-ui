import { expect, test } from "@playwright/test";

test("new controls work with keyboard, themes, density, and narrow layouts", async ({ page }, info) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/");
  await page.getByLabel("Search components").fill("Combobox");
  const card = page.locator("#combobox");
  const trigger = card.getByRole("button", { name: "Model: Select an option" });
  await trigger.click();
  const search = page.getByRole("combobox", { name: "Model", exact: true });
  await expect(search).toBeFocused();
  await search.fill("balanced");
  await page.keyboard.press("Enter");
  await expect(card.getByRole("button", { name: "Model: Balanced model" })).toBeFocused();
  for (const theme of ["light", "dark", "sepia"]) {
    for (const density of ["comfortable", "compact"]) {
      await page.evaluate(({ theme, density }) => { document.documentElement.dataset.theme = theme; document.documentElement.dataset.density = density; }, { theme, density });
      await card.getByRole("button", { name: "Model: Balanced model" }).click();
      await expect(search).toBeVisible();
      const rect = await search.boundingBox();
      expect(rect!.width).toBeGreaterThan(0);
      expect(rect!.x + rect!.width).toBeLessThanOrEqual(page.viewportSize()!.width);
      await page.screenshot({ path: `.checks/foundations-${info.project.name}-${theme}-${density}.png` });
      await page.keyboard.press("Escape");
    }
  }
  await page.getByLabel("Search components").fill("Confirmation");
  await page.locator("#confirmation").getByRole("button", { name: "Approve", exact: true }).click();
  await expect(page.locator("#confirmation").getByRole("status")).toHaveText("Approved");
  await page.getByLabel("Search components").fill("Trace");
  await page.locator("#trace").getByRole("button", { name: /Check component contracts/ }).click();
  await expect(page.locator("#trace").getByText("Validated exports, labels, and theme tokens.")).toBeVisible();
  await page.setViewportSize({ width: 320, height: 800 });
  await expect(page.locator("html")).toHaveJSProperty("scrollWidth", await page.locator("html").evaluate(el => el.clientWidth));
  expect(errors).toEqual([]);
});
