# Moonlight for OBS Studio

A color-only composable theme variant for
[OBS Studio](https://obsproject.com/). It extends OBS's bundled Yami theme and
overrides its color variables while inheriting native widget rules.

## Installation

Copy `Moonlight.ovt` into the OBS user theme directory:

| Platform | Directory |
| --- | --- |
| Linux | `~/.config/obs-studio/themes/` |
| Linux Flatpak | `~/.var/app/com.obsproject.Studio/config/obs-studio/themes/` |
| macOS | `~/Library/Application Support/obs-studio/themes/` |
| Windows | `%APPDATA%\obs-studio\themes\` |

For a standard Linux installation, run from the repository root:

```sh
install -Dm644 obs-studio/Moonlight.ovt \
  "${XDG_CONFIG_HOME:-$HOME/.config}/obs-studio/themes/Moonlight.ovt"
```

Restart OBS, open **Settings → Appearance**, and select **Moonlight**.

## Contents

- `Moonlight.ovt` — composable theme metadata and Moonlight variable overrides.

## Compatibility

OBS Studio 30.2 or newer is required for `.ovt` theme variants. See OBS's
documentation for
[custom themes](https://github.com/obsproject/obs-studio/wiki/Custom-Themes)
and the
[composable theme system](https://github.com/obsproject/obs-studio/wiki/OBS-Studio-Theme-System).

## Attribution

The color palette is based on
[atomiks' Moonlight theme](https://github.com/atomiks/moonlight-vscode-theme).
