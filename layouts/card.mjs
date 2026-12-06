// The pictures that go with the web page: the card shown when the link is shared, and
// the icon. Both are small HTML pages that Chrome photographs (node build.mjs images).
import { theme } from '../lib/theme.mjs';
import { esc } from './web.mjs';

const frame = (css, body) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<style>
@font-face { font-family: "CV Sans"; font-weight: 700; src: url("fonts/cv-sans-700.woff2") format("woff2"); }
@font-face { font-family: "Roboto Slab"; font-weight: 700; src: url("fonts/roboto-slab-700.woff2") format("woff2"); }
html, body { margin: 0; height: 100%; }
${css}
</style>
</head>
<body>${body}</body>
</html>
`;

// 1200 × 630: the name and tagline, then the employers' logos and the address.
export const card = (cv) =>
  frame(
    `
body { box-sizing: border-box; padding: 84px 88px 76px; background: #fff; color: #${theme.ink}; font: 700 34px/1.2 "CV Sans", sans-serif; display: flex; flex-direction: column; }
h1 { margin: 0; font: 700 96px/1.05 "Roboto Slab", serif; letter-spacing: -.01em; }
.tagline { margin: 26px 0 0; font-size: 44px; color: #${theme.accent}; }
.rule { margin-top: 40px; height: 5px; background: #${theme.accent}; }
.foot { margin-top: auto; display: flex; align-items: flex-end; justify-content: space-between; }
.logos { display: flex; gap: 22px; }
.logos img { display: block; width: 92px; height: 92px; border-radius: 16px; box-shadow: 0 0 0 2px #${theme.rule}; }
.url { color: #${theme.soft}; }
`,
    `<h1>${esc(cv.name)}</h1>
<p class="tagline">${esc(cv.tagline)}</p>
<div class="rule"></div>
<div class="foot">
  <div class="logos">${cv.work.map((w) => `<img src="logos/${w.logo}.png" alt="">`).join('')}</div>
  <div class="url">${esc(cv.links[0].label)}</div>
</div>`,
  );

// The initials on the accent colour, size pixels wide, in the top left corner: Chrome lays
// a page out wider than a window this small, and the picture keeps only that corner.
// iOS rounds the corners itself, so its icon is a full square; the tab icon is rounded here.
export const icon = (cv, { size, rounded }) => {
  const words = cv.name.split(/\s+/);
  const initials = `${words[0][0]}${words.at(-1)[0]}`;
  return frame(
    `
body { background: transparent; }
div { width: ${size}px; height: ${size}px; display: flex; align-items: center; justify-content: center; background: #${theme.accent}; border-radius: ${rounded ? size * 0.22 : 0}px; color: #fff; font: 700 ${size * 0.5}px/1 "Roboto Slab", serif; letter-spacing: -.02em; }
`,
    `<div>${esc(initials)}</div>`,
  );
};
