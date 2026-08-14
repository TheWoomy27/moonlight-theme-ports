# Moonlight Theme Ports

A collection of application themes based on
[atomiks' Moonlight theme for VS Code](https://github.com/atomiks/moonlight-vscode-theme).
Each port keeps the application's native layout and maps its interface onto the
Moonlight color system.

## Ports

| Application                     | Port                        | Format                                 |
| ------------------------------- | --------------------------- | -------------------------------------- |
| Audacity                        | [audacity](./audacity/)     | Generated `ImageCache.png` theme       |
| Discord through Vesktop/Vencord | [discord](./discord/)       | Vencord CSS theme                      |
| GTK 3, GTK 4 and desktop shells | [gtk](./gtk/)               | Catppuccin-derived GTK theme            |
| Heroic Games Launcher           | [heroic](./heroic/)         | Custom-theme CSS                       |
| kitty                           | [kitty](./kitty/)           | kitty color configuration              |
| LMMS                            | [lmms](./lmms/)             | LMMS stylesheet and artwork            |
| OBS Studio                      | [obs-studio](./obs-studio/) | OBS composable theme variant           |
| Obsidian                        | [obsidian](./obsidian/)     | Obsidian theme CSS                     |
| Qt 5 and Qt 6                   | [qt](./qt/)                 | qt5ct and qt6ct color schemes          |
| Steam                           | [steam](./steam/)           | Millennium theme                       |
| Telegram Desktop                | [telegram](./telegram/)     | Telegram Desktop theme                 |
| Stylus userstyles               | [userstyles](./userstyles/) | Stylus import and individual CSS files |
| Vicinae                         | [vicinae](./vicinae/)       | Vicinae TOML theme                     |

Open a port's README for its installation instructions and implementation
notes. The ports are independent; install only the directories you need.

## Palette

The ports share the following core UI palette. Application-specific semantic
colors may vary where native contrast or state conventions require it.

### Surfaces

| Role                            | Color     |
| ------------------------------- | --------- |
| Deepest background              | `#131421` |
| Inputs, menus and dark controls | `#191a2a` |
| Sidebars and secondary panels   | `#1e2030` |
| Primary background              | `#222436` |
| Elevated and selected surface   | `#2f334d` |

### Text

| Role | Color |
| --- | --- |
| High-emphasis text | `#ffffff` |
| Bright terminal text | `#d5def8` |
| Primary text | `#c8d3f5` |
| Secondary text | `#b4c2f0` |
| Muted text | `#828bb8` |
| Disabled and low-contrast text | `#444a73` |

### Accents and states

| Role | Color |
| --- | --- |
| Primary accent | `#7cafff` |
| Links and sky blue | `#60bdff` |
| Cyan | `#78dbff` |
| Aqua | `#b4f9f8` |
| Purple | `#af9fff` |
| Pink | `#fca7ea` |
| Error and destructive | `#ff5370` |
| Orange | `#ff966c` |
| Warning and yellow | `#ffc777` |
| Success and green | `#7af8ca` |
| Primary button | `#3b63cf` |
| Primary button hover | `#3d6fe0` |

### Extended syntax and validation colors

| Role | Color |
| --- | --- |
| Properties and markup metadata | `#a9b8e8` |
| Comments and punctuation | `#7a88cf` |
| Tags, constants and self parameters | `#ff757f` |
| Language constants and embedded elements | `#ff98a4` |
| JSX components | `#fd8aca` |
| CSS-specific units | `#fc7b7b` |
| Attributes | `#f8b576` |
| Property declarations and added resources | `#c3e88d` |
| Undefined and null values | `#979bb6` |
| Ignored resources | `#777fab` |
| Information background | `#446bbb` |
| Validation warning background | `#ad7c43` |
| Validation error background | `#c53b53` |

### Terminal ANSI colors

| ANSI color | Color     |
| ---------- | --------- |
| Black      | `#000000` |
| Red        | `#ff5370` |
| Green      | `#7af8ca` |
| Yellow     | `#ffc777` |
| Blue       | `#7cafff` |
| Magenta    | `#fca7ea` |
| Cyan       | `#78dbff` |
| White      | `#c8d3f5` |

## Development

Several ports include validation or generation tools. Run each command from
the corresponding port directory.

```sh
# Audacity: regenerate the packaged image cache
python3 build_moonlight_theme.py

# Discord: validate theme metadata, tokens and structure
npm test

# Steam: validate the manifest and CSS patches
node scripts/validate.mjs

# Userstyles: regenerate the converted Stylus export
python3 convert_theme.py
```

## Attribution and licensing

Moonlight was created by
[atomiks](https://github.com/atomiks/moonlight-vscode-theme) and is distributed
under the MIT License. Some ports adapt third-party themes or application
assets and therefore carry additional license or attribution requirements.
Review each port's README and license metadata before redistributing it.
