// Baseline check. Six strands, each tied to the lesson that teaches it.
// Two probes per strand, because they measure different things:
//   knowledge — a question with a right answer, so the app can actually mark it
//   ability   — self-reported, because software cannot hear you play
// A strand counts as solid only when both agree. Knowing it and being able to do
// it are different, and the whole point of this course is the gap between them.
const DIAGNOSTIC = [
  {
    strand: 'Rhythm and pulse', lesson: 1, concept: 'pulse',
    knowledge: {
      q: 'You keep every note of a riff the same but move its second attack from beat 2 to the “&” just after 2. What changed?',
      options: ['It got faster', 'Where the attack sits inside the pulse', 'It changed key'],
      answer: 1,
      explain: 'The pulse never moved. Shifting an attack inside the bar changes the feel, not the tempo — this is the single most common thing people mishear as “speeding up”.',
    },
    ability: 'Hold a steady pulse through a full bar of silence, then come back in exactly on 1.',
  },
  {
    strand: 'Fretboard landmarks', lesson: 2, concept: 'octave',
    knowledge: {
      q: 'Standard tuning. You play the 5th fret of the A string. Where else is that exact same pitch?',
      options: ['The open D string', '5th fret of the low E string', '2nd fret of the G string'],
      answer: 0,
      explain: 'A-string 5th fret is D3, and so is the open D string. The same pitch exists in several places on the neck — which is why finding notes by name beats counting up from the nut.',
    },
    ability: 'Find E, G and A on the two lowest strings in a random order, without running the alphabet up from the nut.',
  },
  {
    strand: 'Intervals and chord quality', lesson: 3, concept: 'major-third',
    knowledge: {
      q: 'You take a power chord and add one note four semitones above its root. What do you now have?',
      options: ['A minor chord', 'A major chord', 'Still a power chord'],
      answer: 1,
      explain: 'Four semitones above the root is the major third, and that note is exactly what makes a chord major. Three semitones would have made it minor.',
    },
    ability: 'Play a power chord, then turn it into major and into minor, and say out loud which note you moved.',
  },
  {
    strand: 'Chords as notes', lesson: 4, concept: 'inversion',
    knowledge: {
      q: 'You play G, B and E together with G as the lowest note. What is that chord?',
      options: ['G major', 'E minor, with its third in the bass', 'E major'],
      answer: 1,
      explain: 'E–G–B is E minor. Putting G — its third — at the bottom makes it first inversion. The lowest note does not decide the chord’s name.',
    },
    ability: 'Play a chord you use often and name every note in it, including which one is lowest.',
  },
  {
    strand: 'Keys and progressions', lesson: 5, concept: 'tonal-center',
    knowledge: {
      q: 'A passage uses only the notes of G major. Every phrase lands on E, and it ends on Em. Where is home?',
      options: ['G, because those are G major’s notes', 'E', 'Impossible to say without the key signature'],
      answer: 1,
      explain: 'G major and E minor contain identical notes, so the note collection cannot decide this. Behaviour does: what gets emphasised and where phrases land. Here that is E.',
    },
    ability: 'Take a song section you know and work out which chord feels like home, without looking it up.',
  },
  {
    strand: 'Phrasing and ear', lesson: 6, concept: 'chord-tone',
    knowledge: {
      q: 'You are soloing in E minor pentatonic and the backing changes to a C chord. Can you play a C note?',
      options: ['No, C is outside the scale', 'Yes — it is the root of the chord now playing', 'Only as a fast passing note'],
      answer: 1,
      explain: 'A scale is a tool, not a fence. When the chord changes, the strong notes change with it. C is the safest note available over a C chord, scale or no scale.',
    },
    ability: 'Hum a short phrase, then find it on the guitar without hunting for a tab.',
  },
];
