import {useState,useEffect} from 'react';
export const Form=({f})=>f===''?<span className="eps">ε</span>:<>{[...f].map((c,k)=><span key={k} className={/[A-Z]/.test(c)?'nt':'tm'}>{c}</span>)}</>;
// steps: [[sentential form, rule used], ...]
export default function Derive({steps,l,auto=false}){
  const [i,setI]=useState(0),[run,setRun]=useState(auto);
  useEffect(()=>{setI(0)},[steps]);
  useEffect(()=>{
    if(!run)return;
    if(i>=steps.length-1){setRun(false);return}
    const id=setTimeout(()=>setI(i+1),1100);
    return()=>clearTimeout(id);
  },[run,i,steps]);
  const b=l?['Next ▶','Auto ▶▶','Reset']:['Lanjut ▶','Otomatis ▶▶','Ulang'];
  return(<div>
    <div className="forms">{steps.slice(0,i+1).map((s,k)=>(
      <div key={k} className={'form'+(k===i?' cur':'')}><b>{k?'⇒':'•'}</b> <Form f={s[0]}/> <small>{s[1]}</small></div>))}</div>
    <div className="row"><button className="btn" disabled={i>=steps.length-1} onClick={()=>setI(i+1)}>{b[0]}</button>
    <button className="btn b2" onClick={()=>{setI(0);setRun(true)}}>{b[1]}</button>
    <button className="btn b3" onClick={()=>{setRun(false);setI(0)}}>{b[2]}</button></div>
  </div>);
}
