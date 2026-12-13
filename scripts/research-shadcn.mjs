import { mkdir, writeFile } from "node:fs/promises";

// Source material stays in the ignored research cache. Never overwrite package files.
const components = "accordion alert alert-dialog aspect-ratio attachment avatar badge breadcrumb bubble button button-group calendar card carousel chart checkbox code-block collapsible combobox command context-menu data-table date-picker dialog direction drawer dropdown-menu empty field hover-card input input-group input-otp item kbd label marker menubar message message-scroller native-select navigation-menu pagination popover progress questionnaire radio-group resizable scroll-area select separator sheet sidebar skeleton slider spinner switch table tabs textarea toast toggle toggle-group tooltip trace typography".split(" ");
const patterns = "chain-of-thought chat checkpoint confirmation context file-tree inline-citation message model-selector plan prompt-input queue reasoning sources stack-trace subagent suggestion task terminal test-results tool".split(" ");
await mkdir(".checks/shadcn", { recursive: true });
const recipes = new Set(["data-table", "date-picker", "toast", "typography"]);
const tasks = [
  ...components.flatMap(name => recipes.has(name)
    ? [{ name, kind: "component", url: `https://ui.shadcn.com/docs/components/base/${name}.md`, extension: "md" }]
    : ["radix", "base"].map(style => ({ name, kind: style === "base" ? "base" : "component", url: `https://ui.shadcn.com/r/styles/${style}-nova/${name}.json`, extension: "json" }))),
  ...patterns.map(name => ({ name, kind: "ai", url: `https://ui.shadcn.com/docs/ai-elements/base/${name}.md`, extension: "md" })),
];
const results = [];
async function worker() {
  while (tasks.length) {
    const task = tasks.shift();
    try {
      const response = await fetch(task.url, { signal: AbortSignal.timeout(30000) });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const content = await response.text();
      const data = task.extension === "json" ? JSON.parse(content) : null;
      await writeFile(`.checks/shadcn/${task.kind}-${task.name}.${task.extension}`, content);
      results.push({ ...task, dependencies: data?.dependencies, registryDependencies: data?.registryDependencies, files: data?.files?.map(file => file.path), status: "fetched" });
    } catch (error) { results.push({ ...task, status: "unavailable", error: String(error.message) }); }
  }
}
await Promise.all(Array.from({ length: 4 }, worker));
await writeFile(".checks/shadcn/manifest.json", JSON.stringify(results, null, 2));
console.log(JSON.stringify({ fetched: results.filter(result => result.status === "fetched").length, unavailable: results.filter(result => result.status !== "fetched").map(({ name, kind, error }) => ({ name, kind, error })) }));
