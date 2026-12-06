// "Classic" (LaTeX): one column of text with the dates in a left-hand gutter, set in
// Charter with a teal accent, and a tinted three-column band to close the page.
import { tex as t, texInline as ti, bullets, contactRows, preamble } from '../../lib/tex.mjs';

// One line of the page: the date in the gutter, the text beside it.
const row = (date, text, { list = false, gap = '.2mm' } = {}) =>
  `\\noindent\\begin{minipage}[t]{\\gut}\\raggedleft\\sm\\strut\\color{soft}${date}\\end{minipage}\\hspace{4mm}%\n\\begin{minipage}[t]{\\mainw}\\strut ${text}${
    list ? '' : '\\strut'
  }\\end{minipage}\\par\\vspace{${gap}}`;

export function tex(cv) {
  const contact = contactRows(cv)
    .map(([icon, text]) => `${text}\\hspace{1.6mm}\\makebox[3.4mm][c]{\\color{teal}${icon}}\\par`)
    .join('\n');

  const work = cv.work
    .map((w) => {
      const head = `{\\fontsize{10.4}{12}\\selectfont\\textbf{${t(w.org)}}${w.unit ? `, ${t(w.unit)}` : ''}}\\enspace\\textit{${t(w.role)}${
        w.datesNote ? ` (${t(w.datesNote)})` : ''
      }}\\hfill{\\sm\\color{soft}${t(w.place)}}`;
      if (w.groups) {
        return [
          row(t(w.dates), head, { gap: '0mm' }),
          ...w.groups.map((g, gi) =>
            row(t(g.when), `\\textbf{${t(g.what)}}\\par\n${bullets(g.items)}`, { list: true, gap: gi === w.groups.length - 1 ? '.6mm' : '.9mm' }),
          ),
          w.also ? row('', `{\\color{soft}${ti(w.also)}}`, { gap: '2.2mm' }) : '',
        ].join('\n');
      }
      return row(t(w.dates), `${head}\\par\n${bullets(w.items)}`, { list: true, gap: '2.4mm' });
    })
    .join('\n');

  const interns = cv.internships
    .map((i) => row(t(i.dates), `\\textbf{${t(i.org)}}, intern, ${t(i.place)}. ${ti(i.text)}`))
    .join('\n');

  const projects = [...cv.projects, cv.earlierProject]
    .map((p) => row(t(p.dates), `\\textbf{${p.url ? `\\href{${p.url}}{${t(p.name)}}` : t(p.name)}}\\enspace ${ti(p.text)}`))
    .join('\n');

  const contests = cv.contests.map(([n, y, r]) => row(y, `\\textbf{${t(n)}}\\enspace ${t(r)}`)).join('\n');

  const education = cv.education.map((e) => row(t(e.dates), `\\textbf{${t(e.school)}}\\enspace ${t(e.degree)}`)).join('\n');

  const cell = (title, text) =>
    `\\begin{minipage}[t]{56mm}\\raggedright{\\bfseries\\color{teal}${title}\\par}\\vspace{.8mm}{\\color{rule}\\hrule height .6pt}\\vspace{1.6mm}${text}\\par\\end{minipage}`;

  return String.raw`${preamble(cv, 'left=14mm,right=14mm,top=12mm,bottom=0mm')}
\definecolor{teal}{HTML}{0A686C}
\definecolor{ink}{HTML}{1A1F22}
\definecolor{soft}{HTML}{586165}
\definecolor{tint}{HTML}{E4F0EF}
\definecolor{rule}{HTML}{9CBFBE}
\setmainfont{XCharter}[Extension=.otf, UprightFont=*-Roman, BoldFont=*-Bold, ItalicFont=*-Italic, BoldItalicFont=*-BoldItalic]
\newcommand{\body}{\fontsize{9}{11.45}\selectfont}
\newcommand{\sm}{\fontsize{8.1}{11.45}\selectfont}
\newlength{\gut}\setlength{\gut}{29mm}
\newlength{\mainw}\setlength{\mainw}{\dimexpr\textwidth-\gut-4mm\relax}
\setlist[itemize]{leftmargin=3.4mm, labelsep=1.5mm, itemsep=0pt, parsep=0pt, topsep=0mm, partopsep=0pt,
  label={\color{teal}\raisebox{.25ex}{\fontsize{7.5}{7.5}\selectfont\textbullet}}}
\newcommand{\sect}[1]{\par\vspace{2.2mm}\noindent{\color{teal}\rule[.3ex]{\gut}{1.4mm}}\hspace{4mm}{\fontsize{12.8}{14}\selectfont\color{teal}#1}\par\vspace{1.2mm}}
\emergencystretch=1.5em
\hyphenpenalty=800

\begin{document}\body\color{ink}%
\noindent\begin{minipage}[b]{112mm}\raggedright
{\fontsize{27}{28}\selectfont ${t(cv.name)}\par}
\vspace{2.4mm}
{\fontsize{11.6}{13}\selectfont\color{teal}\itshape ${t(cv.tagline)}\par}
\end{minipage}\hfill
\begin{minipage}[b]{66mm}\raggedleft\fontsize{8.1}{10.9}\selectfont
${contact}
\end{minipage}\par
\vspace{2.6mm}{\color{teal}\hrule height .9pt}\vspace{3mm}
{\fontsize{9.6}{12.9}\selectfont ${ti(cv.summary)}\par}

\sect{Experience}
${work}
${interns}

\sect{Own products and open source}
${projects}

\sect{Programming contests}
${contests}

\sect{Education}
${education}

\vfill
\noindent\hspace*{-14mm}{\setlength{\fboxsep}{0pt}\colorbox{tint}{\begin{minipage}{210mm}\vspace{4.2mm}%
\hspace*{14mm}${cell('Stack', cv.skills.map(([, v]) => t(v.join(', '))).join('\\par '))}\hfill
${cell('Languages', t(cv.languages))}\hfill
${cell('Talk', t(cv.talk))}\hspace*{14mm}\par\vspace{5.4mm}
\end{minipage}}}
\end{document}
`;
}
