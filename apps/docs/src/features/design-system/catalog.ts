import { examples, type Category, type Example } from "./examples";
import { playgroundExamples } from "./playgrounds";

const variants: Record<string, string[]> = {
  button: ["action-variants"],
  input: ["form-field"],
  card: ["surface-variants"],
  badge: ["status-variants"],
  dialog: ["dialog-variants"],
  tabs: ["line-tabs"],
  chat: ["chat-primitives"],
  empty: ["empty-state"],
  suggestion: ["suggestions"],
  plan: ["task-plan"],
  chart: ["ai-token-usage", "ai-latency", "ai-errors", "ai-throughput", "ai-distribution", "ai-retrieval", "ai-agents"],
  "floating-navbar": ["resizable-navbar"],
  "typewriter-effect": ["encrypted-text", "text-generate-effect", "text-flipping-board"],
  "flip-words": ["layout-text-flip", "container-text-flip"],
};

const titles: Record<string, string> = {
  "floating-navbar": "Navbar",
  "typewriter-effect": "Reveal Text",
  "flip-words": "Cycling Words",
};

const labels: Record<string, string> = {
  "flip-words": "Flip words",
  "layout-text-flip": "Layout",
  "container-text-flip": "Container",
  "typewriter-effect": "Typewriter",
  "encrypted-text": "Encrypted",
  "text-generate-effect": "Word by word",
  "text-flipping-board": "Flipping board",
  "action-variants": "Buttons with fields",
  "surface-variants": "Compare surfaces",
  "status-variants": "Status with alerts",
  "dialog-variants": "Classic and modern",
  "chat-primitives": "Messages with composer",
  "task-plan": "Checklist",
  "suggestions": "Group",
  "empty-state": "With reset action",
  "form-field": "Validation error",
  "line-tabs": "Underline",
};

export type CatalogItem = {
  id: string;
  name: string;
  category: Category;
  options: Example[];
};

const entries = [...playgroundExamples, ...examples];
const byId = new Map(entries.map(example => [example.id, example]));
const nested = new Set(Object.values(variants).flat());

export const catalog: CatalogItem[] = entries.filter(item => !nested.has(item.id)).map(item => ({
  id: item.id,
  name: titles[item.id] ?? item.name,
  category: item.category,
  options: [item, ...(variants[item.id] ?? []).map(id => {
    const option = byId.get(id);
    if (!option) throw new Error(`Unknown example ${id} in ${item.id}`);
    return option;
  })],
}));

export function optionLabel(item: CatalogItem, option: Example) {
  if (option.id === item.id && !titles[item.id]) return "Default";
  return labels[option.id] ?? option.name;
}

export function findExample(item: CatalogItem, query: string) {
  const term = query.trim().toLowerCase();
  const [first] = item.options;
  if (!term) return first;
  const exact = item.options.find(option => option.name.toLowerCase() === term || option.id === term);
  if (exact) return exact;
  if (item.name.toLowerCase().includes(term)) return first;
  return item.options.find(option =>
    [option.name, option.id, option.description, option.imports, optionLabel(item, option)]
      .some(value => value.toLowerCase().includes(term)));
}

export function exampleSource(option: Example) {
  if (!option.imports) return option.code;
  const hooks = option.code.includes("useState") ? 'import { useState } from "react";\n' : "";
  return `${hooks}import { ${option.imports} } from "skyloom-ui";\n\n${option.code}`;
}
