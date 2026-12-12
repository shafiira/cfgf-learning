import {useState} from 'react';
import {QZ} from '../data';
export default function Quiz({l}){
  const [i,setI]=useState(0),[sel,setSel]=useState(null),[sc,setSc]=useState(0),[end,setEnd]=useState(false);
  const q=QZ[i],P=x=>Array.isArray(x)?x[l]:x,t=a=>a[l];
  const pick=k=>{if(sel!==null)return;setSel(k);if(k===q.a)setSc(sc+1)};
  const next=()=>{if(i+1<QZ.length){setI(i+1);setSel(null)}else setEnd(true)};
  const redo=()=>{setI(0);setSel(null);setSc(0);setEnd(false)};
  if(end)return(<div className="card lm center"><div className="big">{sc===QZ.length?'🏆':sc>=3?'🎀':'🌱'}</div>
    <h3 className="px">{sc} / {QZ.length}</h3>
    <p>{sc>=4?t(['Keren! Kamu sudah paham dasar CFG.','Awesome! You’ve got the CFG basics.']):sc>=3?t(['Bagus! Ulangi materi untuk menyempurnakan.','Nice! Review the lessons to polish up.']):t(['Yuk baca ulang materinya, lalu coba lagi!','Re-read the lessons and try again!'])}</p>
    <button className="btn" onClick={redo}>↻ {t(['Coba lagi','Try again'])}</button></div>);
  return(<div className="card lm">
    <div className="px sm">{i+1}/{QZ.length} · {t(['Skor','Score'])}: {sc}</div>
    <div className="prog"><i style={{width:(i/QZ.length*100)+'%'}}/></div>
    <h3>{P(q.q)}</h3>
    {q.o.map((o,k)=><button key={k} className={'opt'+(sel!==null?(k===q.a?' ok':k===sel?' bad':''):'')} onClick={()=>pick(k)}>{String.fromCharCode(65+k)}. {P(o)}</button>)}
    {sel!==null&&<div className="exp"><b>{sel===q.a?t(['Benar! 🎉','Correct! 🎉']):t(['Belum tepat 💭','Not quite 💭'])}</b> {P(q.e)}</div>}
    {sel!==null&&<div className="row"><button className="btn" onClick={next}>{i+1<QZ.length?t(['Soal berikutnya ▶','Next question ▶']):t(['Lihat skor ★','See score ★'])}</button></div>}
  </div>);
}
