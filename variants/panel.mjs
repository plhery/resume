// "Panel" (LaTeX): the narrow column of "Columns" becomes a pale, full-height panel on
// the right, with the contact details at its top. Set in Fira Sans, slate blue accent.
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
  tagRow,
} from '../lib/tex.mjs';

export function tex(cv) {
  const contact = contactRows(cv)
    .map(([icon, text]) => `\\makebox[5mm][l]{\\color{accent}${icon}}${text}\\par`)
    .join('\n');

  return String.raw`${preamble(cv, 'left=13mm,right=0mm,top=11mm,bottom=6mm')}
\definecolor{accent}{HTML}{2D5F88}
\definecolor{ink}{HTML}{1B2228}
\definecolor{soft}{HTML}{5D6873}
\definecolor{rule}{HTML}{C5D1DC}
\definecolor{tint}{HTML}{EBF0F5}
\setmainfont{FiraSans}[Extension=.otf, UprightFont=*-Regular, BoldFont=*-SemiBold, ItalicFont=*-Italic, BoldItalicFont=*-SemiBoldItalic]
\newfontfamily\display{FiraSans}[Extension=.otf, UprightFont=*-Bold]
\newcommand{\body}{\fontsize{8.9}{12.1}\selectfont}
\newcommand{\sm}{\fontsize{8.1}{10.8}\selectfont}
\newcommand{\bul}{\tikz[baseline=-.62ex]\fill[accent] (0,0) circle (.46mm);}
\setlist[itemize]{leftmargin=3.3mm, labelsep=1.5mm, itemsep=0pt, parsep=0pt, topsep=.3mm, partopsep=0pt, label={\bul}}
\newcommand{\head}[1]{\par{\bfseries\fontsize{12.4}{14.4}\selectfont\color{accent}#1\par}\vspace{.9mm}{\color{rule}\hrule height .7pt}\vspace{2.5mm}}
\newcommand{\phead}[1]{\par{\bfseries\fontsize{10.6}{12.6}\selectfont\color{accent}#1\par}\vspace{.8mm}{\color{rule}\hrule height .7pt}\vspace{2.2mm}}
\newcommand{\jobhead}[4]{{\fontsize{10.7}{13}\selectfont\textbf{#1}#2}\hfill{\sm\color{soft}#4}\par
  {\bfseries\color{accent}#3\par}\vspace{.5mm}}
\newcommand{\when}[2]{\vspace{.9mm}{\bfseries #1, #2\par}}
\newcommand{\cvtag}[1]{\tikz[baseline]\node[anchor=base,draw=rule,fill=white,line width=.6pt,rounded corners=.7mm,inner xsep=1.4mm,inner ysep=.9mm,text height=1.6ex,text depth=.3ex]{#1};}

\begin{document}\body\color{ink}%
\noindent\begin{tikzpicture}[remember picture,overlay]
  \fill[tint] ([xshift=-70mm]current page.north east) rectangle (current page.south east);
\end{tikzpicture}%
\begin{minipage}[t]{120mm}\vspace{0pt}\raggedright\fontsize{9.35}{12.6}\selectfont
{\display\fontsize{29}{30}\selectfont ${t(cv.name)}\par}
\vspace{2mm}
{\fontsize{11.8}{14}\selectfont\bfseries\color{accent}${t(cv.tagline)}\par}
\vspace{2.8mm}
{\fontsize{9.9}{13.7}\selectfont ${ti(cv.summary)}\par}
\vspace{5.4mm}
\head{Experience}
${cv.work.map((w) => jobBlock(w, { after: '3.6mm' })).join('\n')}
${cv.internships.map((i) => internBlock(i)).join('\n')}
\end{minipage}%
\hspace{13.5mm}%
\begin{minipage}[t]{55mm}\vspace{0pt}\raggedright
\vspace{1.2mm}
{\fontsize{8.6}{12.8}\selectfont
${contact}
}
\vspace{6.4mm}
\phead{Own products and open source}
${[...cv.projects, cv.earlierProject].map((p) => projBlock(p, '2.3mm')).join('\n')}
\vspace{3.8mm}
\phead{Programming contests}
${contestBlocks(cv, '1.5mm')}
\vspace{4mm}
\phead{Education}
${eduBlock(cv.education[0])}
\vspace{5.6mm}
\phead{Stack and languages}
{\fontsize{8.2}{16.2}\selectfont
${tagRow(cv)}\par}
\vspace{1.6mm}
${t(cv.languages)}\par
\vspace{5.6mm}
\phead{Talk}
${ti(cv.talk)}\par
\end{minipage}
\end{document}
`;
}
