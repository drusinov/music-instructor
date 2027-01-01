// The exercise engine.
//
// A drill is data (see exercises.js) plus one of the types below. Every type marks itself, so a
// lesson can ask you to do something and then tell you whether you did it. What a drill can
// never do is decide that you have learned the lesson: clearing one records a score, and the
// practical check underneath stays a judgement you make.
const DRILL_PASS=0.75;
const TYPE_LABEL={'find-note':'fretboard','name-note':'fretboard','play-note':'play it','play-interval':'play it',ear:'ear',dictation:'ear',tap:'timing',build:'fretboard',routine:'routine'};
let RUN=null;

const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
const NOTE_PC={C:0,'C#':1,DB:1,D:2,'D#':3,EB:3,E:4,'E#':5,F:5,'F#':6,GB:6,G:7,'G#':8,AB:8,A:9,'A#':10,BB:10,B:11,CB:11};
function pcFromName(s){if(Number.isInteger(s))return pcOf(s);const k=String(s).toUpperCase().replace('♯','#').replace('♭','B');return NOTE_PC[k]!=null?NOTE_PC[k]:0;}
function bookCite(s){return (typeof BOOKS!=='undefined'&&BOOKS[s.book]||s.book)+', p.'+s.page+(s.note?' · '+s.note:'');}
const stringCount=()=>state.tuning.length;
const allStrings=()=>Array.from({length:stringCount()},(_,i)=>i+1);
// String 1 is the highest-pitched, matching the lab's board and the way tab is written.
const openOf=s=>[...state.tuning].reverse()[s-1];

function drillRec(l,id){return (state.drills&&state.drills[l]||{})[id]||{tries:0,best:0,last:0,cleared:false};}
function recordDrill(l,id,hits,total,pass){
 if(!state.drills)state.drills={};
 const d=state.drills[l]||(state.drills[l]={}),cur=d[id]||{tries:0,best:0,last:0,cleared:false};
 const pct=total?Math.round(hits/total*100):0;
 cur.tries++;cur.last=pct;cur.best=Math.max(cur.best,pct);
 if(pct>=Math.round((pass||DRILL_PASS)*100))cur.cleared=true;
 d[id]=cur;save();
}
function drillsFor(l){return (typeof EXERCISES!=='undefined'&&EXERCISES[l])||[];}
function drillSummary(l){const list=drillsFor(l),n=list.filter(e=>drillRec(l,e.id).cleared).length;return n+' of '+list.length+' cleared.';}

function boardHTML(o){
 o=o||{};
 const max=o.maxFret||12,rows=[...state.tuning].reverse();
 let h='<div></div>'+Array.from({length:max+1},(_,f)=>'<div class="colhead">'+(f||'Open')+'</div>').join('');
 rows.forEach((open,i)=>{
  const s=i+1;
  if(o.strings&&!o.strings.includes(s))return;
  h+='<div class="stringlabel">'+s+' · '+pitch(open)+'</div>';
  for(let f=0;f<=max;f++){const m=open+f;
   h+='<button class="fret" data-midi="'+m+'" data-str="'+s+'" data-fret="'+f+'" aria-label="String '+s+', '+(f?'fret '+f:'open')+', '+pitch(m)+'">'+(o.blank?'':shortNames[pcOf(m)])+'</button>';}
 });
 return '<div class="boardwrap"><div class="board drillboard" style="grid-template-columns:62px repeat('+(max+1)+',minmax(38px,1fr))">'+h+'</div></div>';
}

function renderDrills(l){
 const host=$('drills');if(!host)return;
 const list=drillsFor(l);
 if(!list.length){host.innerHTML='<p class="small">This stage has no drills of its own — its work is the playing tasks above and the labs.</p>';return;}
 const cards=list.map(e=>{
  const r=drillRec(l,e.id);
  return '<div class="drill'+(r.cleared?' cleared':'')+'" id="drill-'+e.id+'">'+
   '<div class="row spread"><strong>'+esc(e.title)+'</strong><span class="drillmeta">'+(r.tries?(r.cleared?'✓ cleared · best '+r.best+'%':'best '+r.best+'%'):'')+'</span></div>'+
   '<p class="small">'+esc(e.prompt)+'</p>'+
   '<div class="row"><button class="primary" data-drill="'+e.id+'">'+(r.tries?'Run it again':'Start')+'</button>'+
   '<span class="drilltag">'+(TYPE_LABEL[e.type]||e.type)+'</span>'+(e.mic?'<span class="drilltag mic">microphone</span>':'')+'</div>'+
   '<div class="drillbody" hidden></div>'+
   (e.source?'<p class="small drillsrc">Drill after '+esc(bookCite(e.source))+'</p>':'')+'</div>';
 }).join('');
 host.innerHTML='<p class="small"><span id="drillsHead">'+drillSummary(l)+'</span> · Your playing check stays your own judgement.</p><div class="featured-drill">'+cards[0]+'</div>'+(cards.length>1?'<details class="other-drills"><summary>Try another way · '+(cards.length-1)+' more</summary><div class="other-drill-grid">'+list.slice(1).map(e=>{const r=drillRec(l,e.id);return '<div class="drill'+(r.cleared?' cleared':'')+'" id="drill-'+e.id+'"><div class="row spread"><strong>'+esc(e.title)+'</strong><span class="drillmeta">'+(r.tries?(r.cleared?'✓ cleared · best '+r.best+'%':'best '+r.best+'%'):'')+'</span></div><p class="small">'+esc(e.prompt)+'</p><div class="row"><button class="primary" data-drill="'+e.id+'">'+(r.tries?'Run it again':'Start')+'</button><span class="drilltag">'+(TYPE_LABEL[e.type]||e.type)+'</span>'+(e.mic?'<span class="drilltag mic">microphone</span>':'')+'</div><div class="drillbody" hidden></div>'+(e.source?'<p class="small drillsrc">Drill after '+esc(bookCite(e.source))+'</p>':'')+'</div>';}).join('')+'</div></details>':'');
 host.querySelectorAll('[data-drill]').forEach(b=>b.onclick=()=>startDrill(l,b.dataset.drill));
}

function startDrill(l,id){
 drillAbort();
 const ex=drillsFor(l).find(e=>e.id===id);if(!ex)return;
 const card=$('drill-'+id);if(!card)return;
 document.querySelectorAll('.drillbody').forEach(b=>{b.hidden=true;b.innerHTML='';});
 const body=card.querySelector('.drillbody');body.hidden=false;
 RUN={ex,lesson:l,body,timers:[],interval:0,mic:false,keyHandler:null,round:0,hits:0,total:ex.rounds||1,done:false,started:Date.now()};
 (TYPES[ex.type]||(()=>{body.innerHTML='<p class="small">Unknown exercise type.</p>';}))(ex,body);
 body.scrollIntoView({block:'nearest'});
}
function drillAbort(){
 if(!RUN)return;
 RUN.timers.forEach(clearTimeout);if(RUN.interval)clearInterval(RUN.interval);
 if(RUN.keyHandler)document.removeEventListener('keydown',RUN.keyHandler);
 if(RUN.mic)micStop();
 RUN=null;
}
function dSetup(ex,body,area,extraRow){
 body.innerHTML=(ex.how?'<p class="drillhow">'+esc(ex.how)+'</p>':'')+
  '<div class="drillstat" id="dStat"></div><div id="dArea">'+(area||'')+'</div>'+
  '<p class="feedback" id="dFeed" aria-live="polite"></p>'+
  '<div class="row">'+(extraRow||'')+'<button id="dStop">Stop</button></div>';
 $('dStop').onclick=()=>{const b=RUN&&RUN.body;drillAbort();if(b)b.innerHTML='<p class="small">Stopped. Nothing recorded.</p>';};
 dStatus();
}
function dStatus(){const e=$('dStat');if(e&&RUN)e.textContent='Round '+Math.min(RUN.round+1,RUN.total)+' of '+RUN.total+' · '+RUN.hits+' right so far';}
function dFeed(msg,cls){const e=$('dFeed');if(e){e.innerHTML=msg;e.className='feedback'+(cls?' '+cls:'');}}
function dAdvance(ok,msg,next){
 if(!RUN||RUN.done)return;
 if(ok)RUN.hits++;
 dFeed(msg,ok?'good':'bad');
 RUN.round++;
 if(RUN.round>=RUN.total){RUN.timers.push(setTimeout(dFinish,ok?900:2300));return;}
 dStatus();
 RUN.timers.push(setTimeout(()=>{if(RUN&&!RUN.done)next();},ok?900:2300));
}
function dFinish(extra){
 if(!RUN||RUN.done)return;
 const {ex,lesson,hits,total,body}=RUN,pct=total?Math.round(hits/total*100):0,need=Math.round((ex.pass||DRILL_PASS)*100);
 const secs=Math.round((Date.now()-RUN.started)/1000);
 RUN.done=true;
 recordDrill(lesson,ex.id,hits,total,ex.pass);
 drillAbort();
 body.innerHTML='<p class="feedback '+(pct>=need?'good':'bad')+'">'+hits+' of '+total+' · '+pct+'%'+(secs>5?' in '+secs+'s':'')+'.</p>'+
  '<p class="small">'+esc(pct>=need?(ex.onPass||'Cleared. Now do it from a different root, or in the tuning your guitar is actually in — that is where it stops being a memorised shape.'):(ex.onFail||'Not cleared. Run it again slower. A wrong answer you thought about is worth more than a lucky one.'))+'</p>'+
  (extra||'')+'<div class="row"><button class="primary" id="dAgain">Run it again</button></div>';
 const again=$('dAgain');if(again)again.onclick=()=>startDrill(lesson,ex.id);
 renderDrillMeta(lesson,ex.id);
}
function renderDrillMeta(l,id){
 const r=drillRec(l,id),card=$('drill-'+id);if(!card)return;
 card.classList.toggle('cleared',r.cleared);
 const m=card.querySelector('.drillmeta');if(m)m.textContent=r.cleared?'✓ cleared · best '+r.best+'%':'best '+r.best+'%';
 const h=$('drillsHead');if(h)h.textContent=drillSummary(l);
 const c=$('checkEvidence');if(c)c.textContent=drillSummary(l);
}

// ---- Fretboard: the app names a note, you find it ------------------------------------------
function targetLabel(ex,pc){return ex.by==='degree'?intervals[pcOf(pc-ex.root)]+' of '+shortNames[pcOf(ex.root)]+' ('+shortNames[pc]+')':shortNames[pc];}
function pcBank(ex){return ex.by==='degree'?(ex.degrees||[0,3,7]).map(d=>pcOf(ex.root+d)):(ex.notes||['E','G','A']).map(pcFromName);}
function tFindNote(ex,body){
 const strings=(ex.strings||allStrings()).filter(s=>s<=stringCount()),max=ex.maxFret||12;
 dSetup(ex,body,'');
 const ask=()=>{
  const pc=pick(pcBank(ex)),str=pick(strings),open=openOf(str);
  const hits=[];for(let f=0;f<=max;f++)if(pcOf(open+f)===pc)hits.push(f);
  if(!hits.length){ask();return;}
  $('dArea').innerHTML='<p class="drillask">Find <strong>'+esc(targetLabel(ex,pc))+'</strong> on string '+str+' <span class="small">(open '+pitch(open)+')</span>. Play it as well as clicking it.</p>'+boardHTML({strings,maxFret:max,blank:true});
  const t0=Date.now();
  $('dArea').querySelectorAll('.fret').forEach(b=>b.onclick=()=>{
   const ok=+b.dataset.str===str&&pcOf(+b.dataset.midi)===pc;
   b.classList.add(ok?'right':'wrong');
   if(!ok)$('dArea').querySelectorAll('.fret').forEach(x=>{if(+x.dataset.str===str&&pcOf(+x.dataset.midi)===pc)x.classList.add('target');});
   $('dArea').querySelectorAll('.fret').forEach(x=>x.onclick=null);
   sound(t=>tone(+b.dataset.midi,t,.7));
   dAdvance(ok,ok?'Yes — '+pitch(+b.dataset.midi)+', '+((Date.now()-t0)/1000).toFixed(1)+'s.':'That is '+pitch(+b.dataset.midi)+'. '+esc(targetLabel(ex,pc))+' is at fret '+hits.join(' and ')+' on that string.',ask);
  });
 };
 ask();
}

// ---- Fretboard: the app points at a fret, you name it ---------------------------------------
function tNameNote(ex,body){
 const strings=(ex.strings||allStrings()).filter(s=>s<=stringCount()),max=ex.maxFret||12;
 dSetup(ex,body,'');
 const ask=()=>{
  const str=pick(strings),fret=Math.floor(Math.random()*(max+1)),midi=openOf(str)+fret,pc=pcOf(midi);
  const right=ex.by==='degree'?intervals[pcOf(pc-ex.root)]:shortNames[pc];
  const pool=ex.by==='degree'?intervals:shortNames;
  const opts=shuffle([right,...shuffle(pool.filter(x=>x!==right)).slice(0,3)]);
  $('dArea').innerHTML='<p class="drillask">What is the marked note'+(ex.by==='degree'?', measured from '+shortNames[pcOf(ex.root)]:'')+'?</p>'+boardHTML({strings,maxFret:max,blank:true})+
   '<div class="dopts">'+opts.map(o=>'<button data-name="'+esc(o)+'">'+esc(o)+'</button>').join('')+'</div>';
  const cell=$('dArea').querySelector('[data-str="'+str+'"][data-fret="'+fret+'"]');if(cell)cell.classList.add('target');
  sound(t=>tone(midi,t,.7));
  $('dArea').querySelectorAll('[data-name]').forEach(b=>b.onclick=()=>{
   const ok=b.dataset.name===right;
   b.classList.add(ok?'right':'wrong');
   $('dArea').querySelectorAll('[data-name]').forEach(x=>x.onclick=null);
   dAdvance(ok,ok?'Yes — '+pitch(midi)+'.':'It is '+right+' ('+pitch(midi)+').',ask);
  });
 };
 ask();
}

// ---- Microphone: the app names a note, you play it ------------------------------------------
function micRead(p){
 const el=$('micRead');if(!el)return;
 if(!p){el.innerHTML='<span class="subtle">listening…</span>';return;}
 const off=p.cents,dir=off>6?'sharp':off<-6?'flat':'in tune';
 el.innerHTML='<strong>'+pitch(p.midi)+'</strong> <span class="small">'+(off>0?'+':'')+off+' cents · '+dir+'</span>';
}
async function withMic(body,opts){
 dFeed('Asking for the microphone…');
 const ok=await micStart();
 if(!ok){
  if(opts&&opts.keepArea)dFeed(esc(LISTEN.err),'bad');
  else{dFeed('');$('dArea').innerHTML='<p class="feedback bad">'+esc(LISTEN.err)+'</p>';}
  return false;
 }
 if(RUN)RUN.mic=true;
 dFeed('');
 return true;
}
function tPlayNote(ex,body){
 dSetup(ex,body,'<div id="micRead" class="micread">—</div><p class="drillask" id="dAsk"></p>','<button id="dPass">Cannot get it — skip</button>');
 const skip=$('dPass');
 let target=0;
 const ask=()=>{
  target=pick(pcBank(ex));
  $('dAsk').innerHTML='Play <strong>'+esc(targetLabel(ex,target))+'</strong> anywhere on the neck. Any octave, any string.';
  dFeed('');
 };
 if(skip)skip.onclick=()=>dAdvance(false,'Skipped. '+shortNames[target]+' is on every string somewhere within five frets.',ask);
 withMic(body).then(ok=>{
  if(!ok)return;
  const judge=steadyPitch(3,p=>{
   if(!RUN||RUN.done)return;
   if(pcOf(p.midi)===target)dAdvance(true,'Heard '+pitch(p.midi)+'. That is '+shortNames[target]+'.',ask);
   else dFeed('Heard '+pitch(p.midi)+' — not '+shortNames[target]+' yet. Keep hunting.','');
  });
  LISTEN.pitchCb=(p)=>{micRead(p);judge(p);};
  ask();
 });
}

// ---- Microphone: play a distance, from wherever you like ------------------------------------
function tPlayInterval(ex,body){
 dSetup(ex,body,'<div id="micRead" class="micread">—</div><p class="drillask" id="dAsk"></p><p class="small" id="dFirst"></p>','<button id="dReset">Restart this pair</button><button id="dPass">Skip</button>');
 let want=0,first=null;
 const ask=()=>{
  want=pick(ex.intervals||[3,4,7]);first=null;
  $('dAsk').innerHTML='Play any note, then a <strong>'+intervalNames[want]+'</strong> above it. '+want+' semitones — your choice of root and string.';
  $('dFirst').textContent='';dFeed('');
 };
 const reset=()=>{first=null;$('dFirst').textContent='';dFeed('Reset. Play your root note again.');};
 if($('dReset'))$('dReset').onclick=reset;
 if($('dPass'))$('dPass').onclick=()=>dAdvance(false,'Skipped. '+intervalNames[want]+' is '+want+' frets along one string.',ask);
 withMic(body).then(ok=>{
  if(!ok)return;
  const judge=steadyPitch(3,p=>{
   if(!RUN||RUN.done)return;
   if(first===null){first=p.midi;$('dFirst').textContent='Root heard: '+pitch(first)+'. Now play '+want+' semitones above it.';return;}
   if(p.midi===first)return;
   const d=p.midi-first;
   if(d===want)dAdvance(true,pitch(first)+' → '+pitch(p.midi)+' is '+want+' semitones. Yes.',ask);
   else{const msg=pitch(first)+' → '+pitch(p.midi)+' is '+(d>0?d+' semitones up':Math.abs(d)+' semitones down')+', not '+want+'.';first=null;$('dFirst').textContent='';dAdvance(false,msg,ask);}
  });
  LISTEN.pitchCb=(p)=>{micRead(p);judge(p);};
  ask();
 });
}

// ---- Ear: intervals, chord qualities, progressions, scales ----------------------------------
function earPlay(ex,ans,root){
 if(ex.mode==='interval'){
  const dir=ex.dir==='down'?-1:1,base=52;
  sound(t=>{if(ex.dir==='harmonic'){tone(base,t,1.6);tone(base+ans*dir,t,1.6);}else{tone(base,t,.75);tone(base+ans*dir,t+.85,1);}});
 }else if(ex.mode==='chord'){
  const ns=chordNotes(root,ans,0);
  sound(t=>{ns.forEach((n,i)=>tone(n,t+i*.02,2.1,.07));});
 }else if(ex.mode==='progression'){
  const p=PROGRESSIONS[ans],gap=1.5;
  sound(t=>p.ch.forEach((c,j)=>chordNotes(pcOf(root+c[0]),c[1],0).forEach(n=>tone(n,t+j*gap,gap-.12,.06))));
 }else{
  const ns=scaleNotes(root,ans);
  sound(t=>{tone(rootMidi(root),t,4.9,.045,'sine');ns.forEach((n,i)=>tone(n,t+.2+i*.45,.4,.075));});
 }
}
function earLabel(ex,id){
 return ex.mode==='interval'?intervalNames[id]:ex.mode==='chord'?QUALITIES[id].name:ex.mode==='progression'?PROGRESSIONS[id].name:MODES[id].name;
}
function earAfter(ex,id,root){
 return ex.mode==='interval'?id+' semitones.':ex.mode==='chord'?chordName(root,id)+': '+spell(chordNotes(root,id,0))+' — '+QUALITIES[id].about
  :ex.mode==='progression'?PROGRESSIONS[id].ch.map(c=>chordName(pcOf(root+c[0]),c[1])).join(' → ')+' — '+PROGRESSIONS[id].about
  :shortNames[root]+' '+MODES[id].name+': '+MODES[id].tell;
}
function tEar(ex,body){
 dSetup(ex,body,'<p class="drillask" id="dAsk"></p><div class="row"><button id="dReplay" class="primary">Play it again</button></div><div class="dopts" id="dOpts"></div>');
 let ans=null,root=4;
 const ask=()=>{
  ans=pick(ex.bank);
  root=ex.root==null?Math.floor(Math.random()*12):ex.root;
  $('dAsk').innerHTML=(ex.ask||'Which is it?')+(ex.mode!=='interval'&&ex.root==null?' <span class="small">Root: '+shortNames[root]+'</span>':'');
  $('dOpts').innerHTML=shuffle(ex.bank).map(id=>'<button data-ans="'+id+'">'+esc(earLabel(ex,id))+'</button>').join('');
  $('dOpts').querySelectorAll('[data-ans]').forEach(b=>b.onclick=()=>{
   const ok=String(b.dataset.ans)===String(ans);
   b.classList.add(ok?'right':'wrong');
   $('dOpts').querySelectorAll('[data-ans]').forEach(x=>x.onclick=null);
   dAdvance(ok,(ok?'Yes. ':'No — it was '+earLabel(ex,ans)+'. ')+esc(earAfter(ex,ans,root)),ask);
  });
  earPlay(ex,ans,root);
 };
 $('dReplay').onclick=()=>{if(ans!==null)earPlay(ex,ans,root);};
 ask();
}

// ---- Rhythm: hear a pattern, write it down ---------------------------------------------------
function patternTimes(pattern,grid,bpm,t0){
 const div=grid===6?3:grid===16?4:2,step=60/bpm/div,out=[];
 pattern.forEach((v,i)=>{if(v)out.push({at:t0+i*step,v,i});});
 return {step,out};
}
function schedulePattern(pattern,grid,bpm,t0,opts){
 const div=grid===6?3:grid===16?4:2,step=60/bpm/div;
 for(let i=0;i<grid;i++){
  const at=t0+i*step;
  if(i%div===0)tone(88,at,.06,i===0?.07:.045,'sine');
  if(pattern[i])tone(40,at,.11,pattern[i]===2?.2:.095);
  if(opts&&opts.flash){const d=setTimeout(()=>{document.querySelectorAll('#'+opts.flash+' .cell').forEach(c=>c.classList.remove('now'));const c=document.querySelector('#'+opts.flash+' [data-cell="'+i+'"]');if(c)c.classList.add('now');},Math.max(0,(at-audio.currentTime)*1000));if(RUN)RUN.timers.push(d);}
 }
 return t0+grid*step;
}
function countCells(grid){return grid===6?['ONE','2','3','FOUR','5','6']:grid===8?['1','&','2','&','3','&','4','&']:['1','e','&','a','2','e','&','a','3','e','&','a','4','e','&','a'];}
function cellsHTML(id,grid,values,editable){
 const c=countCells(grid);
 return '<div class="rhythm drillgrid" id="'+id+'" style="grid-template-columns:repeat('+(grid===6?6:8)+',1fr)">'+
  c.map((s,i)=>'<button class="cell" data-cell="'+i+'" data-value="'+(values[i]||0)+'"'+(editable?'':' disabled')+'>'+s+'<small>'+['—','hit','ACC'][values[i]||0]+'</small></button>').join('')+'</div>';
}
function tDictation(ex,body){
 const grid=ex.grid||8,bpm=ex.bpm||70,states=ex.accents?3:2;
 dSetup(ex,body,'<p class="drillask">Listen, then build what you heard. The click marks the beats; the low sound is the pattern.</p><div class="row"><button id="dHear" class="primary">Play it</button><button id="dCheck">Check my answer</button></div><div id="dGridWrap"></div>');
 let want=[],mine=[];
 const draw=()=>{
  $('dGridWrap').innerHTML=cellsHTML('dGrid',grid,mine,true);
  $('dGridWrap').querySelectorAll('[data-cell]').forEach(b=>b.onclick=()=>{const i=+b.dataset.cell;mine[i]=((mine[i]||0)+1)%states;draw();});
 };
 const ask=()=>{
  want=pick(ex.bank).slice();mine=new Array(grid).fill(0);draw();dFeed('');
  play();
 };
 const play=()=>{sound(t=>{const end=schedulePattern(want,grid,bpm,t+.1,{});schedulePattern(want,grid,bpm,end+60/bpm,{});});};
 $('dHear').onclick=play;
 $('dCheck').onclick=()=>{
  const wrong=want.reduce((n,v,i)=>n+((v?1:0)!==(mine[i]?1:0)||(ex.accents&&v!==mine[i])?1:0),0);
  $('dGridWrap').innerHTML=cellsHTML('dGrid',grid,want,false)+'<p class="small">Above: what was played.</p>';
  dAdvance(!wrong,wrong?wrong+' cell'+(wrong===1?'':'s')+' out. Count "'+countCells(grid).join(' ').toLowerCase()+'" out loud while it plays — the gaps are as real as the hits.':'Exact.',ask);
 };
 ask();
}

// ---- Timing: play it back, and find out where you actually put it ----------------------------
function tTap(ex,body){
 const grid=ex.grid||8,bpm=ex.bpm||70,bars=ex.bars||4,tol=ex.tolerance||45;
 dSetup(ex,body,'<p class="drillask">'+esc(ex.ask||'Play the pattern along with the click.')+'</p>'+cellsHTML('dGrid',grid,ex.pattern,false)+
  '<div class="row"><button id="dGo" class="primary">Count in and go</button></div><div id="dTapRead" class="micread">—</div><div id="dTapChart"></div>',
  '<button id="dSpace">Use the spacebar instead</button>');
 let useMic=!!ex.mic,taps=[],expected=[],running=false;
 const div=grid===6?3:grid===16?4:2,step=60/bpm/div;
 const report=()=>{
  running=false;
  if(RUN)RUN.mic&&micStop(),RUN.mic=false;
  if(RUN&&RUN.keyHandler){document.removeEventListener('keydown',RUN.keyHandler);RUN.keyHandler=null;}
  const matched=[];
  expected.forEach(e=>{
   let best=null,bd=1e9;
   taps.forEach(t=>{const d=Math.abs(t-e);if(d<bd){bd=d;best=t;}});
   if(best!==null&&bd<step*0.6)matched.push(best-e);
  });
  const n=matched.length;
  if(n<Math.max(3,expected.length*0.5)){
   $('dTapRead').innerHTML='<span class="small">Only '+n+' of '+expected.length+' attacks were picked up.</span>';
   dFinish('<p class="small">'+(useMic?'The microphone did not hear enough separate attacks. Play louder or closer, mute between notes, or switch to the spacebar.':'Too few taps to measure.')+'</p>');
   return;
  }
  const mean=matched.reduce((a,b)=>a+b,0)/n;
  const sd=Math.sqrt(matched.reduce((a,b)=>a+(b-mean)*(b-mean),0)/n);
  const ms=x=>Math.round(x*1000);
  // The mean offset is mostly input and room latency, which says nothing about your playing.
  // The spread around it is the part that is actually you.
  const spread=ms(sd),early=matched.filter(d=>d<mean).length;
  RUN.hits=spread<=tol?1:0;RUN.total=1;
  const bars2=matched.map(d=>{const x=Math.max(-1,Math.min(1,(d-mean)/(step*0.5)));return '<span class="tick" style="left:'+(50+x*50).toFixed(1)+'%"></span>';}).join('');
  $('dTapChart').innerHTML='<div class="tapline" aria-hidden="true"><span class="tapzero"></span>'+bars2+'</div><p class="small">Each mark is one attack. Centre is where the click was, after removing your constant '+ms(mean)+' ms offset (that part is microphone and system latency, not you).</p>';
  $('dTapRead').innerHTML='<strong>±'+spread+' ms</strong> <span class="small">spread over '+n+' attacks · '+early+' early, '+(n-early)+' late · target is under '+tol+' ms</span>';
  dFinish('');
 };
 const go=async()=>{
  if(running)return;
  taps=[];expected=[];
  if(useMic){const ok=await withMic(body,{keepArea:true});if(!ok){useMic=false;dFeed(LISTEN.err+' Falling back to the spacebar: press Count in and go again, and tap space on every attack.','bad');return;}}
  running=true;dFeed('Two bars of count-in, then play.');
  await audioReady();
  const t0=audio.currentTime+.3,barLen=grid*step;
  for(let b=0;b<bars+2;b++)for(let i=0;i<grid;i++){const at=t0+b*barLen+i*step;if(i%div===0)tone(88,at,.06,i===0?.075:.045,'sine');}
  for(let b=2;b<bars+2;b++)ex.pattern.forEach((v,i)=>{if(v)expected.push(t0+b*barLen+i*step);});
  if(useMic)LISTEN.onsetCb=t=>{if(running&&t>t0+barLen*2-step*0.6)taps.push(t);};
  else{RUN.keyHandler=e=>{if(e.code==='Space'){e.preventDefault();if(running)taps.push(audio.currentTime);}};document.addEventListener('keydown',RUN.keyHandler);}
  RUN.timers.push(setTimeout(report,(t0+(bars+2)*barLen+step-audio.currentTime)*1000+250));
 };
 $('dGo').onclick=go;
 const sp=$('dSpace');
 if(sp)sp.onclick=()=>{useMic=false;if(RUN&&RUN.mic){micStop();RUN.mic=false;}sp.disabled=true;dFeed('Spacebar mode. Tap the space key on every attack.');};
}

// ---- Build the voicing on the neck -----------------------------------------------------------
function tBuild(ex,body){
 dSetup(ex,body,'<p class="drillask" id="dAsk"></p><div id="dBoard"></div><div class="row"><button id="dCheck" class="primary">Check it</button><button id="dClear">Clear</button></div>');
 let want=null,sel={};
 const ask=()=>{
  want=pick(ex.bank);sel={};
  const strings=(want.strings||ex.strings||allStrings()).filter(s=>s<=stringCount());
  const rootPc=pcFromName(want.root),need=QUALITIES[want.q].iv.map(i=>pcOf(rootPc+i));
  want.pcs=[...new Set(need)];want.bassPc=pcOf(rootPc+(QUALITIES[want.q].iv[want.inv||0]||0));want.strings=strings;
  $('dAsk').innerHTML='Build <strong>'+esc(chordName(rootPc,want.q))+'</strong> on strings '+strings.join(', ')+
   (want.inv?' with the <strong>'+intervals[pcOf(want.bassPc-rootPc)]+'</strong> as the lowest note':' with the <strong>root</strong> lowest')+
   '. One note per string. <span class="small">Notes needed: '+want.pcs.map(p=>shortNames[p]).join(', ')+'</span>';
  $('dBoard').innerHTML=boardHTML({strings,maxFret:ex.maxFret||12});
  $('dBoard').querySelectorAll('.fret').forEach(b=>b.onclick=()=>{
   const s=+b.dataset.str;
   $('dBoard').querySelectorAll('[data-str="'+s+'"]').forEach(x=>x.classList.remove('sel'));
   if(sel[s]===+b.dataset.midi){delete sel[s];}else{sel[s]=+b.dataset.midi;b.classList.add('sel');sound(t=>tone(+b.dataset.midi,t,.7));}
  });
  dFeed('');
 };
 $('dClear').onclick=()=>{sel={};$('dBoard').querySelectorAll('.sel').forEach(x=>x.classList.remove('sel'));};
 $('dCheck').onclick=()=>{
  const chosen=Object.entries(sel).map(([s,m])=>({s:+s,m}));
  if(chosen.length<want.pcs.length){dFeed('Only '+chosen.length+' note'+(chosen.length===1?'':'s')+' chosen. This chord needs '+want.pcs.length+'.','bad');return;}
  const pcs=[...new Set(chosen.map(c=>pcOf(c.m)))].sort((a,b)=>a-b);
  const lowest=chosen.reduce((a,b)=>b.m<a.m?b:a).m;
  const right=pcs.length===want.pcs.length&&want.pcs.slice().sort((a,b)=>a-b).every((p,i)=>p===pcs[i]);
  const bassOk=pcOf(lowest)===want.bassPc;
  sound(t=>chosen.sort((a,b)=>a.m-b.m).forEach((c,i)=>tone(c.m,t+i*.05,1.6,.07)));
  dAdvance(right&&bassOk,right&&bassOk?'Yes: '+spell(chosen.map(c=>c.m).sort((a,b)=>a-b))+', lowest note '+shortNames[pcOf(lowest)]+'.'
   :!right?'You played '+pcs.map(p=>shortNames[p]).join(', ')+'. It needs exactly '+want.pcs.map(p=>shortNames[p]).join(', ')+'.'
   :'Right notes, wrong bass. Lowest was '+shortNames[pcOf(lowest)]+'; it needs '+shortNames[want.bassPc]+'.',ask);
 };
 ask();
}

// ---- A practice routine from the shelf, self-marked --------------------------------------------
function tRoutine(ex,body){
 const mins=ex.minutes||5;
 body.innerHTML='<ol class="tasks">'+ex.steps.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol>'+
  '<div class="row"><button id="dTimer" class="primary">Start '+mins+'-minute timer</button><span id="dClock" class="mono">'+mins+':00</span></div>'+
  '<p class="small">This one is yours to mark. The app is not judging it — it is a routine to do with the guitar in your hands.</p>'+
  '<div class="row"><button id="dDid">I did this</button><button id="dStop">Close</button></div>';
 let left=mins*60;
 const show=()=>{$('dClock').textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');};
 $('dTimer').onclick=()=>{
  if(RUN&&RUN.interval)return;
  RUN.interval=setInterval(()=>{left--;show();if(left<=0){clearInterval(RUN.interval);RUN.interval=0;sound(t=>{tone(76,t,.3);tone(83,t+.25,.5);});$('dClock').textContent='time';}},1000);
 };
 $('dDid').onclick=()=>{const l=RUN.lesson,id=ex.id;recordDrill(l,id,1,1,1);drillAbort();body.innerHTML='<p class="feedback good">Marked as done — by you, which is the only way this one could be marked.</p>';renderDrillMeta(l,id);};
 $('dStop').onclick=()=>{const b=RUN&&RUN.body;drillAbort();if(b){b.hidden=true;b.innerHTML='';}};
 show();
}

const TYPES={'find-note':tFindNote,'name-note':tNameNote,'play-note':tPlayNote,'play-interval':tPlayInterval,ear:tEar,dictation:tDictation,tap:tTap,build:tBuild,routine:tRoutine};
