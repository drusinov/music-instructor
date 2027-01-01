// Exercises, keyed by lesson. Each one is marked by the app; none of them decides whether you
// have learned the lesson. Where a routine came off the shelf, `source` names the book and page
// the drill is modelled on — the wording is ours, the idea is theirs.
const EXERCISES={
0:[
 {id:'d0-probe',type:'find-note',title:'Where are the notes, really?',prompt:'Eight notes on the two lowest strings. No counting up from the nut.',how:'This is a measurement, not a lesson. Answer fast or answer slowly, but do not work it out from the open string every time.',rounds:8,strings:[6,5],maxFret:12,notes:['E','G','A','C','D'],pass:0.75,
  onPass:'Your landmarks are there. Lesson 2 will be quick — check it and skip it.',onFail:'This is the gap most fifteen-year players have. Lesson 2 is built for it.',source:{book:'fretboard',page:12}},
 {id:'d0-time',type:'tap',title:'Is your pulse actually steady?',prompt:'Play quarter notes with the click for four bars. The app measures how far each attack lands from the beat.',ask:'Play one muted low note on every beat. Four bars, after a two-bar count-in.',grid:8,bpm:70,bars:4,pattern:[1,0,1,0,1,0,1,0],tolerance:45,mic:true,rounds:1,
  onPass:'Steady. The spread is the number to beat later at a faster tempo.',onFail:'Worth knowing. Lesson 1 is about exactly this, and the number will drop.'},
 {id:'d0-ear',type:'ear',title:'Can you hear major against minor?',prompt:'Six chords, root moves each time. Major, minor, or neither?',mode:'chord',bank:['maj','min','five'],rounds:6,pass:0.67,
  onPass:'Your ear already sorts the third. Lesson 3 gives it the vocabulary.',onFail:'Normal, and fixable fast — this is what lesson 3 trains.'}
],
1:[
 {id:'d1-dict',type:'dictation',title:'Write down what you hear',prompt:'A one-bar pattern in eighth notes. Rebuild it cell by cell.',how:'Say "1 and 2 and 3 and 4 and" along with the click. Mark where the low sound lands.',grid:8,bpm:66,rounds:4,
  bank:[[1,0,1,0,1,0,1,0],[1,0,0,1,1,0,1,0],[1,0,1,1,0,0,1,0],[1,1,0,0,1,0,1,1],[1,0,0,1,0,1,1,0],[1,0,1,0,0,1,1,0]],
  source:{book:'readmusic',page:8},onFail:'Count out loud next time. Silent counting fails first when the pattern gets busy.'},
 {id:'d1-tap',type:'tap',title:'Play the offbeat without speeding up',prompt:'The second attack sits on the "and" after 2. Your job is to keep the other three where they were.',ask:'One low muted note per marked cell, four bars, after a two-bar count-in.',grid:8,bpm:70,bars:4,pattern:[1,0,0,1,1,0,1,0],tolerance:42,mic:true,rounds:1,
  onPass:'That is the whole lesson: the pulse did not move, the attack did.',onFail:'Check the chart — if the marks drift one way, you are chasing the offbeat instead of waiting for it.'},
 {id:'d1-rest',type:'tap',title:'Leave a hole and come back on 1',prompt:'Play bar 1, rest bar 2, play bar 3, rest bar 4. Re-entry is the test.',ask:'Play on every marked cell in the odd bars only — stay silent through the even ones, counting.',grid:8,bpm:72,bars:4,pattern:[2,0,1,0,1,0,1,0],tolerance:50,mic:true,rounds:1},
 {id:'d1-routine',type:'routine',title:'Five minutes of one note',prompt:'The foot-and-hand routine, off the page and onto the guitar.',minutes:5,source:{book:'readmusic',page:7},
  steps:['Pick one note you can play muted and open. Set the click at 60.','Two minutes: quarter notes, foot on every beat. Watch the foot, not the hand.','One minute: play only on beats 2 and 4. The foot keeps all four.','One minute: play only the "and" of each beat. The foot still keeps all four.','One minute: alternate one bar of each of the three patterns without stopping.']}
],
2:[
 {id:'d2-find',type:'find-note',title:'E, G and A on the low strings',prompt:'The first landmarks, on strings 6 and 5, in whatever tuning your guitar is in now.',how:'Set your tuning in the fretboard lab first if you are not in standard — this drill reads your actual tuning.',rounds:10,strings:[6,5],maxFret:12,notes:['E','G','A'],source:{book:'fretboard',page:12}},
 {id:'d2-all',type:'find-note',title:'Any note, any string',prompt:'Twelve rounds across every string you have, including the seventh if your tuning has one.',rounds:12,maxFret:12,notes:['C','D','E','F','G','A','B'],pass:0.7,source:{book:'fretboard',page:13},
  onPass:'That is the fretboard opening up. Do it again in a dropped tuning and watch what transfers.'},
 {id:'d2-name',type:'name-note',title:'Name the fret I am pointing at',prompt:'The reverse direction, which is the harder one.',rounds:10,maxFret:12},
 {id:'d2-play',type:'play-note',title:'Play the note I name',prompt:'The app listens. Play it anywhere, any octave — it only checks the note.',how:'Let the note ring. The microphone needs about a seventh of a second of steady pitch before it will commit to a name.',rounds:8,notes:['E','G','A','C','D','F♯','B'],mic:true,
  onPass:'Named, found and played. That is the landmark skill complete.',onFail:'If it misheard you, try a cleaner tone or less gain — heavy distortion blurs the fundamental.'},
 {id:'d2-routine',type:'routine',title:'The octave-shape route',prompt:'Learn two strings, then reach the rest with octave shapes instead of memorising four more.',minutes:8,source:{book:'fretboard',page:13},
  steps:['Name the dotted frets on string 6 out loud: 3, 5, 7, 9, 12. Play each one.','Do the same on string 5. These two strings carry most of your riffing.','Take any note on string 6. Find its octave two strings over and two frets up. Say both names.','Repeat from string 5 to string 3. Same shape.','Now the awkward one: from string 3 to string 1 the shape needs an extra fret, because of the G–B gap. Find three examples.']}
],
3:[
 {id:'d3-ear',type:'ear',title:'Third, fifth, or something else',prompt:'Two notes, one after the other. Name the distance.',mode:'interval',bank:[3,4,5,7],rounds:8,ask:'How far apart were those two notes?',source:{book:'kolb',page:28}},
 {id:'d3-chord',type:'ear',title:'Major, minor, or power chord',prompt:'Three notes at once, from a different root each time.',mode:'chord',bank:['maj','min','five'],rounds:8,
  onPass:'Now do it on the guitar: play one, look away, play the other, and name them without looking.'},
 {id:'d3-play',type:'play-interval',title:'Play me a minor third',prompt:'Any root you like. Play it, then play the distance I ask for. The app checks the gap, not the notes.',how:'This one does not care what tuning you are in or where you play it — only that the distance is right.',rounds:6,intervals:[3,4,7],mic:true,
  onPass:'That is the interval as a thing you can produce, not just recognise.',onFail:'Count frets on one string first: three frets is a minor third, four is major, seven is a fifth.'},
 {id:'d3-deg',type:'find-note',title:'Find the third of the chord',prompt:'Given a root, find its minor third, major third and fifth on the neck.',rounds:9,by:'degree',root:4,degrees:[3,4,7],maxFret:12,strings:[6,5,4],
  onFail:'Count from the root on one string: 3, 4 and 7 frets. Then find the same notes on a different string.'}
],
4:[
 {id:'d4-build',type:'build',title:'Build the triad, choose the bass',prompt:'Three strings, three notes, and the app checks which one you put at the bottom.',rounds:6,maxFret:12,source:{book:'kolb',page:41},
  bank:[{root:'E',q:'min',inv:0,strings:[3,2,1]},{root:'E',q:'min',inv:1,strings:[3,2,1]},{root:'E',q:'maj',inv:0,strings:[3,2,1]},{root:'A',q:'min',inv:0,strings:[4,3,2]},{root:'C',q:'maj',inv:1,strings:[4,3,2]},{root:'G',q:'maj',inv:0,strings:[4,3,2]},{root:'D',q:'min',inv:2,strings:[4,3,2]}],
  onPass:'Six three-string voicings you built rather than looked up. That is a texture you now own.'},
 {id:'d4-ear',type:'ear',title:'Which chord has no third',prompt:'Major, minor, sus2 and sus4, from a random root.',mode:'chord',bank:['maj','min','sus2','sus4'],rounds:8,
  onFail:'The suspended chords are the ones with nothing in the third’s place. Listen for what is missing, not what is added.'},
 {id:'d4-deg',type:'name-note',title:'Which chord tone is that?',prompt:'A fret is marked. Say what it is relative to the root — root, third or fifth.',rounds:8,by:'degree',root:4,maxFret:12,strings:[4,3,2,1]},
 {id:'d4-find',type:'find-note',title:'Same chord, higher up',prompt:'Find the notes of E minor above the fifth fret, one at a time.',rounds:9,notes:['E','G','B'],maxFret:12,strings:[4,3,2,1]}
],
5:[
 {id:'d5-prog',type:'ear',title:'Which loop was that',prompt:'Four-chord loops, transposed to a random key each time.',mode:'progression',bank:['i-VI-III-VII','I-V-vi-IV','i-iv-v','i-VII-VI'],rounds:6,ask:'Which progression did you hear?',source:{book:'kolb',page:19},
  onFail:'Sing the bass note of each chord first. The shape of the bass line identifies the loop faster than the chords do.'},
 {id:'d5-build',type:'build',title:'Build the chords of the key',prompt:'The diatonic chords of E minor, one at a time, from their notes.',rounds:7,maxFret:12,
  bank:[{root:'E',q:'min',inv:0,strings:[4,3,2]},{root:'G',q:'maj',inv:0,strings:[4,3,2]},{root:'A',q:'min',inv:0,strings:[4,3,2]},{root:'B',q:'min',inv:0,strings:[4,3,2]},{root:'C',q:'maj',inv:0,strings:[4,3,2]},{root:'D',q:'maj',inv:0,strings:[4,3,2]},{root:'F♯',q:'dim',inv:0,strings:[4,3,2]}],
  onPass:'Those seven chords are the key. Everything in lesson 11 is about leaving them deliberately.'},
 {id:'d5-find',type:'find-note',title:'Degrees of the key, not note names',prompt:'Find the 4th, 5th and ♭7th of E — the notes the other chords are built on.',rounds:9,by:'degree',root:4,degrees:[5,7,10],maxFret:12,strings:[6,5,4]},
 {id:'d5-qual',type:'ear',title:'Major or minor, seven times',prompt:'Every chord in a minor key is one or the other. Sort them by ear alone.',mode:'chord',bank:['maj','min','dim'],rounds:9,pass:0.67}
],
6:[
 {id:'d6-tones',type:'find-note',title:'Land on a chord tone',prompt:'Over E minor and over C, find a note that belongs to the chord that is sounding.',rounds:9,notes:['E','G','B','C'],maxFret:12,strings:[3,2,1],
  onPass:'Those are your landing notes. The scale gets you between them; these end the phrase.'},
 {id:'d6-ear',type:'ear',title:'Wider intervals',prompt:'Sixths, sevenths and the octave, on top of the thirds and fifths.',mode:'interval',bank:[3,4,7,8,9,10,12],rounds:9,pass:0.67,source:{book:'kolb',page:28}},
 {id:'d6-play',type:'play-note',title:'Play the degree, not the fret',prompt:'The app names a scale degree of E. You find and play it.',rounds:8,by:'degree',root:4,degrees:[0,3,5,7,10],mic:true,
  onFail:'Minor pentatonic from E: root, ♭3, 4, 5, ♭7. Count the frets on one string before you try to see the shape.'},
 {id:'d6-routine',type:'routine',title:'Three notes, ten phrases',prompt:'Phrasing practice with a deliberately tiny vocabulary.',minutes:7,source:{book:'kolb',page:65},
  steps:['Put on a slow Em–C loop, or use the backing in the harmony lab.','Choose three notes only: E, G and B. Nothing else for the whole exercise.','Play ten separate phrases. Each must end, then leave a full bar of silence.','Every phrase ends on a note belonging to the chord playing at that moment.','Last two: keep the rhythm identical and change only the final note.']}
],
7:[
 {id:'d7-dict16',type:'dictation',title:'Sixteenths, written down',prompt:'One bar of sixteenth notes. Four of the sixteen cells are missing.',how:'Say "1 e and a 2 e and a" with the click. Do not speed up to fill the gaps.',grid:16,bpm:60,rounds:4,
  bank:[[1,0,0,1,1,0,1,0,1,0,0,1,1,0,0,0],[1,0,1,0,0,0,1,1,1,0,0,0,1,0,1,0],[1,0,0,0,1,1,0,1,1,0,0,0,1,1,0,0],[1,1,0,1,0,0,1,0,1,0,1,0,0,1,1,0]],
  source:{book:'readmusic',page:9}},
 {id:'d7-tap332',type:'tap',title:'3 + 3 + 2, still in four',prompt:'Accents on cells 1, 4 and 7 of eight. The bar has not changed length.',ask:'Play all eight eighth-notes, accenting the marked ones — or play only the three accents, if that is cleaner.',grid:8,bpm:80,bars:4,pattern:[2,0,0,2,0,0,2,0],tolerance:40,mic:true,rounds:1,
  onPass:'That is the grouping most people call an odd time signature. It is not one.'},
 {id:'d7-dict68',type:'dictation',title:'6/8, not 3/4',prompt:'Six cells, grouped in two threes. Write what you hear.',grid:6,bpm:60,rounds:4,
  bank:[[1,0,0,1,0,0],[1,0,1,1,0,0],[1,0,0,1,0,1],[1,1,0,1,0,0],[1,0,1,1,0,1]]},
 {id:'d7-tap68',type:'tap',title:'Play in 6/8',prompt:'Two groups of three, with the weight on cells 1 and 4.',ask:'Play the marked cells. Count ONE two three FOUR five six.',grid:6,bpm:64,bars:4,pattern:[2,0,0,1,0,1],tolerance:45,mic:true,rounds:1}
],
8:[
 {id:'d8-colour',type:'ear',title:'What was added',prompt:'Plain triads against coloured ones, from a random root.',mode:'chord',bank:['min','madd9','min7','sus2'],rounds:8,
  onFail:'Find the top note. add9 keeps the third and adds a note above it; sus2 replaces the third with it.'},
 {id:'d8-sevenths',type:'ear',title:'Which seventh',prompt:'Major 7th, minor 7th and dominant 7th are three different moods.',mode:'chord',bank:['maj7','min7','dom7'],rounds:8,pass:0.67,
  onPass:'The dominant is the restless one. Lesson 11 uses that restlessness on purpose.'},
 {id:'d8-build',type:'build',title:'Build the coloured chord',prompt:'Add the ninth or the seventh without losing the chord underneath.',rounds:5,maxFret:12,
  bank:[{root:'E',q:'min7',inv:0,strings:[4,3,2,1]},{root:'A',q:'min7',inv:0,strings:[5,4,3,2]},{root:'C',q:'maj7',inv:0,strings:[5,4,3,2]},{root:'E',q:'sus2',inv:0,strings:[4,3,2]},{root:'D',q:'sus4',inv:0,strings:[4,3,2]}]},
 {id:'d8-slash',type:'name-note',title:'Name the bass note',prompt:'A marked fret on the low strings. Slash chords are named after this note.',rounds:8,maxFret:12,strings:[6,5,4]}
],
9:[
 {id:'d9-modes',type:'ear',title:'Three shades of minor',prompt:'Natural minor, Dorian and Phrygian over the same drone, from a random root.',mode:'scale',bank:['aeolian','dorian','phrygian'],rounds:6,ask:'Same home note. Which collection?',source:{book:'carter',page:61},
  onFail:'Listen to the second note and the sixth. Phrygian flattens the second; Dorian raises the sixth.'},
 {id:'d9-bright',type:'ear',title:'The bright ones',prompt:'Major, Lydian and Mixolydian. One note apart each time.',mode:'scale',bank:['ionian','lydian','mixolydian'],rounds:6,pass:0.67,source:{book:'carter',page:54}},
 {id:'d9-tell',type:'find-note',title:'Find the note that changes the mode',prompt:'From E: the ♭2 of Phrygian, the natural 6 of Dorian, the ♭7 they share.',rounds:9,by:'degree',root:4,degrees:[1,9,10],maxFret:12,strings:[5,4,3]},
 {id:'d9-chord',type:'ear',title:'Minor 6th against minor 7th',prompt:'The Dorian sixth, heard inside a single chord.',mode:'chord',bank:['min6','min7','min'],rounds:6,pass:0.67}
],
10:[
 {id:'d10-play',type:'play-note',title:'Find by ear, confirm by name',prompt:'The app names nothing until you play. Hunt for the note it asks for, then check it.',rounds:8,notes:['E','F♯','G','A','B','C','D'],mic:true,
  onPass:'This is transcription in miniature: search, test, confirm.'},
 {id:'d10-contour',type:'ear',title:'Up, down, how far',prompt:'Intervals in both directions. Direction first, distance second.',mode:'interval',bank:[2,3,4,5,7],dir:'down',rounds:8,ask:'The second note was below the first. How far below?'},
 {id:'d10-dict',type:'dictation',title:'Rhythm first, always',prompt:'Before pitches: get the rhythm of a fragment exactly right.',grid:16,bpm:66,rounds:3,
  bank:[[1,0,1,0,1,1,0,0,1,0,0,1,1,0,0,0],[1,0,0,1,0,1,1,0,1,0,1,0,1,0,0,1],[1,1,0,0,1,0,0,1,1,0,0,1,0,1,0,0]]},
 {id:'d10-routine',type:'routine',title:'Transcribe two bars, the slow way',prompt:'The order that works: rhythm, contour, pitches, articulation.',minutes:12,source:{book:'eschman',page:20},
  steps:['Choose two bars you already enjoy. Loop them. Do not open the tab yet.','Tap only the rhythm until you can tap it with the recording twice in a row.','Draw the contour in the air: up, down, repeated. No note names.','Find the first note on the guitar by hunting. Then the rest, relative to it.','Now open the tab. Note every place you disagree with it, and decide who is right.','Play your version, then play one deliberate variation of it.']}
],
11:[
 {id:'d11-pull',type:'ear',title:'Which one pulls home',prompt:'The same progression with a minor v and with a dominant V7.',mode:'progression',bank:['i-iv-v','V7-i','i-bII','i-bVI-bVII-i'],rounds:6,ask:'Which movement did you hear?',
  onFail:'The dominant chord contains a note one semitone under the home note. That semitone is the pull.'},
 {id:'d11-sec',type:'ear',title:'Pointing somewhere else',prompt:'A secondary dominant briefly aims at a chord that is not home.',mode:'progression',bank:['i-V/iv-iv','i-VI-III-VII','ii-V-I','I-bVII-IV'],rounds:6,pass:0.67},
 {id:'d11-tense',type:'ear',title:'Unstable chords by ear',prompt:'Diminished, augmented and dominant 7th all want to move. They do not sound alike.',mode:'chord',bank:['dim','aug','dom7','maj'],rounds:8,pass:0.67},
 {id:'d11-build',type:'build',title:'Build the chord with the leading note',prompt:'B7 in E minor: find the D♯ that is a semitone under home.',rounds:4,maxFret:12,
  bank:[{root:'B',q:'dom7',inv:0,strings:[5,4,3,2]},{root:'E',q:'dom7',inv:0,strings:[6,5,4,3]},{root:'B',q:'maj',inv:0,strings:[5,4,3]},{root:'B',q:'min',inv:0,strings:[5,4,3]}]}
],
12:[
 {id:'d12-write',type:'routine',title:'Write the eight bars',prompt:'One sitting, five decisions, nothing virtuosic.',minutes:20,source:{book:'eschman',page:24},
  steps:['Decide the pulse and the tempo first. Set the click and leave it there.','Write two bars of rhythm before choosing a single pitch.','Choose a home note and one chord change. Two chords is enough.','Write a four-note idea. Repeat it once exactly, then once changed.','Make the contrast with something other than more notes: register, silence, a different bass, a softer attack.','Record it. Write in your session note what each of the five decisions was and why.']},
 {id:'d12-tap',type:'tap',title:'Play your own piece in time',prompt:'Set the grid and tempo to your piece, then play it against the click.',ask:'Edit the pattern to match your own first bar if it differs, then play four bars with the click.',grid:8,bpm:70,bars:4,pattern:[2,0,1,0,1,1,0,0],tolerance:50,mic:true,rounds:1,
  onPass:'It survives a click. That is the difference between a piece and a feeling.'},
 {id:'d12-explain',type:'build',title:'Voice your own chords',prompt:'Take the two chords of your piece and find a second voicing for each.',rounds:4,maxFret:12,
  bank:[{root:'E',q:'min',inv:1,strings:[4,3,2]},{root:'C',q:'maj',inv:1,strings:[4,3,2]},{root:'A',q:'min',inv:2,strings:[3,2,1]},{root:'G',q:'maj',inv:2,strings:[3,2,1]}]},
 {id:'d12-recall',type:'ear',title:'Name what you wrote',prompt:'A last pass over everything: intervals, qualities, modes, movement.',mode:'chord',bank:['maj','min','five','sus2','min7','maj7','dom7','madd9'],rounds:10,pass:0.7,
  onPass:'Twelve lessons, and the vocabulary is now yours by ear. Take it back to Songsterr and argue with a tab.'}
]
};
