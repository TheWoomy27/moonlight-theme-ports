#!/usr/bin/env python3
from __future__ import annotations

import re
import shutil
from collections import Counter
from pathlib import Path

from PIL import Image


ROOT = Path(__file__).resolve().parent
SOURCE_IMAGE = ROOT / "ImageCache.png"
SOURCE_MAP = ROOT / "ImageCache.htm"
OUT_DIR = ROOT / "Moonlight"
OUT_IMAGE = OUT_DIR / "ImageCache.png"
OUT_MAP = OUT_DIR / "ImageCache.htm"
OUT_FLAT_IMAGE = ROOT / "ImageCache-Moonlight.png"


P = {
    "bg0": "#131421",
    "bg1": "#191a2a",
    "bg2": "#1e2030",
    "bg3": "#222436",
    "bg4": "#2f334d",
    "fg0": "#ffffff",
    "fg1": "#d5def8",
    "fg2": "#c8d3f5",
    "fg3": "#b4c2f0",
    "fg4": "#828bb8",
    "fg5": "#444a73",
    "blue0": "#7cafff",
    "blue1": "#60bdff",
    "cyan0": "#78dbff",
    "cyan1": "#b4f9f8",
    "purple0": "#af9fff",
    "purple1": "#7a88cf",
    "red0": "#ff5370",
    "red1": "#ff757f",
    "pink0": "#fca7ea",
    "orange0": "#ff966c",
    "yellow0": "#ffc777",
    "green0": "#c3e88d",
    "green1": "#7af8ca",
    "button": "#3b63cf",
    "button_hover": "#3d6fe0",
    "info": "#446bbb",
    "warning": "#ad7c43",
    "error": "#c53b53",
}


COLOUR_SLOTS = {
    "Blank": P["bg0"],
    "Unselected": P["bg3"],
    "Selected": P["bg4"],
    "Sample": P["blue0"],
    "Sample2": P["cyan0"],
    "Sample3": P["green1"],
    "Sample4": P["purple0"],
    "SelSample": P["cyan1"],
    "DragSample": P["fg2"],
    "MuteSample": P["fg4"],
    "Rms": P["cyan1"],
    "Rms2": P["blue1"],
    "Rms3": P["green0"],
    "Rms4": P["pink0"],
    "MuteRms": P["fg4"],
    "AboutBackground": P["bg3"],
    "TrackPanelText": P["fg2"],
    "LabelTrackText": P["fg2"],
    "MeterPeak": P["yellow0"],
    "MeterInputPen": P["red0"],
    "MeterInputBrush": P["red0"],
    "MeterInputRMSBrush": P["red1"],
    "MeterInputClipBrush": P["error"],
    "MeterInputLightPen": P["red1"],
    "MeterInputDarkPen": P["error"],
    "MeterBackground": P["bg1"],
    "MeterOutputPen": P["green1"],
    "MeterOutputBrush": P["green1"],
    "MeterOutputRMSBrush": P["green0"],
    "MeterOutputClipBrush": P["error"],
    "MeterOutputLightPen": P["cyan1"],
    "MeterOutputDarkPen": P["green0"],
    "AxisLines": P["fg5"],
    "GraphLines": P["fg5"],
    "ResponseLines": P["green1"],
    "HzPlot": P["purple0"],
    "WavelengthPlot": P["pink0"],
    "EnvelopeColour": P["yellow0"],
    "EnvelopeBackground": P["bg0"],
    "MuteButtonActive": P["bg4"],
    "MuteButtonVetoed": P["fg5"],
    "CursorPen": P["fg0"],
    "RecordingPen": P["red0"],
    "PlaybackPen": P["cyan0"],
    "RecordingBrush": P["red0"],
    "PlaybackBrush": P["blue1"],
    "RulerRecordingBrush": P["bg4"],
    "TimeFont": P["fg2"],
    "TimeBack": P["bg0"],
    "TimeFontFocus": P["fg0"],
    "TimeBackFocus": P["button"],
    "LabelTextNormalBrush": P["bg3"],
    "LabelTextEditBrush": P["bg1"],
    "LabelUnselectedBrush": P["bg2"],
    "LabelSelectedBrush": P["bg4"],
    "LabelSurroundPen": P["fg5"],
    "TrackFocus0": P["button"],
    "TrackFocus1": P["blue0"],
    "TrackFocus2": P["cyan0"],
    "SnapGuide": P["yellow0"],
    "TrackInfo": P["bg2"],
    "TrackInfoSelected": P["bg4"],
    "Light": P["bg4"],
    "Medium": P["bg3"],
    "Dark": P["bg1"],
    "LightSelected": P["info"],
    "MediumSelected": P["button"],
    "DarkSelected": P["bg4"],
    "Clipped": P["red0"],
    "MuteClipped": P["fg4"],
    "ProgressDone": P["button"],
    "ProgressNotYet": P["bg1"],
    "SyncLockSel": P["fg5"],
    "BlankSelected": P["bg4"],
    "SliderLight": P["bg4"],
    "SliderMain": P["button"],
    "SliderDark": P["bg1"],
    "TrackBackground": P["bg0"],
    "GraphLabels": P["fg3"],
    "SpectroBackground": P["bg0"],
    "ScrubRuler": P["bg2"],
    "RulerSelected": P["button_hover"],
    "TimeHours": P["bg0"],
    "MidiZebra": P["bg2"],
    "MidiLines": P["fg5"],
    "TextNegativeNumbers": P["red0"],
    "Spectro1": P["bg0"],
    "Spectro2": P["button"],
    "Spectro3": P["purple0"],
    "Spectro4": P["red0"],
    "Spectro5": P["yellow0"],
    "Spectro1Sel": P["bg2"],
    "Spectro2Sel": P["info"],
    "Spectro3Sel": P["purple1"],
    "Spectro4Sel": P["error"],
    "Spectro5Sel": P["orange0"],
    "ClipAffordanceOutlinePen": P["fg3"],
    "ClipAffordanceUnselectedBrush": P["bg2"],
    "ClipAffordanceSelectedBrush": P["bg4"],
    "ClipAffordanceStroke": P["fg0"],
    "ClipAffordanceButton": P["button"],
    "LabelTrackTextSelection": P["fg0"],
    "ClipNameText": P["fg2"],
    "ClipNameTextSelection": P["fg0"],
    "DropHintHighlight": P["blue0"],
    "EffectListItemBackground": P["bg2"],
    "EffectListItemBorder": P["fg5"],
    "BeatSeparatorPen": P["fg5"],
    "BarSeparatorPen": P["fg4"],
    "BeatFillStrongBrush": P["bg1"],
    "BeatFillWeakBrush": P["bg2"],
    "BeatFillStrongSelBrush": P["info"],
    "BeatFillWeakSelBrush": P["button"],
    "LoopEnabled": P["green1"],
    "LoopNotEnabled": P["fg4"],
    "Grabber": P["fg4"],
    "TimelineRulerBackground": P["bg2"],
}


SURFACE_EXACT = {
    "#dddee4": P["bg4"],
    "#dedee4": P["bg4"],
    "#cfd1d9": "#39405f",
    "#c2c4cf": P["bg1"],
    "#d9d9d9": P["bg3"],
    "#c3d2e0": P["button"],
    "#afbdca": P["button_hover"],
    "#a6b3be": P["info"],
    "#ffffff": P["bg3"],
    "#f4f4f4": P["bg4"],
    "#e7e7e7": P["bg1"],
    "#d8d8d8": P["fg5"],
    "#c4c4c4": P["fg5"],
    "#c3c2c3": P["fg5"],
}


GLYPH_EXACT = {
    "#000000": P["fg2"],
    "#010101": P["fg2"],
    "#040404": P["fg2"],
    "#101010": P["fg2"],
    "#14151a": P["fg2"],
    "#212121": P["fg2"],
    "#262626": P["fg2"],
    "#2c2c49": P["fg2"],
    "#2d2d4a": P["fg2"],
    "#383838": P["fg4"],
    "#404040": P["fg4"],
    "#464646": P["fg3"],
    "#7f7f7f": P["fg4"],
    "#808080": P["fg4"],
    "#888889": P["fg4"],
    "#a6abb3": P["fg4"],
    "#a5abb3": P["fg4"],
    "#a7abb3": P["fg4"],
    "#a6a6a6": P["fg4"],
    "#a7a7a7": P["fg4"],
    "#aaaaaa": P["fg4"],
}


def hex_to_rgb(value: str) -> tuple[int, int, int]:
    value = value.lstrip("#")
    return int(value[0:2], 16), int(value[2:4], 16), int(value[4:6], 16)


def rgb_to_hex(rgb: tuple[int, int, int]) -> str:
    return f"#{rgb[0]:02x}{rgb[1]:02x}{rgb[2]:02x}"


def parse_areas(html: str) -> list[tuple[str, tuple[int, int, int, int]]]:
    pattern = re.compile(r'title="([^"]+)"[^>]*coords="(\d+),(\d+),(\d+),(\d+)"')
    return [
        (match.group(1), tuple(map(int, match.groups()[1:])))
        for match in pattern.finditer(html)
    ]


def blend_toward(rgb: tuple[int, int, int], target_hex: str, amount: float) -> tuple[int, int, int]:
    target = hex_to_rgb(target_hex)
    return tuple(round(channel + (dest - channel) * amount) for channel, dest in zip(rgb, target))


def recolor_saturated(r: int, g: int, b: int, name: str) -> str:
    if r > 130 and g < 90 and b < 110:
        return P["red0"] if "Record" in name or "Clip" in name else P["pink0"]
    if g > 120 and r < 140:
        return P["green1"]
    if b > 130 and r < 150:
        return P["blue0"]
    if r > 110 and b > 130 and g < 130:
        return P["purple0"]
    if r > 190 and g > 140 and b < 110:
        return P["yellow0"]
    return P["fg2"]


def recolor_bitmap_pixel(pixel: tuple[int, int, int, int], area_name: str) -> tuple[int, int, int, int]:
    r, g, b, a = pixel
    if a == 0:
        return pixel

    rgb = (r, g, b)
    hex_value = rgb_to_hex(rgb)
    name = area_name.removeprefix("Bitmap:")
    disabled = "Disabled" in name or name.endswith("Off")
    cursor_area = "Cursor" in name
    surface_area = any(
        key in name
        for key in (
            "Button",
            "More",
            "Close",
            "EffectOff",
            "DragArea",
            "TCPClose",
            "TCPChevron",
        )
    )

    if cursor_area and r > 200 and g < 40 and b < 40:
        return pixel

    if surface_area and hex_value in SURFACE_EXACT:
        return (*hex_to_rgb(SURFACE_EXACT[hex_value]), a)

    if hex_value in GLYPH_EXACT:
        target = P["fg4"] if disabled else GLYPH_EXACT[hex_value]
        return (*hex_to_rgb(target), a)

    if name in {"Play", "CutPreview", "Scrub", "Seek", "Loop"}:
        return (*hex_to_rgb(P["green1"] if not disabled else P["fg4"]), a)

    if name.startswith("Record"):
        if hex_value == "#ffffff":
            return (*hex_to_rgb(P["fg0"]), a)
        return (*hex_to_rgb(P["red0"] if not disabled else P["fg4"]), a)

    if name.startswith("EffectOn"):
        return (*hex_to_rgb(P["button"]), a)

    if hex_value == "#ffffff":
        return (*hex_to_rgb(P["fg0"] if not surface_area else P["bg3"]), a)

    saturation = max(rgb) - min(rgb)
    lightness = sum(rgb) / 3

    if saturation > 45:
        target = recolor_saturated(r, g, b, name)
        if disabled:
            target = P["fg4"]
        return (*hex_to_rgb(target), a)

    if surface_area:
        if lightness > 210:
            target = P["bg3"]
        elif lightness > 150:
            target = P["bg4"]
        elif lightness > 80:
            target = P["fg5"]
        else:
            target = P["fg2"]
        return (*hex_to_rgb(target), a)

    if lightness < 70:
        return (*hex_to_rgb(P["fg4"] if disabled else P["fg2"]), a)
    if lightness < 170:
        return (*hex_to_rgb(P["fg4"]), a)
    return (*hex_to_rgb(P["fg0"]), a)


def fill_colour_slot(
    image: Image.Image,
    coords: tuple[int, int, int, int],
    colour_hex: str,
) -> None:
    replacement = hex_to_rgb(colour_hex)
    pixels = image.load()
    x1, y1, x2, y2 = coords
    for y in range(y1, y2 + 1):
        for x in range(x1, x2 + 1):
            _, _, _, a = pixels[x, y]
            pixels[x, y] = (*replacement, a)


def recolor_bitmap_area(image: Image.Image, name: str, coords: tuple[int, int, int, int]) -> None:
    pixels = image.load()
    x1, y1, x2, y2 = coords
    for y in range(y1, y2 + 1):
        for x in range(x1, x2 + 1):
            pixels[x, y] = recolor_bitmap_pixel(pixels[x, y], name)


def recolor_map_scaffolding(image: Image.Image) -> None:
    pixels = image.load()
    grid = hex_to_rgb(P["yellow0"])
    for y in range(image.height):
        for x in range(image.width):
            r, g, b, a = pixels[x, y]
            if a and r > 220 and 135 <= g <= 190 and b < 70:
                pixels[x, y] = (*grid, a)


def write_palette_preview(image: Image.Image) -> None:
    swatches = list(P.values())
    y = image.height - 24
    x = image.width - len(swatches) * 4 - 2
    pixels = image.load()
    for index, colour in enumerate(swatches):
        rgb = hex_to_rgb(colour)
        x0 = x + index * 4
        for py in range(y, y + 4):
            for px in range(x0, x0 + 3):
                if 0 <= px < image.width and 0 <= py < image.height:
                    pixels[px, py] = (*rgb, 255)


def main() -> None:
    html = SOURCE_MAP.read_text()
    areas = parse_areas(html)
    image = Image.open(SOURCE_IMAGE).convert("RGBA")

    colour_names = {
        name.removeprefix("Colour:")
        for name, _ in areas
        if name.startswith("Colour:")
    }
    missing = sorted(colour_names - set(COLOUR_SLOTS))
    extra = sorted(set(COLOUR_SLOTS) - colour_names)
    if missing or extra:
        raise SystemExit(f"Colour slot mismatch. Missing={missing} Extra={extra}")

    for name, coords in areas:
        if name.startswith("Bitmap:"):
            recolor_bitmap_area(image, name, coords)
        elif name.startswith("Colour:"):
            fill_colour_slot(image, coords, COLOUR_SLOTS[name.removeprefix("Colour:")])

    recolor_map_scaffolding(image)
    write_palette_preview(image)

    OUT_DIR.mkdir(exist_ok=True)
    image.save(OUT_IMAGE)
    image.save(OUT_FLAT_IMAGE)
    shutil.copy2(SOURCE_MAP, OUT_MAP)

    used = Counter(COLOUR_SLOTS.values())
    print(f"Wrote {OUT_IMAGE.relative_to(ROOT)}")
    print(f"Wrote {OUT_FLAT_IMAGE.relative_to(ROOT)}")
    print(f"Copied {OUT_MAP.relative_to(ROOT)}")
    print(f"Assigned {len(COLOUR_SLOTS)} Audacity colour slots using {len(used)} Moonlight colours")


if __name__ == "__main__":
    main()
