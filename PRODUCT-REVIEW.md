# Music Instructor: product review and upgrade notes

This is a critical product review from six working perspectives. It is an internal design review, not a claim that named companies or a clinical specialist reviewed the app. It evaluates the current site and turns each finding into a product change or a clearly named external dependency.

## Music teacher

- The course has a thoughtful diagnostic, guitar-specific examples, and useful optional depth. Its main activity is still reading a lesson, then self-reporting three checks. That makes the learner work to find the playable part.
- Short retrieval and variation are more valuable than adding another explanation. Put an audible or playable challenge first, make the next move small, then tuck the explanation behind an explicit “why?” control.
- Review should return an idea after a gap and mix it with a related skill. A course map can show those connections; a review dock can offer a short return without making a daily streak the goal.
- “Building and resolving music” is currently lesson 14 in the sequence. A useful musical skill needs a first-class route and repeated appearances in note, chord, rhythm, and arrangement work.

## Guitarist

- The fretboard and harmony labs are practical, but the app does not open on a guitar task. Put a pick-up-and-play mission, tuning awareness, sound controls, and a short creation prompt on the main route.
- Concepts should transfer to alternate tunings and real playing. Keep fretboard note names and sound goals available when a stored chord grip does not fit the player’s tuning.
- Song affinity should shape examples only when a person chooses to connect a source. Do not fetch or display protected tabs; let guitarists open their own saved material and bring a link or export they are allowed to use.
- Recording is part of playing. Add an approachable GarageBand route with clean capture, input level, arrangement, EQ, dynamics, space, and final export as hands-on decisions.

## Neurodiversity and cognitive-accessibility perspective

- The old interface puts many long sections, choices, and explanations into one scroll. It can overload working memory and make it unclear where to start.
- Keep one clear action visible at a time; use short chunks, stable controls, explicit labels, and save-and-resume. Make the explanation optional and leave the learner in control of pace.
- Never make motion, color, sound, speed, or a streak the only signal. Respect reduced-motion settings, give visual rhythm cues alongside sound, keep audio initiated by the learner, and avoid timed dismissal.
- Let people personalize contrast/theme, sound, text size, session length, challenge level, and the amount of explanation. A map should always have a plain list alternative and keyboard-accessible controls.

## Product and interface design perspectives

### Apple-like craft

- The current page still reads as a course shell with headings and cards. Give the app one coherent world, strong hierarchy, restrained controls, visible state changes, and a clear way back.
- Keep the object in focus: the sound, the next action, or a project in progress. Do not decorate every section with a different large banner. Explain permissions before asking and keep external account data opt-in.

### Duolingo-like learning loop

- The current stage list reports completion but does not make practice feel like a short playable round.
- Mix new work with spaced returns; use small goals, specific feedback, and optional practice. Reward exploration and creative variation, not attendance or speed. A learner can skip familiar material and revisit a shaky idea.

### Mini Motorways-like game structure

- The current “trail” is a list of lesson buttons. It does not behave like a world that grows from the player’s choices.
- Start with a sparse map of musical destinations. Each short challenge connects a new place; completed work makes the player’s network visibly grow. Let branches emerge from the skills the learner chooses, while keeping an open practice sandbox.
- Keep the map readable at a glance and let the play space carry meaning. Growth is the reward; avoid dense dashboards, punitive failure, forced timers, and cluttering the map with tutorial text.
- Treat this as inspiration for a calm network-building loop, not a copy of Mini Motorways’ art, maps, or mechanics.

## Full-stack engineering

- The app is a single static HTML experience on GitHub Pages. It can store local progress but cannot securely provide real cross-device accounts by itself. A backend and identity provider need project credentials and data rules.
- Spotify supports browser authorization with PKCE and user top-items scopes. It still needs a registered Spotify client ID and the exact Pages redirect URI. Ask for the smallest read-only scopes and store only the artist/track data needed for personalization.
- Songkick says it is not processing new API key applications and directs business use toward a licensed partnership. Support a manual artist/event link route while a key is unavailable.
- I found no supported public Ultimate Guitar API. Songsterr’s previously documented public endpoints appear deprecated. Do not scrape either site or copy tab contents. Support user-provided links and permitted exports instead.
- A local file lane can turn a Spotify StreamingHistory / YourLibrary JSON export into a compact listening summary. CSV, JSON, TSV, and text lists can seed Songkick / tab-source pick links. Keep parsing in the browser, show a preview before saving, and discard raw files.
- Provider connectors must fail independently, explain what they can read, show connection state, and offer disconnect/delete controls. No provider should be required to use the course.
- Persisting personal progress in a per-browser profile is useful on one device, but it is not account login. Real login needs a configured backend and row-level access rules.

## Change checklist

- [x] Replace the lesson-list landing with a sparse, expandable musical world map.
- [x] Make missions begin with a playable prompt and put deeper reading behind optional controls.
- [x] Make building and resolving a visible destination and retain its note and chord listening work.
- [x] Add separate local profiles and per-profile practice preferences; provide opt-in Supabase auth/sync wiring with an RLS schema.
- [x] Add Spotify PKCE and a top-artists/top-tracks connector. It needs the owner's registered Spotify Client ID and redirect allowlist.
- [x] Add Songkick and tab-library link lanes plus local file imports without undocumented API calls or scraping.
- [x] Add a step-by-step GarageBand recording, mixing, gentle-compression, and final-check studio.
- [x] Keep free practice open, add reduced-motion and keyboard states, use visual audio cues, and avoid streak penalties.
- [x] Preserve current lesson content, labs, progress export, and optional exploration.

### Setup still needed for live accounts and providers

- Supabase project URL and public anon key, email-link redirect allowlist, and one-time SQL setup.
- Spotify developer Client ID with the displayed Pages URL registered as a redirect URI.
- Songkick API keys are not currently being issued; a paid partnership is the documented route. The app uses user-added links until that changes.
- No supported public Ultimate Guitar API was found; Songsterr's old public endpoints appear deprecated. The app opens user-added links and does not scrape either site.

## Reference material

- [Apple Human Interface Guidelines: accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)
- [Apple Human Interface Guidelines: design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles)
- [Duolingo: spaced practice in the learning path](https://blog.duolingo.com/new-duolingo-home-screen-design/)
- [Duolingo: on-demand practice](https://blog.duolingo.com/guide-to-duolingo-practice-hub/)
- [Dinosaur Polo Club: concepting Mini Motorways](https://dinopoloclub.com/2023/07/23/behind-the-scenes-concepting-mini-motorways/)
- [Spotify: authorization with PKCE](https://developer.spotify.com/documentation/web-api/tutorials/code-pkce-flow)
- [Spotify: top artists and tracks](https://developer.spotify.com/documentation/web-api/reference/get-users-top-artists-and-tracks)
- [Songkick developer API](https://www.songkick.com/developer/)
- [W3C WAI: make controls and page purposes understandable](https://www.w3.org/WAI/WCAG2/supplemental/objectives/o1-understandable/)
