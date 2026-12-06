// "Sage sidebar" (HTML): the sidebar of round two, lighter. Mid-tone sage instead of navy,
// short facts only in the sidebar, the summary and the logos in the main column.
import { esc, inline } from '../content.mjs';
import { base, faces, contact, job, intern, project, contest } from '../lib/html.mjs';

const css = `
${faces('Figtree', 'figtree', [400, 500, 600, 700])}
${base}
.sheet {
  --accent: #4f6b5c;
  --sage: #587565;
  --ink: #1f2629;
  --soft: #667077;
  --line: #d6dfd9;
  --bold: 650;
  display: grid;
  grid-template-columns: 60mm 1fr;
  font: 400 8.6pt/1.35 "Figtree", sans-serif;
  color: var(--ink);
}
b { font-weight: 600; }
@media print { .sheet { min-height: 296.6mm; } }

aside { background: var(--sage); color: #fff; padding: 12.4mm 6mm 8mm 10.5mm; --icon: #d5e3da; --icon-bg: var(--sage); }
h1 { font-size: 24pt; line-height: 1.03; font-weight: 600; letter-spacing: -.018em; }
.tag { margin-top: 3mm; font-size: 10pt; line-height: 1.32; font-weight: 500; color: #dfeae3; }
.contact { display: grid; gap: 1.5mm; margin-top: 6mm; font-size: 8.4pt; }
aside h2 { margin: 7.4mm 0 2mm; padding-bottom: 1.1mm; border-bottom: .6pt solid rgba(255, 255, 255, .42); font-size: 10.6pt; line-height: 1.2; font-weight: 600; }
aside .item { margin-bottom: 1.7mm; }
aside .item b { letter-spacing: -.012em; }
aside .dim, aside .sub { color: #e2ebe5; }
aside .group { margin-bottom: 1.6mm; }

main { padding: 12.6mm 12mm 0 9.5mm; }
.intro { font-size: 9.4pt; line-height: 1.4; }
main .job { margin-bottom: 2.5mm; }
main .job.small { margin-bottom: 1.6mm; }
main h2 { margin: 4.2mm 0 2.3mm; font-size: 13pt; line-height: 1.15; font-weight: 600; color: var(--accent); }
.job h3 { font-weight: 650; }
.role, .when { font-weight: 600; }
.three { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2.2mm 6mm; }
.three b { white-space: nowrap; letter-spacing: -.01em; }
.three .item { margin: 0; }
.three .head { padding-bottom: .7mm; margin-bottom: 1mm; border-bottom: .6pt solid var(--line); }
`;

export function render(cv) {
  const [first, last] = cv.name.split(' ');
  const body = `
<div class="sheet">
<aside>
  <h1>${esc(first)}<br>${esc(last)}</h1>
  <p class="tag">${esc(cv.role)}<br>at Google, YouTube</p>
  ${contact(cv)}

  <h2>Education</h2>
  ${cv.education.map((e) => `<p><b>${esc(e.school)}</b>, ${esc(e.dates)}</p><p class="sub">${inline(e.degree)}</p>`).join('')}

  <h2>Programming contests</h2>
  ${cv.contests.map((c) => contest(c, true)).join('\n  ')}

  <h2>Stack</h2>
  ${cv.skills.map(([k, v]) => `<div class="group"><p><b>${esc(k)}</b></p><p class="sub">${esc(v.join(', '))}</p></div>`).join('')}

  <h2>Languages</h2>
  <p class="sub">${esc(cv.languages)}</p>

  <h2>Talk</h2>
  <p class="sub">${inline(cv.talk)}</p>
</aside>

<main>
  <p class="intro">${inline(cv.summary)}</p>

  <h2>Experience</h2>
  ${cv.work.map(job).join('')}
  ${cv.internships.map(intern).join('')}

  <h2>Own products and open source</h2>
  <div class="three">${[...cv.projects, cv.earlierProject].map(project).join('')}</div>
</main>
</div>`;

  return { title: `${cv.name}, CV (sage sidebar)`, css, body };
}
