// The link preview card, shown where the address is shared: the top of the CV, a little
// enlarged, fading out at the bottom. It is drawn from the PDF, so it always shows the
// current CV. MuPDF does the drawing; it is the one npm dependency.
import * as mupdf from 'mupdf';

export const size = { width: 1200, height: 630 };
// The page is drawn this wide, wider than the card, so part of its side margins is cut off.
const PAGE_WIDTH = 1288;
// The card starts this far down the page, which cuts part of the top margin too.
const TOP = 30;
// The last rows fade to white, so that no line of text is cut in half.
const FADE = 110;

// Takes the bytes of the PDF and returns the card as the bytes of a PNG.
export function card(pdf) {
  const doc = mupdf.Document.openDocument(pdf, 'application/pdf');
  const page = doc.loadPage(0);
  const [x0, , x1] = page.getBounds();
  const scale = PAGE_WIDTH / (x1 - x0);
  const left = (PAGE_WIDTH - size.width) / 2;
  const bottom = TOP + size.height;
  const rgb = mupdf.ColorSpace.DeviceRGB;

  const pixmap = new mupdf.Pixmap(rgb, [left, TOP, left + size.width, bottom], false);
  pixmap.clear(255);
  const device = new mupdf.DrawDevice(mupdf.Matrix.identity, pixmap);
  page.run(device, mupdf.Matrix.scale(scale, scale));
  // The fade: a white line over each of the last rows, more opaque from one row to the next.
  for (let row = 0; row < FADE; row++) {
    const line = new mupdf.Path();
    line.rect(left, bottom - FADE + row, left + size.width, bottom - FADE + row + 1);
    device.fillPath(line, false, mupdf.Matrix.identity, rgb, [1, 1, 1], Math.min(1, (row + 1) / (FADE * 0.88)));
    line.destroy();
  }
  device.close();

  const png = Buffer.from(pixmap.asPNG());
  for (const used of [device, pixmap, page, doc]) used.destroy();
  return png;
}
