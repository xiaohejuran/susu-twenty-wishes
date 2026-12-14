// 《窗边的星光》· 6/8 拍，十六小节。数字为 MIDI 音高，0 留白。
const chords=[[48,55,64,67],[47,55,62,67],[45,52,60,64],[43,50,59,64],[41,48,57,60],[40,48,55,60],[38,45,53,60],[43,50,57,59],
[48,55,64,67],[47,55,62,67],[45,52,60,64],[43,50,59,64],[41,48,57,60],[40,48,55,60],[38,45,53,60],[43,50,55,59]]
const melody=[[76,0,79,83,0,81],[79,0,0,74,0,76],[72,0,76,79,0,76],[71,0,0,0,72,74],[77,0,81,84,0,81],[79,0,76,72,0,0],[74,0,77,81,0,79],[74,0,0,0,67,71],[72,0,76,79,0,84],[83,0,81,79,0,74],[76,0,79,81,0,84],[83,0,0,79,76,0],[81,0,84,88,0,84],[79,0,76,72,0,0],[74,0,77,76,0,72],[71,0,0,0,0,0]]
let ctx,mix,bed,wet,tick=0,next=0,enabled=true,quiet=false
function volume(){
 if(bed)bed.gain.setTargetAtTime(enabled&&!quiet?.48:0,ctx.currentTime,.18)
}
let unavailable=false
export function unlock(){
 if(unavailable)return
 try{startAudio()}catch{unavailable=true;ctx=null;bed=null}
}
function startAudio(){
 if(!window.AudioContext&&!window.webkitAudioContext)return
 if(!ctx){
  ctx=new (window.AudioContext||window.webkitAudioContext)()
  mix=ctx.createDynamicsCompressor();mix.connect(ctx.destination)
  bed=ctx.createGain();bed.gain.value=0;bed.connect(mix)
  wet=ctx.createConvolver()
  const ir=ctx.createBuffer(2,Math.floor(ctx.sampleRate*1.65),ctx.sampleRate)
  for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3)}
  wet.buffer=ir;const room=ctx.createGain();room.gain.value=.17;wet.connect(room).connect(mix);bed.connect(wet)
  volume();next=ctx.currentTime+.06;setInterval(schedule,110);schedule()
 }
 if(ctx.state!=='running')ctx.resume().catch(()=>{})
}
export function mute(off){enabled=!off;unlock();volume()}
export function solo(on){quiet=on;volume()}
const bank=new Map()
function sample(m,bell){
 const k=m+(bell?128:0);if(bank.has(k))return bank.get(k)
 const f=440*2**((m-69)/12),rate=24000,buf=ctx.createBuffer(1,rate*3,rate),d=buf.getChannelData(0)
 const tones=bell?[[1,.77,1.8],[2.01,.12,3],[3.99,.08,4],[5.44,.03,7]]:[[1,.54,1.7],[1.0016,.18,1.6],[2.0008,.21,2.9],[3.004,.11,4],[4.01,.054,5],[5.021,.03,7],[7.05,.02,9]]
 for(const [r,a,dec] of tones){
 const step=2*Math.PI*r*f/rate,fade=Math.exp(-dec/rate)
 for(let i=0,v=a;i<d.length;i++,v*=fade)d[i]+=Math.sin(i*step)*v
 }
 for(let i=0;i<d.length;i++)d[i]*=Math.min(1,i/150,(d.length-i)/1800)
 bank.set(k,buf);return buf
}
function play(m,t,v,background=false,bell=false){
 if(!ctx)return
 const s=ctx.createBufferSource(),a=ctx.createGain()
 s.buffer=sample(m,bell);a.gain.value=v;s.connect(a);a.connect(background?bed:mix);if(!background)a.connect(wet);s.start(t)
}
function schedule(){
 if(next<ctx.currentTime)next=ctx.currentTime+.02
 while(next<ctx.currentTime+.4){
 const bar=Math.floor(tick/6)%16,i=tick%6
 if(enabled&&!quiet){
 play(chords[bar][[0,1,2,3,2,1][i]],next,i===0?.23:.115,true)
 if(melody[bar][i])play(melody[bar][i],next+.024,.225,true,true)
 }
 tick++;next+=.34
 }
}
export function piano(m){unlock();if(ctx)play(m,ctx.currentTime,.54)}
export function birthday(){
 if(!ctx)return
 let t=ctx.currentTime+.48
 for(const line of [[60,60,62,60,65,64],[60,60,62,60,67,65],[60,60,72,69,65,64,62],[70,70,69,65,67,65]]){
 line.forEach((m,i)=>{play(m,t,.36);t+=i===0?.36:i===1?.12:i===line.length-1?.93:.46})
 }
}
