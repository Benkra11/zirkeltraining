/* IT-Spiel „Escape aus dem Serverraum“ (Modul 1.4 Informationsaustausch, Einheiten 01–03):
   Kommunikationsmodell, Einheiten für Datenmengen, Dual- und Dezimalzahlen, ASCII-Code.
   Fünf Räume mit Aufgaben, die für jedes Team neu ausgelost werden. Jeder Raum gibt ein Code-Fragment
   (4-stellige Dualzahl) für die Ausgangstür. Das Lehrer-iPad (Beamer) zeigt live, in welchem Raum jedes Team steckt,
   Tipps, Fehlversuche und wo die Klasse hängt. Sieger: die meisten gelösten Aufgaben, dann die kürzeste Zeit (Tipp = +1 Minute). */
(()=>{
const {esc,plural,acts,app,mmss,shuffle}=Z;
const TYPE='srv',ICON='🖥️',HINT_MS=60000,GRACE=3000;
const MINS=[15,20,25,30,35,40,45,50,60];
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const bin=(n,w)=>n.toString(2).padStart(w,'0');
const clean=v=>String(v??'').replace(/[\s.]/g,'').trim().toLowerCase();

/* ---------- Inhalte ---------- */
const SCEN=[
 {t:'Die Lehrerin schreibt die Hausaufgabe an die Tafel. Die Klasse liest sie ab.',v:['Lehrerin','Licht (Tafelbild)','Klasse','geschriebene deutsche Sprache']},
 {t:'Ein Schiff blinkt nachts mit einer Lampe Signale zu einem Leuchtturm.',v:['Schiff','Licht','Leuchtturmwärter','Morsecode']},
 {t:'Ein Feuerwehrauto fährt mit Martinshorn. Die Autofahrer bilden eine Rettungsgasse.',v:['Feuerwehrauto','Luft (Schall)','Autofahrer','Signalton „Tatü-tata“']},
 {t:'Du drückst auf der Tastatur die Taste „B“. Der Computer verarbeitet den Tastendruck.',v:['Mensch','Tastaturkabel','Computer','0 und 1 (Binärcode)']},
 {t:'Der Schiedsrichter zeigt einem Spieler die Rote Karte.',v:['Schiedsrichter','Licht','Spieler','Farbe der Karte']},
 {t:'Lea schickt Tom eine WhatsApp-Nachricht mit drei Emojis.',v:['Handy von Lea','Mobilfunk / Internet','Handy von Tom','Text und Emojis']}];
const ROLES=['Sender','Kanal','Empfänger','Code'];
const MCQ=[
 {q:'Wer codiert eine Nachricht?',o:['der Sender','der Kanal','der Empfänger','die Störung'],a:0},
 {q:'Mia schickt Jonas eine Sprachnachricht auf Spanisch. Jonas versteht kein Spanisch. Was fehlt?',o:['ein passender Kanal','ein gemeinsamer Code','ein lauterer Sender','ein zweiter Empfänger'],a:1},
 {q:'Im Tunnel bricht dein Handygespräch ab. Wie nennt man das im Kommunikationsmodell?',o:['Codierung','Kanal','Störung','Empfänger'],a:2},
 {q:'Was macht der Empfänger mit der Nachricht?',o:['Er codiert sie.','Er decodiert sie.','Er verstärkt die Störung.','Er wählt den Kanal.'],a:1}];
const UNITS=['Bit','Byte','Kilobyte','Megabyte','Gigabyte','Terabyte'];
const WORDS=['BYTE','CODE','CHIP','MAUS','DATEN','PIXEL','LOGIN','KABEL'];

const ROOMS=[
 {name:'Funkraum',tw:'Kommunikationsmodell',sh:'Funk',ic:'📡',topic:'Kommunikationsmodell',
  story:'Das Funkgerät empfängt nur Rauschen. Ordnet die Nachrichten richtig zu, dann sendet es wieder.',
  intro:'Hier werden Nachrichten empfangen und weitergeleitet – aber das System hat alle Zuordnungen vergessen.',
  st:[['scen','Frag dich: Wer schickt die Nachricht los (Sender)? Wodurch reist sie (Kanal)? Wer bekommt sie (Empfänger)? In welcher „Sprache“ ist sie verpackt (Code)?'],
      ['mc','Denk an das Modell: Sender codiert → Kanal überträgt → Empfänger decodiert. Alles, was die Nachricht verfälscht, ist eine Störung.']]},
 {name:'Datenlager',tw:'Datenmengen',sh:'Lager',ic:'💾',topic:'Einheiten für Datenmengen',
  story:'Im Lager liegen Festplatten wild durcheinander. Bringt Ordnung in die Einheiten!',
  intro:'Das Lagersystem sortiert Speicher nach Größe. Ohne die richtigen Einheiten bleibt das Regal gesperrt.',
  st:[['order','Das Kleinste ist ein einzelnes Bit (0 oder 1). Dann geht es immer mal 1000 weiter: Kilo – Mega – Giga – Tera.'],
      ['calc','1 Byte = 8 Bit. Von kB zu MB zu GB zu TB rechnest du jeweils mal 1000. Mit 1 Byte lassen sich 2⁸ Zeichen darstellen.']]},
 {name:'Schaltraum',tw:'Dualzahlen',sh:'Schalt',ic:'💡',topic:'Dualzahl → Dezimalzahl',
  story:'Die Kontrolllampen leuchten im Dualsystem. Lest die Zahlen ab, dann springt der Strom wieder an.',
  intro:'Jede Lampe ist ein Bit: an = 1, aus = 0. Rechnet die Dualzahl ins Dezimalsystem um.',
  st:[['led4','Addiere nur die Stellenwerte, unter denen eine Lampe leuchtet. Beispiel: 1011₂ = 8 + 2 + 1 = 11.'],
      ['led6','Die Stellenwerte von rechts: 1, 2, 4, 8, 16, 32. Addiere die Werte der leuchtenden Lampen.'],
      ['led8','Jetzt fehlen die Stellenwerte – schreib sie dir auf: 128, 64, 32, 16, 8, 4, 2, 1 (von links nach rechts).']]},
 {name:'Tresor',tw:'Dualzahlen',sh:'Tresor',ic:'🔐',topic:'Dezimalzahl → Dualzahl',
  story:'Der Tresor öffnet sich nur, wenn die Kippschalter die Zahl im Dualsystem zeigen.',
  intro:'Stellt mit den Schaltern die Dezimalzahl als Dualzahl ein. Schalter oben = 1, unten = 0.',
  st:[['sw4','Nimm den größten Stellenwert, der in die Zahl passt, und zieh ihn ab. Mach mit dem Rest weiter, bis 0 übrig bleibt.'],
      ['sw6','Oder: Teile immer wieder durch 2 und notiere den Rest. Die Reste von unten nach oben gelesen ergeben die Dualzahl.'],
      ['sw8','Stellenwerte von links: 128, 64, 32, 16, 8, 4, 2, 1. Beginne links und prüfe bei jedem Schalter: Passt der Wert noch hinein?']]},
 {name:'Terminal',tw:'ASCII-Code',sh:'Terminal',ic:'⌨️',topic:'ASCII-Code',
  story:'Das Hauptterminal verlangt ein Passwort – gespeichert im ASCII-Code.',
  intro:'Jedes Byte steht für einen Buchstaben. Rechnet die Dualzahlen um und schlagt sie in der ASCII-Tabelle nach.',
  st:[['ascii','Rechne jedes Byte ins Dezimalsystem um (z. B. 01000001₂ = 64 + 1 = 65) und suche die Zahl in der Tabelle: 65 = A.'],
      ['bits','Jeder Buchstabe belegt im ASCII-Code genau 1 Byte. Und 1 Byte = 8 Bit.']]}];
const EXIT={name:'Ausgang',sh:'Ausgang',ic:'🚪',story:'Die Alarmleuchte blinkt immer schneller. Nur noch eine Tür trennt euch von der Freiheit!',
  hint:'Jedes Fragment hat 4 Stellen mit den Stellenwerten 8, 4, 2, 1. Beispiel: 0110₂ = 4 + 2 = 6.'};
const topics=P=>{const t=[...new Set(P.rs.map(i=>ROOMS[i].tw))];return t.length>1?t.slice(0,-1).join(', ')+' und '+t[t.length-1]:t[0]||''};
const STORY='Stromausfall an der Schule – und ihr seid mitten im Serverraum. Jedes System, das ihr wieder hochfahrt, verrät ein Code-Fragment für die Ausgangstür. Der Haken: Der Computer spricht nur in Nullen und Einsen.';

/* Ablauf aus den gewählten Räumen: alle Aufgaben nacheinander, am Ende die Ausgangstür */
const PC={};
function plan(rooms){const key=JSON.stringify(rooms||null);if(PC[key])return PC[key];
  const rs=(Array.isArray(rooms)?rooms:[]).filter(i=>ROOMS[i]),steps=[];
  rs.forEach((ri,p)=>ROOMS[ri].st.forEach(([k,hint],s)=>steps.push({p,ri,s,ns:ROOMS[ri].st.length,k,hint})));
  steps.push({p:rs.length,ri:-1,s:0,ns:1,k:'door',hint:EXIT.hint});
  const P={rs,steps,rooms:rs.map(i=>ROOMS[i]).concat([EXIT]),ns:rs.map(i=>ROOMS[i].st.length).concat([1])};
  return PC[key]=P}

/* ---------- Aufgabentypen: gen (auslosen, wird gespeichert), html, bind ---------- */
const chk=l=>`<div class="sv-ans"><button type="button" class="gold" id="svChk">${l}</button></div>`;
const btn=el=>el.querySelector('#svChk');
const mark=(e,g)=>{e.classList.toggle('sv-ok',g);e.classList.toggle('sv-no',!g)};
const enter=(inp,go)=>{inp.onkeydown=e=>{if(e.key==='Enter')go()}};
const fieldsHtml=(task,items)=>`<p class="sv-task">${esc(task)}</p><div class="sv-fields">${items.map((it,i)=>`<label class="sv-field"><span>${esc(it.q)}</span><input type="text" inputmode="numeric" autocomplete="off" data-i="${i}" aria-label="Antwort ${i+1}"></label>`).join('')}</div>`+chk('Prüfen');
function fieldsBind(el,items,A){const go=()=>{let ok=true;
  el.querySelectorAll('.sv-field input').forEach(inp=>{const g=clean(inp.value)===clean(items[inp.dataset.i].a);mark(inp,g);if(!g)ok=false});
  ok?A.solved():A.fail('Rot markierte Ergebnisse stimmen noch nicht.')};
  btn(el).onclick=go;el.querySelectorAll('.sv-field input').forEach(i=>enter(i,go))}
const bitsCol=(w,show,inner)=>Array.from({length:w},(_,i)=>`<div class="sv-bit"><span class="v">${show?2**(w-1-i):'?'}</span>${inner(i)}</div>`).join('');

const KD={
 scen:{gen:()=>{const sc=shuffle(SCEN.map((_,i)=>i)).slice(0,2);return {sc,o:sc.map(()=>shuffle([0,1,2,3]))}},
  html:d=>`<p class="sv-task">Ordnet in beiden Situationen Sender, Kanal, Empfänger und Code zu.</p>`+d.sc.map((si,k)=>`<div class="sv-scen"><p>${esc(SCEN[si].t)}</p><div class="sv-g4">${ROLES.map((r,j)=>`<label>${r}<select data-j="${j}"><option value="">– wählen –</option>${d.o[k].map(v=>`<option value="${v}">${esc(SCEN[si].v[v])}</option>`).join('')}</select></label>`).join('')}</div></div>`).join('')+chk('Prüfen'),
  bind:(el,d,A)=>{btn(el).onclick=()=>{let ok=true;el.querySelectorAll('select').forEach(s=>{const g=s.value!==''&&+s.value===+s.dataset.j;mark(s,g);if(!g)ok=false});
    ok?A.solved():A.fail('Noch nicht alles richtig – die roten Felder stimmen nicht.')}}},
 mc:{gen:()=>({}),
  html:()=>`<p class="sv-task">Funkspruch-Quiz: Beantwortet alle vier Fragen.</p>`+MCQ.map((q,i)=>`<div class="sv-q"><p>${i+1}. ${esc(q.q)}</p><div class="sv-opts">${q.o.map((o,j)=>`<button type="button" data-i="${i}" data-j="${j}">${esc(o)}</button>`).join('')}</div></div>`).join('')+chk('Prüfen'),
  bind:(el,d,A)=>{const ans=MCQ.map(()=>-1);
    el.querySelectorAll('.sv-opts button').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;ans[i]=+b.dataset.j;
      el.querySelectorAll(`.sv-opts button[data-i="${i}"]`).forEach(x=>{x.classList.toggle('sel',x===b);x.classList.remove('no')})});
    btn(el).onclick=()=>{if(ans.includes(-1))return A.note('Beantwortet erst alle Fragen.');let ok=true;
      MCQ.forEach((q,i)=>{const g=ans[i]===q.a;el.querySelector(`.sv-opts button[data-i="${i}"][data-j="${ans[i]}"]`).classList.toggle('no',!g);if(!g)ok=false});
      ok?A.solved():A.fail('Mindestens eine Antwort ist falsch (rot markiert).')}}},
 order:{gen:()=>({o:shuffle(UNITS)}),
  html:d=>`<p class="sv-task">Tippt die Einheiten in der richtigen Reihenfolge an – von der kleinsten zur größten.</p><div class="sv-units">${d.o.map(u=>`<button type="button">${u}</button>`).join('')}</div><div class="sv-track" id="svTr"><em>Regal: noch leer</em></div>`,
  bind:(el,d,A)=>{let pos=0;const tr=el.querySelector('#svTr'),bs=[...el.querySelectorAll('.sv-units button')];
    bs.forEach(b=>b.onclick=()=>{
      if(b.textContent===UNITS[pos]){b.style.visibility='hidden';pos++;tr.innerHTML=UNITS.slice(0,pos).map(u=>`<span>${u}</span>`).join('');A.note('');if(pos===UNITS.length)A.solved()}
      else{pos=0;bs.forEach(x=>x.style.visibility='');tr.innerHTML='<em>Regal: noch leer</em>';A.fail(`„${b.textContent}“ passt hier nicht. Das Regal ist eingestürzt – fangt von vorne an!`)}})}},
 calc:{gen:()=>{const n=rnd(2,6),k=rnd(2,9),g=rnd(2,9),c=rnd(2,9),f=[2,4,5][rnd(0,2)],s=[8,16,32,64][rnd(0,3)];
    return {it:shuffle([{q:`${n} Byte = ? Bit`,a:n*8},{q:`${k*8} Bit = ? Byte`,a:k},{q:`${g} GB = ? MB`,a:g*1000},{q:`${c} MB = ? kB`,a:c*1000},
      {q:`Ein Foto ist ${f} MB groß. Wie viele Fotos passen auf einen ${s}-GB-USB-Stick?`,a:s*1000/f},{q:'Wie viele verschiedene Zeichen kann man mit 1 Byte darstellen?',a:256}]).slice(0,5)}},
  html:d=>fieldsHtml('Rechnet um. Gebt nur die Zahl ein (ohne Einheit).',d.it),bind:(el,d,A)=>fieldsBind(el,d.it,A)},
 ascii:{gen:es=>{const w=WORDS[rnd(0,WORDS.length-1)];es.word=w;return {w}},
  html:d=>`<p class="sv-task">Entschlüsselt das Passwort. Jedes Byte ist ein Buchstabe.</p>
    <div class="sv-bytes">${[...d.w].map(ch=>`<span>${bin(ch.charCodeAt(0),8)}</span>`).join('')}</div>
    <p style="margin:14px 0 0;font-weight:600">ASCII-Tabelle (Großbuchstaben)</p><div class="sv-ascii">${Array.from({length:26},(_,i)=>`<div><b>${String.fromCharCode(65+i)}</b>${65+i}</div>`).join('')}</div>
    <div class="sv-ans"><input type="text" id="svIn" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Passwort" style="text-transform:uppercase"><button type="button" class="gold" id="svChk">Einloggen</button></div>`,
  bind:(el,d,A)=>{const inp=el.querySelector('#svIn');const go=()=>{if(!inp.value.trim())return;clean(inp.value)===d.w.toLowerCase()?A.solved():A.fail('Zugriff verweigert! Das Passwort ist falsch.')};btn(el).onclick=go;enter(inp,go)}},
 bits:{gen:es=>({w:es.word||'BYTE'}),
  html:d=>fieldsHtml(`Login erfolgreich! Das Passwort „${d.w}“ liegt jetzt im Speicher. Das Terminal will noch zwei Sicherheitsfragen beantwortet haben.`,[{q:`Wie viele Byte belegt „${d.w}“ im ASCII-Code?`},{q:'Wie viele Bit sind das?'}]),
  bind:(el,d,A)=>fieldsBind(el,[{a:d.w.length},{a:d.w.length*8}],A)},
 door:{gen:()=>({}),
  html:(d,es)=>`<p class="sv-task">Rechnet die ${es.fr.length} Code-Fragmente aus dem Inventar ins Dezimalsystem um. Jede Ziffer gehört in ein Feld – in der richtigen Reihenfolge.</p>
    <div class="sv-code">${es.fr.map((_,i)=>`<input type="text" inputmode="numeric" maxlength="1" autocomplete="off" data-i="${i}" aria-label="Ziffer ${i+1}">`).join('')}</div>
    <div class="center"><button type="button" class="big red" id="svChk">Tür öffnen 🚪</button></div>`,
  bind:(el,d,A,es)=>{const ins=[...el.querySelectorAll('.sv-code input')];
    const go=()=>{if(ins.some(x=>!x.value))return A.note('Füllt erst alle Felder aus.');let ok=true;
      ins.forEach((x,i)=>{const g=x.value===String(es.fr[i]);mark(x,g);if(!g)ok=false});ok?A.solved():A.fail('Falscher Code! Die rot markierten Ziffern stimmen nicht.')};
    ins.forEach((inp,i)=>{inp.oninput=()=>{inp.value=inp.value.replace(/\D/g,'').slice(-1);if(inp.value&&ins[i+1])ins[i+1].focus()};enter(inp,go)});
    btn(el).onclick=go}}};
[['led4',4,1,15,true,1],['led6',6,17,63,true,2],['led8',8,65,254,false,3]].forEach(([k,w,lo,hi,show,rd])=>KD[k]={gen:()=>({n:rnd(lo,hi)}),
  html:d=>{const b=bin(d.n,w);return `<p class="sv-task">Runde ${rd}: Welche Dezimalzahl zeigen die ${w} Lampen?</p>
    <div class="sv-board">${bitsCol(w,show,i=>`<span class="sv-led${b[i]==='1'?' on':''}"></span><span class="d">${b[i]}</span>`)}</div>
    <div class="sv-ans"><input type="text" inputmode="numeric" id="svIn" autocomplete="off" aria-label="Dezimalzahl"><button type="button" class="gold" id="svChk">Prüfen</button></div>`},
  bind:(el,d,A)=>{const inp=el.querySelector('#svIn');const go=()=>{if(!inp.value.trim())return;
    clean(inp.value)===String(d.n)?A.solved():A.fail(`${inp.value} ist leider falsch. Rechnet die Stellenwerte noch einmal nach.`)};btn(el).onclick=go;enter(inp,go)}});
[['sw4',4,5,15,true,1],['sw6',6,20,63,true,2],['sw8',8,70,250,false,3]].forEach(([k,w,lo,hi,show,rd])=>KD[k]={gen:()=>({n:rnd(lo,hi)}),
  html:d=>`<p class="sv-task">Runde ${rd}: Stellt diese Zahl mit ${w} Schaltern ein.</p><div class="sv-target">${d.n}<small>im Dezimalsystem</small></div>
    <div class="sv-board">${bitsCol(w,show,i=>`<button type="button" class="sv-sw" data-i="${i}" aria-pressed="false" aria-label="Schalter ${i+1}"></button><span class="d">0</span>`)}</div>
    ${chk('Tresor prüfen')}`,
  bind:(el,d,A)=>{const st=Array(w).fill(0);
    el.querySelectorAll('.sv-sw').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;st[i]^=1;b.classList.toggle('on',!!st[i]);b.setAttribute('aria-pressed',String(!!st[i]));b.nextElementSibling.textContent=st[i]});
    btn(el).onclick=()=>parseInt(st.join(''),2)===d.n?A.solved():A.fail(`${st.join('')}₂ ergibt nicht ${d.n}. Prüft die Schalter noch einmal.`)}});

/* ---------- Aussehen ---------- */
const CSS=`
#svS{display:flex;flex-direction:column;flex:1}
#svT .sv-row .nm small{white-space:normal}
.sv-map{display:flex;align-items:center;overflow-x:auto;padding:2px 0 14px}
.sv-map .st{display:flex;flex-direction:column;align-items:center;gap:6px;flex:none;width:96px;font-size:15px;color:var(--mute);text-align:center;line-height:1.15}
.sv-map .st i{width:24px;height:24px;border-radius:50%;border:4px solid #ffffff55;display:block}
.sv-map .st.done i{background:var(--c2);border-color:var(--c2)}
.sv-map .st.now i{border-color:#ff6b61;background:#e8251a;box-shadow:0 0 0 6px #e8251a44;animation:svBlink 1.4s infinite}
.sv-map .st.now{color:#fff;font-weight:600}
.sv-map .rail{flex:1 0 14px;height:6px;background:#ffffff22;margin-bottom:26px;border-radius:3px}
.sv-map .rail.on{background:var(--c2)}
@keyframes svBlink{50%{box-shadow:0 0 0 2px #e8251a22}}
.sv-room{display:grid;grid-template-columns:minmax(0,1fr) 270px;gap:18px;align-items:start}
@media(max-width:900px){.sv-room{grid-template-columns:minmax(0,1fr)}}
.sv-ph{display:flex;gap:14px;align-items:flex-start;margin-bottom:8px}
.sv-ph .no{flex:none;width:56px;height:56px;border-radius:14px;background:#e8251a;display:grid;place-items:center;font-size:28px;font-weight:700}
.sv-ph p{margin:6px 0 0}
.sv-stage{font-weight:600;margin:10px 0}
.sv-task{font-size:21px;font-weight:600;margin:0 0 14px}
.sv-side{display:flex;flex-direction:column;gap:14px}
.sv-story{font-size:18px;color:var(--mute)}
.sv-inv{background:#0d0820}
.sv-inv h3{margin-bottom:8px}
.sv-frag{display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-top:1px solid #ffffff22;font-size:16px}
.sv-frag b{font:700 22px ui-monospace,Menlo,monospace;letter-spacing:.12em;color:#ff6b61}
.sv-frag.empty b{opacity:.35;color:#fff}
.sv-hint{margin-top:14px;background:#ffcf3326;border-left:5px solid var(--gold);padding:12px 16px;border-radius:10px;font-size:18px}
.sv-scen{background:#ffffff0d;border-radius:14px;padding:14px 16px;margin-bottom:14px}
.sv-scen p{margin:0 0 10px;font-weight:600;font-size:19px}
.sv-g4{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 16px}
.sv-g4 label{margin:0}
.sv-q{margin-bottom:16px}.sv-q>p{margin:0 0 8px;font-weight:600;font-size:19px}
.sv-opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.sv-opts button{justify-content:flex-start;text-align:left;font-weight:500;min-height:56px}
.sv-opts button.sel{background:var(--c4);outline:3px solid #fff;outline-offset:-3px}
.sv-opts button.sel.no{background:var(--c1)}
.sv-ok{border-color:var(--c2)!important;background:#2ec4b62e!important}
.sv-no{border-color:var(--c1)!important;background:#ff4d6d40!important}
.sv-units{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:14px}
.sv-units button{min-width:130px;background:transparent;border:3px dashed #ffffffaa;box-shadow:none;font-size:20px}
.sv-track{display:flex;flex-wrap:wrap;gap:8px;align-items:center;min-height:62px;padding:8px;background:#0d0820;border-radius:14px}
.sv-track span{background:var(--c2);padding:8px 14px;border-radius:10px;font-weight:700}
.sv-track em{color:var(--mute);font-style:normal;padding-left:6px}
.sv-fields{display:grid;gap:10px}
label.sv-field{display:grid;grid-template-columns:minmax(0,1fr) 170px;gap:12px;align-items:center;background:#ffffff0d;border-radius:14px;padding:10px 14px;margin:0;color:#fff;font-size:18px;font-weight:500}
.sv-field input{text-align:right;font-size:22px}
@media(max-width:640px){.sv-g4,.sv-opts,label.sv-field{grid-template-columns:minmax(0,1fr)}}
.sv-board{background:#0d0f11;border-radius:18px;padding:20px 14px 16px;display:flex;justify-content:center;gap:clamp(6px,1.6vw,16px);overflow-x:auto}
.sv-bit{display:flex;flex-direction:column;align-items:center;gap:10px;flex:none}
.sv-bit .v{font:700 16px ui-monospace,Menlo,monospace;color:#a3adb5;min-height:20px}
.sv-bit .d{font:700 24px ui-monospace,Menlo,monospace}
.sv-led{width:clamp(32px,6vw,52px);height:clamp(32px,6vw,52px);border-radius:50%;background:radial-gradient(circle at 35% 30%,#5a636b,#22272b 70%);border:3px solid #3a4247}
.sv-led.on{background:radial-gradient(circle at 35% 30%,#ffb3ad,#e8251a 55%,#8c120b);box-shadow:0 0 22px 4px #e8251aa6;border-color:#ff6b61}
.sv-sw{width:clamp(36px,6.4vw,54px);height:clamp(66px,11vw,94px);min-height:0;border-radius:12px;border:3px solid #3a4247;background:#22272b;position:relative;padding:0;box-shadow:none}
.sv-sw::after{content:"";position:absolute;left:4px;right:4px;height:46%;bottom:4px;border-radius:8px;background:linear-gradient(#a3adb5,#5a636b);transition:bottom .15s}
.sv-sw.on{background:#4a1714;border-color:#e8251a}
.sv-sw.on::after{bottom:50%;background:linear-gradient(#ff8a80,#e8251a)}
.sv-target{font:700 clamp(48px,8vw,80px)/1 Fredoka,system-ui,sans-serif;text-align:center;color:var(--gold);margin:4px 0 14px}
.sv-target small{display:block;font-size:16px;color:var(--mute);font-weight:500;margin-top:6px}
.sv-ans{display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin-top:16px}
.sv-ans input{max-width:230px;font-size:28px;font-family:ui-monospace,Menlo,monospace;text-align:center}
.sv-bytes{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;background:#0d0f11;border-radius:18px;padding:18px}
.sv-bytes span{font:700 clamp(18px,2.6vw,24px) ui-monospace,Menlo,monospace;color:#ff6b61;background:#22272b;padding:10px 14px;border-radius:8px;letter-spacing:.08em}
.sv-ascii{display:grid;grid-template-columns:repeat(auto-fill,minmax(62px,1fr));gap:6px;margin:12px 0}
.sv-ascii div{background:#ffffff12;border-radius:8px;padding:6px;text-align:center;font-size:15px}
.sv-ascii b{display:block;font-size:20px}
.sv-code{display:flex;gap:10px;justify-content:center;margin:16px 0;flex-wrap:wrap}
.sv-code input{width:66px;height:80px;font:700 38px ui-monospace,Menlo,monospace;text-align:center;padding:0}
.sv-big{font:700 clamp(44px,8vw,68px) ui-monospace,Menlo,monospace;letter-spacing:.14em;color:#ff6b61;margin:6px 0}
.sv-stamp{display:inline-block;border:4px solid #ff6b61;color:#ff6b61;font-weight:700;font-size:22px;padding:6px 16px;border-radius:10px;transform:rotate(-4deg)}
.sv-res{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
.sv-res div{background:#ffffff14;border-radius:14px;padding:10px 20px;min-width:150px}.sv-res b{display:block;font-size:34px}
.sv-kpi{display:flex;gap:30px;flex-wrap:wrap;margin:-4px 0 14px;color:var(--mute);font-size:17px}
.sv-kpi b{display:block;font-size:38px;color:#fff;line-height:1.05}
.sv-trun{display:grid;grid-template-columns:minmax(0,1fr) 330px;gap:18px;align-items:start}
@media(max-width:1000px){.sv-trun{grid-template-columns:minmax(0,1fr)}}
.sv-row{display:grid;grid-template-columns:40px minmax(200px,1.2fr) minmax(0,2fr) 150px;gap:12px;align-items:center;background:var(--card);border-radius:14px;padding:10px 14px;margin-top:8px;font-size:20px}
.sv-row.sv-head{background:none;padding:0 14px;font-size:14px;color:var(--mute);margin:0}
.sv-row .rk{font-weight:700;font-size:24px;text-align:center}
.sv-row .nm{font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sv-row .nm small{display:block;font-weight:400;font-size:14px;color:var(--mute)}
.sv-row .stt{text-align:right;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sv-segs{display:grid;gap:4px;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr)}
.sv-head .sv-segs span{text-align:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sv-seg{height:22px;border-radius:6px;background:#ffffff14;overflow:hidden}
.sv-seg i{display:block;height:100%;background:var(--c2);transition:width .4s}
.sv-seg.cur{outline:2px solid #ff6b61}
.sv-row.done{background:#ffcf3333}.sv-row.done .sv-seg i{background:var(--gold)}
.sv-row.off{opacity:.55}
.sv-dist h3{margin-bottom:10px}
.sv-drow{display:grid;grid-template-columns:150px minmax(0,1fr) 30px;gap:8px;align-items:center;font-size:16px;margin:8px 0}
.sv-drow .b{height:16px;background:#ffffff14;border-radius:5px;overflow:hidden}
.sv-drow .b i{display:block;height:100%;background:var(--c2)}
.sv-drow .e{grid-column:2/4;font-size:13px;color:var(--mute);margin-top:-6px}
@media(max-width:760px){.sv-row{grid-template-columns:32px minmax(0,1fr) 110px}.sv-row .sv-segs{grid-column:1/-1;order:3}.sv-row.sv-head{display:none}}
.sv-ov{position:fixed;inset:0;z-index:70;background:#0d0820f2;display:grid;place-items:center;padding:20px}
.sv-ovc{display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center}
.sv-ovc .qr{width:min(60vh,440px);height:min(60vh,440px)}`;
(()=>{const s=document.createElement('style');s.id='srv-css';s.textContent=CSS;document.head.appendChild(s)})();

/* ---------- Editor ---------- */
let E=null;
function editor(it){E=it;const d=it.d;if(!Array.isArray(d.rooms))d.rooms=[0,1,2,3,4];const P=plan(d.rooms);
  Z.page(`${Z.editHead(it)}
    <div class="row" style="margin-top:12px"><label class="radio" style="font-size:16px">⏱ Zeit <select data-svf="mins" style="min-height:44px;width:auto">${MINS.map(m=>`<option value="${m}"${m===d.mins?' selected':''}>${m} Minuten</option>`).join('')}</select></label></div>
    <h3 style="margin-top:20px">Räume</h3><p class="mute" style="margin:4px 0 10px">Antippen schaltet einen Raum ein oder aus. Jeder Raum gibt ein Code-Fragment, die Ausgangstür kommt immer zum Schluss.</p>
    <div class="hub small">${ROOMS.map((r,i)=>`<button data-act="svRoom" data-i="${i}" class="${d.rooms.includes(i)?'on':''}" style="background:var(--c${i%4+1});${i%4===2?'color:#2a1a00':''}"><span class="ic">${r.ic}</span>${esc(r.name)}<small>${esc(r.topic)} · ${r.st.length} Aufgaben</small></button>`).join('')}</div>
    <p class="mute" style="margin-top:12px">${esc(summary(d))}. Zahlen, Situationen und Passwörter werden für jedes Team neu ausgelost.</p>
    <details class="card" style="margin-top:14px"><summary style="cursor:pointer;font-weight:600">Hinweise für Lehrkräfte</summary><div class="mute" style="margin-top:8px;line-height:1.6">
      Modul 1.4 Informationsaustausch, Einheiten 01–03: Kommunikationsmodell, Einheiten für Datenmengen mit ASCII-Code, Dezimal- und Dualsystem. Dauer ca. 30–45 Minuten, allein oder zu zweit.<br>
      Am Beamer sehen Sie live, in welchem Raum jedes Team steckt, wie viele Tipps und Fehlversuche es hatte und wo die Klasse hängt (viele Fehlversuche in einem Raum zeigen, wo die Klasse noch Unterstützung braucht).<br>
      Ein Tipp kostet 1 Minute. Sieger: die meisten gelösten Aufgaben, dann die kürzeste Zeit.</div></details>
    ${Z.editFoot(it)}`)}
const summary=d=>{const P=plan(d.rooms),n=P.rs.length;return `${n} ${plural(n,'Raum','Räume')} + Ausgang · ${P.steps.length} Aufgaben · ${d.mins||45} Minuten`};
acts.svRoom=d=>{if(!E)return;const i=+d.i,r=E.d.rooms;const k=r.indexOf(i);
  if(k>=0){if(r.length<=1)return Z.editMsg('Mindestens ein Raum muss dabei sein.');r.splice(k,1)}else{r.push(i);r.sort((a,b)=>a-b)}
  Z.saveItem(E);const y=scrollY;editor(E);scrollTo(0,y)};
app.addEventListener('change',e=>{if(e.target.dataset.svf==='mins'&&E&&E.type===TYPE&&Z.T.where==='edit'){E.d.mins=+e.target.value;Z.saveItem(E);
  const p=e.target.closest('.wrap');if(p){const y=scrollY;editor(E);scrollTo(0,y)}}});
async function prepare(d){const rooms=(Array.isArray(d.rooms)?d.rooms:[0,1,2,3,4]).filter(i=>ROOMS[i]).sort((a,b)=>a-b),errs=[];
  if(!rooms.length)errs.push('Bitte mindestens einen Raum auswählen.');
  return {errs,d:{mins:Math.min(60,Math.max(5,+d.mins||45)),rooms}}}

/* ---------- Lehrer (Beamer) ---------- */
const NS=G=>plan(G.d.rooms).steps.length;
function next(G){if(G.ph!=='lobby')return Z.finish();
  G.prev={};G.n=0;G.ph='q';G.view='';G.t0=Date.now();G.reach={};G.hints={};G.err={};Z.saveG();Z.T.draw();Z.pushSafe(true)}
function onTeams(G,teams){if(G.ph!=='q')return false;G.reach=G.reach||{};G.hints=G.hints||{};G.err=G.err||{};
  Object.entries(teams).forEach(([id,x])=>{const st=x.st||0;G.hints[id]=x.h||0;G.err[id]=Array.isArray(x.v)?x.v.map(n=>+n||0):[];
    if(x.at&&st>((G.reach[id]||{}).st||0))G.reach[id]={st,at:x.at.toMillis()}});Z.saveG();
  const ids=Object.keys(teams),N=NS(G);if(ids.length&&ids.every(id=>(G.reach[id]||{}).st>=N)){Z.finish();return true}return false}
function timeOf(G,id){const r=(G.reach||{})[id];if(!r)return null;return Math.max(0,r.at-(G.stMs||r.at))+((G.hints||{})[id]||0)*HINT_MS}
function score(G,id){const P=plan(G.d.rooms),N=P.steps.length,r=(G.reach||{})[id]||{st:0},st=Math.min(N,r.st),t=timeOf(G,id),h=(G.hints||{})[id]||0;
  const p=st*100000-(t==null?99999:Math.min(99999,Math.round(t/1000)));
  const label=(st>=N?'🔓 '+mmss(t):'🔒 '+esc(P.rooms[P.steps[st].p].name))+(h?` <small class="mute">(${h} ${plural(h,'Tipp','Tipps')})</small>`:'');
  return {p,label}}
function rowsOf(G,P){const teams=Z.teams(),N=P.steps.length,{r}=Z.standings();
  return Object.keys(teams).map(id=>{const st=Math.min(N,((G.reach||{})[id]||{}).st||0),done=st>=N,step=P.steps[st];
    return {id,st,done,h:(G.hints||{})[id]||0,e:(G.err||{})[id]||[],p:done?P.rooms.length:step.p,s:done?0:step.s,rk:r[id]}}).sort((a,b)=>a.rk-b.rk)}
function boardHtml(G,P,rows){
  if(!rows.length)return '<p class="mute">Noch keine Teams. Zeigen Sie den QR-Code, damit Nachzügler einsteigen können.</p>';
  return `<div class="sv-row sv-head"><div></div><div>Team</div><div class="sv-segs">${P.rooms.map(r=>`<span>${esc(r.sh)}</span>`).join('')}</div><div style="text-align:right">Status</div></div>`+
    rows.map(x=>{const segs=P.rooms.map((_,k)=>{const f=x.done||k<x.p?1:k===x.p?x.s/P.ns[k]:0;return `<div class="sv-seg${k===x.p&&!x.done?' cur':''}"><i style="width:${Math.round(f*100)}%"></i></div>`}).join('');
      const err=x.e.reduce((a,b)=>a+b,0);
      return `<div class="sv-row${x.done?' done':''}"><div class="rk">${x.rk}</div><div class="nm">${Z.tName(x.id)}<small>💡 ${x.h} ${plural(x.h,'Tipp','Tipps')} · ${err} ${plural(err,'Fehlversuch','Fehlversuche')}</small></div>
        <div class="sv-segs">${segs}</div><div class="stt">${x.done?'🔓 '+mmss(timeOf(G,x.id)):esc(P.rooms[x.p].name)}</div></div>`}).join('')}
function distHtml(P,rows){const max=Math.max(1,rows.length);
  const line=(name,here,err)=>`<div class="sv-drow"><span>${name}</span><div class="b"><i style="width:${here/max*100}%"></i></div><b>${here}</b>${err==null?'':`<span class="e">${err} ${plural(err,'Fehlversuch','Fehlversuche')}</span>`}</div>`;
  return `<h3>Wo steckt die Klasse?</h3>`+P.rooms.map((rm,k)=>line(esc(rm.ic+' '+rm.name),rows.filter(x=>!x.done&&x.p===k).length,rows.reduce((a,x)=>a+(x.e[k]||0),0))).join('')+
    line('🎉 Entkommen',rows.filter(x=>x.done).length,null)+
    `<p class="mute" style="font-size:14px;margin:10px 0 0">Viele Fehlversuche zeigen, wo die Klasse noch Unterstützung braucht.</p>`}
function kpiHtml(rows){const n=rows.length,done=rows.filter(x=>x.done).length,h=rows.reduce((a,x)=>a+x.h,0),e=rows.reduce((a,x)=>a+x.e.reduce((s,v)=>s+v,0),0);
  return `<div><b>${n}</b>${plural(n,'Team','Teams')}</div><div><b>${done}</b>entkommen</div><div><b>${h}</b>${plural(h,'Tipp','Tipps')}</div><div><b>${e}</b>${plural(e,'Fehlversuch','Fehlversuche')}</div>`}
function tDraw(G){const P=plan(G.d.rooms),rows=rowsOf(G,P),total=G.d.mins*60000;
  if(!app.querySelector('#svT'))Z.page(`<div id="svT"><div class="top"><h2>${ICON} ${esc(G.name)}</h2><div class="clock" id="clk">${mmss(G.t0+total-Date.now())}</div></div>
      <div class="sv-kpi" id="svKpi"></div>
      <div class="sv-trun"><div id="svBoard"></div><aside class="card sv-dist" id="svDist"></aside></div><div id="live"></div>
      <div class="row" style="margin-top:22px"><button class="s" data-act="svQr">📱 QR-Code zeigen</button><span class="grow mute">Ein Tipp kostet 1 Minute. Sieger: die meisten gelösten Aufgaben, dann die kürzeste Zeit.</span><button class="gold" data-act="svEnd">Spiel beenden</button></div></div>`,{foot:false});
  {const w=app.querySelector('.wrap');if(w)w.style.maxWidth='1600px'}
  app.querySelector('#svKpi').innerHTML=kpiHtml(rows);app.querySelector('#svBoard').innerHTML=boardHtml(G,P,rows);app.querySelector('#svDist').innerHTML=distHtml(P,rows);
  Z.setTick(()=>{const left=G.t0+total-Date.now(),c=app.querySelector('#clk');if(!c)return Z.clearTick();c.textContent=mmss(left);c.classList.toggle('low',left<60000);
    if(left<-GRACE){Z.clearTick();Z.finish()}},500)}
acts.svEnd=(d,b)=>{if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent='Wirklich beenden?';return}Z.finish()};
acts.svQr=()=>{const G=Z.G();if(!G)return;let o=document.getElementById('svQrOv');if(o)o.remove();
  o=document.createElement('div');o.id='svQrOv';o.className='sv-ov';let svg='';
  try{const q=qrcode(0,'M');q.addData(location.origin+location.pathname+'#join='+G.id);q.make();svg=q.createSvgTag({cellSize:6,margin:2,scalable:true})}catch(e){svg='QR nicht verfügbar'}
  o.innerHTML=`<div class="sv-ovc"><div class="qr">${svg}</div><div class="mute">Runden-Code</div><div class="code">${esc(G.id)}</div><button class="gold">Schließen</button></div>`;
  o.onclick=()=>o.remove();document.body.appendChild(o)};

/* ---------- Schüler ---------- */
const ES=(St,P)=>{let e=St.sv;if(!e||!Array.isArray(e.fr)||e.fr.length!==P.rs.length)e=St.sv={st:0,h:0,hints:{},err:[],fr:P.rs.map(()=>rnd(1,9)),word:null,cur:null,intro:false,show:-1,doneAt:0};return e};
let sendT=null,shown='';
function send(){clearTimeout(sendT);const St=Z.St(),es=St&&St.sv;if(!es)return;
  const v=Array.from({length:Math.min(10,es.err.length)},(_,i)=>+es.err[i]||0);
  Z.teamWrite({n:0,st:es.st,h:es.h,v}).catch(e=>{if(!String(e&&e.code||'').includes('permission'))Z.liveMsg(e)})}
const sendSoon=()=>{clearTimeout(sendT);sendT=setTimeout(send,1500)};
function mapHtml(P,es){const N=P.steps.length,done=es.st>=N,cur=done?P.rooms.length:P.steps[es.st].p;
  return `<nav class="sv-map" aria-label="Stationen">${P.rooms.map((r,i)=>`${i?`<span class="rail${i<=cur?' on':''}"></span>`:''}<div class="st${i<cur||done?' done':''}${i===cur&&!done?' now':''}"><i></i>${esc(r.name)}</div>`).join('')}</nav>`}
function invHtml(P,es){const N=P.steps.length,got=es.st>=N?P.rs.length:P.steps[es.st].p;
  return `<div class="card sv-inv"><h3>Code-Fragmente</h3>${es.fr.map((f,i)=>`<div class="sv-frag${i<got?'':' empty'}"><span>Fragment ${i+1}</span><b>${i<got?bin(f,4):'····'}</b></div>`).join('')}</div>`}
function sDraw(R,St){const x=R.x||{},P=plan(x.rooms),N=P.steps.length,es=ES(St,P);
  if(R.ph!=='q'){shown='';Z.page(`${Z.myTop()}<div class="center" style="margin:auto"><h2>Gleich geht's weiter …</h2></div>`);return}
  St.seen=St.seen||{};if(!St.seen[0]){St.seen[0]=Date.now();Z.saveSt()}
  const end=St.seen[0]+R.s*1000,over=Date.now()>=end&&es.st<N;
  const key=[St.id,St.tid,es.st,es.intro,es.show,over].join('|');
  if(!(shown===key&&app.querySelector('#svS'))){shown=key;render(R,St,P,es,end,over)}
  const upd=()=>{const c=app.querySelector('#clk');if(!c)return Z.clearTick();const left=end-Date.now();c.textContent=mmss(left);c.classList.toggle('low',left<60000);
    if(left<=0&&es.st<N&&!over){Z.clearTick();shown='';sDraw(Z.R(),St)}};
  upd();Z.setTick(upd,500)}
function render(R,St,P,es,end,over){const N=P.steps.length;
  const top=`<div class="top"><span class="pill">${esc(St.e)} ${esc(St.t)}</span><div class="clock" id="clk" style="font-size:44px">${mmss(end-Date.now())}</div><span class="pill" id="svHn">💡 ${es.h} ${plural(es.h,'Tipp','Tipps')}</span></div>`;
  let body;
  if(!es.intro)body=`<div class="card stack center" style="margin:auto 0;max-width:760px;align-self:center"><div style="font-size:64px">🚨</div><h1>Alarm im Serverraum!</h1>
      <div class="story">${esc(STORY)}</div><p class="mute">${P.rs.length} ${plural(P.rs.length,'System muss','Systeme müssen')} wieder hochfahren, jedes verrät ein Code-Fragment. Jeder Tipp kostet 1 Minute.</p>
      <button class="big gold" data-act="svIntro" style="align-self:center">Los geht's!</button></div>`;
  else if(es.st>=N){const t=Math.max(0,(es.doneAt||Date.now())-St.seen[0])+es.h*HINT_MS;
    body=`<div class="card stack center pop" style="margin:auto 0;max-width:760px;align-self:center"><div><span class="sv-stamp">Entkommen!</span></div><h1>Die Tür ist offen!</h1>
      <p class="story">Ihr habt den Serverraum geknackt: ${esc(topics(P))} – alles im Griff.</p>
      <div class="sv-res"><div><b>${mmss(t)}</b>Zeit inkl. Tipps</div><div><b>${es.h}</b>${plural(es.h,'Tipp','Tipps')} genutzt</div></div>
      <p style="font:700 22px ui-monospace,Menlo,monospace;letter-spacing:.1em">Türcode: ${es.fr.join(' ')}</p>
      <p class="mute">Schaut zum Beamer – dort seht ihr eure Platzierung.</p></div>`}
  else if(over)body=`<div class="center stack" style="margin:auto"><div style="font-size:84px">⌛</div><h1>Die Zeit ist um!</h1><p class="mute">Ihr habt es bis in den Raum „${esc(P.rooms[P.steps[es.st].p].name)}“ geschafft.</p></div>`;
  else if(es.show>=0){const r=P.rooms[es.show];
    body=`<div class="card stack center pop" style="margin:auto 0;max-width:640px;align-self:center"><div><span class="sv-stamp">System online</span></div><h1>${esc(r.name)} entriegelt!</h1>
      <p>Code-Fragment ${es.show+1} erscheint auf dem Display:</p><div class="sv-big">${bin(es.fr[es.show],4)}</div><p class="mute">Es wird in eurem Inventar gespeichert.</p>
      <button class="big red" data-act="svNext" style="align-self:center">Zur nächsten Tür ▶</button></div>`}
  else{const step=P.steps[es.st],door=step.k==='door',r=P.rooms[step.p];
    if(!es.cur||es.cur.i!==es.st){es.cur={i:es.st,d:KD[step.k].gen(es)};Z.saveSt()}
    body=`<div class="sv-room"><section class="card" id="svCard">
        <div class="sv-ph"><div class="no">${step.p+1}</div><div><h2>${door?'Die Ausgangstür':esc(r.name)}</h2><p class="mute">${door?`Alle Systeme laufen wieder. Jetzt fehlt nur noch der ${P.rs.length}-stellige Türcode.`:esc(r.intro)}</p></div></div>
        ${door?'':`<div class="sv-stage mute">Aufgabe ${step.s+1} von ${step.ns}</div>`}
        <div id="svBox">${KD[step.k].html(es.cur.d,es)}</div><div id="svFb" aria-live="polite"></div>
        ${es.hints[es.st]?`<div class="sv-hint">💡 ${esc(step.hint)}</div>`:`<button class="s" data-act="svHint" style="margin-top:14px">💡 Tipp anzeigen (+1 Min.)</button>`}
      </section><aside class="sv-side"><div class="card sv-story">${esc(r.story)}</div>${invHtml(P,es)}</aside></div>`}
  Z.page(`<div id="svS">${top}${es.intro?mapHtml(P,es):''}${body}</div><div id="live"></div>`,{foot:false});
  const box=app.querySelector('#svBox');if(!box)return;
  const i=es.st,step=P.steps[i];
  const note=(m,bad)=>{const f=app.querySelector('#svFb');if(f)f.innerHTML=m?Z.msg(m,!bad):''};
  KD[step.k].bind(box,es.cur.d,{
    solved:()=>{if(es.st!==i)return;const roomDone=step.k!=='door'&&step.s===step.ns-1;
      es.st=i+1;es.cur=null;if(roomDone)es.show=step.p;if(es.st>=N)es.doneAt=Date.now();Z.saveSt();send();Z.beep(150,880);
      note(roomDone||es.st>=N?'Richtig!':'Richtig! Weiter geht’s …',false);
      setTimeout(()=>{shown='';sDraw(Z.R()||R,St)},roomDone||es.st>=N?500:800)},
    fail:m=>{if(es.st!==i)return;es.err[step.p]=(+es.err[step.p]||0)+1;Z.saveSt();sendSoon();Z.beep(200,220);note(m,true);
      const c=app.querySelector('#svCard');if(c){c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake')}},
    note:m=>note(m,true)},es)}
acts.svIntro=()=>{const St=Z.St();if(!St||!St.sv)return;St.sv.intro=true;Z.saveSt();shown='';sDraw(Z.R(),St)};
acts.svNext=()=>{const St=Z.St();if(!St||!St.sv)return;St.sv.show=-1;Z.saveSt();shown='';sDraw(Z.R(),St)};
acts.svHint=()=>{const St=Z.St(),es=St&&St.sv,R=Z.R();if(!es||!R||es.hints[es.st])return;const step=plan((R.x||{}).rooms).steps[es.st];if(!step)return;
  es.hints[es.st]=true;es.h++;Z.saveSt();send();
  const b=app.querySelector('[data-act=svHint]');if(b)b.outerHTML=`<div class="sv-hint">💡 ${esc(step.hint)}</div>`;
  const p=app.querySelector('#svHn');if(p)p.textContent=`💡 ${es.h} ${plural(es.h,'Tipp','Tipps')}`};

/* ---------- Anmelden ---------- */
const NAME='Escape aus dem Serverraum';
Z.late(TYPE,NAME);
Z.register({ord:3,type:TYPE,group:'it',label:NAME,icon:ICON,newName:'Neuer Serverraum',
  desc:'Kommunikationsmodell, Datenmengen, Dualzahlen und ASCII – Raum für Raum aus dem Serverraum entkommen',
  intro:'Escape-Game zu Modul 1.4 Informationsaustausch: Die Teams fahren Raum für Raum die Systeme hoch (Kommunikationsmodell, Datenmengen, Dualzahlen, ASCII-Code) und sammeln Code-Fragmente für die Ausgangstür. Die Aufgaben werden für jedes Team neu ausgelost. Am Beamer läuft live mit, wer in welchem Raum steckt.',
  samples:[{name:NAME,d:{mins:45,rooms:[0,1,2,3,4]}}],blank:()=>({mins:45,rooms:[0,1,2,3,4]}),
  summary,editor,prepare,count:()=>1,
  round:G=>{const o={x:{rooms:G.d.rooms}};if(G.ph!=='lobby')o.s=G.d.mins*60;o.n=Math.max(0,G.n);return o},
  next,onTeams,tDraw,score,isLast:()=>true,progressText:G=>G.name,nextLabel:'Endergebnis',
  sDraw,busy:()=>true,
  endLine:(R,St)=>{const es=St.sv,P=plan((R.x||{}).rooms),N=P.steps.length;if(!es)return '';
    if(es.st>=N)return `<h2 class="mute">🔓 Entkommen!</h2>`;const p=P.steps[es.st].p;
    return `<h2 class="mute">Bis in den Raum „${esc(P.rooms[p].name)}“ geschafft · ${p} von ${P.rs.length} Code-Fragmenten</h2>`}});
})();
