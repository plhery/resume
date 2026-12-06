// "Plain text": the page is what `curl cv.plhery.com` returns. One size, two weights,
// one highlighter pen.
import { esc, inline } from '../../content.mjs';

const F = '../node_modules/@fontsource/ibm-plex-mono/files';

const css = `
@font-face { font-family: "Plex Mono"; font-weight: 400; src: url("${F}/ibm-plex-mono-latin-400-normal.woff2") format("woff2"); }
@font-face { font-family: "Plex Mono"; font-weight: 400; font-style: italic; src: url("${F}/ibm-plex-mono-latin-400-italic.woff2") format("woff2"); }
@font-face { font-family: "Plex Mono"; font-weight: 600; src: url("${F}/ibm-plex-mono-latin-600-normal.woff2") format("woff2"); }

.sheet {
  --ink: #111;
  --dim: #858b93;
  --pen: #ffe45c;
  padding: 11mm 14mm 8mm;
  font: 400 7.9pt/1.42 "Plex Mono", monospace;
  color: var(--ink);
  font-variant-ligatures: none;
}
.sheet a { text-decoration: underline; text-decoration-color: var(--dim); text-decoration-thickness: .5pt; text-underline-offset: 1.6pt; }
p, h1, h2, h3, ul { margin: 0; padding: 0; font: inherit; }
h1, h2, h3, b { font-weight: 600; }
.dim { color: var(--dim); font-weight: 400; }
mark { background: var(--pen); color: inherit; font-weight: 600; padding: .12em 0; }
.gap { height: .75em; }
.gap2 { height: 1.3em; }
.line { display: flex; justify-content: space-between; align-items: baseline; gap: 2ch; }
.line > :last-child { white-space: nowrap; }
.text { max-width: 108ch; }
ul { list-style: none; }
li { padding-left: 2ch; text-indent: -2ch; }
li::before { content: "- "; color: var(--dim); }
.table { display: grid; column-gap: 2ch; }
`;

const s = (t) => inline(t, { figure: (x) => `<mark>${x}</mark>` });
const h = (level, text, right = '') =>
  `<div class="line"><h${level}><span class="dim">${'#'.repeat(level)} </span>${text}</h${level}><span>${right}</span></div>`;

export function render(cv) {
  const work = cv.work
    .map(
      (w) => `
${h(3, `${esc(w.org)}${w.unit ? `, ${esc(w.unit)}` : ''} <span class="dim">/</span> ${esc(w.role)}`, `${esc(w.place)}, ${esc(w.dates)}`)}
${w.lead ? `<p class="text">${s(w.lead)}</p>` : ''}
${(w.groups || [])
  .map(
    (g) => `<p><b>${esc(g.when)}</b> ${esc(g.what)}</p>
<ul>${g.items.map((i) => `<li>${s(i)}</li>`).join('')}</ul>`,
  )
  .join('\n')}
${w.items ? `<ul>${w.items.map((i) => `<li>${s(i)}</li>`).join('')}</ul>` : ''}
${w.also ? `<p class="text">${s(w.also)}</p>` : ''}
<div class="gap"></div>`,
    )
    .join('');

  const interns = cv.internships
    .map((i) => `<li><b>${esc(i.org)}</b>, intern, ${esc(i.place)}, ${esc(i.dates)}. ${s(i.text)}</li>`)
    .join('');

  const projects = cv.projects
    .map(
      (p) => `
${h(3, `<a href="${p.url}">${esc(p.name)}</a>`, esc(p.dates))}
<p class="text">${s(p.text)}</p>`,
    )
    .join('');

  const half = Math.ceil(cv.contests.length / 2);
  const cell = (c) => (c ? `<span>${esc(c[0])}</span><span class="dim">${c[1]}</span><span>${esc(c[2])}</span>` : '');
  const [first, ...rest] = cv.contests;
  const restHalf = Math.ceil(rest.length / 2);
  const contests =
    `<div class="table" style="grid-template-columns:28ch 4ch 1fr">${cell(first)}</div>` +
    `<div class="table" style="grid-template-columns:28ch 4ch 14ch 25ch 4ch 1fr">${rest.map(cell).join('')}</div>`;

  const body = `
<main class="sheet">
<p class="dim">$ curl cv.plhery.com</p>
<div class="gap"></div>
${h(1, esc(cv.name), `${esc(cv.role)}, ${esc(cv.location)}`)}
<p><a href="mailto:${cv.email}">${cv.email}</a>${cv.links.map((l) => `  <a href="${l.url}">${esc(l.label)}</a>`).join('')}</p>
<div class="gap"></div>
<p class="text">${s(cv.summary)}</p>
<div class="gap2"></div>

${h(2, 'Experience')}
${work}
<ul>${interns}</ul>
<div class="gap2"></div>

${h(2, 'Open source and own products')}
${projects}
<p class="text dim">${s(cv.earlier)}</p>
<div class="gap2"></div>

${h(2, 'Programming contests')}
${contests}
<div class="gap2"></div>

${h(2, 'Education')}
${cv.education.map((e) => `<div class="line"><p><b>${esc(e.school)}</b>, ${esc(e.degree)}</p><span>${esc(e.dates)}</span></div>`).join('')}
<div class="gap2"></div>

${h(2, 'Also')}
<div class="table" style="grid-template-columns:10ch 1fr"><span class="dim">talk</span><span>${esc(cv.talk)}</span><span class="dim">languages</span><span>${esc(cv.languages)}</span><span class="dim">stack</span><span>${esc(cv.stack)}</span></div>
</main>`;

  return { title: `${cv.name}, CV (plain text)`, css, body };
}
