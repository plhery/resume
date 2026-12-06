# /// script
# requires-python = ">=3.10"
# dependencies = ["fonttools", "brotli"]
# ///
"""Makes the web fonts in assets/fonts/ from the font files the PDF is typeset with, so the
page and the PDF show the same letters, spacing and kerning:

    uv run scripts/make-fonts.py

Tectonic keeps those files in its cache once the PDF has been built (npm run pdf). Each is
cut down to the Latin characters a CV needs and compressed as WOFF2. Only needed again if
the PDF changes fonts.
"""
import subprocess
import sys
from pathlib import Path

from fontTools import subset

OUT = Path(__file__).resolve().parent.parent / "assets" / "fonts"

# Basic Latin, Latin-1 and Latin Extended-A, then dashes, quotes, bullets, the ellipsis,
# the euro, arrows and the minus sign.
UNICODES = (
    "U+0020-007E,U+00A0-00FF,U+0100-017F,U+2010-2015,U+2018-201E,U+2020-2022,"
    "U+2026,U+2030,U+2039-203A,U+20AC,U+2122,U+2190-2193,U+2212"
)

# [file in Tectonic's cache, file to write, new family name or None to keep the name].
# Lato's licence keeps the name "Lato" for unmodified copies, and a subset is a modified
# copy, so the subset is called CV Sans. Roboto Slab's licence has no such rule.
FONTS = [
    ("Lato-Regular.ttf", "cv-sans-400.woff2", "CV Sans"),
    ("Lato-Bold.ttf", "cv-sans-700.woff2", "CV Sans"),
    ("RobotoSlab-Bold.otf", "roboto-slab-700.woff2", None),
]


def source(name: str) -> Path:
    cache = subprocess.run(
        ["tectonic", "-X", "show", "user-cache-dir"], capture_output=True, text=True, check=True
    ).stdout.strip()
    found = sorted(Path(cache).glob(f"data/*/{name}"))
    if not found:
        sys.exit(f"{name} is not in Tectonic's cache ({cache}). Build the PDF first: npm run pdf")
    return found[-1]


def rename(font, family: str) -> None:
    names = font["name"]
    style = names.getDebugName(2) or "Regular"
    was = names.getDebugName(4)
    version = (names.getDebugName(5) or "").split(";")[0]
    for record in names.names:
        if record.nameID == 1:
            record.string = family
        elif record.nameID == 3:
            record.string = f"{family} {style}: subset of {was}, {version}"
        elif record.nameID == 4:
            record.string = f"{family} {style}"
        elif record.nameID == 6:
            record.string = f"{family.replace(' ', '')}-{style}"


for src_name, out_name, family in FONTS:
    options = subset.Options()
    options.flavor = "woff2"
    # What LaTeX applies in the PDF: kerning and the standard ligatures.
    options.layout_features = ["kern", "liga"]
    # Names, version, copyright and licence.
    options.name_IDs = [0, 1, 2, 3, 4, 5, 6, 7, 13, 14]
    options.notdef_outline = True
    # Keep the font's own dates, so that running this again gives the same files.
    options.recalc_timestamp = False
    font = subset.load_font(str(source(src_name)), options)
    subsetter = subset.Subsetter(options)
    subsetter.populate(unicodes=subset.parse_unicodes(UNICODES))
    subsetter.subset(font)
    if family:
        rename(font, family)
    out = OUT / out_name
    subset.save_font(font, str(out), options)
    print(f"{out.relative_to(OUT.parent.parent)}  {out.stat().st_size // 1024} KB  ({font['name'].getDebugName(4)}, {font['name'].getDebugName(5)})")
