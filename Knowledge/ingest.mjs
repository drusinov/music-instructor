#!/usr/bin/env node
// Knowledge ingest. Reads everything in inbox/, writes per-page text to derived/,
// records what happened in MANIFEST.json, and tells you which files are unusable.
//
//   node Knowledge/ingest.mjs
//
// EPUB / TXT / MD need no tooling. PDF needs `pdftotext` (brew install poppler).
import { readdirSync, readFileSync, writeFileSync, mkdirSync, statSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { join, dirname, extname, basename, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const INBOX = join(ROOT, 'inbox'), DERIVED = join(ROOT, 'derived');
const MANIFEST = join(ROOT, 'MANIFEST.json');
mkdirSync(DERIVED, { recursive: true });

const has = cmd => { try { execFileSync('which', [cmd], { stdio: 'ignore' }); return true; } catch { return false; } };
const HAS_PDFTOTEXT = has('pdftotext');
const slug = s => basename(s, extname(s)).toLowerCase()
  .replace(/\(.*?\)/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
const strip = xml => xml
  .replace(/<\?xml[\s\S]*?\?>/g, '').replace(/<!--[\s\S]*?-->/g, '')
  .replace(/<(script|style)[\s\S]*?<\/\1>/gi, '')
  .replace(/<\/(p|div|h[1-6]|li|tr|br)>/gi, '\n').replace(/<br\s*\/?>/gi, '\n')
  .replace(/<[^>]+>/g, '')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&#(\d+);/g, (_, d) => String.fromCharCode(+d)).replace(/&[a-z]+;/g, ' ')
  .replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim();

// --- extractors: each returns [{page, text}] -------------------------------
function fromEpub(file) {
  const zread = e => execFileSync('unzip', ['-p', file, e], { maxBuffer: 1 << 28 }).toString('utf8');
  const container = zread('META-INF/container.xml');
  const opfPath = container.match(/full-path="([^"]+)"/)?.[1];
  if (!opfPath) throw new Error('no OPF rootfile in container.xml');
  const opf = zread(opfPath), base = dirname(opfPath);
  const items = {};
  for (const m of opf.matchAll(/<item\b[^>]*>/g)) {
    const id = m[0].match(/id="([^"]+)"/)?.[1], href = m[0].match(/href="([^"]+)"/)?.[1];
    if (id && href) items[id] = base === '.' ? href : posix.join(base, href);
  }
  const spine = [...opf.matchAll(/<itemref\b[^>]*idref="([^"]+)"/g)].map(m => items[m[1]]).filter(Boolean);
  const order = spine.length ? spine : Object.values(items).filter(h => /\.x?html?$/i.test(h));
  const out = [];
  for (const href of order) {
    let text = '';
    try { text = strip(zread(decodeURIComponent(href))); } catch { /* missing entry */ }
    if (text) out.push({ page: out.length + 1, href, text });
  }
  return out;
}

function fromPdf(file) {
  if (!HAS_PDFTOTEXT) throw new Error('pdftotext not installed — run: brew install poppler');
  const raw = execFileSync('pdftotext', ['-layout', '-q', file, '-'], { maxBuffer: 1 << 29 }).toString('utf8');
  return raw.split('\f').map((text, i) => ({ page: i + 1, text: text.trim() })).filter(p => p.text);
}

const fromPlain = file => [{ page: 1, text: readFileSync(file, 'utf8').trim() }];

// --- run -------------------------------------------------------------------
const manifest = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : { sources: {} };
const files = existsSync(INBOX)
  ? readdirSync(INBOX).filter(f => !f.startsWith('.') && statSync(join(INBOX, f)).isFile())
  : [];
if (!files.length) { console.log('inbox/ is empty. Drop books in and re-run.'); process.exit(0); }

const rows = [];
for (const name of files) {
  const file = join(INBOX, name), id = slug(name), ext = extname(name).toLowerCase();
  const sha = createHash('sha256').update(readFileSync(file)).digest('hex').slice(0, 16);
  const prior = manifest.sources[id];
  if (prior?.sha256 === sha && existsSync(join(DERIVED, id + '.jsonl'))) {
    rows.push([name, 'cached', prior.pages, prior.charsPerPage, prior.quality]); continue;
  }
  let pages, status = 'ok', err = '';
  try {
    pages = ext === '.epub' ? fromEpub(file)
      : ext === '.pdf' ? fromPdf(file)
      : ['.txt', '.md', '.markdown'].includes(ext) ? fromPlain(file)
      : (() => { throw new Error(`unsupported extension ${ext}`); })();
  } catch (e) { status = 'failed'; err = e.message; pages = []; }

  const chars = pages.reduce((a, p) => a + p.text.length, 0);
  const cpp = pages.length ? Math.round(chars / pages.length) : 0;
  // PDFs are judged per page: a real text layer averages well over 400 chars/page,
  // a scan lands near zero. EPUB/plain "pages" are chapters, so judge them on total.
  const grade = ext === '.pdf'
    ? (cpp >= 400 ? 'good' : cpp >= 120 ? 'thin' : 'image-only')
    : (chars >= 20000 ? 'good' : chars >= 2000 ? 'thin' : 'image-only');
  const quality = status === 'failed' ? 'failed' : grade;
  if (pages.length) {
    writeFileSync(join(DERIVED, id + '.jsonl'), pages.map(p => JSON.stringify(p)).join('\n') + '\n');
  }
  manifest.sources[id] = {
    file: name, ext, sha256: sha, bytes: statSync(file).size,
    pages: pages.length, chars, charsPerPage: cpp, quality, error: err || undefined,
    derived: pages.length ? `derived/${id}.jsonl` : undefined,
  };
  rows.push([name, status, pages.length, cpp, quality + (err ? ` — ${err}` : '')]);
}

manifest.updated = new Date().toISOString();
manifest.tooling = { pdftotext: HAS_PDFTOTEXT };
writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');

const w = Math.min(52, Math.max(...rows.map(r => r[0].length)));
console.log(`\n${'FILE'.padEnd(w)}  ${'STATUS'.padEnd(7)} ${'PAGES'.padStart(6)} ${'CH/PG'.padStart(6)}  QUALITY`);
for (const [n, s, p, c, q] of rows) {
  console.log(`${n.slice(0, w).padEnd(w)}  ${s.padEnd(7)} ${String(p).padStart(6)} ${String(c).padStart(6)}  ${q}`);
}
const bad = rows.filter(r => /image-only|failed/.test(r[4]));
console.log(`\n${rows.length} file(s). ${rows.length - bad.length} usable.`);
if (bad.length) console.log(`Not usable — replace with an EPUB or a text-layer PDF:\n  ` + bad.map(r => r[0]).join('\n  '));
if (!HAS_PDFTOTEXT) console.log(`\nPDF support is off. Enable it with:  brew install poppler`);
