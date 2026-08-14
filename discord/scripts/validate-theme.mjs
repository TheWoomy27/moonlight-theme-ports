import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const themeUrl = new URL("../Moonlight.theme.css", import.meta.url);
const css = await readFile(themeUrl, "utf8");

const requiredMetadata = ["@name", "@author", "@version", "@description"];
for (const field of requiredMetadata) {
  assert.match(css, new RegExp(`\\* ${field} \\S`), `Missing ${field} metadata`);
}

const requiredPalette = [
  "#131421", "#191a2a", "#1e2030", "#222436", "#2f334d",
  "#ffffff", "#d5def8", "#c8d3f5", "#b4c2f0", "#828bb8",
  "#444a73", "#7cafff", "#60bdff", "#78dbff", "#b4f9f8",
  "#a9b8e8", "#af9fff", "#7a88cf", "#ff757f", "#ff5370",
  "#fca7ea", "#ff98a4", "#fd8aca", "#fc7b7b", "#ffc777",
  "#ff966c", "#f8b576", "#7af8ca", "#c3e88d", "#979bb6",
  "#777fab", "#3b63cf", "#3d6fe0", "#446bbb", "#ad7c43",
  "#c53b53"
];

for (const color of requiredPalette) {
  assert.ok(css.includes(color), `Missing palette color ${color}`);
}

const requiredTokens = [
  "--background-base-low",
  "--background-base-lower",
  "--background-base-lowest",
  "--background-surface-high",
  "--text-default",
  "--control-primary-background-default",
  "--input-background-default",
  "--badge-notification-background",
  "--icon-status-dnd",
  "--icon-status-idle",
  "--icon-status-online",
  "--mention-foreground",
  "--message-mentioned-background-default",
  "--text-code-keyword",
  "--ansi-bright-white",
  "--background-primary"
];

for (const token of requiredTokens) {
  assert.match(css, new RegExp(`${token}\\s*:`), `Missing ${token}`);
}

for (const token of ["--icon-status-online", "--icon-status-idle", "--icon-status-dnd"]) {
  assert.match(
    css,
    new RegExp(`${token}\\s*:[^;]+!important`),
    `${token} must resist Discord's late-loaded theme rules`
  );
}

for (const literal of ["#45a366", "#ffc04e", "#da3e44", "#9147ff", "#84858d"]) {
  assert.match(
    css,
    new RegExp(`\\[fill=["']${literal}["']\\]`, "i"),
    `Missing literal Discord presence-color fallback for ${literal}`
  );
}

assert.doesNotMatch(css, /@import\s/i, "Theme must remain self-contained");
assert.equal(
  [...css].filter((character) => character === "{").length,
  [...css].filter((character) => character === "}").length,
  "Unbalanced CSS braces"
);

console.log("Moonlight.theme.css passed metadata, palette, token, and structure checks.");
