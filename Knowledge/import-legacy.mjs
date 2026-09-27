#!/usr/bin/env node
// One-off: fold the text already extracted in tmp/pdfs into the Knowledge pipeline.
// Those files carry "--- PDF PAGE n ---" markers, so page-accurate citations survive.
// Source PDFs stay where they are; only the derived text moves in.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url)), PROJ = dirname(ROOT);
const MANIFEST = join(ROOT, 'MANIFEST.json');

const LEGACY = [
  { id: 'kolb-music-theory-for-guitarists', txt: 'tmp/pdfs/book-11.txt', role: 'guitar theory spine',
    pdf: '/Users/rusinov/Downloads/Music Theory/Reddit Recommends/Music Theory for Guitarists (Tom Kolb) (z-library.sk, 1lib.sk, z-lib.sk).pdf' },
  { id: 'carter-music-theory', txt: 'tmp/pdfs/book-05.txt', role: 'broad theory reference',
    pdf: '/Users/rusinov/Downloads/Music Theory/Music Theory (Nicolas Carter) (Z-Library).pdf' },
  { id: 'eschman-teaching-music-theory', txt: 'tmp/pdfs/book-12.txt', role: 'pedagogy reference',
    pdf: '/Users/rusinov/Downloads/Music Theory/Teaching music theory (Eschman, Karl, 1891-1970) (z-library.sk, 1lib.sk, z-lib.sk).pdf' },
];

const manifest = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : { sources: {} };
const rows = [];

for (const { id, txt, role, pdf } of LEGACY) {
  const src = join(PROJ, txt);
  if (!existsSync(src)) { rows.push([id, 'MISSING ' + txt, 0, 0]); continue; }
  const raw = readFileSync(src, 'utf8');
  // Split on the page markers, keeping the page number each chunk belongs to.
  const parts = raw.split(/--- PDF PAGE (\d+) ---/);
  const pages = [];
  for (let i = 1; i < parts.length; i += 2) {
    const text = parts[i + 1].trim();
    if (text) pages.push({ page: +parts[i], text });
  }
  const chars = pages.reduce((a, p) => a + p.text.length, 0);
  const cpp = pages.length ? Math.round(chars / pages.length) : 0;
  writeFileSync(join(ROOT, 'derived', id + '.jsonl'), pages.map(p => JSON.stringify(p)).join('\n') + '\n');
  manifest.sources[id] = {
    file: txt, ext: '.pdf', origin: 'legacy-extraction', sourcePdf: pdf, role,
    pages: pages.length, chars, charsPerPage: cpp,
    quality: cpp >= 400 ? 'good' : cpp >= 120 ? 'thin' : 'image-only',
    note: 'Page numbers are PDF positions. Notation and diagrams are absent — text layer only.',
    derived: `derived/${id}.jsonl`,
  };
  rows.push([id, 'ok', pages.length, cpp]);
}

manifest.updated = new Date().toISOString();
writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
for (const [id, s, p, c] of rows) console.log(`${id.padEnd(38)} ${s.padEnd(8)} ${String(p).padStart(5)} pages ${String(c).padStart(6)} ch/pg`);
