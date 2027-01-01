# Know what you play

A personal guitar course for a player with fifteen years of informal experience and no
coherent theory grounding. Guitar-first, no gamification, no fixed schedule. Every concept
is explained where it is used — the course never tells you to go and read a book.

**[Open the course →](learning-path/index.html)** — one self-contained HTML file, no server,
no build needed to use it. `learning-path/COURSE.md` is the same material in readable form.

## What's in it

- **A baseline check** — six strands, each with a question that has a right answer and a
  thing to try on the guitar. It suggests where to start and marks what you can skip.
- **14 lessons** — from making one note groove through to writing something you can explain.
  Nothing is locked; skip a lesson by passing its practical check.
- **43 inline concept explainers** — click any highlighted term for a plain explanation, the
  guitar-specific framing, the misconception that catches people, and a button that opens
  the relevant lab already set up.
- **Three labs** — a tuning-aware fretboard (6, 7-string and custom), a rhythm pattern
  editor, and chord/mode/interval playback.
- **Your listening data** as the example bank, and a notebook with progress export/import.

## Layout

```
learning-path/     the app
  course.js        14 lessons; [[concept]] markers link to the corpus
  diagnostic.js    the baseline check
  app.js           behaviour
  index.template.html   markup, styles, 4 colour themes
  build.cjs        bakes everything into index.html + COURSE.md
Knowledge/         source material → explanation corpus
  inbox/           drop new books here
  ingest.mjs       extract, grade, cache
  derived/         per-page text, searchable
  curated/         concepts.json — the only thing the app consumes
reference/         learner profile, taste analysis, book review notes
```

## Building

```sh
node learning-path/build.cjs
```

Regenerates `index.html` and `COURSE.md`. The build **fails** if a `[[concept]]` marker in
the lesson text has no entry in `Knowledge/curated/concepts.json`, so the two cannot drift.

## Adding books

Drop EPUBs into `Knowledge/inbox/` and run `node Knowledge/ingest.mjs`. It reports whether
each file is usable — scanned PDFs and notation books are rejected, because there is no text
in them to learn from. See `Knowledge/README.md`.

Explanations are written for this course from the source material, not copied. Several of
the ingested beginner books state opinion as fact; musical claims were checked independently
before anything shipped.

## What this cannot do

It cannot hear you. Every practical check is self-assessed, and the concept quizzes test
vocabulary, not playing. Progress lives in your browser's local storage — export a backup
before clearing it or switching machines.
