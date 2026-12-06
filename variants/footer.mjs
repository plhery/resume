// "Footer band" (HTML): the two columns of "Columns" in sage, closed by the solid colour
// band of the former CV, which holds the stack, the languages and the talk.
import { esc, inline } from '../content.mjs';
import { base, faces, contact, job, intern, project, contest, education, tags } from '../lib/html.mjs';

const css = `
${faces('Lato', 'lato', [400, 700])}
${faces('Roboto Slab', 'roboto-slab', [700])}
${base}
.sheet {
  --accent: #4f6b5c;
  --ink: #22262b;
  --soft: #636a72;
  --line: #d3d8dd;
  display: flex;
  flex-direction: column;
  padding: 10.4mm 13mm 0;
  font: 400 8.6pt/1.33 "Lato", sans-serif;
  color: var(--ink);
}
@media print { .sheet { min-height: 296.6mm; } }

h1 { font: 700 27pt/1.07 "Roboto Slab", serif; }
.tag { margin-top: 2mm; font-size: 11.6pt; font-weight: 700; color: var(--accent); }
.intro { margin-top: 2.4mm; font-size: 9.4pt; line-height: 1.36; }
.contact { display: flex; flex-wrap: wrap; gap: 1mm 5mm; margin-top: 2.8mm; font-size: 7.8pt; }

.cols { display: grid; grid-template-columns: 113mm 62mm; justify-content: space-between; margin-top: 4.4mm; }
.wide { font-size: 9pt; line-height: 1.31; }
.wide .job { margin-bottom: 2.4mm; }
.wide .job.small { margin-bottom: 1.7mm; }
h2 { font: 700 11.8pt/1.17 "Roboto Slab", serif; letter-spacing: -.012em; white-space: nowrap; color: var(--accent); padding-bottom: 1mm; border-bottom: 1.3pt solid var(--accent); margin-bottom: 2.6mm; }
.narrow h2:not(:first-child) { margin-top: 4.4mm; }

.band { display: grid; grid-template-columns: 56mm 46mm 62mm; justify-content: space-between; margin: auto -13mm 0; padding: 4.2mm 13mm 5.6mm; background: var(--accent); color: #fff; }
.band h2 { color: #fff; border-bottom: .9pt solid rgba(255, 255, 255, .6); margin-bottom: 2.2mm; }
.band .tags li { border-color: rgba(255, 255, 255, .7); }
`;

export function render(cv) {
  const body = `
<main class="sheet">
<header>
  <h1>${esc(cv.name)}</h1>
  <p class="tag">${esc(cv.tagline)}</p>
  <p class="intro">${inline(cv.summary)}</p>
  ${contact(cv)}
</header>

<div class="cols">
  <section class="wide">
    <h2>Experience</h2>
    ${cv.work.map(job).join('')}
    ${cv.internships.map(intern).join('')}
  </section>
  <section class="narrow">
    <h2>Own products and open source</h2>
    ${[...cv.projects, cv.earlierProject].map(project).join('\n    ')}
    <h2>Programming contests</h2>
    ${cv.contests.map((c) => contest(c)).join('\n    ')}
    <h2>Education</h2>
    ${education(cv.education[0])}
  </section>
</div>

<footer class="band">
  <section><h2>Stack</h2>${tags(cv)}</section>
  <section><h2>Languages</h2>${cv.spoken.map(([l, lvl]) => `<p>${esc(l)} (${esc(lvl)})</p>`).join('')}</section>
  <section><h2>Talk</h2><p>${inline(cv.talk)}</p></section>
</footer>
</main>`;

  return { title: `${cv.name}, CV (footer band)`, css, body };
}
