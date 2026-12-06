// The PDF (LaTeX): two columns under a header with a portrait, one accent colour, employer logos.
// Experience and education take the wide column; everything else sits in the narrow one.
// The two columns are boxes that cannot break, so the CV has to fit on one page.
import {
  tex as t,
  texInline as ti,
  contactRows,
  preamble,
  jobBlock,
  internBlock,
  projBlock,
  contestBlocks,
  eduBlock,
  skillRows,
} from '../lib/tex.mjs';
import { theme } from '../lib/theme.mjs';

// The diameter of the portrait, top right of the header. The text beside it stays 5mm clear
// of it, which is what lets the summary fit on three lines.
const PHOTO = '26mm';

export const tex = (cv) => {
  const contact = contactRows(cv)
    .map(([icon, text]) => `\\mbox{{\\color{accent}${icon}}\\hspace{1.3mm}${text}}`)
    .join('\\hfill\n');

  return String.raw`${preamble(cv, 'left=13mm,right=13mm,top=11mm,bottom=7mm')}
\definecolor{accent}{HTML}{${theme.accent}}
\definecolor{ink}{HTML}{${theme.ink}}
\definecolor{soft}{HTML}{${theme.soft}}
\definecolor{rule}{HTML}{${theme.rule}}
\colorlet{link}{accent}
\setmainfont{Lato}[Extension=.ttf, UprightFont=*-Regular, BoldFont=*-Bold, ItalicFont=*-Italic, BoldItalicFont=*-BoldItalic]
\newfontfamily\slab{RobotoSlab}[Extension=.otf, UprightFont=*-Regular, BoldFont=*-Bold]
\newcommand{\body}{\fontsize{8.6}{11.4}\selectfont}
\newcommand{\sm}{\fontsize{7.8}{10.4}\selectfont}
\setlist[itemize]{leftmargin=3.3mm, labelsep=1.5mm, itemsep=0pt, parsep=0pt, topsep=.3mm, partopsep=0pt,
  label={\color{accent}\raisebox{.25ex}{\fontsize{7.5}{7.5}\selectfont\textbullet}}}
\newcommand{\head}[1]{\par{\slab\bfseries\fontsize{12}{14}\selectfont\color{accent}#1\par}\vspace{1mm}{\color{accent}\hrule height 1.3pt}\vspace{2.6mm}}
\newcommand{\jobhead}[4]{{\fontsize{10.6}{12.8}\selectfont\textbf{#1}#2}\hfill{\sm\color{soft}#4}\par
  {\bfseries\color{accent}#3\par}\vspace{.5mm}}
\newcommand{\when}[2]{\vspace{.9mm}{\bfseries #1, #2\par}}

\begin{document}\body\color{ink}\raggedright
\noindent\begin{minipage}[t]{\dimexpr\linewidth-${PHOTO}-5mm\relax}\vspace{0pt}\raggedright
{\slab\bfseries\fontsize{27}{29}\selectfont ${t(cv.name)}\par}
\vspace{2mm}
{\fontsize{11.6}{14}\selectfont\bfseries\color{accent}${t(cv.tagline)}\par}
\vspace{2.6mm}
{\fontsize{9.4}{12.8}\selectfont ${ti(cv.summary)}\par}
\end{minipage}\hfill
\begin{minipage}[t]{${PHOTO}}\vspace{0pt}\photo{photo}{${PHOTO}}\end{minipage}\par
\vspace{2.6mm}
{\sm
${contact}\par}
\vspace{4.6mm}
\noindent\begin{minipage}[t]{113mm}\vspace{0pt}\raggedright\fontsize{9}{11.9}\selectfont
\head{Experience}
${cv.work.map((w) => jobBlock(w)).join('\n')}
${cv.internships.map((i) => internBlock(i)).join('\n')}
\vspace{4.6mm}
\head{Education}
${eduBlock(cv.education[0], { box: '7.6mm', gap: '2.8mm' })}
\end{minipage}\hfill
\begin{minipage}[t]{62mm}\vspace{0pt}\raggedright
\head{Side projects and open source}
${cv.projects.map((p) => projBlock(p, '2.6mm')).join('\n')}
\vspace{4.4mm}
\head{Programming contests}
${contestBlocks(cv, '2mm')}
\vspace{5mm}
\head{Skills}
${skillRows(cv, [['Spoken', cv.languages]], '1.6mm')}
\vspace{7mm}
\head{Talk}
${ti(cv.talk)}\par
\end{minipage}
\end{document}
`;
};
