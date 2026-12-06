// The icon of the web page: the initials on the accent colour. It is a small HTML page
// that Chrome photographs (node build.mjs images).
import { theme } from '../lib/theme.mjs';
import { esc } from './web.mjs';

// The icon is size pixels wide, in the top left corner: Chrome lays a page out wider than a
// window this small, and the picture keeps only that corner. iOS rounds the corners itself,
// so its icon is a full square; the tab icon is rounded here.
export const icon = (cv, { size, rounded }) => {
  const words = cv.name.split(/\s+/);
  const initials = `${words[0][0]}${words.at(-1)[0]}`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<style>
@font-face { font-family: "Roboto Slab"; font-weight: 700; src: url("fonts/roboto-slab-700.woff2") format("woff2"); }
html, body { margin: 0; height: 100%; }
body { background: transparent; }
div { width: ${size}px; height: ${size}px; display: flex; align-items: center; justify-content: center; background: #${theme.accent}; border-radius: ${rounded ? size * 0.22 : 0}px; color: #fff; font: 700 ${size * 0.5}px/1 "Roboto Slab", serif; letter-spacing: -.02em; }
</style>
</head>
<body><div>${esc(initials)}</div></body>
</html>
`;
};
