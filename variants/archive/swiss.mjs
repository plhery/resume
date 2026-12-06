// "Swiss grid": Zürich, International Style. Three columns: label, text, evidence.
import { esc, inline } from '../../content.mjs';

const F = '../node_modules/@fontsource-variable/archivo/files';

const css = `
@font-face { font-family: "Archivo"; font-weight: 100 900; font-stretch: 62% 125%; src: url("${F}/archivo-latin-standard-normal.woff2") format("woff2-variations"); }
@font-face { font-family: "Archivo"; font-style: italic; font-weight: 100 900; font-stretch: 62% 125%; src: url("${F}/archivo-latin-standard-italic.woff2") format("woff2-variations"); }

.sheet {
  --ink: #0d0d0f;
  --blue: #1410a8;
  --soft: #55585f;
  padding: 10.5mm 12mm 7mm;
  font: 400 8.1pt/1.32 "Archivo", sans-serif;
  font-stretch: 92%;
  color: var(--ink);
}
.sheet a { text-decoration: underline; text-decoration-color: var(--blue); text-decoration-thickness: .6pt; text-underline-offset: 1.6pt; }
p { margin: 0; }

.grid { display: grid; grid-template-columns: 18mm 1fr 31mm; column-gap: 5mm; }

.top { padding-bottom: 3.8mm; }
h1 { grid-column: 1 / 3; margin: 0; font-size: 35pt; line-height: .92; font-weight: 800; font-stretch: 100%; letter-spacing: -.028em; }
.contact { grid-column: 3; grid-row: 1 / 3; align-self: end; margin: 0; padding: 0; list-style: none; font-size: 7.6pt; line-height: 1.42; }
.intro { grid-column: 2; grid-row: 2; margin-top: 3mm; font-size: 9.4pt; line-height: 1.3; font-stretch: 96%; }

.section { border-top: 1.3pt solid var(--ink); padding: 2mm 0 2.6mm; row-gap: 2mm; }
h2 { margin: 0; font-size: 8.2pt; font-weight: 700; color: var(--blue); font-stretch: 100%; }
.main { grid-column: 2; min-width: 0; }
.main.wide { grid-column: 2 / 4; }
.side { grid-column: 3; min-width: 0; }

.head { display: flex; justify-content: space-between; align-items: baseline; gap: 3mm; margin-bottom: .7mm; }
.org { font-size: 10.2pt; font-weight: 700; font-stretch: 100%; }
.org small { font-size: inherit; font-weight: 400; }
.role { font-weight: 600; margin-left: 2.2mm; }
.dates { font-size: 7.6pt; color: var(--soft); white-space: nowrap; font-variant-numeric: tabular-nums; }
.main p + p { margin-top: .7mm; }
.when { font-weight: 700; }
.main b { font-weight: 650; }
.thin { border-top: .5pt solid #b9bcc3; padding-top: 1.8mm; }
.run .dates { float: right; margin-left: 3mm; line-height: 1.55; }
.run .name { font-size: 9.4pt; font-weight: 700; font-stretch: 100%; margin-right: .6mm; }

.fig { margin-bottom: 1.4mm; }
.fig b { display: block; font-size: 13pt; line-height: 1.05; font-weight: 750; font-stretch: 100%; color: var(--blue); letter-spacing: -.012em; }
.fig span { display: block; font-size: 7.2pt; line-height: 1.25; margin-top: .3mm; }

.contests { display: flex; flex-wrap: wrap; column-gap: 7mm; row-gap: .6mm; }
.contests p { margin: 0 !important; white-space: nowrap; }
.contests i { font-style: normal; color: var(--soft); }
`;

const s = (t) => inline(t);
const figs = (list = []) => list.map(([n, t]) => `<p class="fig"><b>${esc(n)}</b><span>${esc(t)}</span></p>`).join('');

// One grid row: [label | text | evidence]
const row = ({ label = '', main, side = '', cls = '', wide = false }) => `
  ${label ? `<h2>${label}</h2>` : ''}
  <div class="main ${cls}${wide ? ' wide' : ''}">${main}</div>
  ${wide ? '' : `<div class="side">${side}</div>`}`;

export function render(cv) {
  const workRows = cv.work
    .map((w, wi) => {
      const head = `<div class="head"><span><span class="org">${esc(w.org)}${w.unit ? `<small>, ${esc(w.unit)}</small>` : ''}<small>, ${esc(
        w.place,
      )}</small></span><span class="role">${esc(w.role)}${w.datesNote ? ` (${esc(w.datesNote)})` : ''}</span></span><span class="dates">${esc(
        w.dates,
      )}</span></div>`;
      const label = wi === 0 ? 'Experience' : '';
      const cls = wi === 0 ? '' : 'thin';
      if (w.groups) {
        return w.groups
          .map((g, gi) =>
            row({
              label: gi === 0 ? label : '',
              cls: gi === 0 ? cls : '',
              main: `${gi === 0 ? head : ''}<p class="when">${esc(g.when)}, ${esc(g.what)}</p>
              ${g.items.map((i) => `<p>${s(i)}</p>`).join('')}
              ${gi === w.groups.length - 1 && w.also ? `<p>${s(w.also)}</p>` : ''}`,
              side: `${gi === 0 ? '<div style="height:5.2mm"></div>' : ''}${figs(g.figs)}`,
            }),
          )
          .join('');
      }
      return row({ label, cls, main: `${head}${w.items.map((i) => `<p>${s(i)}</p>`).join('')}` });
    })
    .join('');

  const interns = row({
    cls: 'thin',
    main: cv.internships
      .map(
        (i) =>
          `<p class="run"><span class="dates">${esc(i.dates)}</span><b>${esc(i.org)}</b>, intern, ${esc(i.place)}. ${s(i.text)}</p>`,
      )
      .join(''),
  });

  const projectRows = cv.projects
    .map((p, pi) =>
      row({
        label: pi === 0 ? 'Own work' : '',
        main: `<p class="run"><span class="dates">${esc(p.dates)}</span><a class="name" href="${p.url}">${esc(p.name)}</a> ${s(p.text)}</p>${
          pi === cv.projects.length - 1 ? `<p>${s(cv.earlier)}</p>` : ''
        }`,
        side: p.fig ? figs([p.fig]) : '',
      }),
    )
    .join('');

  const contests = cv.contests
    .map(([n, y, r]) => `<p><b>${esc(n)}</b> <i>${y}</i> ${esc(r)}</p>`)
    .join('');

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

<section class="grid section" style="row-gap:1.6mm">${projectRows}</section>

<section class="grid section">${row({ label: 'Contests', wide: true, main: `<div class="contests">${contests}</div>` })}</section>

<section class="grid section" style="padding-bottom:0">${row({
    label: 'Education',
    main: cv.education
      .map((e) => `<p class="run"><span class="dates">${esc(e.dates)}</span><b>${esc(e.school)}</b>, ${esc(e.degree)}</p>`)
      .join(''),
  })}${row({
    label: 'Also',
    wide: true,
    main: `<p><b>Talk</b> ${esc(cv.talk)}. <b>Languages</b> ${esc(cv.languages)}.</p><p><b>Stack</b> ${esc(cv.stack)}</p>`,
  })}</section>
</main>`;

  return { title: `${cv.name}, CV (Swiss grid)`, css, body };
}
