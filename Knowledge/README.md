# Knowledge

Source material for the course. Books land here, get extracted once, and are distilled
into the explanation corpus the app ships with. **The books are never read at runtime,
and not re-read every session.**

## Drop new books here

```
Knowledge/inbox/
```

Then run:

```
node Knowledge/ingest.mjs
```

It prints a table telling you, per file, whether it is actually usable. Re-running is
cheap: unchanged files are skipped by hash.

## What formats work

| Format | Works? | Notes |
|---|---|---|
| **`.epub`** | **Best** | Real text, chapter structure, no tooling needed. Prefer this whenever you have the choice. |
| `.pdf` with a text layer | Good | Needs `brew install poppler`. Check the QUALITY column — it must say `good`. |
| `.txt` / `.md` | Good | Used as-is. |
| Scanned / photographed PDF | **No** | Reported as `image-only`. These are pictures of pages; there is no text to read. Replace the file. |
| Notation & tab books | **No** (for explanation) | Even with a text layer, staff and tab are images. Useful only as targeted page lookups, not as a knowledge source. |

The `QUALITY` column is the thing to look at:

- `good` — real text, ingested, usable.
- `thin` — extracted something, but sparse. Probably a workbook that is mostly diagrams.
- `image-only` — a scan. Nothing was recovered. Find a different copy.
- `failed` — extraction errored; the reason is printed.

## What happens after ingest

```
inbox/      you drop files here
  ↓  ingest.mjs  (mechanical, repeatable, no judgement)
derived/    <id>.jsonl — one JSON record per page/chapter, with exact page numbers
  ↓  curation  (done with Claude, once per topic)
curated/    concepts.json — plain-language explanations, each carrying its source
  ↓  learning-path/build.cjs
index.html  self-contained app, explanations baked in
```

`derived/` is the searchable layer — grep it to find which book covers a topic and on
what page, without opening a PDF. `curated/` is the only thing the app is allowed to
consume.

## The rule for citations

Lessons must **explain the idea in place**. A page reference is a footnote for anyone
who wants to go deeper, never an instruction to go and read something before continuing.
If a concept cannot be explained inline, it is not ready to be in a lesson yet.

## Provenance

`curated/concepts.json` records, per concept, which book and page the explanation was
derived from and whether the notation was visually verified. This preserves the
distinction the project already makes between *extracted*, *read*, and *verified* —
see `reference/BOOKS.md`.

Explanations are written in our own words from the source material. Page pointers and
short quotations are fine; chapters and full transcriptions are not baked into the app.
