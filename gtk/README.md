# Moonlight for GTK

A Moonlight recolor of
[Catppuccin GTK](https://github.com/catppuccin/gtk). This port retains
Catppuccin's complete widget and desktop-shell styling while replacing its
palette with Moonlight colors.

## Installation

From the repository root on Linux:

```sh
install -d "${XDG_DATA_HOME:-$HOME/.local/share}/themes"
cp -a gtk/catppuccin-moonlight \
  "${XDG_DATA_HOME:-$HOME/.local/share}/themes/"
```

Select **catppuccin-moonlight** in the desktop environment's appearance tool.
On GNOME, the GTK application theme can be selected with:

```sh
gsettings set org.gnome.desktop.interface gtk-theme 'catppuccin-moonlight'
gsettings set org.gnome.desktop.interface color-scheme 'prefer-dark'
```

Restart applications—or log out and back in—after changing the theme.

## Contents

- `catppuccin-moonlight/gtk-3.0` and `gtk-4.0` — application styles and
  bundled assets.
- `catppuccin-moonlight/gnome-shell` and `cinnamon` — shell styles.
- `catppuccin-moonlight/metacity-1` and `xfwm4` — window-manager themes.
- `catppuccin-moonlight/plank` — Plank dock theme.
- `catppuccin-moonlight/index.theme` — desktop theme metadata.

## Compatibility

The published theme covers GTK 3, GTK 4 and the listed desktop components.
libadwaita applications may ignore third-party named GTK themes, and shell
styles can require updates when their desktop environment changes selectors.
The theme does not alter Qt or Electron applications.

## Attribution

This port is derived from
[Catppuccin GTK](https://github.com/catppuccin/gtk) and uses the palette from
[atomiks' Moonlight theme](https://github.com/atomiks/moonlight-vscode-theme).
The GTK adaptation is distributed under the GNU GPL v3; see
[`LICENSE`](./LICENSE).
