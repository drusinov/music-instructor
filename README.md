# Know what you play

A guitar-first practice world: short playable missions grow a small map of connected sounds.
It keeps the deeper theory nearby, leaves free practice open, and has no streaks or timers.

**[Open the course →](learning-path/index.html)** — one self-contained HTML file, no server,
no build needed to use it. `learning-path/COURSE.md` is the same material in readable form.

## What's in it

- **A baseline check** — six strands, each with a question that has a right answer and a
  thing to try on the guitar. It suggests where to start and marks what you can skip.
- **14 lessons** — from making one note groove through to writing something you can explain.
  New stops open as you connect nearby sounds; the resolution lesson and free-play tools stay open.
- **43 inline concept explainers** — click any highlighted term for a plain explanation, the
  guitar-specific framing, the misconception that catches people, and a button that opens
  the relevant lab already set up.
- **Three labs** — a tuning-aware fretboard (6, 7-string and custom), a rhythm pattern
  editor, and chord/mode/interval playback.
- **A GarageBand studio route** — clean capture, arrangement, amp tone, EQ, space, gentle compression,
  and a final listen/export check.
- **Player profiles** — separate local progress, practice preferences, and saved music links.
- **Opt-in music sources** — Spotify top artists and tracks using browser PKCE or a local Spotify
  JSON export, plus importable live-show and tab pick lists. The app does not fetch tabs or audio.
- **A notebook** with progress export/import and a visual map that grows without streak pressure.

## Layout

```
learning-path/     the app
  course.js        14 lessons; [[concept]] markers link to the corpus
  diagnostic.js    the baseline check
  app.js           behaviour
  index.template.html   markup, styles, 4 colour themes
  build.cjs        bakes everything into index.html + COURSE.md
PRODUCT-REVIEW.md  six-perspective product audit and change record
supabase-schema.sql optional RLS-protected cloud profile table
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

## Accounts and music connections

Local profiles work without a service and stay in the current browser. Cross-device sign-in
needs a Supabase project: run `supabase-schema.sql`, add the project URL and public anon key
in Profiles, then allow the exact page URL for email-link redirects. Never use a service-role
key in the browser.

Spotify can connect through PKCE or you can download your personal Spotify data ZIP, unzip it,
and import StreamingHistory / YourLibrary JSON files. Imports are analyzed in the browser and
only a compact top-artist / top-track summary is saved to that player. Songkick, Ultimate Guitar,
and Songsterr names can be imported from CSV, JSON, TSV, or text lists; those become source search
links for that player. No raw file or tab content is retained.

The app cannot hear or grade your guitar. Every playing check is self-assessed. Export each
player's progress from Notebook before clearing browser storage.
