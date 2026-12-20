/* Spielart Escape-Room: Teams lösen Rätsel nacheinander, jede Lösung öffnet das nächste Schloss */
(()=>{
const {esc,plural,acts,app,mmss,norm}=Z;
const MINS=[5,10,15,20,25,30,40,45,60];
const GRACE=3000;
const HINT_MS=60000;// ein Tipp kostet eine Minute
const KINDS=[['text','🔤 Lösungswort'],['code','🔢 Zahlenschloss'],['choice','🔘 Auswahl'],['order','↕️ Reihenfolge']];
const KIND_HELP={text:['Erlaubte Lösungen, eine pro Zeile','z. B.\nTrikot\nT-Shirt'],code:['Zahlencode (nur Ziffern, 1 bis 8 Stellen)','673'],
  choice:['Antworten, eine pro Zeile, die richtige mit * davor','Ben\n* Anna\nCem'],order:['Begriffe in der richtigen Reihenfolge, einer pro Zeile','erstens\nzweitens\ndrittens']};
const blankStage=()=>({ti:'',tx:'',k:'text',sol:'',hi:''});
const SAMPLE={name:'Der verschlossene Geräteraum',d:{mins:15,
  intro:'Oh nein! Die Tür des Geräteraums ist hinter euch zugefallen, und eure Lehrkraft hat den Schlüssel mitgenommen. Sechs Schlösser trennen euch von der Freiheit. Löst die Rätsel, um sie zu öffnen. Die Zeit läuft!',
  outro:'Klack! Die letzte Tür springt auf. Ihr seid frei! 🎉',
  stages:[
  {ti:'Das Zahlenschloss',k:'code',sol:'673',tx:'An der Tür hängt ein Zahlenschloss mit drei Ziffern. Auf einem Zettel daneben steht:\n• Die Summe aller drei Ziffern ist 16.\n• Die erste Ziffer ist doppelt so groß wie die letzte.\n• Die mittlere Ziffer ist um 1 größer als die erste.',hi:'Nennt die letzte Ziffer x. Dann ist die erste 2x und die mittlere 2x + 1. Zusammen ergibt das 5x + 1 = 16.'},
  {ti:'Der Spind',k:'text',sol:'Trikot\nT-Shirt\nShirt\nHemd\nPullover\nPulli\nOberteil\nSportshirt\nTop',tx:'Im Spind liegt ein Zettel mit einem Rätsel. Das Lösungswort öffnet das nächste Schloss:\n\n„Ich habe einen Hals, aber keinen Kopf. Ich habe zwei Arme, aber keine Hände. Im Sportunterricht tragt ihr mich.“\n\nWas bin ich?',hi:'Schaut an euch herunter.'},
  {ti:'Die Ballkiste',k:'order',sol:'Tischtennisball\nTennisball\nFußball\nBasketball\nMedizinball',tx:'Die Ballkiste geht nur auf, wenn ihr die Bälle in die richtige Reihenfolge bringt: vom leichtesten zum schwersten. Tippt sie nacheinander an.',hi:'Ein Fußball wiegt etwa 430 g, ein Basketball etwa 600 g.'},
  {ti:'Das Wettrennen',k:'choice',sol:'* Anna\nBen\nCem\nDana',tx:'Auf der Stoppuhr klebt ein Zettel:\n\nAnna ist schneller als Ben. Cem ist langsamer als Ben. Dana ist schneller als Anna.\n\nWer ist am zweitschnellsten?',hi:'Schreibt alle vier in eine Reihe, vom schnellsten zum langsamsten.'},
  {ti:'Die Anzeigetafel',k:'code',sol:'33',tx:'Die Anzeigetafel zeigt eine Zahlenreihe:\n\n2 · 3 · 5 · 9 · 17 · ?\n\nWelche Zahl kommt als Nächstes?',hi:'Schaut euch die Abstände zwischen den Zahlen an: 1, 2, 4, 8, …'},
  {ti:'Die letzte Tür',k:'text',sol:'Loch\nein Loch\ndas Loch\nGrube\nGraben',tx:'Auf der letzten Tür steht in großen Buchstaben:\n\n„Je mehr man davon wegnimmt, desto größer wird es.“\n\nWas ist gemeint?',hi:'Denkt an eine Schaufel und einen Sandkasten.'}]}};
/* Mathe-Escape-Rooms (Kategorie Mathe-Spiele) */
const MATH=[{name:'Der Tresor von Professor Pi',d:{mins:15,
  intro:'Professor Pi hat seinen Tresor mit sieben Matheschlössern gesichert. Darin liegt die Lösung für die nächste Klassenarbeit … Knackt alle Schlösser, bevor die Zeit abläuft!',
  outro:'Der Tresor springt auf! Darin liegt ein Zettel: „Wer so gut rechnet, braucht keine Lösungen.“ 😄',
  stages:[
  {ti:'Das erste Schloss',k:'code',sol:'217',tx:'Drei Ziffern:\n• Die erste ist die kleinste Primzahl.\n• Die zweite ist 3² − 2³.\n• Die dritte ist die Hälfte von 14.',hi:'Die kleinste Primzahl ist 2. 3² = 9 und 2³ = 8.'},
  {ti:'Die Tafel',k:'text',sol:'sechs\n6',tx:'An der Tafel steht: 4x + 7 = 31\n\nDas Lösungswort ist x – als Zahl oder als Wort.',hi:'Zieht erst 7 ab, dann teilt durch 4.'},
  {ti:'Der Preis',k:'choice',sol:'* 75 €\n80 €\n70 €\n85 €',tx:'Eine Jacke kostet 80 €. Im Schlussverkauf wird sie um 25 % billiger. Danach wird der neue Preis wieder um 25 % erhöht.\n\nWas kostet die Jacke jetzt?',hi:'25 % von 80 € sind 20 €. Rechnet dann 25 % vom neuen Preis.'},
  {ti:'Die Zahlenleiter',k:'order',sol:'−2,5\n1/3\n0,4\n3/4\n1,2',tx:'Die Leiter fährt nur aus, wenn ihr die Zahlen vom kleinsten zum größten Wert antippt.',hi:'1/3 ist ungefähr 0,33 und 3/4 ist 0,75.'},
  {ti:'Das Dreieck',k:'code',sol:'65',tx:'Auf dem Tresor ist ein Dreieck eingraviert. Der Winkel α ist 47° groß, β ist 68° groß.\n\nWie groß ist γ (in Grad)?',hi:'Die Winkelsumme im Dreieck beträgt 180°.'},
  {ti:'Die Folge',k:'code',sol:'21',tx:'1 · 1 · 2 · 3 · 5 · 8 · 13 · ?\n\nWelche Zahl kommt als Nächstes?',hi:'Jede Zahl ist die Summe der beiden Zahlen davor.'},
  {ti:'Die letzte Tür',k:'code',sol:'12',tx:'„Multipliziert man mich mit mir selbst, erhält man 144. Teilt man mich durch 3, erhält man 4.“\n\nWelche Zahl bin ich?',hi:'Welche Zahl mal sich selbst ergibt 144?'}]}},
 {name:'Flucht aus dem Zahlenlabor',d:{mins:15,
  intro:'Ein Experiment im Zahlenlabor ist schiefgegangen, und alle Türen haben sich verriegelt! Nur wer die Matheschlösser knackt, kommt wieder heraus.',
  outro:'Die Labortür gleitet auf. Ihr seid frei – und echte Mathe-Profis! 🎉',
  stages:[
  {ti:'Das Labor-Schloss',k:'code',sol:'671',tx:'Drei Ziffern:\n• Die erste: 7 · 8 − 50\n• Die zweite: 63 : 9\n• Die dritte: 2 + 3 · 2 − 7',hi:'Punkt vor Strich: erst malnehmen, dann plus und minus.'},
  {ti:'Die Brüche',k:'choice',sol:'1/2\n* 3/4\n2/3\n5/8',tx:'Auf vier Reagenzgläsern stehen Brüche. Nur das Glas mit dem größten Bruch öffnet die Klappe.\n\nWelcher Bruch ist am größten?',hi:'Macht alle Brüche gleichnamig, zum Beispiel mit dem Nenner 24.'},
  {ti:'Die Form',k:'text',sol:'Quadrat\nein Quadrat\ndas Quadrat',tx:'Auf dem Bildschirm blinkt:\n„Ich habe vier gleich lange Seiten und vier rechte Winkel.“\n\nWie heiße ich?',hi:'Ein besonderes Rechteck.'},
  {ti:'Das Maßband',k:'order',sol:'5 mm\n3 cm\n1 dm\n50 cm\n2 m',tx:'Sortiert die Längen von kurz nach lang.',hi:'1 dm = 10 cm, 1 m = 100 cm.'},
  {ti:'Der Zaun',k:'code',sol:'24',tx:'Das Versuchsbeet ist ein Rechteck: 7 cm lang und 5 cm breit.\n\nWie lang ist der Umfang in cm?',hi:'Umfang = 2 · Länge + 2 · Breite.'},
  {ti:'Die Folge',k:'code',sol:'48',tx:'3 · 6 · 12 · 24 · ?\n\nWelche Zahl kommt als Nächstes?',hi:'Jede Zahl ist doppelt so groß wie die davor.'},
  {ti:'Der Ausgang',k:'code',sol:'15',tx:'„Ich bin eine Zahl zwischen 10 und 20. Ich bin durch 3 und durch 5 teilbar.“\n\nWelche Zahl bin ich?',hi:'Die Zahl ist ein Vielfaches von 3 · 5.'}]}}];
MATH.forEach(s=>Z.late('mesc',s.name));
const lines=s=>String(s||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean);

/* ---------- Editor ---------- */
let E=null;
function editor(it){E=it;const d=it.d;Z.page(`${Z.editHead(it)}
  <div class="row" style="margin-top:12px"><label class="radio" style="font-size:16px">⏱ Zeit <select data-ef="mins" style="min-height:44px;width:auto">${MINS.map(m=>`<option value="${m}"${m===d.mins?' selected':''}>${m} Minuten</option>`).join('')}</select></label></div>
  <label style="margin-top:12px">Einleitung (die Geschichte zum Start)</label><textarea data-ef="intro" rows="3" maxlength="800">${esc(d.intro)}</textarea>
  <div id="stages">${d.stages.map((s,k)=>stCard(s,k)).join('')}</div>
  <div class="row" style="margin-top:16px"><button class="violet" data-act="eAdd">+ Rätsel</button></div>
  <label style="margin-top:16px">Schluss (wenn alle Rätsel gelöst sind)</label><textarea data-ef="outro" rows="2" maxlength="400">${esc(d.outro)}</textarea>
  ${Z.editFoot(it)}`)}
function stCard(s,k){const h=KIND_HELP[s.k]||KIND_HELP.text;return `<div class="qe" data-k="${k}"><div class="row"><b style="font-size:22px">${k+1}.</b>
  <input data-ef="ti" value="${esc(s.ti)}" maxlength="60" placeholder="Titel, z. B. Das Zahlenschloss" class="grow" style="min-height:44px">
  <button class="s" data-act="eMv" data-d="-1"${k?'':' disabled'} aria-label="Nach oben">↑</button><button class="s" data-act="eMv" data-d="1" aria-label="Nach unten">↓</button><button class="s" data-act="eDel" aria-label="Rätsel löschen">🗑</button></div>
  <textarea data-ef="tx" rows="4" maxlength="1200" placeholder="Rätseltext" style="margin-top:10px">${esc(s.tx)}</textarea>
  <div class="row" style="margin-top:10px"><label class="radio" style="font-size:16px">Art <select data-ef="k" style="min-height:44px;width:auto">${KINDS.map(([v,l])=>`<option value="${v}"${v===s.k?' selected':''}>${l}</option>`).join('')}</select></label></div>
  <label style="margin-top:8px">${esc(h[0])}</label><textarea data-ef="sol" rows="${s.k==='code'?1:4}" maxlength="800" placeholder="${esc(h[1])}">${esc(s.sol)}</textarea>
  <label style="margin-top:8px">💡 Tipp (kostet die Teams 1 Minute)</label><input data-ef="hi" value="${esc(s.hi)}" maxlength="300" placeholder="optional"></div>`}
const onEdit=e=>{const el=e.target,f=el.dataset.ef;if(!f||!E||Z.T.where!=='edit')return;
  if(f==='mins')E.d.mins=+el.value;else if(f==='intro'||f==='outro')E.d[f]=el.value;
  else{const card=el.closest('.qe');if(!card)return;const s=E.d.stages[+card.dataset.k];s[f]=el.value;
    if(f==='k'&&e.type==='change'){Z.saveItem(E);const y=scrollY;editor(E);scrollTo(0,y);return}}
  Z.saveItem(E)};
app.addEventListener('input',onEdit);app.addEventListener('change',onEdit);
acts.eAdd=()=>{if(E.d.stages.length>=30)return;E.d.stages.push(blankStage());Z.saveItem(E);editor(E);const l=app.querySelectorAll('.qe');const t=l[l.length-1];if(t){t.scrollIntoView({block:'center'});t.querySelector('input').focus()}};
acts.eMv=(d,b)=>{const k=+b.closest('.qe').dataset.k,n=k+(+d.d),a=E.d.stages;if(n<0||n>=a.length)return;[a[k],a[n]]=[a[n],a[k]];Z.saveItem(E);const y=scrollY;editor(E);scrollTo(0,y)};
acts.eDel=(d,b)=>{const k=+b.closest('.qe').dataset.k;E.d.stages.splice(k,1);Z.saveItem(E);const y=scrollY;editor(E);scrollTo(0,y)};

/* Für das Spiel: Lösungen nur als Prüfsumme an die Team-iPads geben */
async function prepare(d,id){const errs=[];const H=(i,v)=>Z.sha(id+'|'+i+'|'+norm(v));
  const st=await Promise.all((d.stages||[]).map(async(s,i)=>{const L=lines(s.sol),o={ti:String(s.ti||'Rätsel '+(i+1)).slice(0,60),tx:String(s.tx||'').slice(0,1200),k:s.k,hi:String(s.hi||'').slice(0,300),o:[],hs:[],len:0};
    const bad=t=>errs.push('Rätsel '+(i+1)+': '+t);
    if(!o.tx.trim())bad('Der Rätseltext fehlt.');
    if(s.k==='text'){if(!L.length)bad('Bitte mindestens eine Lösung eintragen.');o.hs=await Promise.all(L.map(v=>H(i,v)))}
    else if(s.k==='code'){const c=String(s.sol||'').replace(/\s/g,'');if(!/^\d{1,8}$/.test(c))bad('Der Zahlencode darf nur 1 bis 8 Ziffern haben.');o.len=c.length;o.hs=[await H(i,c)]}
    else if(s.k==='choice'){const r=L.findIndex(v=>v.startsWith('*'));o.o=L.map(v=>v.replace(/^\*\s*/,''));
      if(o.o.length<2)bad('Bitte mindestens 2 Antworten.');if(r<0)bad('Die richtige Antwort mit * markieren.');o.hs=[await H(i,String(r))]}
    else if(s.k==='order'){if(L.length<2)bad('Bitte mindestens 2 Begriffe.');let idx=L.map((_,j)=>j);
      for(let t=0;t<10;t++){idx=Z.shuffle(idx);if(idx.some((v,j)=>v!==j))break}
      o.o=idx.map(j=>L[j]);/* richtige Reihenfolge als Positionen in der gemischten Liste */
      const want=L.map((_,j)=>idx.indexOf(j)).join(',');o.hs=[await H(i,want)]}
    else bad('Unbekannte Art.');
    return o}));
  if(!st.length)errs.push('Der Escape-Room hat noch keine Rätsel.');
  return {errs,d:{mins:d.mins||15,intro:String(d.intro||'').slice(0,800),outro:String(d.outro||'').slice(0,400),st}}}

/* ---------- Lehrer ---------- */
const N=G=>G.d.st.length;
function next(G){if(G.ph!=='lobby')return Z.finish();
  G.prev={};G.n=0;G.ph='q';G.view='';G.t0=Date.now();G.reach={};G.hints={};Z.saveG();Z.T.draw();Z.pushSafe(true)}
function onTeams(G,teams){if(G.ph!=='q')return false;G.reach=G.reach||{};G.hints=G.hints||{};
  Object.entries(teams).forEach(([id,x])=>{const st=x.st||0;G.hints[id]=x.h||0;
    if(x.at&&st>((G.reach[id]||{}).st||0))G.reach[id]={st,at:x.at.toMillis()}});Z.saveG();
  const ids=Object.keys(teams);if(ids.length&&ids.every(id=>(G.reach[id]||{}).st>=N(G))){Z.finish();return true}return false}
function timeOf(G,id){const r=(G.reach||{})[id];if(!r)return null;return Math.max(0,r.at-(G.stMs||r.at))+((G.hints||{})[id]||0)*HINT_MS}
function score(G,id){const r=(G.reach||{})[id]||{st:0},t=timeOf(G,id),n=N(G),h=(G.hints||{})[id]||0;
  const p=r.st*100000-(t==null?99999:Math.min(99999,Math.round(t/1000)));
  const label=(r.st>=n?'✓ '+mmss(t):r.st+'/'+n+' Rätsel')+(h?` <small class="mute">(${h} ${plural(h,'Tipp','Tipps')})</small>`:'');
  return {p,label}}
function tDraw(G){const teams=Z.teams(),ids=Object.keys(teams),n=N(G);
  const rows=ids.map(id=>({id,st:((G.reach||{})[id]||{}).st||0,h:(G.hints||{})[id]||0})).sort((a,b)=>Z.standings().r[a.id]-Z.standings().r[b.id]);
  Z.page(`<div class="top"><h2>🔐 ${esc(G.name)}</h2><div class="clock" id="clk">${mmss(G.d.mins*60000)}</div></div>
    ${rows.map(x=>`<div class="trow"><span class="nm">${Z.tName(x.id)}</span><div class="prog${x.st>=n?' fin':''}">${G.d.st.map((_,i)=>`<i class="${i<x.st?'on':''}"></i>`).join('')}</div>
      <span style="min-width:150px;text-align:right;font-weight:600">${x.st>=n?'🎉 '+mmss(timeOf(G,x.id)):'Rätsel '+(x.st+1)+' von '+n}${x.h?' · 💡'+x.h:''}</span></div>`).join('')||'<p class="mute">Keine Teams.</p>'}
    <div id="live"></div>
    <div class="row" style="margin-top:22px"><span class="grow mute">Ein Tipp kostet 1 Minute. Sieger: die meisten gelösten Rätsel, dann die kürzeste Zeit.</span><button class="gold" data-act="eEnd" id="eEnd">Spiel beenden</button></div>`,{foot:false});
  const total=G.d.mins*60000;
  Z.setTick(()=>{const left=G.t0+total-Date.now(),c=app.querySelector('#clk');if(!c)return Z.clearTick();c.textContent=mmss(left);c.classList.toggle('low',left<60000);
    if(left<-GRACE){Z.clearTick();Z.finish()}},500)}
acts.eEnd=(d,b)=>{if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent='Wirklich beenden?';return}Z.finish()};

/* ---------- Schüler ---------- */
const ES=St=>{St.es=St.es||{st:0,h:0,hints:{},intro:false,lock:0,ord:[],code:[]};return St.es};
function sDraw(R,St){const x=R.x||{},stages=x.st||[],n=stages.length,es=ES(St);
  if(R.ph!=='q'){Z.page(`${Z.myTop()}<div class="center" style="margin:auto"><h2>Gleich geht's weiter …</h2></div>`);return}
  St.seen=St.seen||{};if(!St.seen[0]){St.seen[0]=Date.now();Z.saveSt()}
  const end=St.seen[0]+R.s*1000,over=Date.now()>=end;
  const clock=`<div class="clock" id="clk" style="font-size:44px">${mmss(end-Date.now())}</div>`;
  const top=`<div class="top"><span class="pill">${esc(St.e)} ${esc(St.t)}</span>${clock}<span class="pill">${Math.min(es.st+1,n)} / ${n}</span></div>`;
  let body='';
  if(!es.intro)body=`<div class="card stack center" style="margin:auto 0;max-width:760px;align-self:center"><div style="font-size:64px">🔐</div><div class="story">${esc(x.intro)}</div>
      <button class="big gold" data-act="eIntro" style="align-self:center">Los geht's!</button></div>`;
  else if(es.st>=n)body=`<div class="center stack pop" style="margin:auto"><div style="font-size:84px">🔓</div><h1>Geschafft!</h1><div class="story">${esc(x.outro)}</div>
      <p class="mute">Wartet, bis alle fertig sind. Die Rangliste kommt am Lehrer-iPad.</p></div>`;
  else if(over)body=`<div class="center stack" style="margin:auto"><div style="font-size:84px">⌛</div><h1>Die Zeit ist um!</h1><p class="mute">Ihr habt ${es.st} von ${n} Rätseln gelöst.</p></div>`;
  else{const s=stages[es.st],i=es.st;
    body=`<div class="card stack" id="stage" style="max-width:820px;width:100%;align-self:center">
      <div class="mute" style="font-weight:600">Rätsel ${i+1} von ${n}</div><h2>${esc(s.ti)}</h2><div class="story">${esc(s.tx)}</div>
      <div id="puz">${puzzle(s,es)}</div><div id="fb"></div>
      ${s.hi?(es.hints[i]?`<div class="msg ok">💡 ${esc(s.hi)}</div>`:`<button class="s" data-act="eHint" style="align-self:flex-start">💡 Tipp anzeigen (+1 Minute)</button>`):''}</div>`}
  Z.page(`${top}${body}<div id="live"></div>`,{foot:false});
  const upd=()=>{const c=app.querySelector('#clk');if(!c)return Z.clearTick();const left=end-Date.now();c.textContent=mmss(left);c.classList.toggle('low',left<60000);
    if(left<=0&&es.intro&&es.st<n){Z.clearTick();sDraw(Z.R(),St)}
    const lk=app.querySelector('[data-act=eCheck]');if(lk&&es.lock){const w=es.lock-Date.now();if(w>0){lk.disabled=true;lk.dataset.lbl=lk.dataset.lbl||lk.textContent;lk.textContent='Warten … '+Math.ceil(w/1000)+' s'}else{es.lock=0;lk.disabled=false;if(lk.dataset.lbl)lk.textContent=lk.dataset.lbl}}
    app.querySelectorAll('.opts button').forEach(b=>b.disabled=es.lock>Date.now())};
  upd();Z.setTick(upd,250);
  const inp=app.querySelector('#sol');if(inp){inp.onkeydown=e=>{if(e.key==='Enter')acts.eCheck()};setTimeout(()=>inp.focus(),50)}}
function puzzle(s,es){
  if(s.k==='text')return `<div class="row"><input id="sol" class="grow" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Lösungswort" style="font-size:26px"><button class="gold" data-act="eCheck">Prüfen 🔑</button></div>`;
  if(s.k==='code'){if(es.code.length!==s.len)es.code=Array(s.len).fill(0);
    return `<div class="wheels">${es.code.map((v,j)=>`<div class="wheel"><button data-act="eWheel" data-j="${j}" data-d="1" aria-label="Ziffer ${j+1} hoch">▲</button><b>${v}</b><button data-act="eWheel" data-j="${j}" data-d="-1" aria-label="Ziffer ${j+1} runter">▼</button></div>`).join('')}</div>
      <div class="center" style="margin-top:14px"><button class="big gold" data-act="eCheck">Öffnen 🔓</button></div>`}
  if(s.k==='choice')return `<div class="opts">${s.o.map((o,j)=>`<button data-act="eChoice" data-j="${j}">${esc(o)}</button>`).join('')}</div>`;
  if(s.k==='order'){const ord=es.ord;return `<div class="stack order">${s.o.map((o,j)=>{const p=ord.indexOf(j);return `<button data-act="eOrd" data-j="${j}" class="${p>=0?'on':''}"><span>${esc(o)}</span><span class="no">${p>=0?p+1:''}</span></button>`}).join('')}</div>
      <div class="row" style="margin-top:12px"><button class="s" data-act="eOrdReset">Neu sortieren</button><span class="grow"></span><button class="gold" data-act="eCheck"${ord.length===s.o.length?'':' disabled'}>Prüfen 🔑</button></div>`}
  return ''}
acts.eIntro=()=>{const St=Z.St();ES(St).intro=true;Z.saveSt();sDraw(Z.R(),St)};
acts.eWheel=d=>{const es=ES(Z.St());const j=+d.j;es.code[j]=(es.code[j]+(+d.d)+10)%10;Z.saveSt();const b=app.querySelectorAll('.wheel b')[j];if(b)b.textContent=es.code[j]};
acts.eOrd=d=>{const es=ES(Z.St()),j=+d.j;const p=es.ord.indexOf(j);if(p>=0)es.ord.splice(p);else es.ord.push(j);Z.saveSt();redrawPuz()};
acts.eOrdReset=()=>{ES(Z.St()).ord=[];Z.saveSt();redrawPuz()};
acts.eChoice=d=>check(d.j);
acts.eCheck=()=>{const R=Z.R(),St=Z.St(),es=ES(St),s=R.x.st[es.st];let v='';
  if(s.k==='text')v=(app.querySelector('#sol')||{}).value||'';else if(s.k==='code')v=es.code.join('');else if(s.k==='order')v=es.ord.join(',');
  check(v)};
function redrawPuz(){const R=Z.R(),es=ES(Z.St());const p=app.querySelector('#puz');if(p)p.innerHTML=puzzle(R.x.st[es.st],es)}
async function check(v){const R=Z.R(),St=Z.St(),es=ES(St),i=es.st,s=R.x.st[i];if(!s||es.lock>Date.now())return;
  if(!String(v).trim())return;
  const h=await Z.sha(St.id+'|'+i+'|'+norm(v));
  if(s.hs.includes(h)){es.st=i+1;es.ord=[];es.code=[];es.lock=0;Z.saveSt();Z.beep(150,880);
    const st=app.querySelector('#stage');if(st)st.innerHTML=`<div class="center stack pop" style="padding:30px 0"><div style="font-size:84px">🔓</div><h1>Richtig!</h1><p class="mute">${es.st<R.x.st.length?'Das nächste Schloss wartet …':''}</p></div>`;
    Z.teamWrite({n:0,st:es.st,h:es.h}).catch(Z.liveMsg);
    setTimeout(()=>sDraw(Z.R(),St),1300)}
  else{es.wrong=(es.wrong||0)+1;es.lock=Date.now()+5000;Z.saveSt();Z.beep(250,200);
    const st=app.querySelector('#stage');if(st){st.classList.remove('shake');void st.offsetWidth;st.classList.add('shake')}
    const fb=app.querySelector('#fb');if(fb)fb.innerHTML='<div class="msg err">Leider falsch. In 5 Sekunden könnt ihr es nochmal versuchen.</div>'}}
acts.eHint=()=>{const St=Z.St(),es=ES(St);if(es.hints[es.st])return;es.hints[es.st]=true;es.h++;Z.saveSt();Z.teamWrite({n:0,st:es.st,h:es.h}).catch(Z.liveMsg);sDraw(Z.R(),St)};

const ESC={type:'esc',label:'Escape-Room',icon:'🔐',desc:'Rätsel lösen, Schlösser knacken, schneller als die anderen',newName:'Neuer Escape-Room',
  samples:[SAMPLE],blank:()=>({mins:15,intro:'',outro:'Geschafft! Ihr seid frei! 🎉',stages:[blankStage()]}),
  summary:d=>{const n=(d.stages||[]).length;return n+' '+plural(n,'Rätsel','Rätsel')+' · '+(d.mins||15)+' Minuten'},
  editor,prepare,count:()=>1,
  round:G=>{const o={x:{intro:G.d.intro,outro:G.d.outro,st:G.d.st}};if(G.ph!=='lobby')o.s=G.d.mins*60;o.n=Math.max(0,G.n);return o},
  next,onTeams,tDraw,score,isLast:()=>true,progressText:G=>G.name,nextLabel:'Endergebnis',
  sDraw,busy:()=>true,endLine:(R,St)=>{const es=St.es||{st:0},n=(R.x&&R.x.st||[]).length;return `<h2 class="mute">${es.st} von ${n} Rätseln gelöst</h2>`}};
/* Einzelspiele ohne Live-Modus (nur Escape-Room-Rubrik, nicht Mathe) */
Z.register(Object.assign({},ESC,{solo:[{name:'Escape-Game: Cybermobbing',icon:'📱',desc:'IT Modul 1.4 · Durchs Schulhaus laufen, Stationen lösen, Code für die Ausgangstür finden',href:'einzeln/cybermobbing.html'},{name:'Escape aus der Gruselvilla',icon:'🏚️',desc:'Ausgrenzung, Mobbing & Cybermobbing · Pixel-Abenteuer als Werwolf oder Vampirin, interaktive Rätsel, kein Zeitlimit',href:'einzeln/gruselvilla.html'}]}));
/* Gleiche Spielart, eigene Kachel in den Mathe-Spielen */
Z.register(Object.assign({},ESC,{ord:7,type:'mesc',group:'mathe',label:'Mathe-Escape-Room',icon:'🔢',desc:'Matherätsel knacken die Zahlenschlösser – live sieht man, wer wie weit ist',newName:'Neuer Mathe-Escape-Room',
  intro:'Wie der Escape-Room, nur mit Matheaufgaben: Gleichungen, Brüche, Prozent, Geometrie und Zahlenfolgen.',samples:MATH}));
})();
