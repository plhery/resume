// Blocks and base styles shared by the HTML layouts with employer logos. A layout sets
// --accent, --ink, --soft and --line on .sheet and adds its own page structure.
import { esc, inline } from '../content.mjs';
import { icons, contactItems } from './icons.mjs';

// @font-face rules for a static fontsource package (dist/ sits next to node_modules/).
export const faces = (family, pkg, weights) =>
  weights
    .map(
      (w) =>
        `@font-face { font-family: "${family}"; font-weight: ${w}; src: url("../node_modules/@fontsource/${pkg}/files/${pkg}-latin-${w}-normal.woff2") format("woff2"); }`,
    )
    .join('\n');

export const base = `
p, h1, h2, h3, ul { margin: 0; padding: 0; }
ul { list-style: none; }
.sheet a { text-decoration: none; }
.dots a { text-decoration: underline; text-decoration-color: var(--accent); text-decoration-thickness: .6pt; text-underline-offset: 1.6pt; }
b { font-weight: var(--bold, 700); }

.contact li { display: flex; align-items: center; gap: 1.5mm; }
.ico { width: 3.1mm; height: 3.1mm; flex: none; color: var(--icon, var(--accent)); }

.job { display: grid; grid-template-columns: var(--logo, 7.8mm) 1fr; column-gap: 2.9mm; margin-bottom: 2.8mm; }
.logo { display: block; width: var(--logo, 7.8mm); height: var(--logo, 7.8mm); border-radius: 1.2mm; }
.logo.outline { box-shadow: 0 0 0 .5pt var(--line); }
.job.small { margin-bottom: 2mm; }
.job.small .logo { width: 5.3mm; height: 5.3mm; margin: .4mm 0 0 1.8mm; border-radius: 1mm; }
.head { display: flex; justify-content: space-between; align-items: baseline; gap: 3mm; }
.job h3 { font-size: 1.18em; line-height: 1.2; font-weight: var(--bold, 700); }
.job h3 span { font-weight: 400; }
.dates { font-size: .9em; font-weight: 400; color: var(--soft); white-space: nowrap; }
.role { font-weight: var(--bold, 700); color: var(--accent); margin: .2mm 0 .6mm; }
.when { margin-top: .9mm; font-weight: var(--bold, 700); }
.dots li { position: relative; padding-left: 3.4mm; }
.dots li::before { content: ""; position: absolute; left: .4mm; top: .56em; width: 1.05mm; height: 1.05mm; border-radius: 50%; background: var(--accent); }
.also { margin-top: .7mm; color: var(--soft); }

.item { margin-bottom: 1.6mm; }
.edu { display: grid; grid-template-columns: 6.6mm 1fr; column-gap: 2.4mm; align-items: start; }
.edu .logo { width: 6.6mm; height: 6.6mm; border-radius: 1mm; margin-top: .3mm; }
.tags { display: flex; flex-wrap: wrap; gap: 1.5mm 1.2mm; font-size: .95em; }
.tags li { padding: .5mm 1.5mm; border: .6pt solid var(--line); border-radius: .8mm; line-height: 1.25; }
`;

const s = (t) => inline(t);
const OUTLINED = new Set(['google', 'criteo']);
export const logo = (name) => `<img class="logo${OUTLINED.has(name) ? ' outline' : ''}" src="logos/${name}.png" alt="">`;
const dots = (items) => `<ul class="dots">${items.map((i) => `<li>${s(i)}</li>`).join('')}</ul>`;

export const contact = (cv) =>
  `<ul class="contact">${contactItems(cv)
    .map((c) => `<li>${icons[c.icon]}${c.url ? `<a href="${c.url}">${esc(c.text)}</a>` : esc(c.text)}</li>`)
    .join('')}</ul>`;

export const job = (w) => `
<article class="job">
  ${logo(w.logo)}
  <div>
    <div class="head"><h3>${esc(w.org)}${w.unit ? `<span>, ${esc(w.unit)}</span>` : ''}</h3><span class="dates">${esc(w.place)}, ${esc(w.dates)}</span></div>
    <p class="role">${esc(w.role)}${w.datesNote ? ` (${esc(w.datesNote)})` : ''}</p>
    ${(w.groups || []).map((g) => `<p class="when">${esc(g.when)}, ${esc(g.what)}</p>${dots(g.items)}`).join('\n    ')}
    ${w.items ? dots(w.items) : ''}
    ${w.also ? `<p class="also">${s(w.also)}</p>` : ''}
  </div>
</article>`;

export const intern = (i) => `
<article class="job small">
  ${logo(i.logo)}
  <div>
    <div class="head"><p><b>${esc(i.org)}</b>, intern</p><span class="dates">${esc(i.place)}, ${esc(i.dates)}</span></div>
    <p>${s(i.text)}</p>
  </div>
</article>`;

export const project = (p) =>
  `<div class="item"><div class="head"><b>${p.url ? `<a href="${p.url}">${esc(p.name)}</a>` : esc(p.name)}</b><span class="dates">${esc(
    p.dates,
  )}</span></div><p>${s(p.short || p.text)}</p></div>`;

// A contest with the year on the right, or (stacked) on the line below with the result.
export const contest = ([n, y, r], stacked = false) =>
  stacked
    ? `<div class="item"><p><b>${esc(n)}</b></p><p class="dim">${y}, ${esc(r)}</p></div>`
    : `<div class="item"><div class="head"><b>${esc(n)}</b><span class="dates">${y}</span></div><p>${esc(r)}</p></div>`;

export const education = (e) =>
  `<div class="edu">${logo(e.logo)}<div><div class="head"><b>${esc(e.school)}</b><span class="dates">${esc(e.dates)}</span></div><p>${inline(e.degree)}</p></div></div>`;

export const tags = (cv) => `<ul class="tags">${cv.tags.map((v) => `<li>${esc(v)}</li>`).join('')}</ul>`;
