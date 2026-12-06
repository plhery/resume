// "Two tracks": the career drawn as an editing timeline, employers on one track and
// own products on the other, then the page splits the same way.
import { esc, inline } from '../../content.mjs';

const F = '../node_modules/@fontsource-variable/instrument-sans/files';

const css = `
@font-face { font-family: "Instrument Sans"; font-weight: 400 700; font-stretch: 75% 100%; src: url("${F}/instrument-sans-latin-standard-normal.woff2") format("woff2-variations"); }
@font-face { font-family: "Instrument Sans"; font-style: italic; font-weight: 400 700; font-stretch: 75% 100%; src: url("${F}/instrument-sans-latin-standard-italic.woff2") format("woff2-variations"); }

.sheet {
  --ink: #14181a;
  --pine: #0d5a4a;
  --tint: #d9eae3;
  --soft: #586169;
  --line: #c3cfca;
  padding: 11mm 13mm 8mm;
  font: 400 8.5pt/1.34 "Instrument Sans", sans-serif;
  font-stretch: 96%;
  color: var(--ink);
}
.sheet a { text-decoration: underline; text-decoration-color: var(--pine); text-decoration-thickness: .6pt; text-underline-offset: 1.5pt; }
p { margin: 0; }
b { font-weight: 700; }

.top { display: flex; justify-content: space-between; align-items: flex-end; gap: 8mm; }
h1 { margin: 0 0 1.8mm; font-size: 26pt; line-height: 1; font-weight: 700; letter-spacing: -.02em; }
.intro { font-size: 9.4pt; line-height: 1.33; max-width: 126mm; }
.contact { margin: 0; padding: 0; list-style: none; text-align: right; font-size: 7.8pt; line-height: 1.42; white-space: nowrap; }

/* Timeline */
.tl { margin: 4.6mm 0 4.2mm; display: grid; grid-template-columns: 17mm 1fr; row-gap: .9mm; align-items: center; }
.tl .lane { font-size: 6.9pt; color: var(--soft); }
.tl .track { position: relative; height: 4.5mm; }
.tl .track.notes { height: 2.5mm; }
.clip { position: absolute; top: 0; bottom: 0; box-sizing: border-box; border-radius: .9mm; font-size: 6.9pt; font-weight: 650; line-height: 4.5mm; padding-left: 1.3mm; white-space: nowrap; overflow: hidden; }
.clip.work { background: var(--pine); color: #fff; }
.clip.study { border: .7pt solid var(--pine); color: var(--pine); line-height: calc(4.5mm - 1.4pt); }
.clip.own { background: var(--tint); color: #0a4034; }
.clip.small { padding: 0; }
.before { position: absolute; top: 0; line-height: 4.5mm; font-size: 6.9pt; font-weight: 650; color: #0a4034; transform: translateX(-100%); padding-right: 1.2mm; white-space: nowrap; }
.note { position: absolute; top: 0; font-size: 6.3pt; line-height: 2.5mm; color: var(--soft); transform: translateX(-50%); white-space: nowrap; }
.axis { position: relative; height: 4.2mm; border-top: .5pt solid var(--line); margin-top: .4mm; }
.axis span { position: absolute; top: 1.4mm; font-size: 6.3pt; line-height: 1; color: var(--soft); transform: translateX(-50%); font-variant-numeric: tabular-nums; }
.axis i { position: absolute; top: 0; height: .9mm; border-left: .5pt solid var(--line); }

/* Two columns */
.cols { display: grid; grid-template-columns: 1fr 66mm; column-gap: 7mm; }
h2 { margin: 0 0 1.8mm; padding-bottom: .8mm; font-size: 9.6pt; font-weight: 700; color: var(--pine); border-bottom: .7pt solid var(--pine); }
h2:not(:first-child) { margin-top: 3.2mm; }
.entry { margin-bottom: 2.2mm; }
.head { display: flex; justify-content: space-between; align-items: baseline; gap: 3mm; }
.org { font-size: 9.6pt; font-weight: 700; }
.org small { font-size: inherit; font-weight: 400; }
.dates { font-size: 7.5pt; color: var(--soft); white-space: nowrap; font-variant-numeric: tabular-nums; }
.role { font-weight: 600; margin-bottom: .5mm; }
.when { font-weight: 700; margin-top: 1mm; }
.dots { margin: 0; padding: 0; list-style: none; }
.dots li { padding-left: 3mm; margin-top: .45mm; }
.dots li::before { content: ""; display: inline-block; width: 1.2mm; height: .75mm; margin: 0 1.4mm 0 -2.6mm; vertical-align: .22em; border-radius: .3mm; background: var(--pine); }
.proj { margin-bottom: 1.8mm; }
.proj .org { font-size: 8.8pt; }
.small-entry { margin-bottom: 1.1mm; }
.contests p { display: flex; justify-content: space-between; align-items: baseline; gap: 2mm; margin-bottom: .5mm; }
`;

const s = (t) => inline(t);
const dots = (items) => `<ul class="dots">${items.map((i) => `<li>${s(i)}</li>`).join('')}</ul>`;

export function render(cv) {
  const { from, to, study, work, notes, projects } = cv.timeline;
  const x = (y) => ((y - from) / (to - from)) * 100;
  const pct = (n) => `${n.toFixed(3)}%`;
  const clip = (c, kind) => {
    const bare = c.small || c.labelBefore;
    const box = `<span class="clip ${kind}${bare ? ' small' : ''}" style="left:${pct(x(c.start))};width:${pct(
      x(c.end) - x(c.start),
    )}">${bare ? '' : esc(c.label)}</span>`;
    return c.labelBefore ? `<span class="before" style="left:${pct(x(c.start))}">${esc(c.label)}</span>${box}` : box;
  };
  const years = [];
  for (let y = from; y < to; y++) years.push(y);

  const timeline = `
<div class="tl" aria-hidden="true">
  <span class="lane">Study</span><div class="track">${study.map((c) => clip(c, 'study')).join('')}</div>
  <span class="lane">Employers</span><div class="track">${work.map((c) => clip(c, 'work')).join('')}</div>
  <span></span><div class="track notes">${notes
    .map((n) => `<span class="note" style="left:${pct(x(n.at))}">${esc(n.label)}</span>`)
    .join('')}</div>
  ${projects
    .map(
      (lane, i) =>
        `<span class="lane">${i === 0 ? 'Own products' : ''}</span><div class="track">${lane.map((c) => clip(c, 'own')).join('')}</div>`,
    )
    .join('\n  ')}
  <span></span><div class="axis">${years
    .map((y) => `<i style="left:${pct(x(y))}"></i>${y % 2 === 0 ? `<span style="left:${pct(x(y))}">${y}</span>` : ''}`)
    .join('')}</div>
</div>`;

  const workHtml = cv.work
    .map(
      (w) => `
<div class="entry">
  <div class="head"><span class="org">${esc(w.org)}${w.unit ? `<small>, ${esc(w.unit)}</small>` : ''}<small>, ${esc(w.place)}</small></span><span class="dates">${esc(w.dates)}</span></div>
  <p class="role">${esc(w.role)}${w.datesNote ? ` (${esc(w.datesNote)})` : ''}</p>
  ${w.lead ? `<p>${s(w.lead)}</p>` : ''}
  ${(w.groups || []).map((g) => `<p class="when">${esc(g.when)}, ${esc(g.what)}</p>${dots(g.items)}`).join('\n  ')}
  ${w.items ? dots(w.items) : ''}
  ${w.also ? `<p style="margin-top:1mm">${s(w.also)}</p>` : ''}
</div>`,
    )
    .join('');

  const interns = cv.internships
    .map(
      (i) => `
<div class="small-entry"><div class="head"><span><b>${esc(i.org)}</b>, intern, ${esc(i.place)}</span><span class="dates">${esc(i.dates)}</span></div><p>${s(i.text)}</p></div>`,
    )
    .join('');

  const projectsHtml = cv.projects
    .map(
      (p) => `
<div class="proj"><div class="head"><span class="org"><a href="${p.url}">${esc(p.name)}</a></span><span class="dates">${esc(p.dates)}</span></div><p>${s(p.text)}</p></div>`,
    )
    .join('');

  const contests = cv.contests
    .map(([n, y, r]) => `<p><span><b>${esc(n)}</b> ${esc(r)}</span><span class="dates">${y}</span></p>`)
    .join('');

  const body = `
<main class="sheet">
<div class="top">
  <div>
    <h1>${esc(cv.name)}</h1>
    <p class="intro">${s(cv.summary)}</p>
  </div>
  <ul class="contact">
    <li>${esc(cv.role)}, ${esc(cv.location)}</li>
    <li><a href="mailto:${cv.email}">${cv.email}</a></li>
    ${cv.links.map((l) => `<li><a href="${l.url}">${esc(l.label)}</a></li>`).join('')}
  </ul>
</div>
${timeline}
<div class="cols">
  <div>
    <h2>At work</h2>
    ${workHtml}
    ${interns}
  </div>
  <div>
    <h2>On my own</h2>
    ${projectsHtml}
    <p>${s(cv.earlier)}</p>
    <h2>Programming contests</h2>
    <div class="contests">${contests}</div>
    <h2>Education</h2>
    ${cv.education
      .map(
        (e) =>
          `<div class="small-entry"><div class="head"><b>${esc(e.school)}</b><span class="dates">${esc(e.dates)}</span></div><p>${esc(e.degree)}</p></div>`,
      )
      .join('')}
    <h2>Also</h2>
    <p><b>Talk</b> ${esc(cv.talk)}</p>
    <p><b>Languages</b> ${esc(cv.languages)}</p>
    <p><b>Stack</b> ${esc(cv.stack)}</p>
  </div>
</div>
</main>`;

  return { title: `${cv.name}, CV (two tracks)`, css, body };
}
