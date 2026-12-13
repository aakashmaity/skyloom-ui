import { readdir, readFile } from "node:fs/promises";
import assert from "node:assert/strict";
import path from "node:path";

const packageRoot = "packages/sky-ui/src";
const roots = [packageRoot, "apps/docs/src"];
const errors = [];
const rules = [
  ["fixed length", /(?:\d*\.)?\d+(?:px|r?em|[rd]?lh|ch|ex|pt|pc|cm|mm|in|[sd]?v[hw]|vmin|vmax|cq[hwib])(?![a-z])/i],
  ["raw color", /#[\da-f]{3,8}\b|\b(?:oklch|oklab|lab|lch|rgb|hsl|hwb)a?\(\s*[-.\d]/i],
  ["palette utility", /\b(?:text|bg|border|stroke|fill|ring|outline|from|via|to|shadow)-(?:white|black|(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d+)\b/],
  ["fixed utility", /(?:^|[\s"'\x60:])-?(?:[pm][xysetblr]?|gap(?:-[xy])?|space-[xy]|size|(?:min-|max-)?[hw]|top|bottom|left|right|inset(?:-[xy])?|translate-[xy]|ring(?:-offset)?|border(?:-[xybtlrse])?|outline(?:-offset)?|underline-offset|leading|duration|delay|z)-(?:px|[1-9]\d*(?:\.\d+)?|0\.\d+)(?![\w./-])/],
  ["fixed opacity", /\bopacity-(?:[1-9]\d?)\b/],
  ["numeric spacing function", /--spacing\(\s*[\d.]/],
  ["fixed color opacity", /\b(?:bg|ring|text|border|stroke|fill)-[a-z-]+\/\d+\b/],
  ["fixed inline style", /\b(?:fontSize|fontWeight|lineHeight|letterSpacing|padding\w*|margin\w*|borderRadius|gap|(?:min|max|border)Width|(?:min|max)Height|width|height|sideOffset|alignOffset)\s*(?:=|:)\s*\{?-?[1-9]\d*(?:\.\d+)?(?=\s*[,;}])/],
];

async function checkDirectory(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const file = path.posix.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (file !== packageRoot + "/generated") await checkDirectory(file);
      continue;
    }
    if (!/\.(?:css|[jt]sx?)$/.test(file)) continue;
    const source = await readFile(file, "utf8");
    if (file === packageRoot + "/tokens.css") {
      assert.doesNotMatch(source, /[\d.]px\b/, "Use rem for fixed lengths in tokens.css");
      continue;
    }
    for (const [index, line] of source.split("\n").entries()) {
      if (file === packageRoot + "/styles.css" && /^\s*--breakpoint-[\w-]+:\s*[\d.]+rem;\s*$/.test(line)) continue;
      const code = line.replace(/\b100(?:d?vh|vw)\b/g, "")
        .replace(/<pattern\b[^>]*\bpatternUnits="userSpaceOnUse"[^>]*>/g, "")
        .replace(/canvas\.width = canvas\.height = 1;/g, "");
      for (const [reason, pattern] of rules) {
        const match = code.match(pattern);
        if (match) errors.push(file + ":" + (index + 1) + " " + reason + " " + match[0].trim());
      }
    }
  }
}

for (const dir of roots) await checkDirectory(dir);
assert.deepEqual(errors, [], errors.join("\n"));
const styles = await readFile(packageRoot + "/styles.css", "utf8");
const breakpoints = [...styles.matchAll(/--breakpoint-(?:tablet|laptop):\s*([\d.]+rem);/g)];
assert.equal(breakpoints.length, 2);
const css = await readFile(".checks/sky-ui.css", "utf8");
for (const required of ["var(--primary)", "var(--sky-control-height)", "var(--sky-space-panel)", "var(--sky-radius-control)", ...breakpoints.map(match => "width >= " + match[1]), "var(--sky-indicator)", "var(--sky-opacity-disabled)", "var(--sky-shadow-lg)", "var(--sky-alpha-50)", ".tablet\\:grid-cols-2", ".laptop\\:grid-cols-3", ".min-h-touch", "prefers-reduced-motion", "--radix-select-content-available-height"]) {
  assert.ok(css.includes(required), `Missing compiled token or responsive rule: ${required}`);
}
console.log("Token rules and compiled responsive utilities passed.");
