import {useState,useEffect,useMemo} from 'react';
import {Form} from './Derive';
const PS=[['aⁿbⁿ','S -> aSb | ε'],['( )','S -> (S)S | ε'],['palindrome','S -> aSa | bSb | a | b | ε'],['expr','E -> E+T | T\nT -> T*F | F\nF -> (E) | n']];
// Huruf kapital tunggal = variabel; lainnya = terminal; ε / kosong = string kosong
export const parse=txt=>{
  const r={};
  txt.split('\n').forEach(x=>{
    const [a,b]=x.split(/->|→/);
    if(b===undefined)return;
    const k=a.trim();
    if(!/^[A-Z]$/.test(k))return;
    r[k]=[...(r[k]||[]),...b.split('|').map(s=>s.replace(/\s+/g,'').replace(/ε/g,''))];
  });
  return r;
};
export default function Playground({l,pre}){
  const [txt,setTxt]=useState(PS[0][1]),[hist,setHist]=useState(['S']),[w,setW]=useState('aabb'),[res,setRes]=useState(null),[gen,setGen]=useState([]);
  const rules=useMemo(()=>parse(txt),[txt]);
  const start=Object.keys(rules)[0]||'S';
  useEffect(()=>{if(pre)setTxt(pre.txt)},[pre]);
  useEffect(()=>{setHist([start]);setRes(null);setGen([])},[txt]);
  const cur=hist[hist.length-1],i=cur.search(/[A-Z]/),opts=i>=0?(rules[cur[i]]||[]):[];
  const ap=o=>hist.length<40&&setHist([...hist,cur.slice(0,i)+o+cur.slice(i+1)]);
  const shortest=o=>o.reduce((a,b)=>a.length<=b.length?a:b);
  const rnd=()=>opts.length&&ap(cur.length>14?shortest(opts):opts[Math.random()*opts.length|0]);
  const gen10=()=>{
    const out=new Set();
    for(let t=0;t<500&&out.size<10;t++){
      let f=start;
      for(let s=0;s<30;s++){
        const k=f.search(/[A-Z]/);if(k<0)break;
        const o=rules[f[k]]||[];if(!o.length){f=null;break}
        const p=f.length>10?shortest(o):o[Math.random()*o.length|0];
        f=f.slice(0,k)+p+f.slice(k+1);
      }
      if(f!==null&&!/[A-Z]/.test(f)&&f.length<=12)out.add(f);
    }
    setGen([...out].sort((a,b)=>a.length-b.length||a.localeCompare(b)));
  };
  const check=()=>{
    const q=[[start,[start]]],seen=new Set([start]);let n=0;
    while(q.length&&n++<30000){
      const [f,p]=q.shift(),k=f.search(/[A-Z]/);
      if(k<0){if(f===w){setRes(p);return}continue}
      if(!w.startsWith(f.slice(0,k)))continue;
      for(const o of rules[f[k]]||[]){
        const g=f.slice(0,k)+o+f.slice(k+1);
        if(g.length>w.length+6||g.replace(/[A-Z]/g,'').length>w.length||seen.has(g))continue;
        seen.add(g);q.push([g,[...p,g]]);
      }
    }
    setRes([]);
  };
  const t=a=>a[l];
  return(<div className="grid pg">
    <div className="card yl">
      <h3>{t(['1. Tulis aturan grammar','1. Write your grammar'])}</h3>
      <p className="sm">{t(['Satu aturan per baris: A -> x | y. Huruf KAPITAL = variabel, lainnya terminal, ε = kosong. Baris pertama = simbol awal.','One rule per line: A -> x | y. CAPITAL letters = variables, others are terminals, ε = empty. First line = start symbol.'])}</p>
      <textarea className="inp" rows={5} value={txt} onChange={e=>setTxt(e.target.value)} spellCheck={false}/>
      <div className="row">{PS.map(p=><button key={p[0]} className="chip" onClick={()=>setTxt(p[1])}>{p[0]}</button>)}</div>
      <h3>{t(['3. Cek string','3. Check a string'])}</h3>
      <input className="inp" value={w} onChange={e=>{setW(e.target.value);setRes(null)}}/>
      <div className="row"><button className="btn b2" onClick={check}>{t(['Bisa diturunkan?','Derivable?'])}</button></div>
      {res&&(res.length?<div className="forms">{res.map((f,k)=><div key={k} className="form">{k?'⇒':'•'} <Form f={f}/></div>)}<p className="note okk">✓ {t(['Ya! Derivasinya di atas.','Yes! Derivation above.'])}</p></div>
        :<p className="note bd">✗ {t(['String tidak ada di bahasa grammar ini (atau terlalu rumit untuk dicari).','Not in this grammar’s language (or too complex to search).'])}</p>)}
    </div>
    <div className="card sk">
      <h3>{t(['2. Turunkan langkah demi langkah','2. Derive step by step'])}</h3>
      <div className="forms">{hist.map((f,k)=><div key={k} className={'form'+(k===hist.length-1?' cur':'')}>{k?'⇒':'•'} <Form f={f}/></div>)}</div>
      {i<0?<p className="note okk">✓ {t(['Selesai: hanya terminal tersisa!','Done: only terminals remain!'])}</p>
        :<><p className="sm">{t(['Pilih aturan untuk variabel paling kiri','Pick a rule for the leftmost variable'])}: <b className="nt">{cur[i]}</b></p>
        <div className="row">{opts.length?opts.map((o,k)=><button key={k} className="btn" onClick={()=>ap(o)}>{cur[i]} → {o||'ε'}</button>):<span className="note bd">{t(['Tidak ada aturan untuk variabel ini.','No rule for this variable.'])}</span>}</div></>}
      <div className="row"><button className="btn b2" onClick={rnd} disabled={i<0}>🎲 {t(['Langkah acak','Random step'])}</button>
        <button className="btn b3" onClick={()=>setHist([start])}>{t(['Ulang','Reset'])}</button>
        <button className="btn" onClick={gen10}>✨ {t(['Hasilkan string','Generate strings'])}</button></div>
      {gen.length>0&&<div className="row">{gen.map(g=><span key={g} className="chip on"><Form f={g}/></span>)}</div>}
    </div>
  </div>);
}
