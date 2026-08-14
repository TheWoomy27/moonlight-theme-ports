import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";

const steamCssDirectory = resolve(
  process.env.STEAM_UI_CSS ?? join(process.env.HOME, ".steam/steam/steamui/css"),
);
const outputPath = resolve(import.meta.dir, "..", "client-colors.generated.css");

if (!existsSync(steamCssDirectory)) {
  throw new Error(`Steam CSS directory not found: ${steamCssDirectory}`);
}

const sourceFiles = readdirSync(steamCssDirectory)
  .filter((name) => name.endsWith(".css") && !name.endsWith(".original.css"))
  .sort((left, right) => {
    if (left === "library.css") return -1;
    if (right === "library.css") return 1;
    return left.localeCompare(right);
  });

const palette = {
  deepest: "var(--moonlight-bg-deepest)",
  dark: "var(--moonlight-bg-dark)",
  secondary: "var(--moonlight-bg-secondary)",
  primary: "var(--moonlight-bg-primary)",
  elevated: "var(--moonlight-bg-elevated)",
  selectionText: "var(--moonlight-fg-selection)",
  brightText: "var(--moonlight-fg-bright)",
  primaryText: "var(--moonlight-fg-primary)",
  mutedText: "var(--moonlight-fg-muted)",
  inactiveText: "var(--moonlight-fg-inactive)",
  lowText: "var(--moonlight-fg-low)",
  action: "var(--moonlight-action)",
  actionHover: "var(--moonlight-action-hover)",
  infoSurface: "var(--moonlight-info-surface)",
  accent: "var(--moonlight-accent)",
  link: "var(--moonlight-link)",
  linkHover: "var(--moonlight-link-hover)",
  success: "var(--moonlight-success)",
  ingame: "var(--moonlight-ingame)",
  warning: "var(--moonlight-warning)",
  warningSurface: "var(--moonlight-warning-surface)",
  orange: "var(--moonlight-orange)",
  error: "var(--moonlight-error)",
  errorSurface: "var(--moonlight-error-surface)",
  errorHover: "var(--moonlight-error-hover)",
  purple: "var(--moonlight-purple)",
  pink: "var(--moonlight-pink)",
  border: "var(--moonlight-border)",
  overlay: "var(--moonlight-overlay)",
};

const namedColors = new Map([
  ["black", [0, 0, 0, 1]],
  ["white", [255, 255, 255, 1]],
  ["red", [255, 0, 0, 1]],
  ["green", [0, 128, 0, 1]],
  ["blue", [0, 0, 255, 1]],
  ["yellow", [255, 255, 0, 1]],
  ["orange", [255, 165, 0, 1]],
  ["purple", [128, 0, 128, 1]],
  ["magenta", [255, 0, 255, 1]],
  ["fuchsia", [255, 0, 255, 1]],
  ["cyan", [0, 255, 255, 1]],
  ["aqua", [0, 255, 255, 1]],
  ["gray", [128, 128, 128, 1]],
  ["grey", [128, 128, 128, 1]],
  ["silver", [192, 192, 192, 1]],
]);

const colorPattern = /#[\da-f]{3,8}\b|rgba?\([^)]*\)|hsla?\([^)]*\)|(?<![-\w])(?:black|white|red|green|blue|yellow|orange|purple|magenta|fuchsia|cyan|aqua|gray|grey|silver)(?![-\w])/gi;

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function parseChannel(value) {
  return value.endsWith("%")
    ? clamp((Number.parseFloat(value) / 100) * 255, 0, 255)
    : clamp(Number.parseFloat(value), 0, 255);
}

function parseAlpha(value = "1") {
  return value.endsWith("%")
    ? clamp(Number.parseFloat(value) / 100, 0, 1)
    : clamp(Number.parseFloat(value), 0, 1);
}

function hslToRgb(hue, saturation, lightness) {
  const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation;
  const sector = (((hue % 360) + 360) % 360) / 60;
  const x = chroma * (1 - Math.abs((sector % 2) - 1));
  const [red, green, blue] =
    sector < 1 ? [chroma, x, 0]
      : sector < 2 ? [x, chroma, 0]
        : sector < 3 ? [0, chroma, x]
          : sector < 4 ? [0, x, chroma]
            : sector < 5 ? [x, 0, chroma]
              : [chroma, 0, x];
  const match = lightness - chroma / 2;
  return [(red + match) * 255, (green + match) * 255, (blue + match) * 255];
}

function parseColor(token) {
  const normalized = token.trim().toLowerCase();
  if (namedColors.has(normalized)) return namedColors.get(normalized);

  if (normalized.startsWith("#")) {
    let hex = normalized.slice(1);
    if (hex.length === 3 || hex.length === 4) hex = [...hex].map((character) => character.repeat(2)).join("");
    if (hex.length !== 6 && hex.length !== 8) return null;
    return [
      Number.parseInt(hex.slice(0, 2), 16),
      Number.parseInt(hex.slice(2, 4), 16),
      Number.parseInt(hex.slice(4, 6), 16),
      hex.length === 8 ? Number.parseInt(hex.slice(6, 8), 16) / 255 : 1,
    ];
  }

  const functionMatch = normalized.match(/^(rgba?|hsla?)\((.*)\)$/);
  if (!functionMatch || functionMatch[2].includes("var(")) return null;
  const parts = functionMatch[2].replace(/\s*\/\s*/, ",").split(/[\s,]+/).filter(Boolean);

  if (functionMatch[1].startsWith("rgb") && parts.length >= 3) {
    return [parseChannel(parts[0]), parseChannel(parts[1]), parseChannel(parts[2]), parseAlpha(parts[3])];
  }

  if (functionMatch[1].startsWith("hsl") && parts.length >= 3) {
    const hue = Number.parseFloat(parts[0]);
    const saturation = clamp(Number.parseFloat(parts[1]) / 100, 0, 1);
    const lightness = clamp(Number.parseFloat(parts[2]) / 100, 0, 1);
    return [...hslToRgb(hue, saturation, lightness), parseAlpha(parts[3])];
  }

  return null;
}

function rgbToHsl(red, green, blue) {
  const channels = [red / 255, green / 255, blue / 255];
  const maximum = Math.max(...channels);
  const minimum = Math.min(...channels);
  const lightness = (maximum + minimum) / 2;
  const delta = maximum - minimum;
  if (delta === 0) return [0, 0, lightness];
  const saturation = delta / (1 - Math.abs(2 * lightness - 1));
  let hue;
  if (maximum === channels[0]) hue = 60 * (((channels[1] - channels[2]) / delta) % 6);
  else if (maximum === channels[1]) hue = 60 * ((channels[2] - channels[0]) / delta + 2);
  else hue = 60 * ((channels[0] - channels[1]) / delta + 4);
  return [hue < 0 ? hue + 360 : hue, saturation, lightness];
}

function withAlpha(value, alpha) {
  if (alpha >= 0.995) return value;
  const percentage = Math.round(alpha * 1000) / 10;
  return `color-mix(in srgb, ${value} ${percentage}%, transparent)`;
}

function semanticPalette(context, property, red, green, blue) {
  const [hue, saturation, lightness] = rgbToHsl(red, green, blue);
  const chroma = (Math.max(red, green, blue) - Math.min(red, green, blue)) / 255;
  const isChromatic = saturation >= 0.18 && chroma >= 0.22;
  const isBackground = /background|\bbg\b|shade|surface|panel|canvas|window/.test(property);
  const isBorder = /border|outline|shadow|separator|divider/.test(property);
  const isText = /(?:^|-)color$|text|foreground|\bfg\b|fill|stroke|caret/.test(property) && !isBackground && !isBorder;

  if (isText && /offline|disabled|inactive|muted|secondarytext|subtitle/.test(context) && !isChromatic) {
    return palette.inactiveText;
  }

  if (isChromatic) {
    if (hue < 15 || hue >= 345) return isBackground ? palette.errorSurface : /hover|focus/.test(context) ? palette.errorHover : palette.error;
    if (hue < 45) return isBackground ? palette.warningSurface : palette.orange;
    if (hue < 75) return isBackground ? palette.warningSurface : palette.warning;
    if (hue < 165) return /play|game|success|green/.test(context) ? palette.ingame : palette.success;
    if (hue < 195) return palette.linkHover;
    if (hue < 255) return /hover|focus/.test(context) ? palette.linkHover : isBackground ? /button|badge|progress|selected|active/.test(context) ? palette.action : palette.infoSurface : palette.link;
    if (hue < 290) return palette.purple;
    if (hue < 345) return palette.pink;
  }

  if (isBorder) return lightness < 0.18 ? palette.dark : palette.border;

  if (isBackground) {
    if (/overlay|scrim|backdrop|dimmer/.test(context)) return palette.overlay;
    if (/selected|active|hover|focus|highlight|pressed|checked/.test(context)) return palette.elevated;
    if (lightness <= 0.085) return palette.deepest;
    if (lightness <= 0.135) return palette.dark;
    if (lightness <= 0.185) return palette.secondary;
    if (lightness <= 0.245) return palette.primary;
    return palette.elevated;
  }

  if (isText) {
    if (/selected|active|hover|focus|highlight|title|header/.test(context) && lightness > 0.5) return palette.brightText;
    if (lightness < 0.17) return palette.deepest;
    if (lightness < 0.4) return palette.lowText;
    if (lightness < 0.62) return palette.inactiveText;
    if (lightness < 0.78) return palette.mutedText;
    if (lightness < 0.94) return palette.primaryText;
    return palette.selectionText;
  }

  return lightness < 0.2 ? palette.dark : lightness < 0.65 ? palette.inactiveText : palette.primaryText;
}

function extractColorTokens(value) {
  return [...value.matchAll(colorPattern)].map((match) => match[0]);
}

function extractFunctions(value, startPattern) {
  const functions = [];
  for (const match of value.matchAll(startPattern)) {
    let depth = 1;
    let quote = null;
    let index = match.index + match[0].length;
    for (; index < value.length && depth > 0; index += 1) {
      const character = value[index];
      if (quote) {
        if (character === "\\") index += 1;
        else if (character === quote) quote = null;
      } else if (character === '"' || character === "'") quote = character;
      else if (character === "(") depth += 1;
      else if (character === ")") depth -= 1;
    }
    if (depth === 0) functions.push(value.slice(match.index, index));
  }
  return functions;
}

function extractGradientFunctions(value) {
  return extractFunctions(value, /(?:repeating-)?(?:linear|radial|conic)-gradient\s*\(/gi);
}

function extractUrlFunctions(value) {
  return extractFunctions(value, /url\s*\(/gi);
}

function mapColors(value, selector, property) {
  if (/url\s*\(/i.test(value)) return null;
  let replacements = 0;
  const context = `${selector} ${property}`.toLowerCase();
  const mapped = value.replace(colorPattern, (token) => {
    const parsed = parseColor(token);
    if (!parsed) return token;
    replacements += 1;
    const [red, green, blue, alpha] = parsed;
    if (alpha <= 0.005) return "transparent";
    return withAlpha(semanticPalette(context, property.toLowerCase(), red, green, blue), alpha);
  });
  return replacements ? mapped : null;
}

function splitDeclarations(body) {
  const declarations = [];
  let start = 0;
  let quote = null;
  let parentheses = 0;
  for (let index = 0; index <= body.length; index += 1) {
    const character = body[index];
    if (quote) {
      if (character === "\\") index += 1;
      else if (character === quote) quote = null;
      continue;
    }
    if (character === '"' || character === "'") quote = character;
    else if (character === "(") parentheses += 1;
    else if (character === ")") parentheses -= 1;
    else if ((character === ";" && parentheses === 0) || index === body.length) {
      const declaration = body.slice(start, index).trim();
      start = index + 1;
      if (!declaration) continue;
      const colon = declaration.indexOf(":");
      if (colon > 0) declarations.push([declaration.slice(0, colon).trim(), declaration.slice(colon + 1).trim()]);
    }
  }
  return declarations;
}

function outputDeclarations(property, value, selector) {
  const normalized = property.toLowerCase();
  if (normalized.startsWith("--")) {
    const mappedValue = mapColors(value, selector, property);
    return mappedValue ? [[property, mappedValue]] : [];
  }
  if ([
    "color", "background-color", "background-image", "border-color", "border-top-color",
    "border-right-color", "border-bottom-color", "border-left-color", "outline-color",
    "border-block-start-color", "border-block-end-color", "border-inline-start-color", "border-inline-end-color",
    "caret-color", "accent-color", "fill", "stroke", "stop-color", "flood-color",
    "text-decoration-color", "-webkit-text-fill-color", "-webkit-text-stroke-color",
    "text-emphasis-color", "-webkit-tap-highlight-color",
    "box-shadow", "-webkit-box-shadow", "text-shadow", "scrollbar-color", "border-image-source",
  ].includes(normalized)) {
    const mappedValue = mapColors(value, selector, property);
    return mappedValue ? [[property, mappedValue]] : [];
  }
  if (normalized === "background") {
    const declarations = [];
    const gradients = extractGradientFunctions(value);
    if (gradients.length) {
      const mappedGradients = mapColors(gradients.join(", "), selector, "background-image");
      if (mappedGradients) declarations.push(["background-image", mappedGradients]);
    }
    let outsideGradients = value;
    for (const gradient of gradients) outsideGradients = outsideGradients.replace(gradient, " ");
    for (const url of extractUrlFunctions(value)) outsideGradients = outsideGradients.replace(url, " ");
    const topLevelColors = extractColorTokens(outsideGradients);
    const backgroundColor = topLevelColors.at(-1);
    if (backgroundColor) {
      const mappedColor = mapColors(backgroundColor, selector, "background-color");
      if (mappedColor) declarations.push(["background-color", mappedColor]);
    } else if (!gradients.length) {
      const colorTokens = extractColorTokens(value);
      if (colorTokens.length === 1 && value.trim().replace(colorPattern, "").trim() === "") {
        const mappedColor = mapColors(colorTokens[0], selector, "background-color");
        if (mappedColor) declarations.push(["background-color", mappedColor]);
      }
    }
    return declarations;
  }
  if (normalized === "border-image") {
    const gradients = extractGradientFunctions(value);
    const mappedGradients = gradients.length
      ? mapColors(gradients.join(", "), selector, "border-image-source")
      : null;
    return mappedGradients ? [["border-image-source", mappedGradients]] : [];
  }
  const directionalBorder = /^border-(top|right|bottom|left|inline-start|inline-end|block-start|block-end)$/.test(normalized);
  if (normalized === "border" || directionalBorder || normalized === "outline" || normalized === "text-decoration" || normalized === "column-rule") {
    const targetProperty = normalized === "border"
      ? "border-color"
      : directionalBorder
        ? `${normalized}-color`
        : normalized === "column-rule"
          ? "column-rule-color"
          : `${normalized}-color`;
    const mappedColors = extractColorTokens(value)
      .map((token) => mapColors(token, selector, targetProperty))
      .filter(Boolean);
    return mappedColors.length ? [[targetProperty, mappedColors.join(" ")]] : [];
  }
  if ((normalized === "filter" || normalized === "-webkit-filter") && /drop-shadow\s*\(/i.test(value)) {
    const mappedValue = mapColors(value, selector, property);
    return mappedValue ? [[property, mappedValue]] : [];
  }
  return [];
}

function extractRules(source, sourceName) {
  const rules = [];
  const stack = [];
  let boundary = 0;
  let quote = null;
  let comment = false;

  for (let index = 0; index < source.length; index += 1) {
    const character = source[index];
    const next = source[index + 1];
    if (comment) {
      if (character === "*" && next === "/") {
        comment = false;
        index += 1;
      }
      continue;
    }
    if (quote) {
      if (character === "\\") index += 1;
      else if (character === quote) quote = null;
      continue;
    }
    if (character === "/" && next === "*") {
      comment = true;
      index += 1;
      continue;
    }
    if (character === '"' || character === "'") {
      quote = character;
      continue;
    }
    if (character === "{") {
      const prelude = source.slice(boundary, index).trim();
      if (stack.length) stack.at(-1).hasChildren = true;
      stack.push({ prelude, bodyStart: index + 1, hasChildren: false });
      boundary = index + 1;
      continue;
    }
    if (character !== "}") continue;
    const block = stack.pop();
    const insideKeyframes = stack.some((entry) => /^@(?:-webkit-)?keyframes\b/i.test(entry.prelude));
    if (block && !block.hasChildren && block.prelude && !block.prelude.startsWith("@") && !insideKeyframes) {
      const declarations = [];
      let containsImportant = false;
      for (const [property, originalValue] of splitDeclarations(source.slice(block.bodyStart, index))) {
        const important = /\s*!important\s*$/i.test(originalValue);
        const value = originalValue.replace(/\s*!important\s*$/i, "");
        const mappedDeclarations = outputDeclarations(property, value, block.prelude);
        if (!mappedDeclarations.length) continue;
        containsImportant ||= important;
        for (const [targetProperty, mappedValue] of mappedDeclarations) {
          declarations.push(`${targetProperty}: ${mappedValue} !important;`);
        }
      }
      if (declarations.length) {
        rules.push({
          ancestors: stack.map((entry) => entry.prelude).filter((prelude) => prelude.startsWith("@")),
          declarations,
          important: containsImportant,
          selector: block.prelude,
          sourceName,
        });
      }
    }
    boundary = index + 1;
  }
  return rules;
}

function indent(text, spaces) {
  const padding = " ".repeat(spaces);
  return text.split("\n").map((line) => `${padding}${line}`).join("\n");
}

function renderRule(rule) {
  const selector = rule.important ? rule.selector : `:where(${rule.selector})`;
  let rendered = `${selector} {\n${indent(rule.declarations.join("\n"), 2)}\n}`;
  for (const ancestor of [...rule.ancestors].reverse()) rendered = `${ancestor} {\n${indent(rendered, 2)}\n}`;
  return rendered;
}

const allRules = [];
for (const sourceFile of sourceFiles) {
  allRules.push(...extractRules(readFileSync(join(steamCssDirectory, sourceFile), "utf8"), sourceFile));
}

const output = `/*
 * Generated from the installed Steam client's CSS by scripts/generate-client-colors.mjs.
 * Every emitted declaration is color-bearing; layout declarations are deliberately discarded.
 * Run the generator again after a Steam client update to refresh hash-only selectors.
 */

${allRules.map(renderRule).join("\n\n")}\n`;

writeFileSync(outputPath, output);
console.log(`Generated ${basename(outputPath)} from ${sourceFiles.length} Steam stylesheets (${allRules.length} color rules).`);
