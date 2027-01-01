# Music Instructor: current product and engineering review

This is an internal review of the shipped static web app, not an endorsement or review by Apple, Duolingo, Mini Motorways, or a clinical professional. The design uses broad interaction ideas from those products without copying their artwork or screens.

## Product review

### Music teacher

- A playable action should lead. The fretboard is now the landing screen, lesson prompts start with a small practical move, and optional depth follows it.
- Learning is organized around four related topics: find your way around; shape chords and harmony; make riffs speak; build and land an idea.
- A lesson is marked explored when opened. There is no forced completion checklist or next-lesson chain. The baseline self-check remains optional inside the first lesson.
- Building and resolving music has its own topic and listening examples for a half-step pull and G7 resolving to C.

### Guitarist

- The fretboard supports note, chord, scale, mode, and harmonized-chord views, alternate tunings, interval labels, and user-started synthetic previews.
- Chord, scale, and mode formulas are shared with the harmony and ear labs. Lesson fingerings name their tuning and string order where needed.
- The GarageBand tab keeps recording and mixing practical. Stops can be opened in any order and are recorded as explored when opened.

### Cognitive accessibility

- The main route presents one useful object at a time: fretboard, DAW activity, or topic map. Explanations stay optional.
- Motion and text-size preferences remain available after sign-in; theme is limited to light and dark. Audio is user-started and has a stop control.
- Learning cards remain a plain, keyboard-operable alternative to the earlier map. Saved lessons are available from the profile menu.

### Interface design

- Navigation has three tabs: Fretboard, Learn DAWs, and Learning (the last appears after sign-in). Account settings and source links live in the account menu.
- The visual system uses a restrained paper/ink palette, a sticky compact header, rounded work surfaces, and responsive topic cards. The old palette swatches, Notes tab, and repeated completion panels are removed.

## Senior full-stack review and fix plan

| Review area | Finding | Applied fix |
| --- | --- | --- |
| Route state | Old map renderers and references remained after the Learning map changed to topic sections. | Removed the dead map route code and made lesson navigation open any lesson. |
| Progress state | Completion checkboxes were still changing progress and shaping the path. | Opening a lesson records it as explored; favorites are a separate state. Legacy progress fields remain readable for imports. |
| Studio route | DAW stops still had a sequential lock and a completion button. | All stops can be opened directly; opening a stop records exploration. |
| Auth startup | A stored auth token could expose account UI before it was validated. | The account menu and Learning nav wait for Supabase user validation at startup. |
| Local account data | Local profile data was shared between accounts on one browser. | Local profile stores are namespaced by authenticated Supabase user ID; sign-out returns to the guest store. |
| Imports | External progress and music files need bounds and shape checks. | Existing size limits, validation, previews, escaping, and source-link URL filtering were retained. |
| Provider scope | Unsupported tab/event APIs would make the app brittle and encourage scraping. | Keep user-added links and local Spotify exports; do not scrape protected tab content. |
| Theme and controls | Palette choices and hidden completion controls contradicted the requested UI. | Removed palette state and controls; retained light/dark only and removed the Notes view. |

### Remaining setup boundaries

- Supabase is optional and not configured in the repository. The owner must supply the project URL/public anon key, run the included schema, and allow the Pages redirect URL before real sign-in or cross-device sync works.
- Auth gating controls the static app UI. The Supabase table's row-level policies protect cloud rows; no private service-role key is shipped. The lesson catalog is bundled into the public static HTML, so the gate is a product-navigation gate, not a way to keep lesson text secret from someone inspecting the source.
- Spotify needs the owner's developer Client ID. Songkick API keys are not available through this app; source links are the current route.

## Music-theory proofread

I checked the lesson explanations, practical examples, diagnostic answers, fretboard formulas, and progression definitions against standard equal-tempered guitar theory. The main claims are internally consistent:

- Standard tuning MIDI values map to E–A–D–G–B–E; the B string is a major third above G, while other adjacent string pairs are perfect fourths.
- Interval sizes, power-chord omission of the third, triad inversions, the seven natural-minor triads, and the named E-minor chord examples agree.
- The E Dorian and E Phrygian comparisons change the stated notes; the harmonic-minor and B7-to-Em examples use D♯ as the leading note.
- The 3+3+2 eighth-note grouping fits one 4/4 bar; the stated 6/8 grouping differs from 3/4 by its usual beat grouping.
- G♯→A and G7→C are valid examples of local pull and resolution, with B→C and F→E voice-leading in the latter.

I also removed a stale quiz distractor that referred to “checkboxes” after that lesson flow was removed. Emotional descriptions are framed as listening prompts, not universal rules: context, rhythm, register, tone, and dynamics can change the effect.

## Verification

- `node --check learning-path/app.js`
- `node learning-path/build.cjs`
- `git diff --check`
- Local browser smoke review of fretboard controls, the sign-in gate, and browser console.
- Live GitHub Pages response checked after deployment.
