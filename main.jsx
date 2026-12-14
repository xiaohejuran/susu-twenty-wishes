import React,{useState as state,useEffect as effect,useRef as ref} from 'react'
import {createRoot} from 'react-dom/client'
import {unlock,mute,solo} from './sound'
import Finale from './Finale'
import './style.css'
const c=window.gift
const art=n=>'./art/'+n+'.webp'
document.title=c.name+'的'+c.age+'岁生日礼物'
function Picture({src,...rest}){
 const [failed,fail]=state(false)
 return failed||!src?<span className="placeholder">✧ 等一张照片 ✧</span>:<img src={src} draggable="false" {...rest} onError={()=>fail(true)}/>
}
function Bow(){return <svg className="bow" viewBox="0 0 200 167" aria-hidden="true">
 <defs>{[['rose',['#893744','#d78390','#f8bcc1','#ce697b','#973e51']],['satin',['#833544','#ba576c','#ffd0cf','#e58a94','#9a394e']],['knot',['#763042','#f2acb4','#bc5369','#8c3d49']]].map(([id,list],i)=><linearGradient key={id} id={id} x2={i===1?'.25':'1'} y2={i===1?'1':'.12'}>{list.map((v,j)=><stop key={v} offset={j/(list.length-1)} stopColor={v}/>)}</linearGradient>)}</defs>
 <g stroke="#8a354466" strokeWidth=".7">
 <path fill="url(#rose)" d="M100 66C65 74 62 132 18 124L27 135 20 148C75 149 64 98 103 78Z"/>
 <path fill="url(#rose)" d="M101 66C152 73 127 124 173 136L158 141 157 154C114 128 134 96 97 79Z"/>
 {['','translate(203 -7) scale(-1.01 1.1)'].map(t=><g key={t} transform={t}>
 <path fill="#963e51" d="M99 76C46 92 1 65 9 32Q40 26 99 65L94 69Q23 45 24 53Q51 72 99 68Z"/>
 <path fill="url(#satin)" fillRule="evenodd" d="M102 73C73 8 26 -8 11 28C-7 71 58 85 102 73ZM89 66C53 72 11 52 24 34C38 16 68 40 89 66Z"/>
 <path d="M95 66Q41 -6 16 29M14 53Q31 78 91 72" stroke="#ffd6cf" opacity=".72" fill="none" strokeWidth="1.4"/>
 </g>)}
 <rect x="89" y="57" width="24" height="27" rx="8" transform="rotate(-9 101 70)" fill="url(#knot)"/></g></svg>}
function Cover({next}){
 const [open,set]=state(false)
 function unwrap(){if(open)return;set(true);setTimeout(next,1510);unlock()}
 return <section className={'cover '+(open?'open':'')}>
 <div className="overline">A SMALL GIFT · JUST FOR YOU</div>
 <button className="parcel" aria-label="拆开生日礼物" disabled={open} onClick={unwrap}>
 <div className="letter"><div className="postal"><span>BIRTHDAY POST</span><span>HBD / 特别投递</span></div>
 <strong>A GIFT FOR YOU</strong><div className="recipient">{c.name}</div><div className="subtitle">{c.subtitle}</div>
 <div className="address"><div className="stamp"><small>HAPPY</small>♕<small>BIRTHDAY</small></div><div><small>FROM</small>{c.from}</div></div>
 <div className="postscript">{c.message}<i>♡</i></div></div>
 <i className="ribbon vertical"/><i className="ribbon horizontal"/><Bow/>
 </button>
 <button className="prompt" disabled={open} onClick={unwrap}>✧　点一下，拆开礼物　✧</button></section>
}
function Flags(){return <svg className="flags" viewBox="0 0 315 115"><path d="M1 1Q123 137 315 38" stroke="#896346" fill="none"/>
{Array.from({length:11},(_,i)=>{let t=(i+.65)/11,x=1+244*t+70*t*t,y=1+272*t-235*t*t;return <path key={i} transform={'translate('+x+' '+y+') rotate('+Math.atan2(272-470*t,244+140*t)*57.3+')'} d="M-11 0L0 24 11 0Z" fill={['#b56851','#cfa95c','#456479','#9e5152','#ddbe73','#567576'][i%6]}/>})}</svg>}
function Wish({next}){
 const [lit,change]=state(true)
 function blow(){if(lit){change(false);setTimeout(next,3150)}}
 return <section className={'wish '+(lit?'':'blown')}><h1>HAPPY <em>BIRTHDAY</em></h1>
 <div className="wishLine"><button className="cake" aria-label="吹灭蜡烛" onClick={blow}>
 <b>{c.age}</b><Picture src={c.portrait} className="face" alt={c.name}/><img className="partyHat" src={art('hat')}/>
 <img className="cream" src={art('cake')}/>{[0,1,2].map(i=><i className={'candle c'+i} key={i}><span/></i>)}</button>
 <div className="wishText" aria-live="polite">{lit?<>闭上眼睛，<br/>许个愿吧。</>:<div className="blessing">{c.wish}</div>}</div></div>
 <button onClick={blow} className="note">{lit?'轻点一下，许愿成真 ✦':'愿望已寄出 ♡'}</button>
 {!lit&&<div className="confetti">{Array.from({length:52},(_,i)=><i key={i} style={{left:(i*37%100)+'%',animationDelay:i%8*.09+'s',color:['#ad5766','#477675','#e4ab48','#ae8dbe'][i%4]}}>{i%3?'▰':'✦'}</i>)}</div>}
 </section>
}
const icons=['hat','bow','glasses','crown','star','flower'],names=['生日帽','蝴蝶结','墨镜','皇冠','星星','小花']
function Icon({n}){return n<4?<img draggable="false" src={art(icons[n])} alt={names[n]}/>:<span className={icons[n]}>{n===4?'★':'✿'}</span>}
function Camera({next}){
 const [phase,set]=state(0),[items,put]=state([]),[sel,pick]=state(null),drag=ref(),well=ref()
 function shoot(){if(!phase){set(1);setTimeout(()=>set(2),3150)}else if(phase===2)next()}
 function adjust(id,fn){put(old=>old.map(a=>a.id===id?{...a,...fn(a)}:a))}
 function add(n){const id=Date.now();put(old=>[...old,{n,id,x:[49,76,48,48,15,80][n],y:[14,19,41,12,70,79][n],s:1,r:0}]);pick(id)}
 const bound=x=>Math.min(.93,Math.max(.07,x))
 return <section className={'camera phase'+phase}>
 <div className="camText"><small>TODAY'S LITTLE STAR</small><h2>今天的寿星，<br/>先拍张照片吧。</h2>
 <p aria-live="polite">{['轻点相机，留住这一刻。','咔嚓！等照片慢慢显影……','再点一次相机，去看回忆。'][phase]}</p></div>
 <div className="studio">
 <button className="device" aria-label={phase===2?'进入回忆胶卷':'拍一张照片'} onClick={shoot}><img draggable="false" src={art('camera')}/><i/></button>
 {phase>0&&<figure className="print"><div ref={well} className="well" onPointerDown={e=>{if(!e.target.closest('button'))pick(null)}}>
 <Picture src={c.instant} alt={c.name+'的生日拍立得'}/>
 {items.map(a=><button className={'sticker '+(sel===a.id?'chosen':'')} key={a.id} style={{left:a.x+'%',top:a.y+'%',transform:'translate(-50%,-50%) rotate('+a.r+'deg) scale('+a.s+')'}} aria-label={names[a.n]}
 onPointerDown={e=>{pick(a.id);e.currentTarget.setPointerCapture(e.pointerId);drag.current={x:e.clientX,y:e.clientY,a}}}
 onPointerMove={e=>{const d=drag.current;if(!d||d.a.id!==a.id)return;const box=well.current.getBoundingClientRect();adjust(a.id,()=>({x:100*bound(d.a.x/100+(e.clientX-d.x)/box.width),y:100*bound(d.a.y/100+(e.clientY-d.y)/box.height)}))}}
 onLostPointerCapture={()=>drag.current=null}><Icon n={a.n}/></button>)}
 </div><figcaption>最特别的你 ✦</figcaption></figure>}
 </div>
 {phase===2&&<div className="tray"><div><span>{sel?'拖动贴纸调整位置':'给寿星贴点可爱'}</span>{sel&&<div className="tools">{['−','＋','↻','×'].map((v,i)=><button key={i} aria-label={['缩小','放大','旋转','删除'][i]} onClick={()=>{if(i===3){put(items.filter(a=>a.id!==sel));pick(null)}else adjust(sel,a=>i===2?{r:a.r+15}:{s:Math.max(.5,Math.min(2.5,a.s+(i?.18:-.18)))})}}>{v}</button>)}</div>}</div>
 <div>{icons.map((k,i)=><button key={k} aria-label={names[i]} onClick={()=>add(i)}><Icon n={i}/></button>)}</div></div>}
 </section>
}
function Film({next}){
 const [i,select]=state(0),start=ref(),m=c.memories[i],l=c.memories.length
 function step(dx){select(v=>(v+dx+l)%l)}
 return <section className="film"><h2><img src={art('bow')}/>这些回忆，我都有好好珍藏</h2><p>往左推回看，往右拉继续。</p>
 <div className="roll" onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);start.current=e.clientX}} onPointerUp={e=>{let d=e.clientX-start.current;if(Math.abs(d)>32)step(Math.sign(d))}}>
 <img draggable="false" src={art('film')}/><div className="negative"><Picture key={i} src={m.src} alt={m.text}/></div></div>
 <div className="switch"><button onClick={()=>step(-1)}>上一格</button><small>0{i+1} / 0{l}</small><button className="note" onClick={()=>step(1)}>下一格 →</button></div>
 <div key={i} className="caption"><time>{m.date}</time><p>{m.text}</p></div>
 <button className="action" onClick={next}>去抽生日签 →</button></section>
}
function Fortune({next}){
 const [list,save]=state(()=>{try{return JSON.parse(localStorage.getItem('susu20-lots'))||[]}catch{return []}}),[busy,wait]=state(false),[past,toggle]=state(false)
 function draw(){if(busy)return;wait(true);const pool=c.wishes.filter(w=>w!==list[0]),all=pool.length?pool:c.wishes
 const result=[all[Math.floor(Math.random()*all.length)],...list]
 setTimeout(()=>{save(result);wait(false);try{localStorage.setItem('susu20-lots',JSON.stringify(result))}catch{}},1800)}
 return <section className="fortune"><h2>生日签</h2><p>点一下签筒，抽支生日签。</p>
 <button aria-label="抽生日签" onClick={draw} className={'tube '+(busy?'shake':'')}><div className="wood">{['拾贰','初七','贰壹','拾玖','叁拾','初三'].map((s,i)=><span key={s} style={{'--r':(i-2.5)*7+'deg',left:18+i*11+'%',top:[9,5,11,2,6,10][i]+'%'}}>{s}</span>)}<img src={art('tube')}/></div><i>✦</i><i>✧</i></button>
 <div className="result" aria-live="polite">{!busy&&list.length>0&&<><div className="lot"><small>✦　今日上签　✦</small>{list[0]}</div><div className="options"><button onClick={draw}>再抽一支</button><button onClick={()=>toggle(true)}>已珍藏 · {list.length}</button><button className="action" onClick={next}>去点亮蛋糕 →</button></div></>}</div>
 {past&&<div className="scrim" onClick={()=>toggle(false)}><div className="history" onClick={e=>e.stopPropagation()}><button onClick={()=>toggle(false)} aria-label="关闭">×</button><h3>珍藏的生日签</h3>{list.map((w,i)=><p key={i}>{w}</p>)}</div></div>}
 </section>
}
const pages=[Cover,Wish,Camera,Film,Fortune,Finale]
function App(){
 const [page,go]=state(0),[on,sound]=state(true)
 const Scene=pages[page]
 function next(){if(page===4)solo(true);go((page+1)%6)}
 return <main className={'page page'+page+(page>0&&page<5?' light':' dark')} onPointerDown={()=>{if(page&&on)unlock()}}>
 <header><span>✳　生日贺卡</span><button aria-label={on?'关闭音乐':'开启音乐'} aria-pressed={on} onClick={()=>{mute(on);sound(!on)}}>♫　{on?'音乐开':'音乐关'}</button><small>0{page+1} / 06</small></header>
 {page>0&&page<5&&<Flags/>}
 <Scene next={next} Picture={Picture}/>
 {page!==0&&<footer>{pages.map((_,i)=><i key={i} className={i===page?'current':''}/>)}</footer>}
 </main>
}
createRoot(document.getElementById('root')).render(<App/>)
