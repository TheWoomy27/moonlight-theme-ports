# Moonlight for Qt

Color schemes for Qt 5 and Qt 6 applications configured through
[qt5ct](https://github.com/qt5ct/qt5ct) and
[qt6ct](https://github.com/trialuser02/qt6ct).

## Installation

From the repository root on Linux:

```sh
install -Dm644 qt/qt5ct/colors/moonlight.conf \
  "${XDG_CONFIG_HOME:-$HOME/.config}/qt5ct/colors/moonlight.conf"
install -Dm644 qt/qt6ct/colors/moonlight.conf \
  "${XDG_CONFIG_HOME:-$HOME/.config}/qt6ct/colors/moonlight.conf"
```

Open `qt5ct` and `qt6ct`, enable a custom palette, select **moonlight**, and
apply the changes.

## Contents

- `qt5ct/colors/moonlight.conf` — Qt 5 color roles.
- `qt6ct/colors/moonlight.conf` — Qt 6 color roles.

## Compatibility

The files are not interchangeable because Qt 5 and Qt 6 expose different
palette roles. The desktop session must use the corresponding qt5ct or qt6ct
platform theme plugin. Widget shape comes from the selected Qt style, and
applications that override their own palette may ignore some values.

## Attribution

The color palette is based on
[atomiks' Moonlight theme](https://github.com/atomiks/moonlight-vscode-theme).
