import { mkdir, readFile, writeFile } from "node:fs/promises";

const source = new URL("../src/", import.meta.url);
const tokens = await readFile(new URL("tokens.css", source), "utf8");
const styles = await readFile(new URL("styles.css", source), "utf8");

function value(css, name) {
  const match = css.match(new RegExp("--" + name + ":\\s*([^;]+);"));
  if (!match) throw new Error("Missing token " + name);
  return match[1].trim();
}

const breakpoints = {
  tablet: value(styles, "breakpoint-tablet"),
  laptop: value(styles, "breakpoint-laptop"),
};

const defaults = {};
for (const name of [
  "space-popover", "space-combobox", "space-menubar", "gallery-tile", "loader-cell", "loader-gap",
  "loader-band", "duration-fast", "duration-enter", "duration-loading", "duration-orbit", "duration-step",
  "duration-vanish", "duration-normal", "duration-preview-close", "duration-compare",
  "duration-cycle", "spring-stiffness", "spring-damping", "gallery-damping", "gallery-stiffness", "weight-semibold",
]) {
  const raw = value(tokens, "sky-" + name);
  const match = raw.match(/^(\d*\.?\d+)(rem|ms)?$/);
  if (!match) throw new Error("Expected rem, milliseconds or a number for " + name);
  const key = name.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
  defaults[key] = Number(match[1]) * (match[2] === "rem" ? 16 : 1);
}

await mkdir(new URL("generated/", source), { recursive: true });
await writeFile(new URL("generated/tokens.ts", source), [
  "export const breakpoints = " + JSON.stringify(breakpoints, null, 2) + ";",
  "export const tokenDefaults = " + JSON.stringify(defaults, null, 2) + ";",
  "",
].join("\n"));
