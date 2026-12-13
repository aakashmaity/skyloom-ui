import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["tiny", "label", "body", "title", "caption", "reference", "small", "reference-heading"],
      radius: ["control", "surface", "modal", "capsule"],
      font: ["body", "heading"],
      shadow: ["raised", "floating"],
      spacing: ["chip", "addon-button", "addon-key", "question-progress", "question-offset", "line", "drawer", "file", "switch", "unit", "badge", "field-xs", "row", "tile", "toolbar", "menu-small", "menu-short", "menu-medium", "menu", "menu-wide", "menu-lg", "menu-xl", "floating", "fine", "tight", "action", "glyph-sm", "reference-link", "reference", "reference-sidebar", "indicator", "inline", "micro", "control", "stack", "panel", "page", "page-wide", "hairline", "touch", "icon", "choice", "field", "field-sm", "field-lg", "textarea", "dialog", "dialog-sm", "dialog-lg", "sheet", "tooltip", "container", "sidebar", "header", "preview", "preview-wide", "track", "chart"],
    },
  },
});

export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }
