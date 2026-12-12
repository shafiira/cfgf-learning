import {useState,useEffect} from 'react';
import {SC} from '../data';
const D=60,TOT=SC.length*D; // 5 scene x 60 detik = 5 menit
const f=x=>Math.floor(x/60)+':'+String(Math.floor(x%60)).padStart(2,'0');
export default function Video({l}){
  const [tm,setTm]=useState(0),[pl,setPl]=useState(false),[sp,setSp]=useState(1);
  useEffect(()=>{
    if(!pl)return;
    const id=setInterval(()=>setTm(x=>{const n=x+.25*sp;if(n>=TOT){setPl(false);return TOT}return n}),250);
    return()=>clearInterval(id);
  },[pl,sp]);
  const si=Math.min(SC.length-1,Math.floor(tm/D)),w=tm-si*D,s=SC[si];
  const sents=s.cap[l].split('|'),k=Math.min(sents.length-1,Math.floor(w/D*sents.length));
  const v=Math.min(s.vis.length,Math.floor(w/D*s.vis.length)+1);
  const toggle=()=>{if(tm>=TOT)setTm(0);setPl(!pl)};
  return(<div className="card sk tv">
    <div className="vs"><div className="px sm vt">▶ {si+1}/{SC.length} · {s.t[l]}</div>
      <div className="vic" key={si}>{s.ic}</div>
      <div className="row c">{s.vis.slice(0,v).map((x,j)=><span key={si+x+j} className={'chip on pop'}>{x}</span>)}</div>
      <div className="sub" key={si+'-'+k}>{sents[k]}</div></div>
    <input type="range" className="rng" min={0} max={TOT} step={1} value={Math.floor(tm)} onChange={e=>setTm(+e.target.value)}/>
    <div className="row"><button className="btn" onClick={toggle}>{pl?'⏸':'▶'} {pl?(l?'Pause':'Jeda'):(l?'Play':'Putar')}</button>
      <button className="btn b3" onClick={()=>{setTm(0);setPl(false)}}>⏮</button>
      {[1,2,4].map(x=><button key={x} className={'chip'+(sp===x?' on':'')} onClick={()=>setSp(x)}>{x}x</button>)}
      <span className="px sm">{f(tm)} / {f(TOT)}</span></div>
    <div className="row">{SC.map((x,j)=><button key={j} className={'chip'+(j===si?' on':'')} onClick={()=>setTm(j*D)}>{x.ic} {x.t[l]}</button>)}</div>
  </div>);
}
