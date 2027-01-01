(() => {
  "use strict";

  const NOTES = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"];
  const ROOTS = NOTES;
  const PATTERNS = {
    scale: {
      "Major": {formula:[0,2,4,5,7,9,11],degrees:["R","2","3","4","5","6","7"],steps:[2,2,1,2,2,2,1]},
      "Natural minor": {formula:[0,2,3,5,7,8,10],degrees:["R","2","♭3","4","5","♭6","♭7"],steps:[2,1,2,2,1,2,2]},
      "Minor pentatonic": {formula:[0,3,5,7,10],degrees:["R","♭3","4","5","♭7"],steps:[3,2,2,3,2]},
      "Major pentatonic": {formula:[0,2,4,7,9],degrees:["R","2","3","5","6"],steps:[2,2,3,2,3]},
      "Blues": {formula:[0,3,5,6,7,10],degrees:["R","♭3","4","♭5","5","♭7"],steps:[3,2,1,1,3,2]},
      "Dorian": {formula:[0,2,3,5,7,9,10],degrees:["R","2","♭3","4","5","6","♭7"],steps:[2,1,2,2,2,1,2]},
      "Phrygian": {formula:[0,1,3,5,7,8,10],degrees:["R","♭2","♭3","4","5","♭6","♭7"],steps:[1,2,2,2,1,2,2]},
      "Lydian": {formula:[0,2,4,6,7,9,11],degrees:["R","2","3","♯4","5","6","7"],steps:[2,2,2,1,2,2,1]},
      "Mixolydian": {formula:[0,2,4,5,7,9,10],degrees:["R","2","3","4","5","6","♭7"],steps:[2,2,1,2,2,1,2]},
      "Harmonic minor": {formula:[0,2,3,5,7,8,11],degrees:["R","2","♭3","4","5","♭6","7"],steps:[2,1,2,2,1,3,1]},
      "Melodic minor": {formula:[0,2,3,5,7,9,11],degrees:["R","2","♭3","4","5","6","7"],steps:[2,1,2,2,2,2,1]},
      "Chromatic": {formula:[0,1,2,3,4,5,6,7,8,9,10,11],degrees:["R","♭2","2","♭3","3","4","♭5","5","♭6","6","♭7","7"],steps:Array(12).fill(1)}
    },
    chord: {
      "Major": {formula:[0,4,7],degrees:["R","3","5"]},
      "Minor": {formula:[0,3,7],degrees:["R","♭3","5"]},
      "Diminished": {formula:[0,3,6],degrees:["R","♭3","♭5"]},
      "Augmented": {formula:[0,4,8],degrees:["R","3","♯5"]},
      "Suspended 2": {formula:[0,2,7],degrees:["R","2","5"]},
      "Suspended 4": {formula:[0,5,7],degrees:["R","4","5"]},
      "Major 7": {formula:[0,4,7,11],degrees:["R","3","5","7"]},
      "Dominant 7": {formula:[0,4,7,10],degrees:["R","3","5","♭7"]},
      "Minor 7": {formula:[0,3,7,10],degrees:["R","♭3","5","♭7"]},
      "Minor 7♭5": {formula:[0,3,6,10],degrees:["R","♭3","♭5","♭7"]},
      "Add 9": {formula:[0,2,4,7],degrees:["R","2","3","5"]},
      "Sixth": {formula:[0,4,7,9],degrees:["R","3","5","6"]}
    },
    arpeggio: {
      "Major triad": {formula:[0,4,7],degrees:["R","3","5"]},
      "Minor triad": {formula:[0,3,7],degrees:["R","♭3","5"]},
      "Diminished triad": {formula:[0,3,6],degrees:["R","♭3","♭5"]},
      "Major 7": {formula:[0,4,7,11],degrees:["R","3","5","7"]},
      "Dominant 7": {formula:[0,4,7,10],degrees:["R","3","5","♭7"]},
      "Minor 7": {formula:[0,3,7,10],degrees:["R","♭3","5","♭7"]},
      "Minor 7♭5": {formula:[0,3,6,10],degrees:["R","♭3","♭5","♭7"]}
    }
  };
  const TUNINGS = {
    "Standard": {notes:[40,45,50,55,59,64],labels:["E","A","D","G","B","E"]},
    "Drop D": {notes:[38,45,50,55,59,64],labels:["D","A","D","G","B","E"]},
    "Open G": {notes:[38,43,50,55,59,62],labels:["D","G","D","G","B","D"]},
    "Open D": {notes:[38,45,50,54,57,62],labels:["D","A","D","F♯","A","D"]},
    "DADGAD": {notes:[38,45,50,55,57,62],labels:["D","A","D","G","A","D"]},
    "Half step down": {notes:[39,44,49,54,58,63],labels:["E♭","A♭","D♭","G♭","B♭","E♭"]}
  };
  const NAV = [
    {title:"Account",items:[["Player profile","account"],["Saved views","favorites"]]},
    {title:"Learning",items:[["Learning overview","learning"],["Open strings","lesson-open-strings"],["Power chords","lesson-power-chords"],["Triads","lesson-triads"],["Common scales","lesson-scales"]]},
    {title:"Songs",items:[["Your practice set","songs"]]},
    {title:"Tools",items:[["Chord finder","chord-finder"],["Chord progressions","progressions"],["Free play","free-play"],["Daily practice","daily-practice"]]},
    {title:"Explore patterns",items:[["Chords","catalog-chord"],["Scales","catalog-scale"],["Arpeggios","catalog-arpeggio"],["Roots","catalog-root"]]}
  ];
  const PAGE_COPY = {
    home:["YOUR GUITAR, OPENED UP","Find your way around the neck.","Pick a note, chord, or scale. The fretboard changes with you."],
    "free-play":["NO WRONG TURNS HERE","Just play around.","Every note is in reach. Tap the neck, follow your ear, and see what happens."],
    "chord-finder":["A LITTLE NOTE DETECTIVE WORK","What chord are you holding?","Tap the notes you’re playing. We’ll find the chord names that fit."],
    "progressions":["CHORDS LIKE TO GO PLACES","Build a progression.","Pick a key and try a familiar four-chord path across the neck."],
    "daily-practice":["A SMALL DAILY WIN","Today’s fretboard mix.","A scale, a chord, and a few minutes with your guitar. That’s a good session."],
    learning:["LEARN IT WITH YOUR HANDS","Small ideas. Big fretboard payoff.","Pick one thing, try it on the neck, then notice where it shows up again."],
    songs:["YOUR OWN SONG CORNER","Bring a song you love.","Save a title or a chord idea and explore it here. No tabs or lyrics needed."],
    favorites:["YOUR SHORTLIST","Saved for another session.","The patterns and views you’ve pinned live here."],
    account:["YOUR SPACE","A profile that stays yours.","Set a name for your local player profile and see your saved views."]
  };
  const $ = (selector, root=document) => root.querySelector(selector);
  const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
  const state = {
    page:"home",root:0,displayType:"scale",pattern:"Major",tuning:"Standard",fretCount:22,position:"all",labels:"note",lefty:false,showFormula:false,tempo:90,direction:"ascending",picked:[],progressionKey:0,progression:["I","V","vi","IV"],profileName:localStorage.getItem("mi-profile-name")||"",favorites:loadJSON("mi-favorites",[]),practiceSet:loadJSON("mi-song-set",[]),customProg:[0,4,5,3]
  };
  function loadJSON(key,fallback){try{const value=JSON.parse(localStorage.getItem(key));return value??fallback}catch{return fallback}}
  const rootName = () => NOTES[state.root];
  const patternData = () => PATTERNS[state.displayType]?.[state.pattern] || PATTERNS.scale.Major;
  const pcAt = (midi) => ((midi%12)+12)%12;
  const noteAt = (root, offset) => NOTES[(root+offset)%12];
  const esc = (s) => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

  function initSelects(){
    $("#rootSelect").innerHTML=ROOTS.map((n,i)=>`<option value="${i}">${n}</option>`).join("");
    $("#tuningSelect").innerHTML=Object.keys(TUNINGS).map(n=>`<option>${n}</option>`).join("");
    renderPatternSelect();
    syncControls();
  }
  function renderPatternSelect(){
    const type=state.displayType==="notes"?"scale":state.displayType;
    const options=Object.keys(PATTERNS[type]||PATTERNS.scale);
    if(!options.includes(state.pattern))state.pattern=options[0];
    $("#patternLabel").textContent=type==="scale"?"Scale":type==="chord"?"Chord":"Arpeggio";
    $("#patternSelect").innerHTML=options.map(n=>`<option value="${esc(n)}">${esc(n)}</option>`).join("");
    $("#patternSelect").value=state.pattern;
  }
  function syncControls(){
    $("#displayType").value=state.displayType;$("#rootSelect").value=String(state.root);$("#tuningSelect").value=state.tuning;$("#fretCount").value=String(state.fretCount);$("#positionSelect").value=state.position;$("#labelStyle").value=state.labels;
    $("#formulaToggle").setAttribute("aria-pressed",String(state.showFormula));$("#handToggle").setAttribute("aria-pressed",String(state.lefty));$("#tempo").value=String(state.tempo);$("#tempoValue").value=String(state.tempo);
    $("#setupSummary").textContent=`6 strings · ${state.tuning} tuning · ${state.lefty?"Left":"Right"} handed`;
  }
  function noteLabel(pitchClass,formula){
    if(state.labels==="none")return "";
    const data=patternData();const interval=(pitchClass-state.root+12)%12;
    if(state.labels==="formula"||state.showFormula){const index=data.formula.indexOf(interval);return index>=0?data.degrees[index]:""}
    return NOTES[pitchClass];
  }
  function cellAllowed(fret){
    if(state.position==="all")return true;
    const start=Number(state.position);return fret===0&&start===0?true:fret>=start&&fret<=start+4;
  }
  function renderBoard(){
    const board=$("#fretboard");board.style.setProperty("--fret-count",state.fretCount+1);board.classList.toggle("lefty",state.lefty);
    const frets=state.fretCount;let html=`<div class="fret-head"><span class="open-label">String</span>${Array.from({length:frets+1},(_,f)=>`<span class="fret-num">${f===0?"Open":f}</span>`).join("")}</div>`;
    const tuning=TUNINGS[state.tuning].notes;
    for(let row=5;row>=0;row--){
      const stringMidi=tuning[row];const stringLabel=TUNINGS[state.tuning].labels[row];
      html+=`<div class="fret-row"><span class="string-name">${esc(stringLabel)}</span>`;
      for(let fret=0;fret<=frets;fret++){
        const pitch=pcAt(stringMidi+fret);const formula=patternData().formula;const isFinder=state.page==="chord-finder";const isPicked=state.picked.includes(`${row}:${fret}`);const inPattern=state.displayType==="notes"||formula.includes((pitch-state.root+12)%12);const inPosition=cellAllowed(fret);const visible=(isFinder?isPicked:inPattern&&inPosition);const root=visible&&pitch===state.root;const marker=[3,5,7,9,12,15,17,19,21].includes(fret);const double=fret===12;const label=visible?noteLabel(pitch):"";
        html+=`<button class="fret-cell${visible?" is-note":""}${root?" is-root":""}${isPicked?" is-selected":""}${marker&&!visible?" has-marker":""}" data-row="${row}" data-fret="${fret}" data-midi="${stringMidi+fret}" aria-label="${esc(stringLabel)} string, fret ${fret}, ${NOTES[pitch]}" title="${NOTES[pitch]}">${marker&&!visible?`<i class="fret-marker${double?" double":""}"></i>`:""}<span class="note-dot">${esc(label)}</span></button>`;
      }
      html+="</div>";
    }
    board.innerHTML=html;
    const allNotes=patternData().formula.map(n=>noteAt(state.root,n));
    const pageTitle=PAGE_COPY[state.page]?.[1]||"Explore a pattern.";
    const boardTitle=state.page==="free-play"?"All notes, all over the neck":state.page==="chord-finder"?"Tap notes to build your chord":state.page==="daily-practice"?`Today: ${rootName()} ${state.pattern}`:state.displayType==="notes"?"Every note on the neck":`${rootName()} ${state.pattern} ${state.displayType==="scale"?"Scale":state.displayType==="chord"?"Chord":"Arpeggio"}`;
    $("#boardTitle").textContent=boardTitle;
    $("#boardMeta").innerHTML=state.page==="chord-finder"?`${state.picked.length} note${state.picked.length===1?"":"s"} picked <span class="dot-separator">·</span> tap notes to add or remove`:state.displayType==="notes"?"All 12 notes, from open strings to the last fret":`${allNotes.join(" · ")} <span class="dot-separator">·</span> ${allNotes.length} notes`;
    $("#clearPicked").hidden=state.page!=="chord-finder"||state.picked.length===0;
    $("#boardStats").innerHTML=`<div class="stat-item"><span class="stat-label">Root</span><strong>${rootName()}</strong></div><div class="stat-item"><span class="stat-label">Notes</span><strong>${allNotes.length}</strong></div><div class="stat-item"><span class="stat-label">Steps</span><strong>${patternData().steps?patternData().steps.join("–"):patternData().degrees.join(" · ")}</strong></div>`;
  }
  function diatonicTriads(root=state.root){
    const scale=PATTERNS.scale.Major.formula.map(n=>(root+n)%12);const roman=["I","ii","iii","IV","V","vi","vii°"];
    return scale.map((note,index)=>{const a=scale[index],b=scale[(index+2)%7],c=scale[(index+4)%7];const third=(b-a+12)%12,fifth=(c-a+12)%12;const quality=third===4&&fifth===7?"Major":third===3&&fifth===7?"Minor":"Diminished";const suffix=quality==="Major"?"":quality==="Minor"?"m":"dim";return{root:a,name:NOTES[a]+suffix,quality,roman:roman[index],notes:[NOTES[a],NOTES[b],NOTES[c]]}});
  }
  function genericCard(title,description,body,extra=""){return `<article class="content-card ${extra}"><h2>${title}</h2><p>${description}</p>${body}</article>`}
  function renderHomeContent(){
    const chords=diatonicTriads().map(ch=>`<button class="chord-chip" data-root="${ch.root}" data-kind="chord" data-pattern="${esc(ch.quality)}"><strong>${ch.roman} · ${ch.name}</strong><span>${ch.notes.join(" · ")}</span></button>`).join("");
    const primary=genericCard("Chords that fit",`Built from the notes of ${rootName()} ${state.pattern}. Pick one and it lights up on the neck.`,`<div class="chord-list">${chords}</div>`);
    const detail=genericCard("What’s in this pattern?","See the notes and the little steps that make its sound.",`<div class="pattern-detail-row"><div class="detail-pill">Notes<strong>${patternData().formula.map(n=>noteAt(state.root,n)).join(" · ")}</strong></div><div class="detail-pill">Intervals<strong>${patternData().degrees.join(" · ")}</strong></div><div class="detail-pill">Steps<strong>${patternData().steps?patternData().steps.join(" · "):"thirds and fifths"}</strong></div></div>`);
    const practice=genericCard("A quick way to make it stick","Play the root, climb the notes, then come back down. Try the same pattern somewhere else.",`<div class="learning-steps"><div class="step-chip"><b>1 · Find home</b><span>Play each ${rootName()} you can spot.</span></div><div class="step-chip"><b>2 · Take a walk</b><span>Follow the bright notes up one string.</span></div><div class="step-chip"><b>3 · Make it yours</b><span>Skip a note and listen to the new shape.</span></div></div>`);
    const daily=genericCard("Need a tiny nudge?","Try a fresh pattern for today.",`<button class="solid-button" data-page="daily-practice">Open today’s practice</button>`,"practice-card");
    return primary+detail+practice+daily;
  }
  function renderFinderContent(){
    const unique=[...new Set(state.picked.map(key=>{const [row,fret]=key.split(":").map(Number);return pcAt(TUNINGS[state.tuning].notes[row]+fret)}))];
    let matches=[];
    if(unique.length>=2){for(let root=0;root<12;root++)for(const [name,data] of Object.entries(PATTERNS.chord)){const pcs=data.formula.map(n=>(root+n)%12);if(unique.every(x=>pcs.includes(x))&&pcs.every(x=>unique.includes(x)))matches.push({name,root,pcs})}}
    const chips=unique.length?unique.map(pc=>`<span class="picked-note">${NOTES[pc]}</span>`).join(""):"<span class=\"muted\">No notes picked yet.</span>";
    const result=matches.length?matches.slice(0,20).map(m=>`<div class="result-row"><div><strong>${NOTES[m.root]} ${m.name}</strong><br><span>${m.pcs.map(n=>NOTES[n]).join(" · ")}</span></div><button class="mini-action" data-root="${m.root}" data-kind="chord" data-pattern="${esc(m.name)}" title="Show this chord">↗</button></div>`).join(""):unique.length>=2?`<div class="finder-hint">No exact match yet. Add another note or try a smaller grip.</div>`:`<div class="finder-hint">Pick two or more different notes on the fretboard to see matching chords.</div>`;
    return genericCard("Your picked notes","Each fret you tap adds that pitch to the chord. Tap it again to remove it.",`<div class="picked-notes">${chips}</div><div class="result-list">${result}</div>`)+genericCard("Quick start","Want a place to begin? Try a simple three-note shape.",`<div class="learning-steps"><button class="step-chip" data-seed="0,4,7"><b>Major triad</b><span>Root, bright third, fifth</span></button><button class="step-chip" data-seed="0,3,7"><b>Minor triad</b><span>Root, softer third, fifth</span></button></div>`);
  }
  function renderProgressions(){
    const chords=diatonicTriads(state.progressionKey);const selected=state.progression.map(roman=>chords.find(c=>c.roman===roman)||chords[0]);
    const selects=`<label class="select-control"><span>Key</span><select id="progressionKey">${ROOTS.map((r,i)=>`<option value="${i}"${i===state.progressionKey?" selected":""}>${r} major</option>`).join("")}</select></label>`;
    const progression=selected.map((ch,index)=>`<button class="progression-chord" data-prog-index="${index}"><strong>${ch.name}</strong><span>${ch.roman} · ${ch.notes.join(" · ")}</span></button>`).join("");
    return genericCard("Pick a path","These chords come from one key, so their notes naturally hang together.",`<div class="progression-controls">${selects}<button class="outline-button" data-progression="pop">Try a new order</button><button class="outline-button play-button" data-progression="play">▶ Play progression</button></div><div class="progression-chords">${progression}</div>`)+genericCard("Why it works","A progression feels like a little trip: one chord settles in, another adds motion, and the last one points you back home.",`<div class="finder-hint">Try ending on the first chord and notice how it feels like landing.</div>`);
  }
  function renderDaily(){
    const day=new Date().toISOString().slice(0,10);const dailyRoot=(Number(day.replaceAll("-",""))||2027)%12;const scales=["Major","Dorian","Minor pentatonic","Mixolydian","Blues"];const chords=["Minor","Major 7","Dominant 7","Suspended 2"];
    const dailyScale=scales[(Number(day.slice(-2))||1)%scales.length],dailyChord=chords[(Number(day.slice(-2))||1)%chords.length];
    return genericCard("Today’s pattern","Take three minutes. Keep it loose, and notice how the same notes sound on different strings.",`<div class="practice-card"><div class="practice-icon">♫</div><div class="practice-copy"><h2>${NOTES[dailyRoot]} ${dailyScale}</h2><p>Play it up and back down at a comfortable pace.</p></div><button class="solid-button" data-set-pattern="scale|${esc(dailyScale)}|${dailyRoot}">Show scale</button></div><div class="practice-card" style="margin-top:10px"><div class="practice-icon">♪</div><div class="practice-copy"><h2>${NOTES[(dailyRoot+5)%12]} ${dailyChord}</h2><p>Find two different ways to play the same chord tones.</p></div><button class="solid-button" data-set-pattern="chord|${esc(dailyChord)}|${(dailyRoot+5)%12}">Show chord</button></div>`)+genericCard("Your practice streak","This little score stays on this device.",`<div class="pattern-detail-row"><div class="detail-pill">Days this week<strong>3 of 5</strong></div><div class="detail-pill">Today<strong>Not started</strong></div><div class="detail-pill">Next nudge<strong>Tomorrow</strong></div></div>`);
  }
  function renderLearning(){
    const cards=[
      ["Open strings","Say each string out loud, then find its name again at the 12th fret.","lesson-open-strings"],
      ["Power chords","Start with root and fifth. Move that little grip up and down the neck.","lesson-power-chords"],
      ["Triads","Find root, third, and fifth on three neighboring strings. Then flip the order.","lesson-triads"],
      ["Common scales","Use a familiar shape, then follow the same notes to another place on the neck.","lesson-scales"]
    ];
    return genericCard("Choose a small mission","Each one takes a few minutes and gives your hands something useful to remember.",`<div class="catalog-grid">${cards.map(([name,desc,page])=>`<button class="catalog-item" data-page="${page}"><strong>${name}</strong><span>${desc}</span></button>`).join("")}</div>`)+genericCard("Let the notes connect","The neck repeats. Once you recognize a few landmarks, the same sound starts showing up in new places.",`<div class="finder-hint">Pick a pattern above, then use the fretboard to trace it across strings.</div>`);
  }
  function renderLesson(page){
    const lessons={"lesson-open-strings":["Open strings","Get comfortable naming the strings. Low to high: E · A · D · G · B · E. The same note comes back twelve frets higher."],"lesson-power-chords":["Power chords","A power chord is root plus fifth. It leaves out the third, so it can feel solid without sounding clearly major or minor."],"lesson-triads":["Triads","A triad uses root, third, and fifth. Change which note sits at the bottom and the chord changes its color without changing its notes."],"lesson-scales":["Common scales","A scale is a small note set. Play the same set in a few places and the fretboard begins to feel connected."]};const [name,text]=lessons[page]||["Learning","Choose a pattern and give it a few minutes."];
    return genericCard(name,"Hands on the guitar, eyes on one small idea.",`<div class="finder-hint">${text}</div><div class="learning-steps" style="margin-top:12px"><div class="step-chip"><b>Look</b><span>Find a few notes on the board.</span></div><div class="step-chip"><b>Play</b><span>Take your time and hear the shape.</span></div><div class="step-chip"><b>Move</b><span>Find the same idea somewhere new.</span></div></div>`);
  }
  function renderCatalog(){
    const type=state.page.replace("catalog-","");if(type==="root")return genericCard("Choose a root","Start anywhere. The same pattern shape can travel to every key.",`<div class="catalog-grid">${ROOTS.map((n,i)=>`<button class="catalog-item" data-root="${i}" data-kind="scale" data-pattern="Major"><strong>${n}</strong><span>Explore patterns in ${n}</span></button>`).join("")}</div>`);
    const kind=type==="arpeggio"?"arpeggio":type;const patterns=Object.keys(PATTERNS[kind]||{});return genericCard(`${kind[0].toUpperCase()+kind.slice(1)} library`,`Choose a pattern to see its notes in ${rootName()} across the neck.`,`<div class="catalog-grid">${patterns.map(n=>`<button class="catalog-item" data-kind="${kind}" data-pattern="${esc(n)}"><strong>${esc(n)}</strong><span>${PATTERNS[kind][n].degrees.join(" · ")}</span></button>`).join("")}</div>`);
  }
  function renderSongs(){
    const rows=state.practiceSet.length?state.practiceSet.map((item,index)=>`<div class="favorite-row"><div><strong>${esc(item.title)}</strong><br><span class="muted">${esc(item.note||"Personal practice idea")}</span></div><button data-remove-song="${index}">Remove</button></div>`).join(""):"<div class=\"finder-hint\">Your list is empty. Add a song title or a personal practice note; we won’t copy tabs or lyrics.</div>";
    return genericCard("Your songs and ideas","Keep a personal shortlist to revisit while you practice.",`<form id="songForm" class="progression-controls"><input class="song-title-input" id="songTitle" placeholder="Song or practice idea" maxlength="80"><input class="song-note-input" id="songNote" placeholder="Optional note" maxlength="80"><button class="solid-button">Add</button></form><div class="favorite-list">${rows}</div>`)+genericCard("Explore a song by ear","Pick a short phrase from something you already know. Find its home note, then see which nearby scale notes fit.",`<button class="outline-button" data-page="free-play">Open free play</button>`);
  }
  function renderFavorites(){
    const body=state.favorites.length?`<div class="favorite-list">${state.favorites.map((f,i)=>`<div class="favorite-row"><div><strong>${esc(f.label)}</strong><br><span class="muted">${esc(f.kind)} · ${esc(f.root)}</span></div><div><button data-open-favorite="${i}">Open</button> <button data-remove-favorite="${i}">Remove</button></div></div>`).join("")}</div>`:`<div class="finder-hint">No saved views yet. Use “Save this view” above the fretboard to pin one here.</div>`;
    return genericCard("Saved views","Your own quick doors back into a pattern.",body);
  }
  function renderAccount(){return genericCard("Your local profile","Your name and saved views stay in this browser.",`<div class="profile-summary"><span class="avatar large-avatar">${esc(avatarText())}</span><div><strong>${esc(state.profileName||"Player")}</strong><span>Local profile</span></div></div><button class="solid-button" id="editProfile">Edit profile</button>`)+genericCard("Your saved views",`${state.favorites.length} view${state.favorites.length===1?"":"s"} saved on this device.`,`<button class="outline-button" data-page="favorites">Open saved views</button>`)}
  function renderContent(){
    let html="";
    if(state.page==="home")html=renderHomeContent();else if(state.page==="chord-finder")html=renderFinderContent();else if(state.page==="progressions")html=renderProgressions();else if(state.page==="daily-practice")html=renderDaily();else if(state.page==="learning")html=renderLearning();else if(state.page.startsWith("lesson-"))html=renderLesson(state.page);else if(state.page.startsWith("catalog-"))html=renderCatalog();else if(state.page==="songs")html=renderSongs();else if(state.page==="favorites")html=renderFavorites();else if(state.page==="account")html=renderAccount();else if(state.page==="free-play")html=genericCard("Follow your ear","Tap notes on the board. There’s no pattern to get right.",`<div class="finder-hint">Try playing a note, then another one a few frets away. See if you can find that same sound on a different string.</div>`)+genericCard("A tiny game","Pick a note name below and try to find it in three places.",`<div class="progression-controls"><select class="simple-select" id="freePlayTarget">${ROOTS.map(n=>`<option>${n}</option>`).join("")}</select><button class="outline-button" id="freePlayReveal">Show me where</button><span class="muted" id="freePlayHint"></span></div>`);
    $("#contentGrid").innerHTML=html;
  }
  function renderPageCopy(){const copy=PAGE_COPY[state.page]||[state.page.startsWith("lesson-")?"ONE SMALL IDEA":"PATTERN LIBRARY",state.page.startsWith("lesson-")?"Try it on the guitar.":"Explore a pattern.","Pick a pattern and see where it lives on the neck."];$("#eyebrow").textContent=copy[0];$("#pageTitle").textContent=copy[1];$("#pageIntro").textContent=copy[2];}
  function updateFavoriteButton(){const id=favoriteId();const saved=state.favorites.some(f=>f.id===id);$("#favoriteToggle").classList.toggle("is-saved",saved);$("#favoriteToggle").setAttribute("aria-pressed",String(saved));$("#favoriteToggle .star").textContent=saved?"★":"☆";$("#favoriteToggle span:last-child").textContent=saved?"Saved view":"Save this view";}
  function render(){renderPatternSelect();syncControls();renderPageCopy();renderBoard();renderContent();renderNav();updateFavoriteButton();$("#profileLabel").textContent=state.profileName||"Profile";$("#avatarMark").textContent=avatarText();}
  function avatarText(){return state.profileName?state.profileName.trim()[0].toUpperCase():"♪"}
  function pageHash(page){return `#/${page}`}
  function navigate(page,{replace=false}={}){state.page=page;if(page==="free-play"){state.displayType="notes"}else if(page==="chord-finder"){state.displayType="notes";state.picked=[]}else if(page==="daily-practice"){state.displayType="scale";state.pattern="Major"}else if(page.startsWith("catalog-")){state.displayType=page.slice(8)==="root"?"scale":page.slice(8);if(state.displayType==="root")state.displayType="scale"}
    if(!replace)history.pushState({page},"",pageHash(page));render();closeDrawer();window.scrollTo({top:0,behavior:"smooth"});}
  function favoriteId(){return `${state.page}:${state.root}:${state.displayType}:${state.pattern}`}
  function saveFavorite(){const id=favoriteId();const existing=state.favorites.findIndex(f=>f.id===id);if(existing>=0)state.favorites.splice(existing,1);else state.favorites.unshift({id,label:`${rootName()} ${state.pattern}`,root:rootName(),kind:state.displayType,page:state.page,pattern:state.pattern});state.favorites=state.favorites.slice(0,100);localStorage.setItem("mi-favorites",JSON.stringify(state.favorites));render()}
  function renderNav(){const nav=$("#mainNav");nav.innerHTML=NAV.map((section,index)=>`<section class="nav-section${index===3?" is-open":""}"><button class="nav-section-title" data-nav-section="${index}">${section.title}<em>›</em></button><div class="nav-items">${section.items.map(([label,page])=>`<button class="nav-item${state.page===page?" active":""}" data-page="${page}">${label}<span>›</span></button>`).join("")}</div></section>`).join("");}
  function openDrawer(){$("body").classList.add("drawer-open");$("#menuToggle").setAttribute("aria-expanded","true");$("#drawer").setAttribute("aria-hidden","false");$("#menuClose").focus()}
  function closeDrawer(){$("body").classList.remove("drawer-open");$("#menuToggle").setAttribute("aria-expanded","false");$("#drawer").setAttribute("aria-hidden","true")}
  function setPattern(kind,pattern,root=state.root){state.displayType=kind;state.pattern=pattern;state.root=Number(root);state.page="home";history.pushState({page:"home"},"",`#/pattern/${kind}/${encodeURIComponent(pattern)}/${state.root}`);render();window.scrollTo({top:0,behavior:"smooth"})}

  let audioContext=null;
  function playMidi(midi,when=0,duration=.32){try{const Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx)return;audioContext ||= new Ctx();if(audioContext.state==="suspended")audioContext.resume();const now=audioContext.currentTime+when;const osc=audioContext.createOscillator(),gain=audioContext.createGain();osc.type="triangle";osc.frequency.value=440*Math.pow(2,(midi-69)/12);gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.12,now+.025);gain.gain.exponentialRampToValueAtTime(.0001,now+duration);osc.connect(gain);gain.connect(audioContext.destination);osc.start(now);osc.stop(now+duration+.03)}catch{}}
  function playSequence(midiValues){const ordered=state.direction==="descending"?[...midiValues].reverse():midiValues;ordered.forEach((midi,i)=>playMidi(midi,i*(60/state.tempo),.35))}
  function playPattern(){const tuning=TUNINGS[state.tuning].notes;const formula=state.displayType==="notes"?[0,2,4,5,7,9,11]:patternData().formula;const seq=[];for(let fret=0;fret<=state.fretCount&&seq.length<16;fret++){for(let row=0;row<tuning.length;row++){const pitch=pcAt(tuning[row]+fret);if(formula.includes((pitch-state.root+12)%12)&&cellAllowed(fret)){seq.push(tuning[row]+fret);break}}}playSequence(seq)}
  function playChord(root,formula){const base=36+root;formula.forEach((interval,i)=>playMidi(base+interval,i*.018,.8))}
  function setTheme(){const dark=localStorage.getItem("mi-theme")==="dark";document.body.classList.toggle("dark",dark);$("#themeLabel").textContent=dark?"Dark":"Light"}
  function renderSearch(query=""){
    const results=[];const q=query.trim().toLowerCase();if(!q){$("#searchResults").innerHTML='<p class="muted">Search chord and scale patterns, or jump to a tool.</p>';return}
    for(const nav of NAV)for(const [label,page] of nav.items)if(label.toLowerCase().includes(q))results.push({label,page,detail:"Tool"});
    for(const [kind,items] of Object.entries(PATTERNS))for(const name of Object.keys(items))for(let root=0;root<12;root++){const full=`${NOTES[root]} ${name}`;if(full.toLowerCase().includes(q)||name.toLowerCase().includes(q))results.push({label:full,kind,name,root,detail:kind});}
    $("#searchResults").innerHTML=results.slice(0,35).map(r=>`<div class="search-result"${r.page?` data-page="${r.page}"`: `data-kind="${r.kind}" data-pattern="${esc(r.name)}" data-root="${r.root}"`}><strong>${esc(r.label)}</strong><span>${r.detail}</span></div>`).join("")||'<p class="muted">No matches yet. Try another name.</p>';
  }
  function openSearch(){$("#searchLayer").classList.add("open");$("#searchLayer").setAttribute("aria-hidden","false");$("#searchInput").focus()}
  function closeSearch(){$("#searchLayer").classList.remove("open");$("#searchLayer").setAttribute("aria-hidden","true")}
  function seedFinder(intervals){state.page="chord-finder";state.displayType="notes";state.picked=[];const tuning=TUNINGS[state.tuning].notes;const rootMidi=tuning[0]+(state.root-pcAt(tuning[0])+12)%12;intervals.forEach((interval,index)=>{const target=pcAt(rootMidi+interval);const candidates=[];for(let row=0;row<6;row++)for(let fret=0;fret<=state.fretCount;fret++)if(pcAt(tuning[row]+fret)===target)candidates.push(`${row}:${fret}`);if(candidates.length)state.picked.push(candidates[Math.min(index,candidates.length-1)])});history.pushState({page:state.page},"",pageHash(state.page));render()}

  document.addEventListener("change",event=>{
    const target=event.target;
    if(target.id==="displayType"){state.displayType=target.value;renderPatternSelect();render()}
    else if(target.id==="rootSelect"){state.root=Number(target.value);render()}
    else if(target.id==="patternSelect"){state.pattern=target.value;render()}
    else if(target.id==="tuningSelect"){state.tuning=target.value;render()}
    else if(target.id==="fretCount"){state.fretCount=Number(target.value);render()}
    else if(target.id==="positionSelect"){state.position=target.value;renderBoard()}
    else if(target.id==="labelStyle"){state.labels=target.value;renderBoard()}
    else if(target.id==="progressionKey"){state.progressionKey=Number(target.value);renderContent()}
  });
  document.addEventListener("click",event=>{
    const target=event.target.closest("button,[data-kind],[data-page],[data-pattern],[data-open-favorite],[data-remove-favorite],[data-progression],[data-seed],[data-set-pattern],[data-remove-song],[data-nav-section],.search-result");if(!target)return;
    if(target.id==="menuToggle"){openDrawer();return}if(target.id==="menuClose"||target.id==="scrim"){closeDrawer();return}if(target.id==="searchOpen"){openSearch();return}if(target.id==="searchClose"||target.id==="searchLayer"){closeSearch();return}if(target.id==="themeToggle"){const dark=!document.body.classList.contains("dark");localStorage.setItem("mi-theme",dark?"dark":"light");setTheme();return}if(target.id==="profileOpen"||target.id==="editProfile"){ $("#nameInput").value=state.profileName;$("#dialogName").textContent=state.profileName||"Player";$("#profileDialog").showModal();return}if(target.id==="favoriteToggle"){saveFavorite();return}if(target.id==="playPattern"){playPattern();return}if(target.id==="formulaToggle"){state.showFormula=!state.showFormula;target.setAttribute("aria-pressed",String(state.showFormula));renderBoard();return}if(target.id==="handToggle"){state.lefty=!state.lefty;target.setAttribute("aria-pressed",String(state.lefty));syncControls();renderBoard();return}if(target.id==="clearPicked"){state.picked=[];render();return}if(target.id==="boardHelp"){ $("#infoDialog").showModal();return}if(target.id==="directionToggle"){state.direction=state.direction==="ascending"?"descending":"ascending";target.textContent=`Direction: ${state.direction==="ascending"?"low to high":"high to low"}`;return}
    if(target.classList.contains("fret-cell")){const key=`${target.dataset.row}:${target.dataset.fret}`;if(state.page==="chord-finder"){state.picked=state.picked.includes(key)?state.picked.filter(x=>x!==key):[...state.picked,key];render()}else playMidi(Number(target.dataset.midi));return}
    if(target.dataset.navSection!==undefined){target.closest(".nav-section").classList.toggle("is-open");return}
    if(target.dataset.page){navigate(target.dataset.page);return}
    if(target.dataset.kind&&target.dataset.pattern){setPattern(target.dataset.kind,target.dataset.pattern,target.dataset.root??state.root);return}
    if(target.dataset.root!==undefined&&!target.dataset.kind){state.root=Number(target.dataset.root);render();return}
    if(target.dataset.seed){seedFinder(target.dataset.seed.split(",").map(Number));return}
    if(target.dataset.setPattern){const [kind,pattern,root]=target.dataset.setPattern.split("|");setPattern(kind,pattern,Number(root));return}
    if(target.dataset.progIndex!==undefined){const idx=Number(target.dataset.progIndex),chords=diatonicTriads(state.progressionKey);const current=chords.findIndex(c=>c.roman===state.progression[idx]);state.progression[idx]=chords[(current+1)%chords.length].roman;renderContent();return}
    if(target.dataset.progression==="pop"){const choices=[["I","V","vi","IV"],["vi","IV","I","V"],["I","vi","IV","V"],["ii","V","I","I"]];let next=choices[Math.floor(Math.random()*choices.length)];if(next.join("")===state.progression.join(""))next=choices[(choices.indexOf(next)+1)%choices.length];state.progression=next;renderContent();return}
    if(target.dataset.progression==="play"){const chords=diatonicTriads(state.progressionKey);state.progression.forEach((roman,i)=>{const ch=chords.find(c=>c.roman===roman)||chords[0];setTimeout(()=>playChord(ch.root,PATTERNS.chord[ch.quality].formula),i*1000)});return}
    if(target.dataset.openFavorite!==undefined){const f=state.favorites[Number(target.dataset.openFavorite)];if(f){state.root=NOTES.indexOf(f.root);state.displayType=f.kind;state.pattern=f.pattern;navigate(f.page==="home"?"home":"home");}return}
    if(target.dataset.removeFavorite!==undefined){state.favorites.splice(Number(target.dataset.removeFavorite),1);localStorage.setItem("mi-favorites",JSON.stringify(state.favorites));render();return}
    if(target.dataset.removeSong!==undefined){state.practiceSet.splice(Number(target.dataset.removeSong),1);localStorage.setItem("mi-song-set",JSON.stringify(state.practiceSet));renderContent();return}
    if(target.id==="freePlayReveal"){const targetPc=NOTES.indexOf($("#freePlayTarget").value);$$('.fret-cell').forEach(cell=>{const hit=pcAt(Number(cell.dataset.midi))===targetPc;cell.classList.toggle("is-note",hit);cell.classList.toggle("is-root",hit);if(hit)cell.querySelector(".note-dot").textContent=NOTES[targetPc]});$("#freePlayHint").textContent=`${NOTES[targetPc]} is marked around the neck.`;return}
    if(target.classList.contains("search-result")){closeSearch();if(target.dataset.page)navigate(target.dataset.page);else setPattern(target.dataset.kind,target.dataset.pattern,target.dataset.root);return}
  });
  document.addEventListener("submit",event=>{
    if(event.target.id==="songForm"){event.preventDefault();const title=$("#songTitle").value.trim();if(!title)return;state.practiceSet.unshift({title,note:$("#songNote").value.trim()});state.practiceSet=state.practiceSet.slice(0,50);localStorage.setItem("mi-song-set",JSON.stringify(state.practiceSet));renderContent()}
  });
  $("#tempo").addEventListener("input",event=>{state.tempo=Number(event.target.value);$("#tempoValue").value=String(state.tempo)});
  $("#searchInput").addEventListener("input",event=>renderSearch(event.target.value));
  $("#saveName").addEventListener("click",event=>{event.preventDefault();state.profileName=$("#nameInput").value.trim();localStorage.setItem("mi-profile-name",state.profileName);$("#profileDialog").close();render()});
  $("#scrim").addEventListener("click",closeDrawer);$("#searchLayer").addEventListener("click",event=>{if(event.target.id==="searchLayer")closeSearch()});
  window.addEventListener("popstate",()=>{const path=location.hash.replace(/^#\/?/,"");if(path.startsWith("pattern/")){const[,kind,pattern,root]=path.split("/");state.root=Number(root)||0;state.displayType=kind;state.pattern=decodeURIComponent(pattern);state.page="home"}else state.page=path||"home";render()});
  window.addEventListener("keydown",event=>{if(event.key==="Escape"){closeDrawer();closeSearch()}if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==="k"){event.preventDefault();openSearch()}});
  initSelects();setTheme();
  const initial=location.hash.replace(/^#\/?/,"");if(initial.startsWith("pattern/")){const[,kind,pattern,root]=initial.split("/");state.displayType=kind;state.pattern=decodeURIComponent(pattern);state.root=Number(root)||0}else if(initial)state.page=initial;
  render();
})();
