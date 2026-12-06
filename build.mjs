// node build.mjs          -> dist/: the PDF to send yourself, with what private.json adds, and a picture of it
// node build.mjs site     -> site/: the public page and PDF, as served at cv.plhery.com
// node build.mjs images   -> assets/web/: the icons, photographed by Chrome
//
// The PDF is LaTeX compiled by Tectonic (brew install tectonic). The site also needs
// npm install, for the link preview card. The icons need Google Chrome, and are only made
// again when the name or the accent colour changes.
import { mkdirSync, writeFileSync, readFileSync, cpSync, copyFileSync, rmSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join, relative } from 'node:path';
import { cv, full } from './content.mjs';
import { tex } from './layouts/pdf.mjs';
import { page } from './layouts/web.mjs';
import { icon } from './layouts/icon.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const at = (...parts) => join(root, ...parts);
const shown = (file) => relative(root, file);

const PDF_NAME = `${cv.name.replace(/\s+/g, '-')}-CV.pdf`;
// The address the PDF had on the former site. Links to it are still around, so it keeps working.
const FORMER_PDF_NAME = 'Resume Paul-Louis Hery.pdf';

// Compiles the CV to dir/cv.pdf and returns that path. Fails when it does not fit on one page.
function compile(data, dir) {
  mkdirSync(dir, { recursive: true });
  cpSync(at('assets', 'logos'), join(dir, 'logos'), { recursive: true });
  copyFileSync(at('assets', 'photo.jpg'), join(dir, 'photo.jpg'));
  writeFileSync(join(dir, 'cv.tex'), tex(data));
  const run = spawnSync('tectonic', ['-X', 'compile', join(dir, 'cv.tex'), '--outdir', dir, '--keep-logs'], { encoding: 'utf8' });
  if (run.error) throw new Error(`Tectonic did not start (${run.error.code}). Install it with: brew install tectonic`);
  if (run.status !== 0) {
    const lines = `${run.stdout}${run.stderr}`.split('\n').filter((l) => l && !l.startsWith('note: downloading'));
    throw new Error(`LaTeX did not compile:\n${lines.slice(-25).join('\n')}`);
  }
  // The two columns are boxes that cannot break. Too tall, they move to a second page or
  // run off the bottom of the first; the log shows both.
  const log = readFileSync(join(dir, 'cv.log'), 'utf8');
  const pages = Number(log.match(/Output written on \S+ \((\d+) pages?/)?.[1]);
  const out = join(dir, 'cv.pdf');
  if (pages !== 1 || /Overfull \\vbox/.test(log)) {
    throw new Error(`The CV no longer fits on one page. Shorten the content, then look at ${shown(out)}`);
  }
  return out;
}

// A fingerprint of what the icons in assets/web/ show, kept next to them, so the site
// build can tell when they are older than the content.
const iconPages = () => [icon(cv, { size: 96, rounded: true }), icon(cv, { size: 180, rounded: false })];
const fingerprint = () => createHash('sha256').update(iconPages().join('\n')).digest('hex').slice(0, 16);
const fingerprintFile = at('assets', 'web', 'made-from.txt');

function buildPdf() {
  const out = at('dist', PDF_NAME);
  copyFileSync(compile(full, at('dist', 'private')), out);
  console.log(`${shown(out)}${full.phone ? '' : '  (no private.json: without the phone number)'}`);
  const png = spawnSync('pdftoppm', ['-r', '130', '-png', '-singlefile', out, out.replace(/\.pdf$/, '')]);
  if (png.status === 0) console.log(shown(out.replace(/\.pdf$/, '.png')));
}

async function buildSite() {
  const pdf = compile(cv, at('dist', 'public'));
  if (!existsSync(fingerprintFile) || readFileSync(fingerprintFile, 'utf8').trim() !== fingerprint()) {
    throw new Error('The icons no longer match the name or the accent colour. Run: node build.mjs images');
  }
  // Loaded here, so that the other targets work without npm install.
  const { card, size } = await import('./layouts/card.mjs').catch((e) => {
    throw e.code === 'ERR_MODULE_NOT_FOUND' ? new Error('The link preview card needs MuPDF. Run: npm install') : e;
  });
  const picture = card(readFileSync(pdf));
  // The address of the card changes with the picture, so that a site which kept the former
  // picture fetches the new one.
  const version = createHash('sha256').update(picture).digest('hex').slice(0, 8);
  const out = at('site');
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out);
  copyFileSync(pdf, join(out, PDF_NAME));
  copyFileSync(pdf, join(out, FORMER_PDF_NAME));
  cpSync(at('assets', 'logos'), join(out, 'logos'), { recursive: true });
  cpSync(at('assets', 'fonts'), join(out, 'fonts'), { recursive: true });
  for (const f of ['favicon.png', 'apple-touch-icon.png']) copyFileSync(at('assets', 'web', f), join(out, f));
  copyFileSync(at('assets', 'photo.jpg'), join(out, 'photo.jpg'));
  writeFileSync(join(out, 'og.png'), picture);
  writeFileSync(join(out, 'index.html'), page(cv, { pdf: PDF_NAME, card: { path: `og.png?v=${version}`, ...size } }));
  console.log(`${shown(out)}/  index.html, ${PDF_NAME}, og.png`);
}

function buildImages() {
  const chrome = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  if (!existsSync(chrome)) throw new Error('Google Chrome not found. Set CHROME to its path.');
  const work = at('dist', 'images');
  mkdirSync(work, { recursive: true });
  mkdirSync(at('assets', 'web'), { recursive: true });
  cpSync(at('assets', 'fonts'), join(work, 'fonts'), { recursive: true });
  const [tabIcon, phoneIcon] = iconPages();
  const shots = [
    ['favicon.png', tabIcon, 96],
    ['apple-touch-icon.png', phoneIcon, 180],
  ];
  for (const [name, html, width] of shots) {
    const source = join(work, name.replace(/\.png$/, '.html'));
    writeFileSync(source, html);
    const run = spawnSync(
      chrome,
      [
        '--headless=new',
        '--disable-gpu',
        '--hide-scrollbars',
        '--force-device-scale-factor=1',
        '--default-background-color=00000000',
        `--user-data-dir=${join(work, 'chrome-profile')}`,
        `--window-size=${width},${width}`,
        '--virtual-time-budget=4000',
        `--screenshot=${at('assets', 'web', name)}`,
        pathToFileURL(source).href,
      ],
      { stdio: 'ignore' },
    );
    if (run.status !== 0) throw new Error(`Chrome could not photograph ${name}`);
    console.log(shown(at('assets', 'web', name)));
  }
  writeFileSync(fingerprintFile, `${fingerprint()}\n`);
}

const targets = { pdf: buildPdf, site: buildSite, images: buildImages };
const target = process.argv[2] || 'pdf';
try {
  if (!targets[target]) throw new Error(`Unknown target "${target}". Use one of: ${Object.keys(targets).join(', ')}`);
  await targets[target]();
} catch (e) {
  console.error(e.message);
  process.exitCode = 1;
}
