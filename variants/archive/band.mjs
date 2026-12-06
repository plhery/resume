// "Band" (HTML): a plum header band, experience on a timeline rail, and a tinted
// right-hand column for everything else. Serif headings, sans text.
import { esc, inline } from '../../content.mjs';
import { icons, contactItems } from '../../lib/icons.mjs';

const SERIF = '../node_modules/@fontsource-variable/source-serif-4/files';
const SANS = '../node_modules/@fontsource-variable/source-sans-3/files';

const css = `
@font-face { font-family: "Source Serif 4"; font-weight: 200 900; src: url("${SERIF}/source-serif-4-latin-opsz-normal.woff2") format("woff2-variations"); }
@font-face { font-family: "Source Sans 3"; font-weight: 200 900; src: url("${SANS}/source-sans-3-latin-wght-normal.woff2") format("woff2-variations"); }
@font-face { font-family: "Source Sans 3"; font-style: italic; font-weight: 200 900; src: url("${SANS}/source-sans-3-latin-wght-italic.woff2") format("woff2-variations"); }

.sheet {
  --plum: #43204f;
  --mid: #7a4a8c;
  --tint: #f5f0f7;
  --ink: #1e1a21;
  --soft: #665f6c;
  --line: #d6c9dd;
  display: flex;
  flex-direction: column;
  font: 400 9pt/1.36 "Source Sans 3", sans-serif;
  color: var(--ink);
}
@media print { .sheet { min-height: 296.6mm; } }
p, h1, h2, h3, ul { margin: 0; padding: 0; }
ul { list-style: none; }
.sheet a { text-decoration: none; }
.sheet p a { text-decoration: underline; text-decoration-color: var(--mid); text-decoration-thickness: .6pt; text-underline-offset: 1.5pt; }
b { font-weight: 650; }

header { display: grid; grid-template-columns: 1fr auto; column-gap: 12mm; align-items: end; padding: 10.5mm 13mm 7.5mm 14mm; background: var(--plum); color: #fff; --icon-bg: var(--plum); }
h1 { font: 600 28pt/1 "Source Serif 4", serif; letter-spacing: -.012em; }
.tag { margin-top: 2.2mm; font-size: 11.2pt; font-weight: 600; color: #e6d3ee; }
.intro { margin-top: 2.6mm; font-size: 9.7pt; line-height: 1.36; max-width: 124mm; }
.contact { grid-column: 2; grid-row: 1 / 4; font-size: 8.6pt; line-height: 1.62; }
.contact li { display: flex; align-items: center; gap: 1.6mm; }
.ico { width: 3.1mm; height: 3.1mm; flex: none; color: #e6d3ee; }

.cols { flex: 1; display: grid; grid-template-columns: 1fr 68mm; }
.main { padding: 5.6mm 8mm 7mm 14mm; }
.side { padding: 5.6mm 11mm 7mm 7mm; background: var(--tint); font-size: 8.6pt; line-height: 1.34; }
h2 { font: 600 12.6pt/1.1 "Source Serif 4", serif; color: var(--plum); margin-bottom: 2.6mm; }
.side h2 { margin-bottom: 1.8mm; }
.side h2:not(:first-child) { margin-top: 4.2mm; }

.rail { margin-left: 1.1mm; padding-left: 5.2mm; border-left: .8pt solid var(--line); }
.job { position: relative; padding-bottom: 2.7mm; }
.job:last-child { padding-bottom: 0; }
.job::before { content: ""; position: absolute; left: -6.55mm; top: .95mm; width: 2.1mm; height: 2.1mm; border-radius: 50%; background: var(--plum); box-shadow: 0 0 0 .9mm #fff; }
.job.small::before { width: 1.5mm; height: 1.5mm; left: -6.25mm; top: 1.2mm; background: #fff; box-shadow: 0 0 0 .5pt var(--plum), 0 0 0 .9mm #fff; }
.head { display: flex; justify-content: space-between; align-items: baseline; gap: 3mm; }
h3 { font-size: 10.8pt; line-height: 1.22; font-weight: 700; }
h3 small { font-size: inherit; font-weight: 400; }
.dates { font-size: 8.3pt; color: var(--soft); white-space: nowrap; font-weight: 400; font-variant-numeric: tabular-nums; }
.role { font-weight: 600; color: var(--mid); margin-bottom: .5mm; }
.when { margin-top: 1mm; font-weight: 650; }
.dots li { position: relative; padding-left: 3.2mm; }
.dots li::before { content: ""; position: absolute; left: .4mm; top: .58em; width: 1mm; height: 1mm; border-radius: 50%; background: var(--mid); }
.also { margin-top: .8mm; color: var(--soft); }

.proj { margin-bottom: 1.7mm; }
.proj h3 { font-size: 9.4pt; }
.contest { margin-bottom: 1.1mm; }
.more p + p { margin-top: .9mm; }
`;

const s = (t) => inline(t);
const dots = (items) => `<ul class="dots">${items.map((i) => `<li>${s(i)}</li>`).join('')}</ul>`;

export function render(cv) {
  const contact = contactItems(cv)
    .map((c) => `<li>${icons[c.icon]}${c.url ? `<a href="${c.url}">${esc(c.text)}</a>` : esc(c.text)}</li>`)
    .join('');

  const work = cv.work
    .map(
      (w) => `
<article class="job">
  <div class="head"><h3>${esc(w.org)}${w.unit ? `<small>, ${esc(w.unit)}</small>` : ''}</h3><span class="dates">${esc(w.place)}, ${esc(w.dates)}</span></div>
  <p class="role">${esc(w.role)}${w.datesNote ? ` (${esc(w.datesNote)})` : ''}</p>
  ${(w.groups || []).map((g) => `<p class="when">${esc(g.when)}, ${esc(g.what)}</p>${dots(g.items)}`).join('\n  ')}
  ${w.items ? dots(w.items) : ''}
  ${w.also ? `<p class="also">${s(w.also)}</p>` : ''}
</article>`,
    )
    .join('');

  const interns = cv.internships
    .map(
      (i) => `
<article class="job small">
  <div class="head"><p><b>${esc(i.org)}</b>, intern</p><span class="dates">${esc(i.place)}, ${esc(i.dates)}</span></div>
  <p>${s(i.text)}</p>
</article>`,
    )
    .join('');

  const project = (p) =>
    `<div class="proj"><div class="head"><h3>${p.url ? `<a href="${p.url}">${esc(p.name)}</a>` : esc(p.name)}</h3><span class="dates">${esc(
      p.dates,
    )}</span></div><p>${s(p.short || p.text)}</p></div>`;

  const body = `
<main class="sheet">
<header>
  <h1>${esc(cv.name)}</h1>
  <p class="tag">${esc(cv.tagline)}</p>
  <p class="intro">${s(cv.summary)}</p>
  <ul class="contact">${contact}</ul>
</header>
<div class="cols">
  <div class="main">
    <h2>Experience</h2>
    <div class="rail">${work}${interns}</div>
  </div>
  <aside class="side">
    <h2>Own products</h2>
    ${[...cv.projects, cv.earlierProject].map(project).join('')}
    <h2>Programming contests</h2>
    ${cv.contests.map(([n, y, r]) => `<div class="contest"><div class="head"><b>${esc(n)}</b><span class="dates">${y}</span></div><p>${esc(r)}</p></div>`).join('')}
    <h2>Education</h2>
    ${cv.education.map((e) => `<div class="head"><b>${esc(e.school)}</b><span class="dates">${esc(e.dates)}</span></div><p>${esc(e.degree)}</p>`).join('')}
    <h2>More</h2>
    <div class="more"><p><b>Talk</b> ${esc(cv.talk)}</p><p><b>Languages</b> ${esc(cv.languages)}</p><p><b>Stack</b> ${esc(cv.stack)}</p></div>
  </aside>
</div>
</main>`;

  return { title: `${cv.name}, CV (band)`, css, body };
}
