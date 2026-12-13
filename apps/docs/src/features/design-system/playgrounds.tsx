"use client";

import type { Example } from "./examples";
import type { PlaygroundDefinition } from "./playground-model";
import { inputPlaygrounds } from "./playground-inputs";
import { surfacePlaygrounds } from "./playground-surfaces";
import { dataPlaygrounds } from "./playground-data";
import { expansionPlaygrounds } from "./expansion-playgrounds";
import { titleCase } from "./playground-model";
import { advancedPlaygrounds } from "./advanced-playgrounds";
import { catalogPlaygrounds } from "./catalog-playgrounds";
import { foundationPlaygrounds } from "./foundation-playgrounds";

function preset(base: PlaygroundDefinition, values: Record<string, string>): PlaygroundDefinition {
  return { ...base, defaults: { ...base.defaults, ...values } };
}

export const playgrounds: Record<string, PlaygroundDefinition> = {
  ...inputPlaygrounds, ...surfacePlaygrounds, ...dataPlaygrounds, ...advancedPlaygrounds, ...expansionPlaygrounds, ...foundationPlaygrounds, ...catalogPlaygrounds,
  "surface-variants": preset(surfacePlaygrounds.card, { variant: "classic" }),
  "action-variants": preset(inputPlaygrounds.button, { variant: "soft", shape: "pill" }),
  "status-variants": preset(surfacePlaygrounds.badge, { variant: "info", shape: "pill" }),
  "dialog-variants": preset(surfacePlaygrounds.dialog, { variant: "modern", size: "lg" }),
  "line-tabs": preset(surfacePlaygrounds.tabs, { variant: "line" }),
  "chat-primitives": preset(inputPlaygrounds["prompt-input"], { variant: "modern" }),
  "form-field": preset(inputPlaygrounds.input, { state: "invalid" }),
};

const additions = [
  ["alert-dialog","Alert Dialog","Overlays","Ask for confirmation before discarding a draft. Cancel returns focus to the trigger."],
  ["bubble","Bubble","Data display","Group related messages and give replies a distinct background."],
  ["calendar","Calendar","Inputs","Pick a day with arrow keys or the month controls."],
  ["carousel","Carousel","Layout","Swipe between slides or move with the previous and next controls."],
  ["command","Command","Navigation","Filter actions by typing, then press Enter to choose the highlighted command."],
  ["context-menu","Context Menu","Overlays","Right-click, long-press or use the context menu key on the file."],
  ["date-picker","Date Picker","Inputs","Choose a local calendar date in a popover and submit it with a form."],
  ["direction","Direction","Layout","Keep directional controls and their text aligned in both writing directions."],
  ["drawer","Drawer","Overlays","Open a draggable panel from the edge of the viewport."],
  ["empty","Empty","Feedback","Give an empty collection a title, an explanation and a useful action."],
  ["hover-card","Hover Card","Overlays","Preview a link on hover or focus. The link still works on touch devices."],
  ["input-otp","Input OTP","Inputs","Paste a full code or fill the slots one character at a time."],
  ["label","Label","Inputs","Associate a visible name with a focusable field using a unique ID."],
  ["marker","Marker","Data display","Mark time or a change of state between messages."],
  ["menubar","Menubar","Navigation","Use arrow keys to navigate groups of desktop actions."],
  ["message-scroller","Message Scroller","Layout","Keep a transcript scrollable and jump to either end."],
  ["navigation-menu","Navigation Menu","Navigation","Organize destinations in a keyboard-accessible horizontal menu."],
  ["questionnaire","Questionnaire","Inputs","Collect answers over multiple steps with keyboard shortcuts and required choices."],
  ["resizable","Resizable","Layout","Drag the divider or focus it and use the arrow keys to resize panels."],
  ["scroll-area","Scroll Area","Layout","Scroll a long list while keeping the surrounding layout fixed."],
  ["toast","Toast","Feedback","Announce the result of an action without interrupting the current task."],
  ["toggle-group","Toggle Group","Inputs","Choose multiple text styles with roving keyboard focus."],
  ["typography","Typography","Data display","Compose headings, paragraphs, inline code and supporting text."],
  ["chain-of-thought","Chain of Thought","AI Elements","Summarize observable steps from a run and disclose their supporting details."],
  ["chat","Chat","AI Elements","Send a message and try a local echo reply in a scrollable transcript."],
  ["checkpoint","Checkpoint","AI Elements","Offer a restore action at a saved point in the conversation."],
  ["file-tree","File Tree","AI Elements","Expand directories and select files by their full path."],
  ["inline-citation","Inline Citation","AI Elements","Connect a claim to its source with a preview and a link to the original page."],
  ["model-selector","Model Selector","AI Elements","Search available models and choose the effort for a request."],
  ["plan","Plan","AI Elements","Track progress and inspect the details of individual steps."],
  ["queue","Queue","AI Elements","Group work by completion and remove queued items from the list."],
  ["stack-trace","Stack Trace","AI Elements","Inspect an error and select a stack frame to view its location."],
  ["subagent","Subagent","AI Elements","Show the status and findings of a delegated review."],
  ["suggestion","Suggestion","AI Elements","Use a selectable prompt to fill a draft."],
  ["task","Task","AI Elements","Show a single operation with a status and expandable detail."],
  ["test-results","Test Results","AI Elements","Summarize suites and open failing tests to inspect their errors."],
  ["ai-token-usage", "Token Usage", "Analytics", "Stacked area chart for uncached input, cached input, and output."],
  ["ai-latency", "Latency & TTFT", "Analytics", "p50, p95, and first-token latency in seconds."],
  ["ai-errors", "Error Rate", "Analytics", "Rate trend with a fixed percentage domain."],
  ["ai-throughput", "Generation Throughput", "Analytics", "Output tokens per second, independent of total traffic."],
  ["ai-distribution", "Latency Distribution", "Analytics", "Histogram of pre-bucketed request durations."],
  ["ai-retrieval", "RAG Quality", "Analytics", "Compare context precision, recall, and faithfulness."],
  ["ai-agents", "Agent Completion", "Analytics", "Stage counts for a nested cohort of agent runs."],
  ["chart","Chart","Analytics","Switch between line, bar and area charts or inspect the accessible data table."],
  ["collapsible", "Collapsible", "Layout", "Keyboard-operated disclosure with controlled and uncontrolled state."],
  ["native-select", "Native Select", "Inputs", "Browser-native selection with Skyloom field variants."],
  ["input-group", "Input Group", "Inputs", "Compose inputs with prefixes, suffixes, and actions."],
  ["field", "Field", "Inputs", "Responsive labels, descriptions, and field groups."],
  ["item", "Item", "Data display", "Content rows with media and actions."],
  ["toggle", "Toggle", "Inputs", "Pressable controls with accessible selected state."],
  ["combobox", "Combobox", "Inputs", "Searchable choices with keyboard navigation and disabled options."],
  ["aspect-ratio", "Aspect Ratio", "Layout", "Responsive media containers."],
  ["attachment", "Attachment", "Data display", "File metadata, upload states, and removal controls."],
  ["confirmation", "Confirmation", "AI Elements", "Explicit approval, pending, accepted, and denied states."],
  ["sources", "Sources", "AI Elements", "Source lists, cards, and inline citations."],
  ["context-usage", "Context", "AI Elements", "Model context consumption with unknown-limit handling."],
  ["trace", "Trace", "Feedback", "Expandable activity steps with shared status styling."],
  ["ai-tool", "Tool", "AI Elements", "Tool input, output, and error details."],
  ["reasoning", "Reasoning", "AI Elements", "Expandable application-provided activity summaries."],
  ["terminal", "Terminal", "AI Elements", "Scrollable command output rendered as plain text."],
  ["loader", "Loader", "Feedback", "Five motion-aware loading effects."],
  ["multi-step-loader", "Multi Step Loader", "Feedback", "Timed or controlled loading steps in a modal or inline."],
  ["image-generation-loader", "Image Generation Loader", "Feedback", "Canvas scanning effects with semantic theme colors."],
  ["floating-navbar", "Floating Navbar", "Navigation", "Scroll-aware navigation with mobile controls."],
  ["resizable-navbar", "Resizable Navbar", "Navigation", "Navigation that contracts as the page scrolls."],
  ["navbar-menu", "Navbar Menu", "Navigation", "Keyboard-accessible navigation menus."],
  ["sidebar", "Sidebar", "Navigation", "Collapsible workspace navigation and mobile drawer."],
  ["floating-dock", "Floating Dock", "Navigation", "Animated navigation with focus and touch support."],
  ["notch", "Notch", "Navigation", "Grouped quick controls."],
  ["animated-tabs", "Animated Tabs", "Navigation", "Moving indicators and stacked content."],
  ["sticky-banner", "Sticky Banner", "Navigation", "Dismissible announcements."],
  ["icon", "Icon", "Data display", "Compare six icon weights, token sizes and theme colors."],
  ["interactive-card", "Interactive Card", "Data display", "Lift and spotlight surfaces with keyboard and reduced-motion support."],
  ["suggestions", "Suggestions", "Inputs", "Selectable prompt ideas with wrapping and disabled states."],
  ["tool-status", "Tool Status", "Feedback", "Collapsible pending, running, complete, and error details."],
  ["task-plan", "Task Plan", "Feedback", "Step-by-step plans with expandable details and explicit task states."],
  ["shimmer-text", "Shimmer Text", "Feedback", "A restrained, finite text pulse for activity feedback."],
  ["message", "Message", "AI Elements", "Bubble and plain messages for users, assistants, and system notices."],
  ["prompt-input", "Prompt Input", "AI Elements", "Classic and modern composers with sending and stop states."],
  ["button-group", "Button Group", "Layout", "Horizontal and vertical action groups."],
  ["kbd", "Kbd", "Data display", "Single keys and composed keyboard shortcuts."],
] as const;
export const playgroundExamples: Example[] = additions.map(([id, name, category, description]) => {
  const definition = playgrounds[id];
  return { id, name, category, description, imports: "", code: definition.source(definition.defaults), Demo: () => <>{definition.render(definition.defaults)}</>, isNew: true };
});

playgroundExamples.push(...Object.entries(expansionPlaygrounds).map(([id, definition]) => ({ id, name: titleCase(id), category: (["form-panel", "vanish-input", "gooey-input", "file-upload"].includes(id) ? "Inputs" : ["layout-grid", "infinite-card-grid", "bento-grid", "container-cover"].includes(id) ? "Layout" : "Data display") as Example["category"], description: "Theme-aware interactive component with reusable variants.", imports: "", code: definition.source(definition.defaults), Demo: () => <>{definition.render(definition.defaults)}</>, isNew: true })));
