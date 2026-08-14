# Moonlight for LMMS

A complete artwork theme for [LMMS](https://lmms.io/), including the main
stylesheet and every image resource it references.

## Installation

From the repository root on Linux:

```sh
install -d "${XDG_DATA_HOME:-$HOME/.local/share}/lmms/themes"
cp -a lmms "${XDG_DATA_HOME:-$HOME/.local/share}/lmms/themes/moonlight"
```

Open **Edit → Settings → Paths**, set **Themes Directory** to the installed
`moonlight` directory, and restart LMMS.

## Contents

- `style.css` — Qt stylesheet and LMMS-specific color properties.
- `splash.png`, PNG controls and SVG icons — artwork used by the stylesheet and
  application interface.

## Compatibility

Install the directory as a unit; copying only `style.css` leaves referenced
assets unavailable. LMMS documents the theme path under
[Settings](https://docs.lmms.io/user-manual/getting-started/settings).

## Attribution

The color palette is based on
[atomiks' Moonlight theme](https://github.com/atomiks/moonlight-vscode-theme).
Preserve any upstream notices associated with LMMS artwork when redistributing
the port.
