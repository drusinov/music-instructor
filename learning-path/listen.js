// Microphone listening.
//
// This is the only part of the course that observes your playing, and it is a machine estimate
// from one microphone in one room — not a teacher. Every reading is labelled as an estimate,
// and no practical check is ever marked met by the microphone: the three checkboxes stay yours.
//
// ScriptProcessorNode is deprecated in favour of AudioWorklet and used anyway. A worklet has to
// be fetched as a module URL, and this course is one HTML file opened from disk, where blob:
// module loads are refused. The node hands over the raw buffer, which is all both detectors need.
const LISTEN={on:false,stream:null,src:null,hp:null,node:null,sink:null,pitchCb:null,onsetCb:null,err:'',rms:0};
const ENV={slow:0,prev:0,last:-1};
const MIC_HELP='If the browser blocks the microphone for a file opened from disk, serve the folder instead: run "python3 -m http.server" in it and open http://localhost:8000/learning-path/. Every other exercise works without the microphone.';

// Normalised square difference (McLeod). Taking the FIRST peak above a fraction of the global
// maximum, rather than the tallest peak, is what stops a distorted guitar from reading an
// octave low — the octave-down lag correlates almost as well as the true one.
function detectPitch(b,sr){
 let rms=0;for(let i=0;i<b.length;i++)rms+=b[i]*b[i];rms=Math.sqrt(rms/b.length);
 LISTEN.rms=rms;
 if(rms<0.006)return null;
 // Decimate by two. Guitar fundamentals stop near 1.3 kHz, so half the sample rate is plenty,
 // and it makes the correlation four times cheaper — which is what keeps this real time.
 const n=b.length>>1,d=new Float32Array(n),r=sr/2;
 for(let i=0;i<n;i++)d[i]=(b[2*i]+b[2*i+1])/2;
 const maxLag=Math.min(Math.floor(r/55),n>>1),minLag=Math.max(2,Math.floor(r/1400)),w=n-maxLag;
 if(w<200)return null;
 const nsdf=new Float32Array(maxLag+2);let gmax=0;
 for(let lag=minLag;lag<=maxLag;lag++){
  let ac=0,e=0;
  for(let i=0;i<w;i++){const x=d[i],y=d[i+lag];ac+=x*y;e+=x*x+y*y;}
  const v=e?2*ac/e:0;nsdf[lag]=v;if(v>gmax)gmax=v;
 }
 if(gmax<0.55)return null;
 const thr=gmax*0.86;let lag=0;
 for(let l=minLag+1;l<maxLag;l++)if(nsdf[l]>thr&&nsdf[l]>=nsdf[l-1]&&nsdf[l]>nsdf[l+1]){lag=l;break;}
 if(!lag)return null;
 const y0=nsdf[lag-1],y1=nsdf[lag],y2=nsdf[lag+1],den=2*(2*y1-y0-y2);
 const hz=r/(lag+(den?(y2-y0)/den:0));
 if(!(hz>40&&hz<1500))return null;
 const exact=69+12*Math.log2(hz/440);
 return {hz,midi:Math.round(exact),cents:Math.round((exact-Math.round(exact))*100),clarity:nsdf[lag],rms};
}

// Attacks, from a 128-sample energy envelope. The timestamp is the buffer's own start time plus
// the frame's offset inside it, so resolution is about 3 ms instead of one 46 ms buffer.
function detectOnsets(b,sr,t0){
 const hop=128,out=[];
 for(let i=0;i+hop<=b.length;i+=hop){
  let e=0;for(let j=0;j<hop;j++){const v=b[i+j];e+=v*v;}
  e=Math.sqrt(e/hop);
  const at=t0+i/sr;
  // Rising edge, well above the slow-moving floor, with a refractory gap so one pick attack
  // is one onset. 75 ms is shorter than a sixteenth note at 180 BPM.
  if(e>0.014&&e>ENV.slow*2.2&&e>ENV.prev*1.3&&at-ENV.last>0.075){ENV.last=at;out.push(at);}
  ENV.slow=ENV.slow*0.93+e*0.07;ENV.prev=e;
 }
 return out;
}

async function micStart(){
 if(LISTEN.on)return true;
 LISTEN.err='';
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){LISTEN.err='This browser will not give a page the microphone here. '+MIC_HELP;return false;}
 try{
  const ctx=await audioReady();
  // The browser's voice processing is built for speech and will fight a guitar: it ducks
  // sustained notes and rewrites transients, which is exactly what we are measuring.
  LISTEN.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false,channelCount:1}});
  LISTEN.src=ctx.createMediaStreamSource(LISTEN.stream);
  LISTEN.hp=ctx.createBiquadFilter();LISTEN.hp.type='highpass';LISTEN.hp.frequency.value=45;
  LISTEN.node=ctx.createScriptProcessor(2048,1,1);
  LISTEN.sink=ctx.createGain();LISTEN.sink.gain.value=0;// silent sink: the node only runs when connected, and nothing returns to the speakers
  ENV.slow=0;ENV.prev=0;ENV.last=-1;
  LISTEN.node.onaudioprocess=e=>{
   const buf=e.inputBuffer.getChannelData(0),sr=e.inputBuffer.sampleRate;
   const t0=ctx.currentTime-buf.length/sr;
   if(LISTEN.onsetCb){const hits=detectOnsets(buf,sr,t0);for(const h of hits)LISTEN.onsetCb(h);}
   if(LISTEN.pitchCb){const p=detectPitch(buf,sr);LISTEN.pitchCb(p,t0);}
  };
  LISTEN.src.connect(LISTEN.hp);LISTEN.hp.connect(LISTEN.node);LISTEN.node.connect(LISTEN.sink);LISTEN.sink.connect(ctx.destination);
  LISTEN.on=true;
  return true;
 }catch(err){
  const name=err&&err.name||'';
  LISTEN.err=name==='NotAllowedError'?'Microphone permission was refused. Allow it in the address bar, then press Listen again. '+MIC_HELP
   :name==='NotFoundError'?'No microphone was found. Plug one in or choose an input in your system sound settings.'
   :'The microphone could not be opened'+(name?' ('+name+')':'')+'. '+MIC_HELP;
  micStop();
  return false;
 }
}

function micStop(){
 LISTEN.pitchCb=null;LISTEN.onsetCb=null;
 if(LISTEN.node){LISTEN.node.onaudioprocess=null;}
 [LISTEN.node,LISTEN.hp,LISTEN.src,LISTEN.sink].forEach(n=>{try{n&&n.disconnect();}catch(e){}});
 if(LISTEN.stream)LISTEN.stream.getTracks().forEach(t=>{try{t.stop();}catch(e){}});
 LISTEN.stream=LISTEN.src=LISTEN.hp=LISTEN.node=LISTEN.sink=null;LISTEN.on=false;LISTEN.rms=0;
}

// A pitch is only believed once the same note comes back on consecutive frames. One frame is
// 46 ms, so three frames is still under a seventh of a second — fast enough to feel immediate,
// slow enough to ignore the pick attack, where the fundamental has not settled yet.
function steadyPitch(need,onNote){
 let last=null,run=0;
 return p=>{
  if(!p||p.clarity<0.72){run=0;last=null;return;}
  if(last!==null&&p.midi===last)run++;else{last=p.midi;run=1;}
  if(run>=need){run=0;onNote(p);}
 };
}
