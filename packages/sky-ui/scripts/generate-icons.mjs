import { mkdir, readFile, writeFile } from "node:fs/promises";

const config = await readFile("src/imageConfig.ts", "utf8");
const names = Array.from(config.matchAll(/from "\.\/generated\/phosphor\/([a-z0-9-]+)"/g), match => match[1]);
if (!names.length) throw new Error("No Phosphor imports found in imageConfig.ts");
const output = "src/generated/phosphor";
await mkdir(output, { recursive: true });

async function pathsFor(name, weight) {
  const file = weight === "regular" ? name : name + "-" + weight;
  const uri = import.meta.resolve(`@phosphor-icons/core/assets/${weight}/${file}.svg`);
  const svg = await readFile(new URL(uri), "utf8");
  const paths = [];
  const remainder = svg.replace(/<path d="([^"]+)"(?: opacity="([\d.]+)")?\/>/g, (_, d, opacity) => {
    paths.push(opacity ? { d, opacity: Number(opacity) } : { d });
    return "";
  });
  if (!paths.length || !/^<svg [^>]*viewBox="0 0 256 256"[^>]*><\/svg>$/.test(remainder.trim())) {
    throw new Error(`Unexpected artwork in ${uri}`);
  }
  return paths;
}

for (const name of names) {
  const weights = {};
  for (const weight of ["thin", "light", "regular", "bold", "fill", "duotone"]) {
    weights[weight] = await pathsFor(name, weight);
  }
  const source = `import { createGlyph } from "../../lib/glyph";\nexport default createGlyph("${name}", ${JSON.stringify(weights, null, 2)});\n`;
  const target = `${output}/${name}.ts`;
  const previous = await readFile(target, "utf8").catch(error => {
    if (error.code !== "ENOENT") throw error;
  });
  if (previous !== source) await writeFile(target, source);
}
