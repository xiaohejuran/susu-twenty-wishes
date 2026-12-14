import React,{useRef,useEffect,useState} from 'react'
import {piano,birthday,solo} from './sound'
const c=window.gift
const notes=[60,62,64,65,67,69,71],melody=[60,60,62,60,65,64],letters=['C','D','E','F','G','A','B'],black=[61,63,66,68,70]
const path=(n,small=false)=>typeof n==='number'?'./'+(small?'mini':'photos')+'/'+n+'.webp':n
const tau=Math.PI*2
function Space({active,view,open,Picture}){
 const canvas=useRef(),area=useRef(),cards=useRef([]),pose=useRef({angle:0,tilt:0,pan:null,hold:0}),paused=useRef(false)
 paused.current=view!==null
 useEffect(()=>{
 const el=canvas.current,ctx=el.getContext('2d'),s=pose.current
 let w,h,ratio,frame,prev=0,origin=performance.now()
 function size(){
 w=area.current.clientWidth;h=area.current.clientHeight;ratio=Math.min(2,devicePixelRatio||1)
 el.width=w*ratio;el.height=h*ratio;ctx.setTransform(ratio,0,0,ratio,0,0)
 }
 size();window.addEventListener('resize',size)
 function point(t,r,z){
 const x=Math.sin(t)**3,y=(-13*Math.cos(t)+5*Math.cos(2*t)+2*Math.cos(3*t)+Math.cos(4*t)-2.5)/16
 return [x*r,y*r,z]
 }
 const particles=Array.from({length:active?2600:920},(_,i)=>{
 const a=Math.random()*tau,b=Math.random()*tau,k=i%4?1:Math.random()**.4
 return [...point(a,Math.abs(Math.cos(b))*k,.46*Math.sin(b)*k),Math.random()*1.45+.45,Math.random()*tau]})
 const stars=Array.from({length:92},()=>[Math.random(),Math.random(),Math.random()*tau])
 // Use equal distances along the outline to avoid bunching up at the cleft.
 const outline=[0]
 let total=0
 for(let i=1;i<=720;i++){
 const a=point(tau*i/720,1,0),b=point(tau*(i-1)/720,1,0)
 total+=Math.hypot(a[0]-b[0],a[1]-b[1]);outline.push(total)
 }
 const pics=c.gallery.map((_,i)=>{
 const t=outline.findIndex(v=>v>=i*total/c.gallery.length)*tau/720
 return point(t,i%2?1.03:.94,.22*Math.sin(i*1.81))
 })
 function draw(now){
 frame=requestAnimationFrame(draw)
 if(document.hidden||paused.current||now-prev<31)return
 const sec=(now-origin)/1000,dt=Math.min(.06,(now-prev)/1000);prev=now
 if(!s.pan&&now>s.hold){s.angle=active?s.angle*.965:s.angle+dt*.24;s.tilt*=.95}
 const angle=active?(s.angle+Math.sin(sec*.53)*.27):s.angle,cs=Math.cos(angle),sn=Math.sin(angle),ct=Math.cos(s.tilt),st=Math.sin(s.tilt)
 const radius=Math.min(w*.391,h*.389)*(active?Math.min(1,.08+sec*.55):.91)
 const project=([x,y,z])=>{
 const u=x*cs+z*sn,v=z*cs-x*sn,depth=v*ct+y*st,k=3.8/(3.8-depth)
 return [w/2+radius*k*u,h*.49+radius*k*(y*ct-v*st),depth,k]}
 ctx.clearRect(0,0,w,h)
 const halo=ctx.createRadialGradient(w/2,h/2,0,w/2,h/2,radius*1.26)
 halo.addColorStop(0,'#e07c6033');halo.addColorStop(1,'#e07c6000');ctx.fillStyle=halo;ctx.fillRect(0,0,w,h)
 for(const [x,y,b] of stars){ctx.globalAlpha=.48+.42*Math.sin(sec+b);ctx.fillStyle='#fff1d9';ctx.fillRect(x*w,y*h,1.65,1.65)}
 for(const p of particles){
 const [x,y,z,k]=project([p[0]*.79,p[1]*.79,p[2]]),d=p[3]*k*1.18
 ctx.globalAlpha=(active?.95:.68)*(.63+.31*Math.sin(p[4]+sec*2))*(.88+z*.42)
 ctx.fillStyle=p[4]<2?'#ffadac':p[4]<4?'#ffd58f':'#fffae2'
 ctx.fillRect(x,y,d,d)
 if(p[3]>1.74){ctx.globalAlpha*=.28;ctx.fillRect(x-3*d,y,7*d,.8);ctx.fillRect(x,y-3*d,.8,7*d)}
 }
 ctx.globalAlpha=1
 if(active)pics.forEach((p,i)=>{
 const card=cards.current[i];if(!card)return
 const [x,y,z,k]=project(p),show=Math.min(1,Math.max(0,(sec-1.12-i*.078)*1.8))
 card.style.transform='translate3d('+x+'px,'+y+'px,0) translate(-50%,-50%) rotate('+(Math.sin(i*5)*13+z*7)+'deg) scale('+k*(i%3===1?.84:1)*show+')'
 card.style.width=Math.max(29,radius*.325)+'px';card.style.zIndex=Math.round(120+100*z)
 card.style.opacity=show*(.79+z*.205)
 })
 }
 frame=requestAnimationFrame(draw)
 return ()=>{cancelAnimationFrame(frame);window.removeEventListener('resize',size)}
 },[active])
 return <div className="space" ref={area} onPointerDown={e=>{
 if(!active)return
 const s=pose.current;s.pan={x:e.clientX,y:e.clientY,a:s.angle,b:s.tilt,index:e.target.closest('button')?.dataset.index};e.currentTarget.setPointerCapture(e.pointerId)
 }} onPointerMove={e=>{const s=pose.current,p=s.pan;if(!p)return;s.angle=p.a+(e.clientX-p.x)*.012;s.tilt=Math.max(-.62,Math.min(.62,p.b-(e.clientY-p.y)*.006))}}
 onPointerUp={e=>{const s=pose.current,p=s.pan;s.pan=null;s.hold=performance.now()+1500;if(p&&p.index!=null&&Math.hypot(e.clientX-p.x,e.clientY-p.y)<9)open(+p.index)}}
 onPointerCancel={()=>pose.current.pan=null}>
 <canvas ref={canvas}/>{active?c.gallery.map((n,i)=><button ref={b=>cards.current[i]=b} className="orbit" key={i} data-index={i} aria-label={'放大第'+(i+1)+'张照片'} onClick={e=>{if(!e.detail)open(i)}}><Picture src={path(n,true)} alt=""/></button>):<div className="mystery">{[0,5,10].map((i,j)=><div className="tiny" key={i}><Picture src={path(c.gallery[i],true)} alt=""/></div>)}<span>✧</span></div>}
 </div>
}
export default function Finale({next,Picture}){
 const [count,set]=useState(0),[wrong,warn]=useState(false),[done,finish]=useState(false),[view,open]=useState(null),[seen,record]=useState([]),timer=useRef(),swipe=useRef()
 const length=c.gallery.length
 function press(n){
 if(count>=6)return
 piano(n);clearTimeout(timer.current)
 if(n!==melody[count]){warn(true);timer.current=setTimeout(()=>warn(false),1350);return}
 warn(false);set(count+1)
 if(count===5){birthday();setTimeout(()=>finish(true),1500);setTimeout(()=>solo(false),13400)}
 }
 function choose(i){let j=(i+length)%length;open(j);record(prev=>prev.includes(j)?prev:[...prev,j])}
 useEffect(()=>{function key(e){if(view===null)return;if(e.key==='Escape')open(null);if(e.key==='ArrowRight')choose(view+1);if(e.key==='ArrowLeft')choose(view-1)}window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[view])
 function key(n,i,dark){return <button key={n} aria-label={dark?'升'+letters[i]:letters[i]} className={(dark?'black ':'white ')+(melody[count]===n?'target':'')} style={dark?{left:(i+1)*100/7+'%'}:{}} onPointerDown={e=>{if(e.button===0&&e.isPrimary)press(n)}} onClick={e=>{if(!e.detail)press(n)}}>{!dark&&<>{melody[count]===n&&<b key={count}>✦</b>}{letters[i]}</>}</button>}
 return <section className={'finale '+(done?'unlocked':count===6?'success':'')}>
 {done?<div className="greeting"><h2>生日快乐。</h2><p>{c.story}</p></div>:<div className="intro"><h2>最后，还有一份礼物。</h2><p>亲自弹奏一段生日歌，<br/>打开最后的惊喜吧。</p></div>}
 <Space active={done} view={view} open={choose} Picture={Picture}/>
 {!done?<div className="music"><div className="progress">{melody.map((_,i)=><i className={i<count?'hit':''} key={i}>✦</i>)}</div>
 <div className="keyboard">{notes.map((n,i)=>key(n,i,false))}{black.map(n=>key(n,notes.indexOf(n-1),true))}</div>
 <p aria-live="polite">{count===6?'听，这是送给你的生日歌。':wrong?'没关系，再试试亮起的琴键吧。':'轻点亮起的琴键　'+count+' / 6'}</p></div>:
 <div className="outro"><p>左右拖动爱心，点击照片看看我们的回忆。</p>
 <button className="action" onClick={()=>choose(0)}>看照片</button>
 <h3>{c.ending}</h3>{seen.length===length&&<button className="again" onClick={next}>再拆一次礼物</button>}</div>}
 {view!==null&&<div className="scrim viewer" role="dialog" aria-label="回忆相册"><button className="close" aria-label="关闭照片" onClick={()=>open(null)}>×</button>
 <figure key={view} onPointerDown={e=>{swipe.current=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)}} onPointerUp={e=>{const dx=e.clientX-swipe.current;if(Math.abs(dx)>40)choose(view+(dx<0?1:-1))}}><Picture src={path(c.gallery[view])} alt={'回忆 '+(view+1)}/><figcaption>{c.captions[view]||c.name}</figcaption></figure>
 <nav><button onClick={()=>choose(view-1)}>上一张</button><small>{view+1} / {length}</small><button onClick={()=>choose(view+1)}>下一张</button></nav></div>}
 </section>
}
