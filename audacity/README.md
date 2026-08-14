# Moonlight for Audacity

A custom Audacity theme generated from an `ImageCache.png` template and the
Moonlight palette embedded in `build_moonlight_theme.py`.

## Installation

From the repository root on Linux:

```sh
install -Dm644 audacity/Moonlight/ImageCache.png \
  "${XDG_DATA_HOME:-$HOME/.local/share}/audacity/Theme/custom/ImageCache.png"
```

Open **Edit → Preferences → Interface → Theme** and select **Custom**. On other
platforms, copy `Moonlight/ImageCache.png` to Audacity's custom theme directory
and select the same option.

## Contents

- `Moonlight/ImageCache.png` — packaged theme cache for installation.
- `ImageCache.png` and `ImageCache.htm` — source cache and image map.
- `ImageCache-Moonlight.png` — flat copy of the generated cache.
- `build_moonlight_theme.py` — palette mapping and image generator.

## Compatibility

Audacity loads custom themes from a single image cache. Application updates can
change that cache format, so regenerate the theme if controls become missing or
misaligned.

## Development

Install Python and Pillow, then run from the repository root:

```sh
python3 audacity/build_moonlight_theme.py
```

The generator writes both packaged output files.

## Attribution

The color palette is based on
[atomiks' Moonlight theme](https://github.com/atomiks/moonlight-vscode-theme).
