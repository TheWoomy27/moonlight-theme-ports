# Moonlight for kitty

A color scheme for the [kitty terminal](https://sw.kovidgoyal.net/kitty/),
covering the terminal, selection, cursor, tab bar and ANSI colors without
changing fonts, spacing or key bindings.

## Installation

From the repository root:

```sh
install -Dm644 kitty/moonlight.conf \
  "${XDG_CONFIG_HOME:-$HOME/.config}/kitty/themes/Moonlight.conf"
```

Run `kitten themes`, select **Moonlight**, and choose how kitty should reload
the theme. For a manual setup, copy `moonlight.conf` into kitty's configuration
directory and add `include moonlight.conf` to `kitty.conf`.

## Contents

- `moonlight.conf` — installable kitty colors and theme metadata.

## Compatibility

The file uses kitty's native configuration format and color roles. It does not
change unrelated terminal settings. See kitty's official
[theme documentation](https://sw.kovidgoyal.net/kitty/kittens/themes/) for
custom theme discovery and reload behavior.

## Attribution

The color palette is based on
[atomiks' Moonlight theme](https://github.com/atomiks/moonlight-vscode-theme).
