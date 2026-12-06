// Helpers shared by the LaTeX layouts.

const MAP = {
  '\\': '\\textbackslash{}',
  '&': '\\&',
  '%': '\\%',
  $: '\\$',
  '#': '\\#',
  _: '\\_',
  '{': '\\{',
  '}': '\\}',
  '~': '\\textasciitilde{}',
  '^': '\\textasciicircum{}',
};

// Escapes plain text for LaTeX.
export const tex = (s) => String(s).replace(/[\\&%$#_{}~^]/g, (c) => MAP[c]);
const url = (u) => u.replace(/[%#]/g, (c) => `\\${c}`);

// Renders the inline markup of content.mjs (**name**, ==figure==, [text](url)).
export function texInline(
  s,
  { name = (t) => `\\textbf{${t}}`, figure = (t) => `\\textbf{${t}}`, link = (t, u) => `\\href{${u}}{\\lnk{${t}}}` } = {},
) {
  // A name or a figure may wrap a link: **[text](url)**.
  const inner = (t) => (/\]\(/.test(t) ? texInline(t, { name, figure, link }) : tex(t));
  const re = /\*\*(.+?)\*\*|==(.+?)==|\[(.+?)\]\((.+?)\)/g;
  let out = '';
  let last = 0;
  let m;
  while ((m = re.exec(s))) {
    out += tex(s.slice(last, m.index));
    if (m[1] !== undefined) out += name(inner(m[1]));
    else if (m[2] !== undefined) out += figure(inner(m[2]));
    else out += link(tex(m[3]), url(m[4]));
    last = re.lastIndex;
  }
  return out + tex(s.slice(last));
}

export const href = (l) => `\\href{${url(l.url)}}{\\lnk{${tex(l.label)}}}`;
// Wraps anything (a logo, a name) in a link that shows no underline.
const linked = (u, body) => (u ? `\\href{${url(u)}}{${body}}` : body);
export const bullets = (items) => `\\begin{itemize}\n${items.map((i) => `\\item ${texInline(i)}`).join('\n')}\n\\end{itemize}`;

// Contact rows, in the order every layout shows them: [icon, text].
export const contactRows = (cv) => [
  ['\\ico{\\faMapMarker*}', tex(cv.location)],
  ...(cv.phone ? [['\\ico{\\faPhone*}', `\\href{tel:${cv.phone.replace(/\s/g, '')}}{\\lnk{${tex(cv.phone)}}}`]] : []),
  ['\\ico{\\faEnvelope}', `\\href{mailto:${cv.email}}{\\lnk{${tex(cv.email)}}}`],
  ['\\ico{\\faGlobe}', href(cv.links[0])],
  ['\\ico{\\faGithub}', href(cv.links[1])],
  ['\\ico{\\faLinkedin}', href(cv.links[2])],
];

// Packages and settings every layout starts from. Fonts come from TeX Live, so the
// .tex files also compile on Overleaf (XeLaTeX) with the logos folder next to them.
export const preamble = (cv, geometry) => String.raw`\documentclass[10pt,a4paper]{article}
\usepackage[a4paper,${geometry}]{geometry}
\usepackage{fontspec}
\usepackage{xcolor}
\usepackage{graphicx}
\usepackage{tikz}
\usepackage{enumitem}
\usepackage{fontawesome5}
\usepackage{accsupp}
\usepackage[normalem]{ulem}
\usepackage[hidelinks,pdfauthor={${tex(cv.name)}},pdftitle={${tex(cv.name)}, CV}]{hyperref}
\graphicspath{{logos/}}
\pagestyle{empty}
\setlength{\parindent}{0pt}
\setlength{\parskip}{0pt}
\setlength{\topskip}{0pt}
\raggedbottom
\frenchspacing

% A link that shows: a thin rule under the text. A layout sets the colour with \colorlet{link}{...}.
\definecolor{link}{HTML}{8A9099}
\newcommand{\lnk}{\bgroup\markoverwith{\textcolor{link}{\rule[-.5ex]{.5pt}{.45pt}}}\ULon}

% An icon that text extraction skips, so copied text has no stray symbols.
\newcommand{\ico}[1]{\BeginAccSupp{ActualText={}}#1\EndAccSupp{}}

% A square employer logo with rounded corners: \logo{file}{size}
\newcommand{\logo}[2]{%
  \begin{tikzpicture}[baseline=(current bounding box.north)]
    \clip[rounded corners=1.1mm] (0,0) rectangle (#2,#2);
    \node[inner sep=0pt,anchor=south west] at (0,0) {\includegraphics[width=#2,height=#2]{#1}};
    \draw[rounded corners=1.1mm,line width=.6pt,rule] (0,0) rectangle (#2,#2);
  \end{tikzpicture}}
`;

// ---------------------------------------------------------------------------------------
// Blocks shared by the layouts with employer logos. A layout that uses them defines the
// colours accent, ink, soft and rule, and the commands \sm, \when, \cvtag and
// \jobhead{org}{, unit}{role}{place, dates}.

// A logo with text beside it. The .3mm of slack keeps the pair on one line.
const beside = (logo, text, { box = '7.6mm', gap = '2.8mm', after = '2.8mm' } = {}) =>
  String.raw`\noindent\begin{minipage}[t]{${box}}\vspace{0pt}${logo}\end{minipage}\hspace{${gap}}%
\begin{minipage}[t]{\dimexpr\linewidth-${box}-${gap}-.3mm\relax}\vspace{0pt}\raggedright
${text}
\end{minipage}\par\vspace{${after}}`;

export const jobBlock = (w, o = {}) => {
  const body = w.groups
    ? w.groups.map((g) => `\\when{${tex(g.when)}}{${tex(g.what)}}\n${bullets(g.items)}`).join('\n') +
      (w.also ? `\n\\vspace{.7mm}{\\color{soft}${texInline(w.also)}\\par}` : '')
    : bullets(w.items);
  // The note reads like ", intern" in the internship rows: regular weight, text colour.
  const role = `${tex(w.role)}${w.datesNote ? ` {\\mdseries\\color{ink}(${tex(w.datesNote)})}` : ''}`;
  return beside(
    linked(w.url, `\\logo{${w.logo}}{${o.box || '7.6mm'}}`),
    `\\jobhead{${linked(w.url, tex(w.org))}}{${w.unit ? `, ${linked(w.unitUrl, tex(w.unit))}` : ''}}{${role}}{${tex(w.place)}, ${tex(w.dates)}}\n${body}`,
    o,
  );
};

export const internBlock = (i, o = {}) =>
  beside(
    `\\hspace*{${o.indent || '1.8mm'}}${linked(i.url, `\\logo{${i.logo}}{${o.small || '5.2mm'}}`)}`,
    `\\textbf{${linked(i.url, tex(i.org))}}, intern\\hfill{\\sm\\color{soft}${tex(i.place)}, ${tex(i.dates)}}\\par\n${texInline(i.text)}\\par`,
    { ...o, after: o.internAfter || '2.2mm' },
  );

// A project's figure stays on one line: in a narrow column it would otherwise break in two.
export const projBlock = (p, gap = '1.6mm') =>
  `\\textbf{${p.url ? `\\href{${url(p.url)}}{\\lnk{${tex(p.name)}}}` : tex(p.name)}}\\hfill{\\sm\\color{soft}${tex(p.dates)}}\\par\n${texInline(
    p.short || p.text,
    { figure: (t) => `\\mbox{\\textbf{${t}}}` },
  )}\\par\\vspace{${gap}}`;

export const contestBlocks = (cv, gap = '1mm') =>
  cv.contests.map(([n, y, r]) => `\\textbf{${tex(n)}}\\hfill{\\sm\\color{soft}${y}}\\par\n${tex(r).replace(/\n/g, '\\par\n')}\\par\\vspace{${gap}}`).join('\n');

export const eduBlock = (e, { box = '6.6mm', gap = '2.4mm' } = {}) =>
  beside(
    linked(e.url, `\\logo{${e.logo}}{${box}}`),
    `\\textbf{${linked(e.url, tex(e.school))}}\\hfill{\\sm\\color{soft}${tex(e.dates)}}\\par\n${texInline(e.degree)}\\par`,
    { box, gap, after: '0mm' },
  );

export const tagRow = (cv) => cv.tags.map((v) => `\\cvtag{${tex(v)}}`).join('\\hspace{1.1mm}\n');

// Skills as labelled rows: a bold label, then the list. extra adds rows, as [label, text].
export const skillRows = (cv, extra = [], gap = '1mm') =>
  [...cv.skills.map(([k, v]) => [k, v.join(', ')]), ...extra]
    .map(([k, v]) => `\\textbf{${tex(k)}}\\hspace{1.7mm}${tex(v)}\\par`)
    .join(`\\vspace{${gap}}\n`);
