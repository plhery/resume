// "Grid" (HTML): the earlier Swiss grid, revised. Section labels on the left, text in
// the middle, dates on the right. No margin figures; own work moves to a compact
// two-column block under the experience.
import { esc, inline } from '../../content.mjs';

const F = '../node_modules/@fontsource-variable/archivo/files';

const css = `
@font-face { font-family: "Archivo"; font-weight: 100 900; font-stretch: 62% 125%; src: url("${F}/archivo-latin-standard-normal.woff2") format("woff2-variations"); }
@font-face { font-family: "Archivo"; font-style: italic; font-weight: 100 900; font-stretch: 62% 125%; src: url("${F}/archivo-latin-standard-italic.woff2") format("woff2-variations"); }

.sheet {
  --ink: #0d0d0f;
  --blue: #1410a8;
  --soft: #55585f;
  --line: #b9bcc3;
  padding: 10.5mm 13mm 7mm;
  font: 400 8.4pt/1.36 "Archivo", sans-serif;
  font-stretch: 93%;
  color: var(--ink);
}
.sheet a { text-decoration: underline; text-decoration-color: var(--blue); text-decoration-thickness: .6pt; text-underline-offset: 1.6pt; }
p, h1, h2, h3 { margin: 0; }
b { font-weight: 650; }

.grid { display: grid; grid-template-columns: 19mm 1fr 30mm; column-gap: 5mm; }

.top { padding-bottom: 3.8mm; }
h1 { grid-column: 1 / 3; font-size: 33pt; line-height: .92; font-weight: 800; font-stretch: 100%; letter-spacing: -.028em; }
.contact { grid-column: 3; grid-row: 1 / 3; align-self: end; margin: 0; padding: 0; list-style: none; font-size: 7.8pt; line-height: 1.45; }
.intro { grid-column: 2; grid-row: 2; margin-top: 3mm; font-size: 9.3pt; line-height: 1.31; font-stretch: 96%; }

.section { border-top: 1.3pt solid var(--ink); padding: 2mm 0 2.6mm; row-gap: 1.9mm; }
h2 { font-size: 8.5pt; line-height: 1.5; font-weight: 700; color: var(--blue); font-stretch: 100%; }
.main { grid-column: 2; min-width: 0; }
.wide { grid-column: 2 / 4; min-width: 0; }
.meta { grid-column: 3; font-size: 7.9pt; line-height: 1.5; font-variant-numeric: tabular-nums; }
.meta span { display: block; color: var(--soft); }
.thin { border-top: .5pt solid var(--line); padding-top: 1.8mm; }

.org { font-size: 10.4pt; line-height: 1.25; font-weight: 750; font-stretch: 100%; margin-bottom: .5mm; }
.org small { font-size: inherit; font-weight: 400; }
.role { margin-left: 2.4mm; font-size: 8.6pt; font-weight: 650; font-stretch: 94%; color: var(--blue); }
.when { font-weight: 700; margin-top: .9mm; }
.main p + p { margin-top: .5mm; }
.item { padding-left: 3mm; text-indent: -3mm; }
.item::before { content: "–"; display: inline-block; width: 3mm; text-indent: 0; color: var(--blue); }
.also { color: var(--soft); margin-top: .9mm !important; }

.pair { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5mm 8mm; }
.name { font-size: 9.6pt; font-weight: 750; font-stretch: 100%; }
.sheet a.name { text-decoration: none; }
.pair .when2 { float: right; font-size: 7.9pt; color: var(--soft); line-height: 1.7; font-variant-numeric: tabular-nums; }
.contests { display: flex; flex-wrap: wrap; column-gap: 7mm; row-gap: .5mm; }
.contests p { margin: 0 !important; white-space: nowrap; }
.contests i { font-style: normal; color: var(--soft); }
`;

const s = (t) => inline(t);
const items = (list) => list.map((i) => `<p class="item">${s(i)}</p>`).join('');

export function render(cv) {
  const workRows = cv.work
    .map((w, wi) => {
      const thin = wi === 0 ? '' : ' thin';
      const body = w.groups
        ? w.groups.map((g) => `<p class="when">${esc(g.when)}, ${esc(g.what)}</p>${items(g.items)}`).join('') +
          (w.also ? `<p class="also">${s(w.also)}</p>` : '')
        : items(w.items);
      return `
  ${wi === 0 ? '<h2>Experience</h2>' : ''}
  <div class="main${thin}">
    <p class="org">${esc(w.org)}${w.unit ? `<small>, ${esc(w.unit)}</small>` : ''}<span class="role">${esc(w.role)}${
      w.datesNote ? ` (${esc(w.datesNote)})` : ''
    }</span></p>
    ${body}
  </div>
  <div class="meta${thin}">${esc(w.dates)}<span>${esc(w.place)}</span></div>`;
    })
    .join('');

  const interns = cv.internships
    .map(
      (i, n) => `
  <div class="main${n === 0 ? ' thin' : ''}"><p><b>${esc(i.org)}</b>, intern. ${s(i.text)}</p></div>
  <div class="meta${n === 0 ? ' thin' : ''}">${esc(i.dates)}<span>${esc(i.place)}</span></div>`,
    )
    .join('');

  const project = (p) =>
    `<p><span class="when2">${esc(p.dates)}</span>${p.url ? `<a class="name" href="${p.url}">${esc(p.name)}</a>` : `<span class="name">${esc(p.name)}</span>`}<br>${s(
      p.short || p.text,
    )}</p>`;

  const body = `
<main class="sheet">
<div class="grid top">
  <h1>${esc(cv.name)}</h1>
  <ul class="contact">
    <li>${esc(cv.role)}</li>
    <li>${esc(cv.location)}</li>
    <li><a href="mailto:${cv.email}">${cv.email}</a></li>
    ${cv.links.map((l) => `<li><a href="${l.url}">${esc(l.label)}</a></li>`).join('')}
  </ul>
  <p class="intro">${s(cv.summary)}</p>
</div>

<section class="grid section">${workRows}${interns}</section>

<section class="grid section">
  <h2>Own work</h2>
  <div class="wide pair">${[...cv.projects, cv.earlierProject].map(project).join('')}</div>
</section>

<section class="grid section">
  <h2>Contests</h2>
  <div class="wide contests">${cv.contests.map(([n, y, r]) => `<p><b>${esc(n)}</b> <i>${y}</i> ${esc(r)}</p>`).join('')}</div>
</section>

<section class="grid section" style="padding-bottom:0">
  <h2>Education</h2>
  ${cv.education.map((e) => `<div class="main"><p><b>${esc(e.school)}</b>, ${esc(e.degree)}</p></div><div class="meta">${esc(e.dates)}</div>`).join('')}
  <h2>Also</h2>
  <div class="wide"><p><b>Talk</b> ${esc(cv.talk)}. <b>Languages</b> ${esc(cv.languages)}.</p><p><b>Stack</b> ${esc(cv.stack)}</p></div>
</section>
</main>`;

  return { title: `${cv.name}, CV (grid)`, css, body };
}
