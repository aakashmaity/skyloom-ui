import { describe, expect, it } from "vitest";
import * as components from "skyloom-ui";
import * as ai from "skyloom-ui/ai-elements";
import * as glyphs from "skyloom-ui/imageConfig";
import { examples } from "../apps/docs/src/features/design-system/examples";
import { playgroundExamples, playgrounds } from "../apps/docs/src/features/design-system/playgrounds";
import { reference, sections } from "../apps/docs/src/features/design-system/reference";
import { usageSnippet } from "../apps/docs/src/features/design-system/playground-model";
import { catalog, exampleSource, findExample } from "../apps/docs/src/features/design-system/catalog";

describe("published component reference", () => {
  it("places every example in exactly one catalog card and keeps every reference reachable", () => {
    const original = [...examples, ...playgroundExamples];
    const grouped = catalog.flatMap(item => item.options);
    expect(grouped.map(item => item.id).sort()).toEqual(original.map(item => item.id).sort());
    expect(new Set(catalog.map(item => item.id)).size).toBe(catalog.length);
    expect(Object.keys(playgrounds).sort()).toEqual(original.map(item => item.id).sort());
    for (const entry of Object.values(reference).flat()) {
      expect(catalog.some(item => item.id === entry.id), entry.id).toBe(true);
    }
    for (const item of catalog) {
      expect(item.options[0].id).toBe(item.id);
      for (const option of item.options) {
        expect(findExample(item, option.name)?.id).toBe(option.id);
        const demo = playgrounds[option.id];
        for (const control of demo.controls) {
          expect(control.options, option.id).toContain(demo.defaults[control.key]);
        }
      }
    }
  });

  it("uses the selected chart data and style in the preview and exported code", () => {
    const charts = catalog.find(item => item.id === "chart")!;
    expect(charts.options).toHaveLength(8);
    const latency = findExample(charts, "Latency & TTFT")!;
    expect(exampleSource(latency)).toContain('unit="seconds"');
    expect(exampleSource(latency)).toContain('"p95"');
    const tokens = findExample(charts, "Token Usage")!;
    expect(playgrounds[tokens.id].defaults).toMatchObject({ kind: "area", stacking: "stacked" });
    expect(exampleSource(tokens)).toContain('stacked={true}');
    expect(playgrounds["line-tabs"].defaults.variant).toBe("line");
    expect(playgrounds["form-field"].defaults.state).toBe("invalid");
  });

  it("keeps catalog text and generated examples focused on Skyloom", () => {
    const external = /https?:\/\/|\b(?:react|radix|github|microlink|phosphor|lucide|vercel|shadcn|aceternity|recharts|tailwind(?:css)?|base ui|npm)\b/i;
    for (const entry of Object.values(reference).flat()) {
      expect(entry.note, entry.name).not.toMatch(external);
    }
    for (const card of [...examples, ...playgroundExamples]) {
      const demo = playgrounds[card.id];
      expect([card.name, card.description, usageSnippet(card.code)].join(" "), card.id).not.toMatch(external);
      for (const { key, label, options } of demo.controls) {
        expect([label, ...options].join(" "), card.id).not.toMatch(external);
        for (const value of options) {
          const source = demo.source({ ...demo.defaults, [key]: value });
          expect(usageSnippet(source), card.id).not.toMatch(external);
        }
      }
    }
  });

  it("shows the full Phosphor collection and emits named imports for the selected glyph", () => {
    const icon = playgrounds.icon;
    const names = icon.controls.find(control => control.key === "name")!.options;
    expect([...names].sort()).toEqual(Object.keys(glyphs).filter(name => name !== "CARET_DOWN").sort());
    for (const name of names) {
      const code = icon.source({ ...icon.defaults, name, variant: "duotone" });
      expect(code).toContain(`import { ${name} } from "skyloom-ui/imageConfig";`);
      expect(code).toContain(`<${name} variant="duotone"`);
    }
  });

  it("keeps every page connected to an exported API and a runnable preview", () => {
    const cards = [...examples, ...playgroundExamples];
    expect(reference.components).toHaveLength(66);
    expect(reference["ai-elements"]).toHaveLength(21);
    for (const section of sections) {
      const entries = reference[section];
      expect(new Set(entries.map(entry => entry.slug)).size).toBe(entries.length);
      for (const entry of entries) {
        const symbol = ({ "Chain of Thought": "ChainOfThought", Direction: "DirectionProvider", Resizable: "ResizablePanelGroup", Chart: "ChartContainer", Toast: "Toaster" } as Record<string,string>)[entry.name] ?? entry.name.replaceAll(" ", "");
        expect(components,entry.name).toHaveProperty(symbol);
        if (section === "ai-elements") expect(ai,entry.name).toHaveProperty(symbol);
        expect(cards.filter(card => card.id === entry.id),entry.name).toHaveLength(1);
        expect(playgrounds[entry.id].source(playgrounds[entry.id].defaults)).toContain("skyloom-ui");
      }
    }
  });
  it("keeps text colors, font sizes and alignment tokens independent", () => {
    expect(components.cn("text-label text-muted-foreground", "px-inline", "px-action")).toBe("text-label text-muted-foreground px-action");
    expect(components.cn("text-label text-caption text-primary text-foreground")).toBe("text-caption text-foreground");
  });
});
