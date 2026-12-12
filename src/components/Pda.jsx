import {useState,useEffect} from 'react';
const NT={
start:['Mulai di q0; stack hanya berisi penanda dasar Z.','Start in q0; the stack holds only the bottom marker Z.'],
push:['Baca a → PUSH A ke stack (mencatat “utang” satu b).','Read a → PUSH A (remember a “debt” of one b).'],
pop:['Baca b → POP A dari stack (satu a terbayar), pindah ke q1.','Read b → POP A (one a is paid off), move to q1.'],
acc:['Input habis & stack tinggal Z → DITERIMA ✓','Input finished & only Z is left → ACCEPTED ✓'],
rej:['Tidak ada transisi yang cocok → DITOLAK ✗','No matching transition → REJECTED ✗']};
// PDA untuk L = { aⁿbⁿ | n ≥ 0 }
const run=w=>{
  let s='q0',p=0;const st=['Z'];const T=[{s,p,st:[...st],n:'start'}];
  for(;;){
    const c=w[p],top=st[st.length-1];let n;
    if(s==='q0'&&c==='a'){st.push('A');p++;n='push'}
    else if(c==='b'&&top==='A'){st.pop();p++;s='q1';n='pop'}
    else{n=(p===w.length&&top==='Z')?'acc':'rej';if(n==='acc')s='q2';T.push({s,p,st:[...st],n});return T}
    T.push({s,p,st:[...st],n});
  }
};
export default function Pda({l}){
  const [w,setW]=useState('aaabbb'),[i,setI]=useState(0),[pl,setPl]=useState(false);
  const T=run(w),c=T[Math.min(i,T.length-1)];
  useEffect(()=>{setI(0);setPl(false)},[w]);
  useEffect(()=>{
    if(!pl)return;
    if(i>=T.length-1){setPl(false);return}
    const id=setTimeout(()=>setI(i+1),1000);
    return()=>clearTimeout(id);
  },[pl,i,w]);
  const b=l?['◀ Back','Next ▶','Auto ▶▶','Reset','Input string (a/b only)']:['◀ Mundur','Lanjut ▶','Otomatis ▶▶','Ulang','String input (hanya a/b)'];
  return(<div>
    <label className="px sm">{b[4]}</label>
    <input className="inp" value={w} onChange={e=>setW(e.target.value.replace(/[^ab]/g,'').slice(0,12))}/>
    <div className="row">{['aaabbb','aabbb','ba','aabb',''].map(x=><button key={x} className="chip" onClick={()=>setW(x)}>{x||'ε'}</button>)}</div>
    <div className="tape">{w===''?<span className="eps">ε (∅)</span>:[...w].map((ch,k)=><div key={k} className={'cell'+(k<c.p?' done':k===c.p?' cur':'')}>{ch}</div>)}</div>
    <div className="pdarow">
      <div><div className="row">{['q0','q1','q2'].map(q=><span key={q} className={'badge'+(c.s===q?' on':'')}>{q}{q==='q2'?' ✓':''}</span>)}</div>
        <p className={'note '+(c.n==='acc'?'okk':c.n==='rej'?'bd':'')}>{NT[c.n][l]}</p>
        <pre className="tbl">{'q0, a, any → push A\nq0|q1, b, A → pop\n(end), top = Z → q2 ✓'}</pre></div>
      <div><div className="px sm">STACK</div>
        <div className="stack">{[...c.st].reverse().map((x,k)=><div key={c.st.length-k+x} className={'blk '+x}>{x}</div>)}</div></div>
    </div>
    <div className="row"><button className="btn b3" disabled={i<=0} onClick={()=>setI(i-1)}>{b[0]}</button>
      <button className="btn" disabled={i>=T.length-1} onClick={()=>setI(i+1)}>{b[1]}</button>
      <button className="btn b2" onClick={()=>{setI(0);setPl(true)}}>{b[2]}</button>
      <button className="btn b3" onClick={()=>{setPl(false);setI(0)}}>{b[3]}</button></div>
  </div>);
}
