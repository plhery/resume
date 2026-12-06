// "Typeset": the LaTeX résumé, set in Latin Modern, from HTML.
import { esc, inline } from '../../content.mjs';

const F = '../node_modules/latex.css/fonts';

const css = `
@font-face { font-family: "Latin Modern"; src: url("${F}/LM-regular.woff2") format("woff2"); }
@font-face { font-family: "Latin Modern"; font-style: italic; src: url("${F}/LM-italic.woff2") format("woff2"); }
@font-face { font-family: "Latin Modern"; font-weight: 700; src: url("${F}/LM-bold.woff2") format("woff2"); }
@font-face { font-family: "Latin Modern"; font-weight: 700; font-style: italic; src: url("${F}/LM-bold-italic.woff2") format("woff2"); }

.sheet { padding: 11mm 17mm 9mm; font: 9.7pt/1.2 "Latin Modern", serif; color: #000; }
.sheet a { color: #0b2a6f; text-decoration: none; }
p { margin: 0; }

header { text-align: center; }
h1 { font-size: 24pt; font-weight: 400; margin: 0 0 1.2mm; letter-spacing: .01em; }
.contact span + span::before { content: "|"; margin: 0 .6em; color: #777; }

.summary { margin-top: 3.2mm; text-align: justify; hyphens: auto; }

h2 { font-size: 12pt; font-weight: 700; margin: 3.2mm 0 1.6mm; padding-bottom: .5mm; border-bottom: .5pt solid #000; }

.entry { margin-bottom: 2mm; }
.line { display: flex; justify-content: space-between; align-items: baseline; gap: 4mm; }
.line .right { white-space: nowrap; }
.group { margin-top: .8mm; font-style: italic; }
.group b { font-style: normal; }
ul { margin: 0; padding: 0 0 0 4.4mm; }
li { text-align: justify; hyphens: auto; padding-left: .4mm; }
li::marker { font-size: 7pt; }
.also { margin-top: .7mm; }

.item { text-align: justify; hyphens: auto; margin-bottom: .55mm; }
.item .right { float: right; margin-left: 5mm; white-space: nowrap; }
.run { text-align: justify; hyphens: auto; }
`;

const s = (t) => inline(t);

export function render(cv) {
  const work = cv.work
    .map(
      (w) => `
<div class="entry">
  <div class="line"><span><b>${esc(w.org)}</b>${w.unit ? `, ${esc(w.unit)}` : ''}. <i>${esc(w.role)}${
    w.datesNote ? ` (${esc(w.datesNote)})` : ''
  }</i></span><span class="right">${esc(w.place)}, ${esc(w.dates)}</span></div>
  ${w.lead ? `<p>${s(w.lead)}</p>` : ''}
  ${(w.groups || [])
    .map(
      (g) => `<p class="group"><b>${esc(g.when)}.</b> ${esc(g.what)}</p>
  <ul>${g.items.map((i) => `<li>${s(i)}</li>`).join('')}</ul>`,
    )
    .join('\n  ')}
  ${w.items ? `<ul>${w.items.map((i) => `<li>${s(i)}</li>`).join('')}</ul>` : ''}
  ${w.also ? `<p class="also">${s(w.also)}</p>` : ''}
</div>`,
    )
    .join('');

  const interns = cv.internships
    .map(
      (i) => `
<p class="item"><span class="right">${esc(i.place)}, ${esc(i.dates)}</span><b>${esc(i.org)}</b>, intern. ${s(i.text)}</p>`,
    )
    .join('');

  const projects = cv.projects
    .map(
      (p) => `
<p class="item"><span class="right">${esc(p.dates)}</span><b><a href="${p.url}">${esc(p.name)}</a></b>. ${s(p.text)}</p>`,
    )
    .join('');

  const contests = cv.contests.map(([n, y, r]) => `<b>${esc(n)}</b> ${y}, ${esc(r)}.`).join(' ');

  const education = cv.education
    .map(
      (e) =>
        `<div class="line"><span><b>${esc(e.school)}</b>. ${esc(e.degree)}</span><span class="right">${esc(e.dates)}</span></div>`,
    )
    .join('');

  const body = `
<main class="sheet">
<header>
  <h1>${esc(cv.name)}</h1>
  <p class="contact"><span>${esc(cv.location)}</span><span><a href="mailto:${cv.email}">${cv.email}</a></span>${cv.links
    .map((l) => `<span><a href="${l.url}">${esc(l.label)}</a></span>`)
    .join('')}</p>
</header>
<p class="summary">${s(cv.summary)}</p>

<h2>Experience</h2>
${work}
${interns}

<h2>Open source and own products</h2>
${projects}
<p class="run">${s(cv.earlier)}</p>

<h2>Programming contests</h2>
<p class="run">${contests}</p>

<h2>Education and more</h2>
${education}
<p><b>Talk.</b> ${esc(cv.talk)}. <b>Languages.</b> ${esc(cv.languages)}.</p>
<p><b>Stack.</b> ${esc(cv.stack)}</p>
</main>`;

  return { title: `${cv.name}, CV (typeset)`, css, body };
}
