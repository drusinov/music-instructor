# Music Instructor

A guitar-first practice app built around an interactive fretboard, short play-along exercises, and optional theory depth.

**[Open the app →](learning-path/index.html)** — the built page is a self-contained HTML file. `learning-path/COURSE.md` is the lesson text in a readable format.

## What’s here

- **Fretboard first:** explore notes, chord tones, scales, modes, and harmonized chords. Click a fret for a sound preview; choose a synthetic preview voice and guitar tuning.
- **Learn DAWs:** GarageBand recording, arrangement, EQ, dynamics, space, and final export activities. Each stop can be opened directly.
- **Learning:** 14 lessons grouped into four connected topic areas. Lessons remain open; opening one records it as explored. Save favorites from the lesson room and find them in Profile.
- **Optional depth:** playable rounds come first; explanations and alternate difficulty are expandable. Build and resolve music is a dedicated topic with note and chord examples.
- **Player profiles:** local profiles, learning progress, practice preferences, and saved music picks. Authenticated users get account-specific local storage. Supabase can add cross-device sync after project setup.
- **Music references:** Spotify PKCE or local listening-data imports, plus user-provided Songkick, Ultimate Guitar, and Songsterr links. The app does not fetch tabs or audio.
- **Appearance:** light and dark modes, reduced motion, larger text, and sound that starts only when the player asks.

## Layout

```
learning-path/       the app
  course.js          14 lessons and their exercises
  diagnostic.js      optional six-strand starting check
  music.js           chord, scale, mode, and progression formulas
  app.js             app behaviour and local persistence
  index.template.html markup and styles
  build.cjs          builds index.html and COURSE.md
Knowledge/           curated concept explanations and source material
PRODUCT-REVIEW.md    current audit, findings, and applied fixes
supabase-schema.sql  optional RLS-protected cloud profile table
```

## Build and local preview

```sh
node learning-path/build.cjs
```

The build checks that every inline theory term in lessons has a matching entry in `Knowledge/curated/concepts.json`.

## Accounts and music connections

Without sign-in, the fretboard and DAW lessons are available. Learning, profile settings, saved lessons, and music-source tools require sign-in. Configure a Supabase project URL and public anon key in the account screen, run `supabase-schema.sql`, and allow the exact GitHub Pages page as an email-link redirect. Never use a service-role key in the browser. Account-specific progress is kept separate on each device; the optional cloud buttons move it between devices.

Spotify needs a registered developer Client ID and the displayed Pages redirect URI. Local Spotify exports are parsed in the browser and reduced to a listening summary. Songkick, Ultimate Guitar, and Songsterr picks are user-added links; the app does not scrape their services.
