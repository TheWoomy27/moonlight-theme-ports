# Moonlight for Steam

A color-only [Millennium](https://steambrew.app/) theme for Steam's desktop
client, dialogs, friends and chat, notifications, Big Picture, Store and
Community views.

## Installation

Copy the `steam` directory to the applicable Millennium theme location and
rename it `moonlight`:

| Platform | Directory |
| --- | --- |
| Linux, Millennium 3.x | `~/.steam/steam/millennium/themes/moonlight` |
| Linux, Millennium 2.x | `~/.steam/steam/steamui/skins/moonlight` |
| Windows | `<Steam install>\steamui\skins\moonlight` |

Restart Steam, then select **Moonlight** under
**Steam → Millennium → Themes**.

## Contents

- `skin.json` — Millennium metadata and window patch definitions.
- `colors.css` — editable palette exposed by Millennium's theme editor.
- `common.css` — shared controls, dialogs, menus, links and status colors.
- `client-colors.generated.css` — generated client-wide color overrides.
- `libraryroot.custom.css` — desktop client and library colors.
- `friends.custom.css` — friends list and chat colors.
- `notifications.custom.css` — notification colors.
- `bigpicture.custom.css` — Big Picture colors.
- `webkit.css` — Store and Community colors.

## Compatibility

The theme uses stable classes where available, CSS-module fragments as
forward-compatible hooks, and narrowly scoped hash fallbacks verified against
the July 2026 Steam client. Steam updates can still introduce unthemed surfaces
or replace hash-only classes. The theme changes colors only; it does not alter
layout, typography, dimensions, spacing or animation.

## Development

Validate the manifest and CSS patches from the repository root:

```sh
node steam/scripts/validate.mjs
```

After a Steam update, regenerate client color selectors with Bun:

```sh
bun steam/scripts/generate-client-colors.mjs
```

Set `STEAM_UI_CSS` when the installed Steam CSS directory is not at its default
Linux path. To adjust colors without editing files, open
**Steam → Millennium → Themes → Moonlight → Edit**.

## Attribution

The color palette is based on
[atomiks' Moonlight theme](https://github.com/atomiks/moonlight-vscode-theme).
