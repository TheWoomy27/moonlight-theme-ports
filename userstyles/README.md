# Moonlight for Stylus

Moonlight conversions and custom website CSS for the
[Stylus browser extension](https://github.com/openstyles/stylus).

## Installation

Create a backup from Stylus's management page, select **Import**, and choose
`moonlight_import.json`. Stylus will report which styles were added or
replaced.

For a file under `custom/`, import it directly when it has a UserCSS metadata
block. For plain CSS, create a new Stylus style, paste the contents, and set the
matching site URL manually.

## Contents

- `moonlight_import.json` — converted Stylus bundle for installation.
- `import.json` — source Catppuccin Stylus export.
- `convert_theme.py` — Moonlight palette injection and conversion script.
- `custom/` — standalone and work-in-progress site styles.
- `catppuccin_colors.css` — conversion reference, not an installable style.

## Compatibility

Converted styles retain their upstream metadata, dependencies and update URLs.
An automatic upstream update can replace the injected Moonlight palette;
disable updates for a converted style when the local conversion must remain
unchanged. Individual websites can also invalidate selectors without notice.

## Development

Regenerate the converted bundle from the repository root:

```sh
cd userstyles
python3 convert_theme.py
```

The script reads `import.json` and writes `moonlight_import.json`.

## Attribution

The converted bundle is derived from
[Catppuccin Userstyles](https://github.com/catppuccin/userstyles) and uses the
palette from
[atomiks' Moonlight theme](https://github.com/atomiks/moonlight-vscode-theme).
Each style may carry its own author, source and license in its metadata; retain
those notices when redistributing it.
