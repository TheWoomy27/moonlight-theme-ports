import { existsSync, readFileSync, readdirSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const manifestPath = join(projectRoot, "skin.json");
const errors = [];

const read = (path) => readFileSync(path, "utf8");
const manifest = JSON.parse(read(manifestPath));

for (const field of ["name", "author", "description", "RootColors", "Patches"]) {
  if (!manifest[field]) errors.push(`skin.json is missing ${field}`);
}

const referencedCss = new Set([manifest.RootColors, manifest["Steam-WebKit"]]);
for (const patch of manifest.Patches ?? []) {
  if (patch.TargetCss) referencedCss.add(patch.TargetCss);
  try {
    new RegExp(patch.MatchRegexString);
  } catch (error) {
    errors.push(`Invalid patch regex ${patch.MatchRegexString}: ${error.message}`);
  }
}

for (const relativePath of referencedCss) {
  if (!relativePath || !existsSync(join(projectRoot, relativePath))) {
    errors.push(`Referenced CSS file does not exist: ${relativePath}`);
  }
}

const colorSource = read(join(projectRoot, manifest.RootColors));
const withoutComments = colorSource.replace(/\/\*[\s\S]*?\*\//g, "").trim();
if (!/^:root\s*\{[\s\S]*\}$/.test(withoutComments)) {
  errors.push("colors.css must contain exactly one :root block and no outside code");
}
if ((withoutComments.match(/:root\s*\{/g) ?? []).length !== 1) {
  errors.push("colors.css must contain exactly one :root block");
}

const allowedProperties = new Set([
  "accent-color",
  "background-color",
  "background-image",
  "border-color",
  "border-bottom-color",
  "border-block-end-color",
  "border-block-start-color",
  "border-image-source",
  "border-left-color",
  "border-inline-end-color",
  "border-inline-start-color",
  "border-right-color",
  "border-top-color",
  "box-shadow",
  "caret-color",
  "column-rule-color",
  "color",
  "fill",
  "filter",
  "flood-color",
  "outline-color",
  "scrollbar-color",
  "stop-color",
  "stroke",
  "text-shadow",
  "text-decoration-color",
  "text-emphasis-color",
  "-webkit-box-shadow",
  "-webkit-filter",
  "-webkit-text-fill-color",
  "-webkit-text-stroke-color",
  "-webkit-tap-highlight-color",
]);

const cssFiles = readdirSync(projectRoot)
  .filter((name) => name.endsWith(".css"))
  .map((name) => join(projectRoot, name));

for (const file of cssFiles) {
  const source = read(file);
  const uncommented = source.replace(/\/\*[\s\S]*?\*\//g, "");
  let braceDepth = 0;

  for (const character of uncommented) {
    if (character === "{") braceDepth += 1;
    if (character === "}") braceDepth -= 1;
    if (braceDepth < 0) errors.push(`${basename(file)} has an unmatched closing brace`);
  }
  if (braceDepth !== 0) errors.push(`${basename(file)} has unbalanced braces`);

  for (const [index, line] of source.split("\n").entries()) {
    const declaration = line.match(/^\s*(--[\w-]+|[a-z-]+)\s*:[^{}]+;\s*$/i);
    if (!declaration) continue;

    const property = declaration[1];
    if (!property.startsWith("--") && !allowedProperties.has(property)) {
      errors.push(`${basename(file)}:${index + 1} changes non-color property ${property}`);
    }
  }

  for (const match of source.matchAll(/@import\s+url\(["']([^"']+)["']\)/g)) {
    const importedPath = join(dirname(file), match[1]);
    if (!existsSync(importedPath)) {
      errors.push(`${basename(file)} imports missing file ${match[1]}`);
    }
  }
}

const hardCodedColor = /#[\da-f]{3,8}\b|rgba?\(\s*[\d.]+|hsla?\(\s*[\d.]+/i;
for (const file of cssFiles) {
  if (file === join(projectRoot, manifest.RootColors)) continue;
  const uncommented = read(file).replace(/\/\*[\s\S]*?\*\//g, "");
  if (hardCodedColor.test(uncommented)) {
    errors.push(`${basename(file)} contains a hard-coded color outside colors.css`);
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log(
  `Validated ${cssFiles.length} CSS files, ${manifest.Patches.length} window patches, and ${referencedCss.size} manifest references.`,
);
