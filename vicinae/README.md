# Moonlight for Vicinae

A dark theme for [Vicinae](https://vicinae.com/) covering core surfaces, text,
inputs, lists, grids, scrollbars and semantic accents.

## Installation

From the repository root on Linux:

```sh
install -Dm644 vicinae/moonlight.toml \
  "${XDG_DATA_HOME:-$HOME/.local/share}/vicinae/themes/moonlight.toml"
install -Dm644 vicinae/icons/moonlight.png \
  "${XDG_DATA_HOME:-$HOME/.local/share}/vicinae/themes/icons/moonlight.png"
```

Run **Set Theme** in Vicinae and select **Moonlight**. Restart Vicinae if the
new theme does not appear immediately.

## Contents

- `moonlight.toml` — Vicinae theme metadata and colors.
- `icons/moonlight.png` — theme icon referenced by the TOML file.

## Compatibility

The relative icon path requires the image to remain at `icons/moonlight.png`
beneath the same theme directory. See Vicinae's
[theming documentation](https://docs.vicinae.com/theming/getting-started) for
the current schema.

## Attribution

The color palette is based on
[atomiks' Moonlight theme](https://github.com/atomiks/moonlight-vscode-theme).
