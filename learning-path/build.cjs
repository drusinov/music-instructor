const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const dir = __dirname;
const courseSource = fs.readFileSync(path.join(dir, 'course.js'), 'utf8');
const course = vm.runInNewContext(courseSource + '\nCOURSE');
const taste = JSON.parse(fs.readFileSync(path.join(dir, '../reference/taste-profile.json'), 'utf8'));
const diagnosticSource = fs.readFileSync(path.join(dir, 'diagnostic.js'), 'utf8');
const corpus = JSON.parse(fs.readFileSync(path.join(dir, '../Knowledge/curated/concepts.json'), 'utf8'));

// Every [[marker]] in the lesson text must resolve to a concept, or the build fails.
// Without this the markers silently degrade to bare ids in the rendered page.
const TERM_RE = /\[\[([a-z0-9-]+)(?:\|([^\]]*))?\]\]/g;
const linked = [...courseSource.matchAll(TERM_RE)].map(m => m[1]);
const unresolved = [...new Set(linked)].filter(t => !corpus.concepts[t]);
if (unresolved.length) {
  console.error(`build failed: ${unresolved.length} concept marker(s) with no entry in Knowledge/curated/concepts.json:\n  ${unresolved.join('\n  ')}`);
  process.exit(1);
}
const orphans = Object.keys(corpus.concepts).filter(c => !linked.includes(c));

const json = o => JSON.stringify(o).replace(/<\//g, '<\\/');
const html = fs.readFileSync(path.join(dir, 'index.template.html'), 'utf8')
  .replace('/*COURSE_DATA*/', courseSource)
  .replace('/*TASTE_DATA*/', 'const TASTE = ' + json(taste) + ';')
  .replace('/*DIAGNOSTIC_DATA*/', diagnosticSource)
  .replace('/*CONCEPT_DATA*/', 'const CONCEPTS = ' + json(corpus.concepts) + ';\nconst BOOKS = ' + json(corpus.books) + ';')
  .replace('/*APP_CODE*/', fs.readFileSync(path.join(dir, 'app.js'), 'utf8'));
fs.writeFileSync(path.join(dir, 'index.html'), html);
const md = [
  '# Know what you play: your guitar learning path',
  '',
  'For a 30-year-old guitarist with about 15 years of informal playing, electric six- and seven-string guitars, an acoustic, changing tunings, and a habit of playing along with Songsterr.',
  '',
  'Open `index.html` for the interactive version: tuning-aware fretboard, rhythm editor, chord/interval audio, a starting-point check, lesson notes and progress export. This companion contains the full learning path in readable form.',
  '',
  '## How to use it',
  '',
  'Start with lesson 0. Work on one useful gap at a time. Advance by ability, not by the calendar. Work for as long as you feel like working.',
  '',
  'A useful Songsterr session: enjoy playing along first, then pause on two bars. Identify one note, rhythm or chord relationship; close the tab; change one choice. Return to the original and listen to the difference. Tab remains useful, but it becomes a reference you can question.',
  '',
  'All fully specified exercise patterns and progressions here are original teaching material unless a source passage is explicitly identified. Most song selections are investigation prompts based on your listening and saved tabs, not verified claims about a song’s key, meter or tuning. Exact tabs were not contained in the favorites exports.',
  '',
  'Standard-tuning grips are labeled. For another tuning, use named pitches and the fretboard lab. Keep one tuning for a session to avoid spending the session retuning. No new instrument or software purchase is required.',
  '',
  'If two sessions stall, halve the phrase or reduce the number of notes. If the practical check transfers easily to a second example, skip ahead. Recheck briefly the next session and a few sessions later. Skill is demonstrated by playing, explaining and changing an idea, not by speed, a quiz result or a checkbox.',
  '',
  'Ear work and original phrases start immediately. Deeper modes and chromatic harmony arrive only when they answer a practical question. Full staff-reading fluency, all scale shapes, formal four-part writing and a catalogue of modes are not entrance requirements. Piano context is optional; the exercises stay on guitar.',
  ''
];
// In the readable companion a marker becomes bold text; the glossary at the end carries the detail.
const plain = s => String(s).replace(TERM_RE, (m, id, label) => `**${label || corpus.concepts[id].term}**`);
for (const c of course) {
  md.push(`## ${c.id}. ${c.title}`, '', `**${c.question}**`, '', `${c.phase}. Suggested pace: ${c.time}.`, '', c.why, '', '### The useful idea', '', plain(c.explanation), '', '### Play', '');
  c.tasks.forEach((s,i)=>md.push(`${i+1}. ${s}`));
  md.push('', '**Make something:** '+c.create, '', '**Practical check:** '+c.check, '', '**Reduce it:** '+c.easier, '', '**Go deeper:** '+c.stretch, '', '**Your music:** '+c.songs.join('; '), '', c.songTask, '', '**Optional source reading:** '+c.source, '', '**Concept check:** '+c.quiz.q, '');
  c.quiz.options.forEach((s,i)=>md.push(`${i+1}. ${s}`));
  md.push('', `<details><summary>Answer</summary>`, '', c.quiz.options[c.quiz.answer]+'. '+c.quiz.explain, '', '</details>', '');
}
md.push('## Glossary', '', 'Every term the lessons use, explained. In the interactive version these open in place when you click the term.', '');
for (const [id, k] of Object.entries(corpus.concepts)) {
  md.push(`### ${k.term}`, '', `*${k.short}*`, '', k.explain, '', `**On guitar:** ${k.guitar}`, '');
  if (k.confusion) md.push(`**Easy to get wrong:** ${k.confusion}`, '');
  if (k.source) md.push(`<small>${corpus.books[k.source.book] || k.source.book}, p.${k.source.page}</small>`, '');
}
md.push('## Continue in our chat', '', 'Tell me your current lesson, guitar tuning, one thing you can play and one thing you cannot yet explain. You can also bring your progress export. Browser activity does not automatically update this chat, and the course cannot listen to or grade your guitar playing.', '');
fs.writeFileSync(path.join(dir, 'COURSE.md'), md.join('\n'));
console.log(`Built ${course.length} lessons, ${Object.keys(corpus.concepts).length} concepts, ${linked.length} inline term links, ${Buffer.byteLength(html)} bytes.`);
if (orphans.length) console.log(`Concepts reachable only via "see also": ${orphans.join(', ')}`);
