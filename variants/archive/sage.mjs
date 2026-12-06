// "Sage" (HTML): the former CV grown up. Same sage green, employer logos and
// full-width colour band, on one page.
import { esc, inline } from '../../content.mjs';
import { icons, contactItems } from '../../lib/icons.mjs';

const F = '../node_modules/@fontsource-variable/figtree/files';

const css = `
@font-face { font-family: "Figtree"; font-weight: 300 900; src: url("${F}/figtree-latin-wght-normal.woff2") format("woff2-variations"); }
@font-face { font-family: "Figtree"; font-style: italic; font-weight: 300 900; src: url("${F}/figtree-latin-wght-italic.woff2") format("woff2-variations"); }

.sheet {
  --ink: #1f2629;
  --sage: #557062;
  --soft: #69737a;
  --line: #dbe4de;
  padding: 11mm 14mm 0;
  font: 400 8.6pt/1.36 "Figtree", sans-serif;
  color: var(--ink);
}
p, h1, h2, h3, ul { margin: 0; padding: 0; }
ul { list-style: none; }
.sheet a { text-decoration: none; }
.sheet p a { text-decoration: underline; text-decoration-color: var(--sage); text-decoration-thickness: .6pt; text-underline-offset: 1.6pt; }
b { font-weight: 650; }

h1 { font-size: 25pt; line-height: 1; font-weight: 600; letter-spacing: -.015em; }
.tag { margin-top: 1.8mm; font-size: 11pt; font-weight: 600; color: var(--sage); }
.intro { margin-top: 1.6mm; font-size: 9.2pt; line-height: 1.36; max-width: 166mm; }
.contact { display: flex; flex-wrap: wrap; gap: 1mm 5.5mm; margin-top: 2.6mm; font-size: 8.4pt; }
.contact li { display: flex; align-items: center; gap: 1.3mm; }
.ico { width: 3.2mm; height: 3.2mm; flex: none; color: var(--sage); }

h2 { font-size: 13pt; line-height: 1.1; font-weight: 500; color: var(--sage); margin: 4mm 0 2.3mm; }

.job { display: grid; grid-template-columns: 8.6mm 1fr; column-gap: 3.6mm; margin-bottom: 2.2mm; }
.job.small { margin-bottom: 1.5mm; }
.logo { display: block; width: 8.6mm; height: 8.6mm; border-radius: 1.3mm; }
.logo.outline { box-shadow: 0 0 0 .5pt #cfd8d2; }
.small .logo { width: 5.6mm; height: 5.6mm; margin: .3mm 0 0 3mm; border-radius: 1mm; }
.head { display: flex; justify-content: space-between; align-items: baseline; gap: 4mm; }
h3 { font-size: 10.3pt; line-height: 1.25; font-weight: 650; }
h3 .role { margin-left: 2.4mm; font-size: 9.4pt; font-weight: 550; color: var(--sage); }
.dates { font-size: 8.1pt; color: var(--soft); white-space: nowrap; font-weight: 400; }
.when { margin-top: 1.1mm; font-weight: 650; }
.when i { font-style: normal; color: var(--sage); margin-right: 1.4mm; }
.dots li { position: relative; padding-left: 3.4mm; }
.dots li::before { content: ""; position: absolute; left: .5mm; top: .56em; width: 1.05mm; height: 1.05mm; border-radius: 50%; background: var(--sage); }
.also { margin-top: .8mm; color: var(--soft); }

.band { margin: 3mm -14mm 0; padding: 4mm 14mm 4.6mm; background: var(--sage); color: #fff; --icon-bg: var(--sage); }
.band h2 { margin: 0 0 2.4mm; color: #fff; }
.three { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2.8mm 7mm; }
.three h3 { display: flex; justify-content: space-between; align-items: baseline; font-size: 9.6pt; padding-bottom: .7mm; margin-bottom: 1mm; border-bottom: .6pt solid rgba(255, 255, 255, .55); }
.three .dates { color: rgba(255, 255, 255, .86); }
.three p { line-height: 1.34; }

.foot { display: grid; grid-template-columns: 1.62fr 1fr; column-gap: 10mm; }
.foot h2 { margin-top: 4mm; margin-bottom: 1.7mm; font-size: 11.5pt; }
.contests i { font-style: normal; color: var(--soft); margin: 0 2.2mm 0 1mm; }
.edu { display: grid; grid-template-columns: 7mm 1fr; column-gap: 3mm; align-items: start; }
.edu .logo { width: 7mm; height: 7mm; border-radius: 1mm; margin-top: .4mm; }
.more { margin-top: 2.2mm; padding: 1.8mm 0 6mm; border-top: .6pt solid var(--line); }
.more span { color: var(--sage); font-weight: 600; margin-right: 1.6mm; }
.more span:not(:first-child) { margin-left: 6mm; }
`;

const s = (t) => inline(t);
const logo = (name) =>
  `<img class="logo${name === 'google' || name === 'criteo' ? ' outline' : ''}" src="logos/${name}.png" alt="">`;
const dots = (items) => `<ul class="dots">${items.map((i) => `<li>${s(i)}</li>`).join('')}</ul>`;

export function render(cv) {
  const contact = contactItems(cv)
    .map((c) => `<li>${icons[c.icon]}${c.url ? `<a href="${c.url}">${esc(c.text)}</a>` : esc(c.text)}</li>`)
    .join('');

  const work = cv.work
    .map(
      (w) => `
<article class="job">
  ${logo(w.logo)}
  <div>
    <div class="head"><h3>${esc(w.org)}${w.unit ? `, ${esc(w.unit)}` : ''}<span class="role">${esc(w.role)}${
      w.datesNote ? ` (${esc(w.datesNote)})` : ''
    }</span></h3><span class="dates">${esc(w.place)}, ${esc(w.dates)}</span></div>
    ${(w.groups || []).map((g) => `<p class="when"><i>${esc(g.when)}</i>${esc(g.what)}</p>${dots(g.items)}`).join('\n    ')}
    ${w.items ? dots(w.items) : ''}
    ${w.also ? `<p class="also">${s(w.also)}</p>` : ''}
  </div>
</article>`,
    )
    .join('');

  const interns = cv.internships
    .map(
      (i) => `
<article class="job small">
  ${logo(i.logo)}
  <div><div class="head"><p><b>${esc(i.org)}</b>, intern. ${s(i.text)}</p><span class="dates">${esc(i.place)}, ${esc(i.dates)}</span></div></div>
</article>`,
    )
    .join('');

  const cell = (p) =>
    `<div><h3><span>${p.url ? `<a href="${p.url}">${esc(p.name)}</a>` : esc(p.name)}</span><span class="dates">${esc(p.dates)}</span></h3><p>${s(
      p.short || p.text,
    )}</p></div>`;

  const body = `
<main class="sheet">
<header>
  <h1>${esc(cv.name)}</h1>
  <p class="tag">${esc(cv.tagline)}</p>
  <p class="intro">${s(cv.summary)}</p>
  <ul class="contact">${contact}</ul>
</header>

<h2>Work experience</h2>
${work}
${interns}

<section class="band">
  <h2>Own products and open source</h2>
  <div class="three">${[...cv.projects, cv.earlierProject].map(cell).join('')}</div>
</section>

<div class="foot">
  <section>
    <h2>Programming contests</h2>
    <div class="contests">${cv.contests.map(([n, y, r]) => `<p><b>${esc(n)}</b><i>${y}</i>${esc(r)}</p>`).join('')}</div>
  </section>
  <section>
    <h2>Education</h2>
    ${cv.education
      .map(
        (e) =>
          `<div class="edu">${logo(e.logo)}<div><div class="head"><b>${esc(e.school)}</b><span class="dates">${esc(e.dates)}</span></div><p>${esc(
            e.degree,
          )}</p></div></div>`,
      )
      .join('')}
  </section>
</div>
<div class="more">
  <p><span>Talk</span>${esc(cv.talk)}<span>Languages</span>${esc(cv.languages)}</p>
  <p><span>Stack</span>${esc(cv.stack)}</p>
</div>
</main>`;

  return { title: `${cv.name}, CV (sage)`, css, body };
}
