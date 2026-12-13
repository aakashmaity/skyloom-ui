import { expect, test } from "@playwright/test";
import { reference, sections } from "../../apps/docs/src/features/design-system/reference";

test("preview content stays readable inside its frame in sepia", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("sky-ui-theme", "sepia"));
  const panel = page.locator('#preview > [data-slot="tabs"] > [role="tabpanel"][data-state="active"]');
  for (const [path, selector] of [
    ["components/card", '[data-slot="card"]'],
    ["components/chart", ".sky-chart svg.recharts-surface"],
    ["components/resizable", '[data-slot="resizable-panel-group"]'],
    ["components/separator", '[data-slot="separator"]'],
    ["components/textarea", "textarea"],
    ["ai-elements/chat", "textarea"],
  ]) {
    await page.goto("/docs/" + path);
    const example = panel.locator(selector).first();
    await expect(example, path).toBeVisible();
    const available = await panel.evaluate(node => {
      const style = getComputedStyle(node);
      return node.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    });
    const wide = path === "components/chart" || path === "components/resizable";
    const minimum = wide ? available - 2 : Math.min(available, 320) - 40;
    await expect.poll(() => example.evaluate(node => node.getBoundingClientRect().width), { message: path }).toBeGreaterThanOrEqual(minimum);
    if (path === "components/card") {
      const header = example.locator('[data-slot="card-header"]');
      expect(await header.evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true);
    }
  }
});

test("reference pages expose both catalogs and use the measured default control styles", async ({page}, info) => {
  await page.goto("/docs/components/button");
  const preview = page.locator("#preview").getByRole("tabpanel");
  const button = preview.getByRole("button", {name: "Continue", exact: true});
  await expect(button).toHaveCSS("height", "32px");
  await expect(button).toHaveCSS("font-size", "14px");
  await expect(button).toHaveCSS("line-height", "20px");
  await expect(button).toHaveCSS("font-weight", "500");
  await expect(button).toHaveCSS("border-radius", "10px");
  await expect(button).toHaveCSS("padding-inline-start", "10px");
  await expect(button).toHaveCSS("column-gap", "6px");
  await page.evaluate(() => document.fonts.ready);
  expect(await button.evaluate(el => getComputedStyle(el).fontFamily)).toContain("Geist");
  expect(await page.evaluate(() => Array.from(document.fonts).some(font => font.family.includes("Geist") && font.status === "loaded"))).toBe(true);
  await expect(page.locator("html")).toHaveAttribute("data-palette", "neutral");
  await expect(page.getByRole("heading", {level: 1})).toHaveText("Button");
  const picker = page.locator('select[aria-label="Open documentation"]');
  for (const section of sections) {
    await expect(picker.locator('option[value^="' + section + '/"]')).toHaveCount(reference[section].length);
  }
  if (info.project.name === "laptop") {
    await page.getByRole("link", {name: "AI Elements", exact: true}).click();
    await page.getByRole("navigation", {name:"Component reference"}).getByRole("link",{name:"Plan",exact:true}).click();
    const active = page.locator('aside [aria-current="page"]');
    await expect(active).toHaveText("Plan");
    await expect(active).toHaveCSS("height","30px");
    await expect(active).toHaveCSS("font-size","12.8px");
    await expect(active).toHaveCSS("border-radius","8px");
  } else {
    await picker.selectOption("ai-elements/plan");
  }
  await expect(page.getByRole("heading",{level:1})).toHaveText("Plan");
  const trigger = page.locator("#preview").getByRole("button",{name:/Publish report/});
  await expect(trigger).toHaveAttribute("aria-expanded","true");
  await expect(trigger).toContainText("1 of 2 done");
  await trigger.press("Enter");
  await expect(trigger).toHaveAttribute("aria-expanded","false");
  await trigger.press("Space");
  await expect(trigger).toHaveAttribute("aria-expanded","true");
  await page.evaluate(() => {document.documentElement.dataset.theme = "dark";});
  await expect(trigger.locator('[data-glyph="path"]')).toHaveCSS("width", "16px");
  await page.screenshot({path:".checks/reference-" + info.project.name + ".png", animations: "disabled"});
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
});

test("dialog cancellation, command selection, date selection and toast work in the examples", async ({page}) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  const preview = page.locator("#preview").getByRole("tabpanel");
  await page.goto("/docs/components/alert-dialog");
  const open = preview.getByRole("button",{name:"Discard draft"});
  await open.click();
  const alert = page.getByRole("alertdialog");
  await expect(alert.getByRole("button",{name:"Cancel"})).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(open).toBeFocused();
  await page.goto("/docs/components/command");
  const input = preview.getByRole("combobox");
  await input.fill("invite");
  await input.press("Enter");
  await expect(preview.locator("output")).toHaveText("Invite teammate");
  await page.goto("/docs/components/date-picker");
  const choose = preview.getByRole("button",{name:/Release date/});
  await choose.click();
  await page.getByRole("gridcell").getByRole("button",{name:/15/}).first().click();
  await expect(choose).toContainText("15");
  await page.goto("/docs/components/toast");
  await preview.getByRole("button",{name:"Show notification"}).click();
  await expect(page.getByText("Export update",{exact:true})).toBeVisible();
  const toast = page.locator('[data-sonner-toast][data-front="true"]');
  const dismiss = toast.locator("[data-close-button]");
  await expect(dismiss).toBeVisible();
  const alignment = await toast.evaluate(node => {
    const box = (selector: string) => node.querySelector(selector)!.getBoundingClientRect();
    const close = box("[data-close-button]");
    const glyph = box("[data-close-button] svg");
    const status = box("[data-icon] svg");
    const title = box("[data-title]");
    return {
      gap: title.left - status.right,
      trailing: close.left >= title.right,
      centerX: Math.abs(close.x + close.width / 2 - glyph.x - glyph.width / 2),
      centerY: Math.abs(close.y + close.height / 2 - glyph.y - glyph.height / 2),
      titleOffset: Math.abs(status.y + status.height / 2 - title.y - title.height / 2),
    };
  });
  expect(alignment.gap).toBeGreaterThan(0);
  expect(alignment.trailing).toBe(true);
  expect(alignment.centerX).toBeLessThan(1);
  expect(alignment.centerY).toBeLessThan(1);
  expect(alignment.titleOffset).toBeLessThan(1);
  await dismiss.press("Enter");
  await expect(toast).toHaveCount(0);
  expect(errors).toEqual([]);
});

test("chat example keeps the draft local and appends both sides of a turn", async ({page}) => {
  await page.goto("/docs/ai-elements/chat");
  const preview = page.locator("#preview").getByRole("tabpanel");
  const editor = preview.getByRole("textbox", {name:"Local chat"});
  await editor.fill("Hello world");
  await editor.press("Enter");
  await expect(editor).toHaveValue("");
  await expect(preview.getByText("Echo: Hello world", {exact:true})).toBeVisible();
});
