// Musical primitives shared by the labs, the drills and the fretboard.
// Everything here is a formula rather than a stored E-shape, so any root works the same way.
const names=['C','C♯/D♭','D','D♯/E♭','E','F','F♯/G♭','G','G♯/A♭','A','A♯/B♭','B'],shortNames=['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'];
const intervals=['1','♭2','2','♭3','3','4','♭5','5','♭6','6','♭7','7'];
const intervalNames=['unison','minor second','major second','minor third','major third','perfect fourth','tritone','perfect fifth','minor sixth','major sixth','minor seventh','major seventh','octave'];
const presets={standard:[40,45,50,55,59,64],dropD:[38,45,50,55,59,64],dropC:[36,43,48,53,57,62],eb:[39,44,49,54,58,63],seven:[35,40,45,50,55,59,64],dropA:[33,40,45,50,55,59,64]};

// Chord formulas in semitones above the root. `about` is what to listen for, not a definition —
// the definitions live in the concept corpus.
const QUALITIES={
 five:{n:'5',name:'power chord',iv:[0,7,12],about:'Root and fifth only. No third, so it is neither major nor minor by itself.'},
 maj:{n:'',name:'major',iv:[0,4,7],about:'The third sits four semitones above the root: the bright one.'},
 min:{n:'m',name:'minor',iv:[0,3,7],about:'The third sits three semitones above the root: the dark one.'},
 dim:{n:'dim',name:'diminished',iv:[0,3,6],about:'Minor third and a flattened fifth. Unstable — it wants to move.'},
 aug:{n:'aug',name:'augmented',iv:[0,4,8],about:'Major third and a raised fifth. Symmetrical, so it has no obvious home.'},
 sus2:{n:'sus2',name:'suspended 2nd',iv:[0,2,7],about:'The second replaces the third. Open, unresolved, neither colour.'},
 sus4:{n:'sus4',name:'suspended 4th',iv:[0,5,7],about:'The fourth replaces the third and usually wants to fall back to it.'},
 add9:{n:'add9',name:'major add9',iv:[0,4,7,14],about:'A major triad with the ninth added on top. Keeps the third.'},
 madd9:{n:'m(add9)',name:'minor add9',iv:[0,3,7,14],about:'Minor with the ninth on top. The sound of a lot of modern clean guitar.'},
 maj6:{n:'6',name:'major 6th',iv:[0,4,7,9],about:'A major triad plus the sixth. Softer than a major 7th.'},
 min6:{n:'m6',name:'minor 6th',iv:[0,3,7,9],about:'Minor with a raised sixth — the Dorian colour inside one chord.'},
 dom7:{n:'7',name:'dominant 7th',iv:[0,4,7,10],about:'Major triad plus a minor seventh. The tritone inside it creates the pull home.'},
 min7:{n:'m7',name:'minor 7th',iv:[0,3,7,10],about:'Minor triad plus a minor seventh. Relaxed rather than tense.'},
 maj7:{n:'maj7',name:'major 7th',iv:[0,4,7,11],about:'Major triad plus a major seventh: one semitone under the octave.'},
 m7b5:{n:'m7♭5',name:'half-diminished',iv:[0,3,6,10],about:'Minor seventh with a flat fifth. The chord on degree two of a minor key.'},
 dim7:{n:'dim7',name:'diminished 7th',iv:[0,3,6,9],about:'Stacked minor thirds. Every note could be the root.'},
 min9:{n:'m9',name:'minor 9th',iv:[0,3,7,10,14],about:'Minor 7th with the ninth on top. Wide and atmospheric.'},
 maj9:{n:'maj9',name:'major 9th',iv:[0,4,7,11,14],about:'Major 7th with the ninth on top.'}
};

// Scales and modes. `tell` is the note that distinguishes it from its nearest neighbour.
const MODES={
 ionian:{name:'major (Ionian)',iv:[0,2,4,5,7,9,11],tell:'The reference bright scale.'},
 dorian:{name:'Dorian',iv:[0,2,3,5,7,9,10],tell:'Minor, but the sixth is raised — minor with the lights half on.'},
 phrygian:{name:'Phrygian',iv:[0,1,3,5,7,8,10],tell:'Minor with a flattened second. That semitone above the root is the whole sound.'},
 lydian:{name:'Lydian',iv:[0,2,4,6,7,9,11],tell:'Major with a raised fourth. Floating, unresolved brightness.'},
 mixolydian:{name:'Mixolydian',iv:[0,2,4,5,7,9,10],tell:'Major with a flattened seventh. Bright but not pulling home as hard.'},
 aeolian:{name:'natural minor (Aeolian)',iv:[0,2,3,5,7,8,10],tell:'The reference dark scale.'},
 locrian:{name:'Locrian',iv:[0,1,3,5,6,8,10],tell:'Flat second and flat fifth. No stable home chord.'},
 harmonic:{name:'harmonic minor',iv:[0,2,3,5,7,8,11],tell:'Natural minor with the seventh raised, which creates a leading note.'},
 phrygdom:{name:'Phrygian dominant',iv:[0,1,4,5,7,8,10],tell:'Flat second with a major third. The gap between them is three semitones.'},
 pent:{name:'minor pentatonic',iv:[0,3,5,7,10],tell:'Five notes, no semitone clashes. The default rock vocabulary.'},
 majpent:{name:'major pentatonic',iv:[0,2,4,7,9],tell:'Five notes, no fourth and no seventh.'},
 blues:{name:'minor pentatonic + ♭5',iv:[0,3,5,6,7,10],tell:'The added ♭5 is a passing colour, not a resting place.'}
};

// Fretboard highlight sets. The first four are chords; the rest are the scales above.
// Old saved progress used minor/major/pent/aeolian/dorian/phrygian, and all six still resolve.
const collections=Object.assign({root:[0],five:[0,7],minor:[0,3,7],major:[0,4,7]},Object.fromEntries(Object.entries(MODES).map(([k,v])=>[k,v.iv])));

// Progressions as degrees above the tonic, so every one transposes to any key.
const PROGRESSIONS={
 'i-VI-III-VII':{name:'i – VI – III – VII (minor)',ch:[[0,'min'],[8,'maj'],[3,'maj'],[10,'maj']],about:'The most common minor loop in the music you save. Every chord belongs to natural minor.'},
 'i-iv-v':{name:'i – iv – v (minor)',ch:[[0,'min'],[5,'min'],[7,'min'],[0,'min']],about:'All three chords minor. The v is weak on purpose — compare it with V7 below.'},
 'i-VII-VI':{name:'i – VII – VI (minor descent)',ch:[[0,'min'],[10,'maj'],[8,'maj'],[10,'maj']],about:'A stepwise walk down from the tonic and back.'},
 'I-V-vi-IV':{name:'I – V – vi – IV (major)',ch:[[0,'maj'],[7,'maj'],[9,'min'],[5,'maj']],about:'The major loop. Note the relative minor arriving in third place.'},
 'I-IV-V':{name:'I – IV – V (major)',ch:[[0,'maj'],[5,'maj'],[7,'maj'],[0,'maj']],about:'The three major chords of a major key.'},
 'ii-V-I':{name:'ii – V7 – I',ch:[[2,'min7'],[7,'dom7'],[0,'maj7']],about:'The standard approach to a major home chord.'},
 'V7-i':{name:'V7 – i (into minor)',ch:[[7,'dom7'],[0,'min']],about:'The raised third of V7 is outside natural minor, and it is what makes the arrival feel inevitable.'},
 'i-bII':{name:'i – ♭II (Phrygian)',ch:[[0,'min'],[1,'maj'],[0,'min']],about:'The flattened second as a chord. One semitone above home.'},
 'I-bVII-IV':{name:'I – ♭VII – IV (Mixolydian)',ch:[[0,'maj'],[10,'maj'],[5,'maj'],[0,'maj']],about:'The flattened seventh borrowed into a major key.'},
 'i-IV-dorian':{name:'i – IV (Dorian)',ch:[[0,'min'],[5,'maj'],[0,'min'],[5,'maj']],about:'A major IV under a minor home. The raised sixth is the giveaway.'},
 'i-V/iv-iv':{name:'i – V7/iv – iv (secondary dominant)',ch:[[0,'min'],[0,'dom7'],[5,'min'],[0,'min']],about:'The home chord turns into a dominant 7th and points at iv instead of resting.'},
 'i-bVI-bVII-i':{name:'i – ♭VI – ♭VII – i',ch:[[0,'min'],[8,'maj'],[10,'maj'],[0,'min']],about:'A lift back to the tonic without a dominant chord.'}
};

function pitch(n){return shortNames[n%12]+(Math.floor(n/12)-1);}
function pcOf(n){return ((n%12)+12)%12;}
// Put a root in a comfortable guitar register: the octave from E2 up to E♭3.
function rootMidi(pc){return 40+pcOf(pc-40);}
// Build a chord. `inv` rotates the lowest notes up an octave, which is what an inversion is.
function chordNotes(pc,q,inv){
 const f=QUALITIES[q]||QUALITIES.maj,base=rootMidi(pc);
 let ns=f.iv.map(i=>base+i);
 for(let k=0;k<(inv||0)&&k<ns.length-1;k++)ns=[...ns.slice(1),ns[0]+12];
 return ns;
}
function chordName(pc,q){return shortNames[pcOf(pc)]+(QUALITIES[q]||QUALITIES.maj).n;}
function spell(ns){return ns.map(n=>shortNames[pcOf(n)]).join(' – ');}
function scaleNotes(pc,m){const f=(MODES[m]||MODES.aeolian).iv,base=rootMidi(pc)+24;return [...f,12].map(i=>base+i);}
