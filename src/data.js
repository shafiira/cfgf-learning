// Semua teks dua bahasa ditulis sebagai pasangan [Indonesia, English]
export const NAV=[['home',['Beranda','Home']],['what',['Apa itu CFG','What is CFG']],['why',['Why CFG?','Why CFG?']],['how',['How It Works','How It Works']],['pda',['Mesin Logika','Logic Machine']],['ex',['Contoh','Examples']],['play',['Playground','Playground']],['quiz',['Kuis','Quiz']],['video',['Video','Video']]];

export const CH=[
['Type 0','Unrestricted','Turing Machine','α → β',['Paling kuat: mencakup semua yang dapat dihitung.','Most powerful: covers everything computable.']],
['Type 1','Context-Sensitive','Linear Bounded Automaton','αAβ → αγβ',['Penggantian bergantung pada konteks di sekitarnya.','Replacement depends on the surrounding context.']],
['Type 2','Context-Free (CFG)','Pushdown Automaton (PDA)','A → γ',['Sisi kiri hanya SATU variabel, konteks tidak dipedulikan. Cocok untuk struktur bersarang.','The left side is exactly ONE variable, context is ignored. Great for nested structure.']],
['Type 3','Regular','Finite Automaton (DFA/NFA)','A → aB | a',['Paling sederhana, tanpa memori tambahan (setara regex).','Simplest, no extra memory (equivalent to regex).']]];

export const COMP=[
['V',['Variabel (Non-terminal)','Variables (Non-terminals)'],['Simbol penanda yang masih bisa diganti, ditulis huruf kapital. Contoh: S, A.','Placeholder symbols that can still be replaced, written in capitals. E.g. S, A.'],'pink'],
['Σ',['Terminal (Alfabet)','Terminals (Alphabet)'],['Simbol akhir pembentuk string; tidak bisa diganti lagi. Contoh: a, b, (, ).','Final symbols that make up strings; cannot be replaced. E.g. a, b, (, ).'],'yl'],
['P',['Aturan Produksi','Production Rules'],['Resep penggantian berbentuk A → γ. Contoh: S → aSb.','Replacement recipes of the form A → γ. E.g. S → aSb.'],'lm'],
['S',['Simbol Awal','Start Symbol'],['Variabel tempat setiap derivasi dimulai (S ∈ V).','The variable where every derivation begins (S ∈ V).'],'sk']];

export const WHY=[
['🧑‍💻',['Compiler & Parser','Compilers & Parsers'],['Sintaks bahasa pemrograman (if, {…}, ekspresi) ditulis sebagai CFG.','Programming-language syntax (if, {…}, expressions) is written as a CFG.']],
['🪆',['Struktur Bersarang','Nested Structure'],['Kurung, tag HTML/XML, dan JSON bersarang; regex tidak sanggup menghitung pasangannya.','Parentheses, HTML/XML tags and JSON nest; regex cannot count their pairs.']],
['🧠',['Lebih Kuat dari Regular','Stronger than Regular'],['CFG bisa "menghitung" pasangan seperti aⁿbⁿ, DFA/regex tidak.','CFGs can “count” pairs like aⁿbⁿ; DFAs/regex cannot.']],
['🌍',['NLP & Parsing','NLP & Parsing'],['Dipakai memodelkan struktur kalimat bahasa alami.','Used to model the structure of natural-language sentences.']]];

export const EX=[
{n:['Jumlah a = jumlah b (aⁿbⁿ)','Equal a’s and b’s (aⁿbⁿ)'],r:'S -> aSb | ε',tip:['Setiap aSb menambah satu a di kiri dan satu b di kanan; ε menutup proses.','Each aSb adds an a on the left and a b on the right; ε ends the process.'],
 st:[['S','start'],['aSb','S → aSb'],['aaSbb','S → aSb'],['aabb','S → ε']]},
{n:['Kurung seimbang','Balanced parentheses'],r:'S -> (S)S | ε',tip:['(S)S membuat pasangan kurung lalu bisa disambung pasangan berikutnya.','(S)S makes a pair and can be followed by another group.'],
 st:[['S','start'],['(S)S','S → (S)S'],['()S','S → ε'],['()(S)S','S → (S)S'],['()()S','S → ε'],['()()','S → ε']]},
{n:['Palindrom {a,b}','Palindromes over {a,b}'],r:'S -> aSa | bSb | a | b | ε',tip:['Huruf ditambah di kedua ujung sekaligus, sehingga string terbaca sama dari depan/belakang.','Letters are added at both ends at once, so the string reads the same both ways.'],
 st:[['S','start'],['aSa','S → aSa'],['abSba','S → bSb'],['abbba','S → b']]}];

export const QZ=[
{q:['CFG berada di tingkat berapa pada hirarki Chomsky?','Which level of the Chomsky hierarchy do CFGs belong to?'],o:['Type 0','Type 1','Type 2','Type 3'],a:2,e:['CFG = Type 2 (Context-Free). Type 3 adalah Regular, Type 1 Context-Sensitive, Type 0 Unrestricted.','CFG = Type 2 (Context-Free). Type 3 is Regular, Type 1 Context-Sensitive, Type 0 Unrestricted.']},
{q:['Bentuk aturan produksi CFG yang benar adalah …','The correct form of a CFG production rule is …'],o:[['Sisi kiri tepat satu variabel','Left side is exactly one variable'],['Sisi kiri berupa string terminal','Left side is a string of terminals'],['Sisi kiri boleh string apa saja','Left side may be any string'],['Sisi kanan hanya boleh satu terminal','Right side may only be one terminal']],a:0,e:['Bentuk A → γ: sisi kiri satu variabel, sisi kanan string variabel/terminal (boleh ε).','Form A → γ: one variable on the left, a string of variables/terminals (possibly ε) on the right.']},
{q:['Mesin yang mengenali Context-Free Language adalah …','The machine that recognizes context-free languages is the …'],o:['DFA','Pushdown Automaton','Finite Automaton','Linear Bounded Automaton'],a:1,e:['PDA = automata dengan stack; setara kekuatannya dengan CFG.','A PDA is an automaton with a stack; it is equivalent in power to CFGs.']},
{q:['Bahasa mana yang context-free tetapi BUKAN regular?','Which language is context-free but NOT regular?'],o:['aⁿbⁿ','(ab)*','a*','a | b'],a:0,e:['aⁿbⁿ butuh menghitung jumlah a, hal yang tidak bisa dilakukan DFA, tetapi mudah bagi stack PDA.','aⁿbⁿ requires counting the a’s, which a DFA cannot do, but a PDA’s stack handles easily.']},
{q:['Dengan S → aSb | ε, string mana yang dapat diturunkan?','With S → aSb | ε, which string can be derived?'],o:['aabb','aab','abb','ba'],a:0,e:['S ⇒ aSb ⇒ aaSbb ⇒ aabb. Jumlah a dan b selalu sama.','S ⇒ aSb ⇒ aaSbb ⇒ aabb. The number of a’s and b’s is always equal.']}];

export const SC=[
{ic:'🎀',t:['Apa itu CFG?','What is a CFG?'],vis:['CFG','G = (V, Σ, P, S)','L(G) = { w | S ⇒* w }'],cap:[
'Halo! Hari ini kita kenalan dengan Context-Free Grammar atau CFG.|CFG adalah kumpulan aturan untuk membentuk string-string dalam sebuah bahasa.|Anggap seperti resep: mulai dari satu simbol, lalu ganti terus sampai menjadi kata jadi.',
'Hi! Today we meet Context-Free Grammar, or CFG.|A CFG is a set of rules that builds the strings of a language.|Think of a recipe: start from one symbol and keep replacing it until a finished word appears.']},
{ic:'📐',t:['Hirarki Chomsky','Chomsky Hierarchy'],vis:['Type 0 ⊃ Type 1 ⊃ Type 2 ⊃ Type 3','Type 2 = CFG = PDA'],cap:[
'Noam Chomsky membagi tata bahasa formal menjadi empat tingkat, Type 0 sampai Type 3.|CFG berada di Type 2: sisi kiri aturan hanya satu variabel dan konteks tidak dipedulikan.|Mesin pengenalnya adalah Pushdown Automaton, yaitu automata yang punya stack.',
'Noam Chomsky split formal grammars into four levels, Type 0 to Type 3.|CFG sits at Type 2: the left side is one variable and context is ignored.|Its recognizing machine is the Pushdown Automaton, an automaton with a stack.']},
{ic:'💡',t:['Why CFG?','Why CFG?'],vis:['( ( ) )','<b><i>…</i></b>','aⁿbⁿ'],cap:[
'Mengapa CFG penting? Karena banyak struktur dalam komputasi itu bersarang.|Kurung, tag HTML, dan blok kode harus berpasangan seimbang. Regex dan DFA tidak punya memori untuk menghitung.|CFG mampu melakukannya, sehingga menjadi fondasi compiler dan parser.',
'Why does CFG matter? Because so much of computing is nested.|Parentheses, HTML tags and code blocks must pair up. Regex and DFAs have no memory to count with.|CFGs can do it, which makes them the foundation of compilers and parsers.']},
{ic:'⚙️',t:['How CFG Works','How CFG Works'],vis:['S','aSb','aaSbb','aabb'],cap:[
'CFG punya empat komponen: V variabel, Σ terminal, P aturan produksi, dan S simbol awal.|Contohnya aturan S menjadi aSb, atau S menjadi kosong.|Lihat prosesnya: S diganti aSb, diganti lagi, lalu ditutup dengan kosong. Hasilnya aabb.',
'A CFG has four parts: V variables, Σ terminals, P production rules and S the start symbol.|For example the rule S becomes aSb, or S becomes empty.|Watch it: S turns into aSb, again, then closes with empty. The result is aabb.']},
{ic:'🥞',t:['Mesin Logika: PDA','Logic Machine: PDA'],vis:['Z','Z A','Z A A','Z A','Z ✓ accept'],cap:[
'Pushdown Automaton membaca input sambil memakai stack sebagai memori.|Untuk aⁿbⁿ: setiap membaca a, PUSH satu A; setiap membaca b, POP satu A.|Jika input habis dan stack kembali ke dasar, string diterima. Itu sebabnya CFG dan PDA setara.',
'A Pushdown Automaton reads input while using a stack as memory.|For aⁿbⁿ: every a you read, PUSH one A; every b you read, POP one A.|If the input ends and the stack is back at the bottom, the string is accepted. That is why CFGs and PDAs are equivalent.']}];
