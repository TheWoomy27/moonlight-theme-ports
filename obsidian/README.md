# Moonlight for Obsidian

A compact dark theme for [Obsidian](https://obsidian.md/) that maps Obsidian's
semantic interface variables onto the Moonlight palette.

## Installation

Copy the stylesheet to this path inside the target vault:

```text
<vault>/.obsidian/themes/Moonlight/theme.css
```

On Linux or macOS, run from the repository root after replacing the vault path:

```sh
vault="/path/to/your/vault"
install -Dm644 obsidian/theme.css \
  "$vault/.obsidian/themes/Moonlight/theme.css"
```

Open **Settings → Appearance**, reload the theme list if needed, and select
**Moonlight**.

## Contents

- `theme.css` — the core Obsidian theme for manual installation.

## Compatibility

The stylesheet changes colors only; it does not alter typography, spacing,
component geometry or editor behavior. Gallery publication and versioned
releases require additional metadata that is maintained outside this monorepo
copy.

## Attribution

The color palette is based on
[atomiks' Moonlight theme](https://github.com/atomiks/moonlight-vscode-theme).
