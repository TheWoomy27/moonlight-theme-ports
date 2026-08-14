# Moonlight for Discord

A self-contained Discord theme for Vesktop and Vencord. It recolors the
interface without changing its layout, importing remote themes or depending on
Discord's generated class names.

## Installation

1. In Vesktop, open **User Settings → Vencord → Themes → Local Themes**.
2. Select **Open Themes Folder**.
3. Copy [`Moonlight.theme.css`](./Moonlight.theme.css) into that folder.
4. Select **Load missing Themes**, then enable **Moonlight**.

## Contents

- `Moonlight.theme.css` — installable Vencord theme and Moonlight variables.
- `package.json` — local validation command.
- `scripts/validate-theme.mjs` — metadata, palette and structure validator.

## Compatibility

Keep Discord's appearance set to a dark theme for the most consistent native
controls. The theme includes current semantic variables and compatibility
aliases for older Vencord plugins. Discord can introduce new tokens without
notice, but the stylesheet avoids generated class names to reduce breakage.

## Development

With Node.js installed, run from the repository root:

```sh
npm --prefix discord test
```

## Attribution

The color palette is based on
[atomiks' Moonlight theme](https://github.com/atomiks/moonlight-vscode-theme).
