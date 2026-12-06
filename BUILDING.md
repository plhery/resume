# Building the CV

The source of [cv.plhery.com](https://cv.plhery.com): one content file, rendered to a
one-page PDF and to a web page that reads well on a phone.

- `content.mjs` is the text of the CV. Everything in it is public.
- `layouts/pdf.mjs` is the PDF, in LaTeX. `layouts/web.mjs` is the web page.
  `layouts/card.mjs` draws the link preview card, the picture shown where the address is
  shared, from the top of the PDF. `layouts/icon.mjs` is the icon.
- `lib/` holds the LaTeX building blocks, the icons and the colours both layouts share.
- `assets/` holds the portrait, the employer logos, the web fonts and the icons that
  `npm run images` makes.

## Build

Needs Node.js and [Tectonic](https://tectonic-typesetting.github.io)
(`brew install tectonic`). `npm install` fetches the one dependency,
[MuPDF](https://mupdf.com), which the site needs to draw the link preview card.

| Command | Result |
| --- | --- |
| `npm run pdf` | `dist/Paul-Louis-Hery-CV.pdf`, with the private details, and a picture of it |
| `npm run site` | `site/`: the page, the public PDF and the link preview card, as served at cv.plhery.com |
| `npm run images` | `assets/web/`: the icons (needs Google Chrome) |

The build stops if the CV no longer fits on one page, or if the icons are older than the
name and the accent colour they show. The link preview card is drawn again on every build,
so it follows the CV by itself. The README shows that same card, straight from the site.

## Publishing

Cloudflare Pages builds every push with `sh scripts/build-site.sh` and serves `site/`:
`main` at cv.plhery.com, any other branch at a preview address. The script fetches
Tectonic first, since the build machine has none, and runs `npm ci`. GitHub Actions runs
the same script on every push, as a check, and keeps the result as an artifact. Both take
the Node.js version from `.node-version`.

## Private details

The phone number is not in this repository. Put it in `private.json`, next to
`content.mjs`, and `npm run pdf` adds it to the PDF you send yourself:

```json
{ "phone": "+41 00 000 00 00" }
```

The page and the PDF it offers never include it.

## Fonts

Lato (SIL Open Font License 1.1) and Roboto Slab (Apache License 2.0). The PDF takes them
from Tectonic's TeX bundle. The web page serves cut-down copies of those same files from
`assets/fonts/`, so the page and the PDF show the same letters and spacing. If the PDF
changes fonts, `uv run scripts/make-fonts.py` makes the copies again. The Lato copies are
named "CV Sans", because Lato's licence keeps the name for unmodified files.
