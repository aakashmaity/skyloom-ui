import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "@playwright/test";
import { reference, sections } from "../apps/docs/src/features/design-system/reference.ts";

const upstream = process.argv.includes("--upstream");
const origin = upstream ? "https://ui.shadcn.com" : process.env.DOCS_ORIGIN || "http://127.0.0.1:3000";
const browser = await chromium.launch({ channel: "msedge" });
const reports = {};
const paths = sections.flatMap(section => reference[section].map(entry => ({ section, ...entry })));

async function inspect() {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  for (let entry; (entry = paths.shift());) {
    const { name, section, slug } = entry;
    const key = section + "/" + slug;
    const url = new URL(`/docs/${section}/${upstream ? "base/" : ""}${slug}`, origin);
    const report = reports[key] = { name, url: url.href };
    errors.length = 0;
    try {
      await page.setViewportSize({ width: 1440, height: 960 });
      const response = await page.goto(url.href, { waitUntil: "domcontentloaded" });
      report.status = response?.status();
      const selector = upstream ? 'main [data-slot="preview"]' : '#preview > [data-slot="tabs"] > [role="tabpanel"][data-state="active"]';
      if (!upstream) await page.locator(selector).waitFor({ timeout: 8000 });
      await page.evaluate(() => document.fonts.ready);
      const sample = await page.evaluate(({ selector, upstream }) => {
        const main = document.querySelector("main");
        const preview = document.querySelector(selector) ?? (upstream ? main : null);
        const properties = ["fontFamily", "fontSize", "lineHeight", "fontWeight", "color", "backgroundColor",
          "borderRadius", "borderWidth", "height", "padding", "gap", "alignItems", "justifyContent"];
        const slots = {};
        for (const node of preview?.querySelectorAll("[data-slot],input,button,textarea,select") ?? []) {
          const slot = node.dataset.slot ?? node.tagName.toLowerCase();
          if (Object.hasOwn(slots, slot) || !node.getBoundingClientRect().width || node.closest("nav,[data-sidebar]")) continue;
          const style = getComputedStyle(node);
          slots[slot] = Object.fromEntries(properties.map(key => [key, style[key]]));
        }
        return {
          title: main?.querySelector("h1")?.textContent,
          present: Boolean(preview),
          width: document.documentElement.scrollWidth,
          slots,
          glyphs: Array.from(preview?.querySelectorAll("[data-glyph]") ?? [], node => node.dataset.glyph),
          otherSvg: Array.from(preview?.querySelectorAll("svg:not([data-glyph])") ?? [], node => node.getAttribute("class")),
        };
      }, { selector, upstream });
      Object.assign(report, sample);
      if (!upstream) {
        await page.setViewportSize({ width: 390, height: 844 });
        report.mobileOverflow = await page.locator(selector).evaluate(async panel => {
          document.documentElement.dataset.theme = "dark";
          await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
          return [document.documentElement, panel].map(node => node.scrollWidth - node.clientWidth);
        });
      }
    } catch (error) {
      report.error = error.message;
    }
    report.errors = errors.slice();
  }
  await page.close();
}

try {
  await Promise.all([inspect(), inspect()]);
} finally {
  await browser.close();
}
await mkdir(".checks", { recursive: true });
const output = upstream ? ".checks/upstream-audit.json" : ".checks/local-audit.json";
await writeFile(output, JSON.stringify(reports, null, 2));
const issues = Object.entries(reports).filter(([, report]) =>
  report.error || report.status !== 200 || !report.present || report.errors.length ||
  (!upstream && (report.width > 1440 || report.title !== report.name || report.mobileOverflow.some(value => value > 1))));
console.log(`Measured ${Object.keys(reports).length} pages in ${output}. Found ${issues.length} ${issues.length === 1 ? "issue" : "issues"}.`);
for (const [key, report] of issues) console.log(key, report.status, report.title, report.error, report.errors, report.mobileOverflow);
if (issues.length) process.exitCode = 1;
