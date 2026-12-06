// "Card" (HTML): the lightest sidebar. Only the name card is solid colour; the rest of
// the left column is a pale grey, and the work keeps the wide column and the logos.
import { esc, inline } from '../content.mjs';
import { base, faces, contact, job, intern, project, contest, education, tags } from '../lib/html.mjs';

const css = `
${faces('Instrument Sans', 'instrument-sans', [400, 500, 600, 700])}
${base}
.sheet {
  --accent: #a3242b;
  --ink: #1f2226;
  --soft: #646a71;
  --line: #d6d9dd;
  --bold: 650;
  display: grid;
  grid-template-columns: 63mm 1fr;
  font: 400 8.45pt/1.35 "Instrument Sans", sans-serif;
  color: var(--ink);
}
b { font-weight: 600; }
@media print { .sheet { min-height: 296.6mm; } }

aside { background: #f2f3f5; }
.card { background: var(--accent); color: #fff; padding: 12.4mm 7mm 8mm 11mm; --icon: #f6d3d5; --icon-bg: var(--accent); }
h1 { font-size: 25pt; line-height: 1.02; font-weight: 700; letter-spacing: -.025em; }
.tag { margin-top: 3mm; font-size: 9.8pt; line-height: 1.32; font-weight: 500; color: #fbe3e4; }
.contact { display: grid; gap: 1.5mm; margin-top: 6mm; font-size: 8.2pt; }
.rest { padding: .6mm 7mm 8mm 11mm; }
aside h2 { margin: 6.6mm 0 2mm; font-size: 10.6pt; line-height: 1.2; font-weight: 700; color: var(--accent); }
aside .item { margin-bottom: 1.8mm; }
aside .dim { color: var(--soft); }
aside .tags li { background: #fff; }
aside .tags + p { margin-top: 2mm; }
.edu { grid-template-columns: 1fr; }
.edu .logo { display: none; }

main { padding: 12.6mm 12mm 0 9.5mm; }
.intro { font-size: 9.3pt; line-height: 1.4; }
main .job { margin-bottom: 2.4mm; }
main .job.small { margin-bottom: 1.6mm; }
main h2 { margin: 4.2mm 0 2.4mm; padding-bottom: 1.1mm; border-bottom: 1.2pt solid var(--accent); font-size: 12.6pt; line-height: 1.15; font-weight: 700; letter-spacing: -.01em; color: var(--accent); }
.job h3 { font-weight: 700; }
.role, .when { font-weight: 600; }
.two { display: grid; grid-template-columns: 1fr 1fr; gap: 1.9mm 8mm; }
.two .item { margin: 0; }
`;

export function render(cv) {
  const [first, last] = cv.name.split(' ');
  const body = `
<div class="sheet">
<aside>
  <div class="card">
    <h1>${esc(first)}<br>${esc(last)}</h1>
    <p class="tag">${esc(cv.role)}<br>at Google, YouTube</p>
    ${contact(cv)}
  </div>
  <div class="rest">
    <h2>Education</h2>
    ${education(cv.education[0])}

    <h2>Programming contests</h2>
    ${cv.contests.map((c) => contest(c, true)).join('\n    ')}

    <h2>Stack and languages</h2>
    ${tags(cv)}
    <p>${esc(cv.languages)}</p>

    <h2>Talk</h2>
    <p>${inline(cv.talk)}</p>
  </div>
</aside>

<main>
  <p class="intro">${inline(cv.summary)}</p>

  <h2>Experience</h2>
  ${cv.work.map(job).join('')}
  ${cv.internships.map(intern).join('')}

  <h2>Own products and open source</h2>
  <div class="two">${[...cv.projects, cv.earlierProject].map(project).join('')}</div>
</main>
</div>`;

  return { title: `${cv.name}, CV (card)`, css, body };
}
