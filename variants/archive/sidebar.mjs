// "Sidebar" (LaTeX): a navy column on the left for who and where, the work on the right.
import { tex as t, texInline as ti, bullets, contactRows, preamble } from '../../lib/tex.mjs';

export function tex(cv) {
  const contact = contactRows(cv)
    .map(([icon, text]) => `\\makebox[4.8mm][l]{\\color{sky}${icon}}${text}\\par`)
    .join('\n');

  const contests = cv.contests
    .map(([n, y, r]) => `\\textbf{${t(n)}}\\par\n{\\color{pale}${y}, ${t(r)}\\par}\\vspace{1.2mm}`)
    .join('\n');

  const work = cv.work
    .map((w) => {
      const body = w.groups
        ? w.groups.map((g) => `\\when{${t(g.when)}, ${t(g.what)}}\n${bullets(g.items)}`).join('\n') +
          (w.also ? `\n\\vspace{.7mm}{\\color{soft}${ti(w.also)}\\par}` : '')
        : bullets(w.items);
      return String.raw`\job{${t(w.org)}}{${w.unit ? `, ${t(w.unit)}` : ''}}{${t(w.role)}${w.datesNote ? ` (${t(w.datesNote)})` : ''}}{${t(w.place)}, ${t(w.dates)}}
${body}
\vspace{2.5mm}`;
    })
    .join('\n');

  const interns = cv.internships
    .map(
      (i) =>
        `\\textbf{${t(i.org)}}, intern\\hfill{\\sm\\color{soft}${t(i.place)}, ${t(i.dates)}}\\par\n${ti(i.text)}\\par\\vspace{1.5mm}`,
    )
    .join('\n');

  const all = [...cv.projects, cv.earlierProject];
  const proj = (p) =>
    `\\textbf{${p.url ? `\\href{${p.url}}{${t(p.name)}}` : t(p.name)}}\\hfill{\\sm\\color{soft}${t(p.dates)}}\\par\n${ti(p.short || p.text)}\\par\\vspace{1.7mm}`;
  const column = (rest) =>
    all
      .filter((_, i) => i % 2 === rest)
      .map(proj)
      .join('\n');

  return String.raw`${preamble(cv, 'left=0mm,right=0mm,top=11mm,bottom=6mm')}
\definecolor{navy}{HTML}{15304A}
\definecolor{sky}{HTML}{A9D0F0}
\definecolor{pale}{HTML}{D5E0EA}
\definecolor{blue}{HTML}{235C8F}
\definecolor{ink}{HTML}{1B2126}
\definecolor{soft}{HTML}{5F6A74}
\definecolor{rule}{HTML}{CBD5DE}
\setmainfont{FiraSans}[Extension=.otf, UprightFont=*-Regular, BoldFont=*-SemiBold, ItalicFont=*-Italic, BoldItalicFont=*-SemiBoldItalic]
\newcommand{\body}{\fontsize{8.8}{11.6}\selectfont}
\newcommand{\sm}{\fontsize{8}{10.6}\selectfont}
\setlist[itemize]{leftmargin=3.3mm, labelsep=1.5mm, itemsep=0pt, parsep=0pt, topsep=.3mm, partopsep=0pt,
  label={\color{blue}\raisebox{.25ex}{\fontsize{7.5}{7.5}\selectfont\textbullet}}}
\newcommand{\sidehead}[1]{\par\vspace{5.4mm}{\fontsize{10.6}{12.5}\selectfont\bfseries\color{sky}#1\par}\vspace{1.4mm}}
\newcommand{\mainhead}[1]{\par\vspace{3.8mm}{\fontsize{12.6}{14.5}\selectfont\bfseries\color{navy}#1\par}\vspace{.9mm}{\color{rule}\hrule height .6pt}\vspace{2.4mm}}
\newcommand{\job}[4]{{\fontsize{10.8}{13.2}\selectfont\textbf{#1}#2}\hfill{\sm\color{soft}#4}\par
  {\bfseries\color{blue}#3\par}\vspace{.5mm}}
\newcommand{\when}[1]{\vspace{.9mm}{\bfseries #1\par}}

\begin{document}\body\color{ink}%
\noindent\begin{tikzpicture}[remember picture,overlay]
  \fill[navy] (current page.north west) rectangle ([xshift=63mm]current page.south west);
\end{tikzpicture}%
\hspace*{8mm}%
\begin{minipage}[t]{47mm}\vspace{0pt}\raggedright\color{white}
{\fontsize{23}{25}\selectfont\bfseries Paul-Louis\\Hery\par}
\vspace{2.4mm}
{\fontsize{10}{12.8}\selectfont\color{sky}${t(cv.role)}\\at Google, YouTube\par}
\vspace{4.6mm}
{\sm
${contact}
}
\sidehead{Profile}
{\color{pale}${ti(cv.summary)}\par}
\sidehead{Education}
${cv.education.map((e) => `\\textbf{${t(e.school)}}\\hfill{\\sm ${t(e.dates)}}\\par\n{\\color{pale}${t(e.degree)}\\par}`).join('\n')}
\sidehead{Programming contests}
${contests}
\vspace{-1.2mm}
\sidehead{Stack}
${cv.skills.map(([k, v]) => `\\textbf{${t(k)}}\\par\n{\\color{pale}${t(v.join(', '))}\\par}`).join('\\vspace{1.2mm}\n')}
\sidehead{Languages}
{\color{pale}${t(cv.languages)}\par}
\sidehead{Talk}
{\color{pale}${t(cv.talk)}\par}
\end{minipage}%
\hspace{17mm}%
\begin{minipage}[t]{126mm}\vspace{0pt}\raggedright\fontsize{9.3}{12.4}\selectfont
\vspace{-3.8mm}
\mainhead{Experience}
${work}
${interns}
\vspace{-1.5mm}
\mainhead{Own products and open source}
\begin{minipage}[t]{59.5mm}\raggedright
${column(0)}
\end{minipage}\hfill
\begin{minipage}[t]{59.5mm}\raggedright
${column(1)}
\end{minipage}
\end{minipage}
\end{document}
`;
}
