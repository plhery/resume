// node build.mjs [names]         -> dist/<name>.html or dist/<name>.tex
// node build.mjs [names] --pdf   -> also dist/<name>.pdf and a PNG of each page
//
// A layout in variants/ exports one of:
//   render(cv) -> { title, css, body }   HTML, printed to PDF by headless Chrome
//   tex(cv)    -> string                 LaTeX, compiled by Tectonic (brew install tectonic)
import { mkdirSync, writeFileSync, existsSync, cpSync, readdirSync, rmSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { tmpdir } from 'node:os';
import { cv } from './content.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, 'dist');
// Round three. Also buildable by name: columns-sage, columns-blue, and everything in variants/archive.
const VARIANTS = ['columns', 'footer', 'banner', 'panel', 'sagebar', 'card'];
const only = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const names = only.length ? only : VARIANTS;
const pdf = process.argv.includes('--pdf');

// Shared HTML page frame: one A4 sheet, shown on a grey desk on screen, borderless in print.
const frame = ({ title, css, body }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<style>
@page { size: A4; margin: 0; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin: 0; }
.sheet { box-sizing: border-box; width: 210mm; min-height: 297mm; background: #fff; position: relative; }
a { color: inherit; }
@media screen {
  body { background: #d5d8dc; padding: 24px 0; }
  .sheet { margin: 0 auto; box-shadow: 0 2px 24px rgba(0, 0, 0, .18); }
}
@media print { .sheet { min-height: 0; } }
${css}
</style>
</head>
<body>
${body}
</body>
</html>
`;

mkdirSync(dist, { recursive: true });
cpSync(join(root, 'assets', 'logos'), join(dist, 'logos'), { recursive: true });

const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
let failed = false;

for (const name of names) {
  const file = existsSync(join(root, 'variants', `${name}.mjs`)) ? `./variants/${name}.mjs` : `./variants/archive/${name}.mjs`;
  const mod = await import(file);
  const out = join(dist, `${name}.pdf`);

  if (mod.tex) {
    writeFileSync(join(dist, `${name}.tex`), mod.tex(cv));
    if (!pdf) {
      console.log(`dist/${name}.tex`);
      continue;
    }
    const run = spawnSync('tectonic', ['-X', 'compile', join(dist, `${name}.tex`), '--outdir', dist], { encoding: 'utf8' });
    const log = `${run.stdout}${run.stderr}`.split('\n').filter((l) => !l.startsWith('note: downloading'));
    if (run.status !== 0) {
      failed = true;
      console.log(`dist/${name}.tex  FAILED\n${log.slice(-25).join('\n')}`);
      continue;
    }
    // A minipage cannot break across pages, so a column that is too tall runs off the sheet.
    for (const l of log.filter((x) => /Overfull \\vbox|error/i.test(x))) console.log(`  ${l}`);
  } else {
    writeFileSync(join(dist, `${name}.html`), frame(mod.render(cv)));
    if (!pdf) {
      console.log(`dist/${name}.html`);
      continue;
    }
    if (!existsSync(chrome)) throw new Error('Google Chrome not found');
    execFileSync(
      chrome,
      [
        '--headless=new',
        '--disable-gpu',
        `--user-data-dir=${join(tmpdir(), 'cv-chrome-profile')}`,
        '--no-pdf-header-footer',
        '--virtual-time-budget=4000',
        `--print-to-pdf=${out}`,
        pathToFileURL(join(dist, `${name}.html`)).href,
      ],
      { stdio: 'ignore' },
    );
  }

  for (const f of readdirSync(dist)) if (new RegExp(`^${name}-\\d+\\.png$`).test(f)) rmSync(join(dist, f));
  execFileSync('pdftoppm', ['-r', '130', '-png', out, join(dist, name)]);
  const pages = execFileSync('pdfinfo', [out]).toString().match(/Pages:\s+(\d+)/)[1];
  console.log(`dist/${name}.pdf  ${pages} page${pages === '1' ? '' : 's  <-- overflows'}`);
}

if (failed) process.exitCode = 1;
