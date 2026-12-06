// The web page: the same CV as the PDF, laid out for a screen. One column on a phone, two
// on a wide screen. Sizes are in rem, so the page follows the reader's text size.
import { plain } from '../content.mjs';
import { icons } from '../lib/icons.mjs';
import { theme } from '../lib/theme.mjs';

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ESC[c]);

// Marks hyphenated words such as "drop-offs" in a piece of HTML, so that a line does not
// end on "drop-" where the screen is wide enough. Tags, and the addresses in them, are left alone.
const whole = (html) =>
  html.replace(/(<[^>]*>)|[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)+/gu, (word, tag) => tag ?? `<span class="nb">${word}</span>`);

// Renders the inline markup of content.mjs. Names and figures are both bold; a figure also
// stays on one line where the screen is wide enough. A link looks like the text around it
// and is underlined on hover; [[text]](url) is the one that is always underlined.
const inline = (s) =>
  whole(
    esc(s)
      .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
      .replace(/==(.+?)==/g, '<b class="fig">$1</b>')
      .replace(/\[\[(.+?)\]\]\((.+?)\)/g, '<a class="shown" href="$2">$1</a>')
      .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>'),
  );

const link = (url, text) => (url ? `<a href="${esc(url)}">${esc(text)}</a>` : esc(text));

// The logo repeats the link on the name beside it, so it is skipped by keyboards and screen readers.
const mark = (o) =>
  `<a class="mark" href="${esc(o.url)}" tabindex="-1" aria-hidden="true"><img class="logo" src="logos/${o.logo}.png" alt="" width="40" height="40"></a>`;

const dots = (items) => `<ul class="dots">${items.map((i) => `<li>${inline(i)}</li>`).join('')}</ul>`;

const job = (w) => `
<article class="job">
  ${mark(w)}
  <div class="head">
    <h3>${link(w.url, w.org)}${w.unit ? `<span>, ${link(w.unitUrl, w.unit)}</span>` : ''}</h3>
    <p class="role">${esc(w.role)}${w.datesNote ? ` <span>(${esc(w.datesNote)})</span>` : ''}</p>
    <p class="dates">${esc(w.place)}, ${esc(w.dates)}</p>
  </div>
  <div class="body">
    ${w.groups ? w.groups.map((g) => `<p class="when">${esc(g.when)}, ${esc(g.what)}</p>${dots(g.items)}`).join('\n    ') : dots(w.items)}
    ${w.also ? `<p class="also">${inline(w.also)}</p>` : ''}
  </div>
</article>`;

// A smaller row with a logo: an internship or a school.
const row = (o, title, dates, text) => `
<article class="job small">
  ${mark(o)}
  <div class="head"><h3>${title}</h3><p class="dates">${esc(dates)}</p></div>
  <div class="body"><p>${inline(text)}</p></div>
</article>`;

const item = (title, dates, text) =>
  `<div class="item"><div class="head"><h3>${title}</h3><p class="dates">${esc(dates)}</p></div><p>${text}</p></div>`;

const contact = (cv) =>
  [
    ['pin', esc(cv.location)],
    ...(cv.phone ? [['phone', `<a href="tel:${cv.phone.replace(/\s/g, '')}">${esc(cv.phone)}</a>`]] : []),
    ['mail', `<a href="mailto:${esc(cv.email)}">${esc(cv.email)}</a>`],
    // cv.links[0] is this page.
    ['github', `<a href="${esc(cv.links[1].url)}">${esc(cv.links[1].label)}</a>`],
    ['linkedin', `<a href="${esc(cv.links[2].url)}">${esc(cv.links[2].label)}</a>`],
  ]
    .map(([icon, html]) => `<li>${icons[icon]}${html}</li>`)
    .join('\n      ');

const css = `
@font-face { font-family: "CV Sans"; font-weight: 400; font-display: swap; src: url("fonts/cv-sans-400.woff2") format("woff2"); }
@font-face { font-family: "CV Sans"; font-weight: 700; font-display: swap; src: url("fonts/cv-sans-700.woff2") format("woff2"); }
@font-face { font-family: "Roboto Slab"; font-weight: 700; font-display: swap; src: url("fonts/roboto-slab-700.woff2") format("woff2"); }

:root { --accent: #${theme.accent}; --ink: #${theme.ink}; --soft: #${theme.soft}; --line: #${theme.rule}; --bg: #fff; color-scheme: only light; }
*, *::before, *::after { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; text-size-adjust: 100%; }
/* The sizes and the leading follow the PDF's type scale (body 1, dates .875, summary 1.05,
   employer 1.2, tagline 1.3, section heading 1.33, name 3), with a little more air between
   lines for a screen. The text is drawn at its true weight: macOS thickens it otherwise. */
body { margin: 0; background: var(--bg); color: var(--ink); font: 400 1rem/1.4 "CV Sans", Lato, "Helvetica Neue", Helvetica, Arial, sans-serif; font-kerning: normal; font-synthesis: none; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
p, li { text-wrap: pretty; }
h1, h2, h3, p, ul { margin: 0; padding: 0; font-size: inherit; font-weight: inherit; }
ul { list-style: none; }
b { font-weight: 700; }
.shown { white-space: nowrap; }
a { color: inherit; text-decoration: none; }
a:hover, a.shown { text-decoration: underline; text-decoration-color: var(--accent); text-decoration-thickness: 1px; text-underline-offset: .2em; }
a.shown:hover { text-decoration-thickness: 2px; }
a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; border-radius: 2px; }
.ico { width: 1em; height: 1em; flex: none; }

/* 64rem gives the two columns the PDF's proportions: about 65 characters a line in the experience. */
.page { max-width: 64rem; margin: 0 auto; padding: 1.75rem 1.25rem 3rem; }

/* The header: on a phone the portrait sits above the name; from 40rem it moves to the right of it. */
.photo { display: block; width: 5.5rem; height: 5.5rem; margin-bottom: 1.1rem; border-radius: 50%; object-fit: cover; }
h1 { font: 700 2.25rem/1.1 "Roboto Slab", Rockwell, Georgia, serif; }
.tagline { margin-top: .5rem; font-size: 1.15rem; line-height: 1.3; font-weight: 700; color: var(--accent); }
.summary { margin-top: .85rem; max-width: 41rem; font-size: 1.05rem; line-height: 1.46; }
.reach { margin-top: 1rem; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1.2rem 2rem; }
.contact { display: flex; flex-wrap: wrap; gap: .45rem 1.6rem; font-size: .95rem; }
.contact li { display: flex; align-items: center; gap: .45rem; }
.contact .ico { color: var(--accent); }
.pdf { display: inline-flex; align-items: center; gap: .5rem; padding: .6rem 1rem; border-radius: .4rem; background: var(--accent); color: #fff; font-weight: 700; line-height: 1.25; text-decoration: none; }
.pdf:hover { filter: brightness(.88); text-decoration: none; }
.pdf:focus-visible { outline-offset: 3px; border-radius: .4rem; }

.cols { margin-top: 2.25rem; display: grid; grid-template-columns: minmax(0, 1fr); row-gap: 2.25rem; }
section { margin-bottom: 2.25rem; }
section:last-child { margin-bottom: 0; }
h2 { margin-bottom: 1rem; padding-bottom: .35rem; border-bottom: 2px solid var(--accent); font: 700 1.33rem/1.25 "Roboto Slab", Rockwell, Georgia, serif; color: var(--accent); }

/* A job: the logo, the heading beside it and the text. On a phone the text runs under the logo, full width. */
.job { display: grid; grid-template-columns: 2.5rem minmax(0, 1fr); column-gap: .85rem; margin-top: 1.5rem; }
h2 + .job { margin-top: 0; }
.logo { display: block; width: 2.5rem; height: 2.5rem; border-radius: .45rem; box-shadow: 0 0 0 1px var(--line); }
.head h3 { font-size: 1.2rem; line-height: 1.3; font-weight: 700; }
.head h3 span { font-weight: 400; }
.role { font-weight: 700; color: var(--accent); }
.role span { font-weight: 400; color: var(--ink); }
.dates { font-size: .875em; color: var(--soft); white-space: nowrap; }
.body { grid-column: 1 / -1; margin-top: .6rem; }
.when { margin-top: .6rem; font-weight: 700; }
.when:first-child { margin-top: 0; }
.dots li { position: relative; margin-top: .12rem; padding-left: 1.05rem; }
.dots li::before { content: ""; position: absolute; left: .22rem; top: .59em; width: .3rem; height: .3rem; border-radius: 50%; background: var(--accent); }
.also { margin-top: .5rem; color: var(--soft); }

/* Smaller rows: internships, the school, side projects and contests. Name and dates share a line. */
.job.small { margin-top: 1.15rem; }
.job.small .logo { width: 1.9rem; height: 1.9rem; margin-left: .6rem; border-radius: .35rem; }
.job.small .head, .item .head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; column-gap: 1rem; }
.job.small .head { align-self: center; }
.job.small h3, .item h3 { font-size: 1em; line-height: inherit; }
.job.small .body { margin-top: .35rem; }
.item { margin-top: .8rem; }
h2 + .item { margin-top: 0; }
.skills p { margin-top: .4rem; }
.skills p:first-of-type { margin-top: 0; }
.skills b { margin-right: .5rem; }

@media (min-width: 34rem) {
  /* A figure and a hyphenated word stay on one line, except on a phone, where that leaves lines too short. */
  .fig, .nb { white-space: nowrap; }
  .job { grid-template-rows: auto 1fr; }
  .mark { grid-row: 1 / span 2; }
  .job .body { grid-column: 2; margin-top: .25rem; }
  .job.small .body { margin-top: 0; }
  .job.small .head { align-self: auto; }
  .job:not(.small) .head { display: grid; grid-template-columns: minmax(0, 1fr) auto; grid-template-areas: "org dates" "role role"; column-gap: 1rem; align-items: baseline; }
  .job:not(.small) h3 { grid-area: org; }
  .job:not(.small) .role { grid-area: role; }
  .job:not(.small) .dates { grid-area: dates; }
}
@media (min-width: 40rem) {
  .page { padding: 3rem 2.5rem 4rem; }
  h1 { font-size: 3rem; }
  .tagline { font-size: 1.3rem; }
  .top { display: grid; grid-template-columns: minmax(0, 1fr) auto; column-gap: 2.5rem; }
  .photo { grid-column: 2; grid-row: 1; width: 8rem; height: 8rem; margin: .25rem 0 0; }
  .intro { grid-column: 1; grid-row: 1; }
  .reach { grid-column: 1 / -1; }
}
/* Between a phone and a laptop the short sections sit side by side under the experience. */
@media (min-width: 40rem) and (max-width: 61.99rem) {
  .side { columns: 2; column-gap: 2.5rem; }
  .side section { break-inside: avoid; }
}
@media (min-width: 62rem) {
  .cols { grid-template-columns: minmax(0, 1.8fr) minmax(0, 1fr); column-gap: 3.25rem; }
  /* As in the PDF, the narrow column is set a touch smaller than the experience. */
  .side { font-size: .95rem; }
}
@media print {
  .pdf { display: none; }
  .page { max-width: none; padding: 0; }
}
`;

// The page as one HTML string. pdf is the file name of the PDF next to it; card is the
// link preview card: its path next to the page, its width and its height.
export const page = (cv, { pdf, card }) => {
  const url = `${cv.links[0].url}/`;
  const title = `${cv.name}, ${cv.tagline}`;
  const description = plain(cv.summary);
  const [city, country] = cv.location.split(', ');
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: cv.name,
    jobTitle: cv.role,
    worksFor: { '@type': 'Organization', name: cv.work[0].org },
    alumniOf: { '@type': 'CollegeOrUniversity', name: cv.education[0].school },
    address: { '@type': 'PostalAddress', addressLocality: city, addressCountry: country },
    url,
    image: `${url}photo.jpg`,
    sameAs: cv.links.slice(1).map((l) => l.url),
  };

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<link rel="alternate" type="application/pdf" href="${esc(pdf)}" title="${esc(cv.name)}, CV (PDF)">
<link rel="icon" type="image/png" href="favicon.png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta name="theme-color" content="#ffffff">
<meta property="og:type" content="profile">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${url}${esc(card.path)}">
<meta property="og:image:width" content="${card.width}">
<meta property="og:image:height" content="${card.height}">
<meta property="og:image:alt" content="The top of ${esc(cv.name)}’s CV">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="fonts/cv-sans-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/cv-sans-700.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/roboto-slab-700.woff2" as="font" type="font/woff2" crossorigin>
<style>${css}</style>
<script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>
</head>
<body>
<div class="page">
<header class="top">
  <img class="photo" src="photo.jpg" alt="Portrait of ${esc(cv.name)}" width="520" height="520">
  <div class="intro">
    <h1>${esc(cv.name)}</h1>
    <p class="tagline">${esc(cv.tagline)}</p>
    <p class="summary">${inline(cv.summary)}</p>
  </div>
  <div class="reach">
    <ul class="contact">
      ${contact(cv)}
    </ul>
    <a class="pdf" href="${esc(pdf)}" target="_blank" rel="noopener">${icons.file}Open PDF</a>
  </div>
</header>
<main class="cols">
<div>
<section>
<h2>Experience</h2>
${cv.work.map(job).join('')}
${cv.internships.map((i) => row(i, `${link(i.url, i.org)}<span>, intern</span>`, `${i.place}, ${i.dates}`, i.text)).join('')}
</section>
<section>
<h2>Education</h2>
${cv.education.map((e) => row(e, link(e.url, e.school), e.dates, e.degree)).join('')}
</section>
</div>
<div class="side">
<section>
<h2>Side projects and open source</h2>
${cv.projects.map((p) => item(link(p.url, p.name), p.dates, inline(p.text))).join('\n')}
</section>
<section>
<h2>Programming contests</h2>
${cv.contests.map(([name, year, result]) => item(esc(name), year, esc(result).replace(/\n/g, '<br>'))).join('\n')}
</section>
<section class="skills">
<h2>Skills</h2>
${[...cv.skills.map(([k, v]) => [k, v.join(', ')]), ['Spoken', cv.languages]].map(([k, v]) => `<p><b>${esc(k)}</b>${esc(v)}</p>`).join('\n')}
</section>
<section>
<h2>Talk</h2>
<p>${inline(cv.talk)}</p>
</section>
</div>
</main>
</div>
</body>
</html>
`;
};
