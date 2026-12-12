import {useState} from 'react';
import {NAV,CH,COMP,WHY,EX} from './data';
import Derive,{Form} from './components/Derive';
import Pda from './components/Pda';
import Playground from './components/Playground';
import Quiz from './components/Quiz';
import Video from './components/Video';

const Win=({t,c='pink',children})=>(<div className={'win '+c}><div className="tb"><span>{t}</span><i>_ □ ✕</i></div><div className="wb">{children}</div></div>);
const Ring=({i,sel,set})=>i>3?null:(<div className={'ring r'+i+(sel===i?' on':'')} onClick={e=>{e.stopPropagation();set(i)}}><span>{CH[i][0]} · {CH[i][1]}</span><Ring i={i+1} sel={sel} set={set}/></div>);

function Compare({l}){
  const [w,setW]=useState('aab');
  const re=/^a*b*$/.test(w),m=w.match(/^(a*)(b*)$/),cf=!!m&&m[1].length===m[2].length;
  const t=a=>a[l];
  return(<div>
    <p>{t(['Coba ketik string a dan b. Regex a*b* hanya mengecek urutan; CFG S → aSb | ε mengecek jumlahnya sama.','Type a string of a’s and b’s. The regex a*b* only checks order; the CFG S → aSb | ε checks the counts match.'])}</p>
    <input className="inp" value={w} onChange={e=>setW(e.target.value.replace(/[^ab]/g,''))}/>
    <div className="row">{['aabb','aab','abab','aaabbb'].map(x=><button key={x} className="chip" onClick={()=>setW(x)}>{x}</button>)}</div>
    <div className="row"><span className={'badge '+(re?'on':'')}>Regex a*b*: {re?'✓':'✗'}</span><span className={'badge '+(cf?'on':'')}>CFG aⁿbⁿ: {cf?'✓':'✗'}</span></div>
    {re&&!cf&&<p className="note bd">{t(['Regex menerima string yang tidak seimbang: ia tidak bisa menghitung!','The regex accepts an unbalanced string: it cannot count!'])}</p>}
  </div>);
}

export default function App(){
  const [l,setL]=useState(0),[sel,setSel]=useState(2),[pre,setPre]=useState(null),[ex,setEx]=useState(0),[co,setCo]=useState(0);
  const t=a=>a[l];
  const tryIt=r=>{setPre({txt:r,k:Date.now()});document.getElementById('play').scrollIntoView({behavior:'smooth'})};
  const E=EX[ex],ch=CH[sel];
  const ID=<><b>Afifah Shafira Putri Meima</b><br/>NIM: D121251063<br/>{t(['Kelas','Class'])}: Teknik Informatika C</>;
  return(<>
    <nav className="nav"><a className="logo px" href="#home">CFG✦Learning</a>
      {NAV.map(n=><a key={n[0]} className="nl" href={'#'+n[0]}>{t(n[1])}</a>)}
      <span className="lang"><button className={l===0?'on':''} onClick={()=>setL(0)}>ID</button><button className={l===1?'on':''} onClick={()=>setL(1)}>EN</button></span></nav>
    <div className="mq"><span>✦ Context-Free Grammar ✦ Pushdown Automata ✦ Formal Language & Automata ✦ derive · push · pop · accept ✦ ♡ ✦ Y2K study mode on ✦</span></div>
    <main>
      <section id="home" className="hero">
        <div>
          <div className="px sm">✦ FORMAL LANGUAGE & AUTOMATA ✦</div>
          <h1>CFG ✦<br/>Learning</h1>
          <p className="lead">{t(['Belajar Context-Free Grammar dengan gaya Y2K: simpel, interaktif, dan tetap akurat.','Learn Context-Free Grammar the Y2K way: simple, interactive and academically accurate.'])}</p>
          <div className="row"><a className="btn" href="#what">{t(['Mulai belajar ✦','Start learning ✦'])}</a><a className="btn b2" href="#video">▶ {t(['Tonton video','Watch video'])}</a></div>
          <div className="card yl idc"><span className="tape"/>{ID}</div>
        </div>
        <div className="pcwrap"><div className="pc">
          <span className="stk" style={{top:-14,left:-14,background:'var(--yl)','--r':'-8deg'}}>NEW ✦</span>
          <span className="stk" style={{bottom:30,right:-16,background:'var(--lm)','--r':'7deg'}}>S → aSb</span>
          <span className="stk" style={{top:40,right:-18,background:'var(--sk)','--r':'10deg'}}>Y2K ♡</span>
          <div className="mon"><div className="crt"><div>S → aSb | ε</div><div className="dim">⇒ aaabbb</div><div className="curs">▌</div></div></div>
          <div className="pcb"/><div className="kb"/></div></div>
      </section>

      <section id="what"><h2>01 · {t(['Apa itu CFG?','What is a CFG?'])}</h2>
        <div className="grid">
          <Win t="definition.exe" c="pink">
            <p>{t(['Context-Free Grammar (CFG) adalah tata bahasa formal dengan aturan berbentuk A → γ: sisi kiri tepat satu variabel, sisi kanan berupa string (boleh kosong) dari variabel dan terminal. Himpunan string yang dihasilkannya disebut Context-Free Language (CFL).','A Context-Free Grammar (CFG) is a formal grammar whose rules have the form A → γ: the left side is exactly one variable and the right side is a (possibly empty) string of variables and terminals. The set of strings it generates is a Context-Free Language (CFL).'])}</p>
            <ul><li>{t(['Satu variabel di sisi kiri','One variable on the left side'])}</li><li>{t(['“Context-free”: A diganti di mana pun ia muncul, apa pun huruf di sekitarnya','“Context-free”: A is replaced wherever it appears, whatever letters surround it'])}</li><li>{t(['Mampu menghasilkan struktur bersarang seperti aⁿbⁿ dan kurung seimbang','Can generate nested structure such as aⁿbⁿ and balanced parentheses'])}</li></ul>
          </Win>
          <Win t="chomsky.exe" c="sk">
            <p className="sm">{t(['Klik tiap lingkaran untuk melihat tingkatannya:','Click each ring to explore the levels:'])}</p>
            <Ring i={0} sel={sel} set={setSel}/>
            <div className="exp"><b>{ch[0]} · {ch[1]}</b><br/>{t(['Aturan','Rule'])}: <code>{ch[3]}</code> · {t(['Mesin','Machine'])}: {ch[2]}<br/>{t(ch[4])}</div>
          </Win>
        </div>
      </section>

      <section id="why"><h2>02 · Why CFG?</h2>
        <div className="grid">{WHY.map((x,k)=><div key={k} className={'card '+['pink','yl','lm','sk'][k]}><div className="big">{x[0]}</div><h3>{t(x[1])}</h3><p>{t(x[2])}</p></div>)}</div>
        <Win t="regex-vs-cfg.exe" c="lm"><Compare l={l}/></Win>
      </section>

      <section id="how"><h2>03 · How CFG Works</h2>
        <p className="lead">G = (V, Σ, P, S)</p>
        <div className="grid">{COMP.map((c,k)=><button key={k} className={'card cb '+c[3]+(co===k?' sel':'')} onClick={()=>setCo(k)}><div className="big px">{c[0]}</div><h3>{t(c[1])}</h3><p>{t(c[2])}</p></button>)}</div>
        <Win t="derive.exe" c="pink">
          <p>{t(['Contoh: V = {S}, Σ = {a, b}, P = {S → aSb | ε}, simbol awal S. Derivasi = mengganti variabel paling kiri dengan sisi kanan sebuah aturan, berulang sampai hanya terminal yang tersisa. Bahasanya: L(G) = { w ∈ Σ* | S ⇒* w }.','Example: V = {S}, Σ = {a, b}, P = {S → aSb | ε}, start symbol S. A derivation replaces the leftmost variable with the right side of a rule, repeatedly, until only terminals remain. The language: L(G) = { w ∈ Σ* | S ⇒* w }.']) }</p>
          <Derive l={l} auto steps={[['S','start'],['aSb','S → aSb'],['aaSbb','S → aSb'],['aaaSbbb','S → aSb'],['aaabbb','S → ε']]}/>
        </Win>
      </section>

      <section id="pda"><h2>04 · {t(['Mesin Logika: PDA','Logic Machine: PDA'])}</h2>
        <div className="grid">
          <div className="card yl"><h3>{t(['Apa itu PDA?','What is a PDA?'])}</h3>
            <p>{t(['Pushdown Automaton = automata hingga + STACK (tumpukan) sebagai memori. Ia membaca input satu per satu dan boleh push/pop simbol di stack. Karena stack bisa “mengingat” jumlah, PDA mampu mengenali aⁿbⁿ yang tak bisa dikenali DFA.','Pushdown Automaton = a finite automaton + a STACK as memory. It reads input one symbol at a time and may push/pop stack symbols. Because the stack can “remember” counts, a PDA recognizes aⁿbⁿ, which no DFA can.'])}</p>
            <h3>{t(['CFG ↔ PDA','CFG ↔ PDA'])}</h3>
            <ul><li>{t(['Teorema: bahasa CFG = bahasa yang diterima PDA (CFL).','Theorem: CFG languages = languages accepted by PDAs (CFLs).'])}</li>
            <li>{t(['CFG → PDA: stack menyimpan sisa grammar; ganti variabel di puncak dengan sisi kanan aturan, cocokkan terminal dengan input.','CFG → PDA: the stack holds the rest of the grammar; replace the top variable by a rule’s right side, match terminals against input.'])}</li>
            <li>{t(['PDA → CFG: setiap perjalanan push–pop diubah menjadi aturan produksi.','PDA → CFG: each push–pop journey becomes a production rule.'])}</li></ul></div>
          <Win t="pda-sim.exe" c="sk"><Pda l={l}/></Win>
        </div>
      </section>

      <section id="ex"><h2>05 · {t(['Contoh','Examples'])}</h2>
        <div className="row">{EX.map((e,k)=><button key={k} className={'chip'+(ex===k?' on':'')} onClick={()=>setEx(k)}>{t(e.n)}</button>)}</div>
        <Win t={'example-'+(ex+1)+'.exe'} c="yl">
          <p><b>P:</b> <code>{E.r}</code></p>
          <Derive l={l} steps={E.st}/>
          <p className="exp">💡 {t(E.tip)}</p>
          <button className="btn b2" onClick={()=>tryIt(E.r)}>🧪 {t(['Coba di Playground','Try in Playground'])}</button>
        </Win>
      </section>

      <section id="play"><h2>06 · Playground</h2><Playground l={l} pre={pre}/></section>
      <section id="quiz"><h2>07 · {t(['Kuis','Quiz'])}</h2><Quiz l={l}/></section>
      <section id="video"><h2>08 · {t(['Video Pembelajaran','Learning Video'])}</h2>
        <p>{t(['Video animasi ±5 menit dengan subtitle. Gunakan slider, tombol kecepatan, atau bab di bawah.','A ~5-minute animated lesson with subtitles. Use the slider, speed buttons or chapters below.'])}</p><Video l={l}/></section>
    </main>
    <footer><div className="px sm">✦ CFG ✦ Learning ✦</div><p>{ID}</p><p className="sm">Made with ♡ · Formal Language and Automata</p></footer>
  </>);
}
