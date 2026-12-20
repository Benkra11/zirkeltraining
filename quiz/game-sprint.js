/* Mathe-Spiel Kopfrechen-Sprint: In einer Minute so viele Aufgaben wie möglich.
   Alle Teams bekommen dieselben Aufgaben (gleicher Startwert), das Lehrer-iPad zeigt ein Balkenrennen. */
(()=>{
const {esc,fmt,plural,acts,app}=Z,M=Z.M;
const SECS=[30,45,60,90,120,180];
const GRACE=4000;
const SAMPLES=[
  {name:'Einmaleins-Sprint',d:{levels:['mul','div'],secs:60,rounds:3}},
  {name:'Fit in Klasse 5/6',d:{levels:['pm100','mul2','ord','frac'],secs:60,rounds:3}},
  {name:'Profi-Sprint (ab Klasse 7)',d:{levels:['neg','pct','sq','pot','eq','dec'],secs:90,rounds:2}}];
SAMPLES.forEach(s=>Z.late('sprint',s.name));

/* ---------- Editor ---------- */
let E=null;
function editor(it){E=it;const d=it.d;Z.page(`${Z.editHead(it)}
  <label style="margin-top:14px">Aufgabenbereiche (antippen, mehrere möglich – werden gemischt)</label><div id="lv">${M.levelPicker(d.levels,'data-act="spLv" data-l')}</div>
  <div class="row" style="margin-top:14px;gap:18px">
    <label class="radio" style="font-size:16px">⏱ Zeit pro Runde <select data-pf="secs" style="min-height:44px;width:auto">${SECS.map(s=>`<option value="${s}"${s===d.secs?' selected':''}>${s<60?s+' s':s/60+' Min'}</option>`).join('')}</select></label>
    <label class="radio" style="font-size:16px">Runden <select data-pf="rounds" style="min-height:44px;width:auto">${[1,2,3,4,5].map(n=>`<option value="${n}"${n===d.rounds?' selected':''}>${n}</option>`).join('')}</select></label></div>
  <div class="card" style="margin-top:16px"><div class="mute" style="font-size:15px;margin-bottom:6px">Beispielaufgaben</div><div id="spEx" style="font-size:22px"></div></div>
  <p class="mute" style="font-size:15px;margin-top:14px">Jede richtige Aufgabe zählt einen Punkt. Alle Teams bekommen dieselben Aufgaben in derselben Reihenfolge, in jeder Runde neue.</p>
  ${Z.editFoot(it)}`);ex()}
function ex(){const el=app.querySelector('#spEx');if(!el)return;const s=Math.random().toString(36);el.textContent=E.d.levels.length?[0,1,2,3,4].map(i=>{const t=M.task(E.d.levels,s,i);return t.q+' = '+M.fmt(t.a)}).join('   ·   '):'Bitte mindestens einen Bereich wählen.'}
acts.spLv=d=>{const a=E.d.levels,i=a.indexOf(d.l);if(i>=0)a.splice(i,1);else a.push(d.l);Z.saveItem(E);app.querySelector('#lv').innerHTML=M.levelPicker(a,'data-act="spLv" data-l');ex()};
const onEdit=e=>{const el=e.target,f=el.dataset.pf;if(!f||!E||Z.T.where!=='edit')return;E.d[f]=+el.value;Z.saveItem(E)};
app.addEventListener('change',onEdit);
function prepare(d){const errs=[];const levels=(d.levels||[]).filter(l=>M.LV[l]);if(!levels.length)errs.push('Bitte mindestens einen Aufgabenbereich wählen.');
  return {errs,d:{levels,secs:d.secs||60,rounds:d.rounds||3}}}

/* ---------- Lehrer ---------- */
function next(G){if(G.ph!=='lobby'&&G.n+1>=G.d.rounds)return Z.finish();
  if(G.n>=0)Z.rememberRanks();else G.prev={};
  G.n++;G.ph='q';G.view='';G.t0=Date.now();G.cnt={};Z.saveG();Z.T.draw();Z.pushSafe(true)}
function onTeams(G,teams){if(G.ph!=='q')return false;G.cnt=G.cnt||{};
  Object.entries(teams).forEach(([id,x])=>{if(x.n===G.n&&typeof x.num==='number')G.cnt[id]=Math.max(G.cnt[id]||0,Math.round(x.num))});Z.saveG();return false}
function endRound(G){if(G.ph!=='q')return;Z.clearTick();onTeams(G,Z.teams());
  Object.keys(Z.teams()).forEach(id=>{const p=G.cnt[id]||0;G.last[id]=p;G.tot[id]=(G.tot[id]||0)+p});
  G.ph='rev';G.view='rank';Z.saveG();Z.beep(400,660);Z.T.draw();Z.pushSafe(false)}
acts.spEnd=()=>endRound(Z.G());
function race(G,ids,vals){const max=Math.max(5,...ids.map(id=>vals[id]||0));const order=ids.slice().sort((a,b)=>(vals[b]||0)-(vals[a]||0));
  return `<div class="race">${order.map((id,k)=>{const v=vals[id]||0,t=Z.teams()[id]||{};return `<div class="lane"><span class="nm">${Z.tName(id)}</span><div class="track"><div class="bar c${k%4+1}" style="width:${Math.max(4,v/max*100)}%"><span>${esc(t.e||'')}</span></div></div><b>${v}</b></div>`}).join('')||'<p class="mute">Keine Teams.</p>'}</div>`}
function tDraw(G){const ids=Object.keys(Z.teams());
  if(G.ph==='q'){
    if(!app.querySelector('#sp')||+app.querySelector('#sp').dataset.n!==G.n){Z.page(`<div id="sp" data-n="${G.n}">
      <div class="top"><span class="pill">Runde ${G.n+1} / ${G.d.rounds}</span><h2>⚡ Kopfrechen-Sprint</h2><div class="ring" id="ring"><b id="rs"></b></div></div>
      <div class="center mute" style="margin-bottom:12px">${esc(G.d.levels.map(l=>M.LV[l].label).join(' · '))}</div>
      <div id="race"></div><div id="live"></div>
      <div class="row" style="margin-top:22px"><span class="grow mute">Jede richtige Aufgabe = 1 Punkt</span><button class="gold" data-act="spEnd">Runde beenden</button></div></div>`,{foot:false});
      Z.setTick(()=>{const tot=G.d.secs*1000,left=G.t0+tot-Date.now(),r=app.querySelector('#ring');if(!r)return Z.clearTick();
        r.style.setProperty('--p',Math.max(0,left/tot));app.querySelector('#rs').textContent=Math.max(0,Math.ceil(left/1000));
        if(left<-GRACE)endRound(G)},250)}
    app.querySelector('#race').innerHTML=race(G,ids,G.cnt||{});return}
  Z.page(`<div class="top"><h2>Ergebnis Runde ${G.n+1}</h2><span class="pill">Runde ${G.n+1} / ${G.d.rounds}</span></div>${race(G,ids,G.last)}
    <div class="row" style="margin-top:22px;justify-content:flex-end"><button class="big gold" data-act="showRank">Rangliste 🏆</button></div>`,{foot:false})}

/* ---------- Schüler ---------- */
const SP=(St,n)=>{St.sp=St.sp||{};St.sp[n]=St.sp[n]||{i:0,c:0};return St.sp[n]};
let wT=null,lastW=0;
function write(force){const R=Z.R(),St=Z.St();if(!R||R.ph!=='q')return;const me=SP(St,R.n);clearTimeout(wT);
  const go=()=>{lastW=Date.now();Z.teamWrite({n:R.n,num:me.c}).catch(e=>{if(!(e.code||'').includes('permission'))Z.liveMsg(e)})};
  const wait=900-(Date.now()-lastW);if(force||wait<=0)go();else wT=setTimeout(go,wait)}
function sDraw(R,St){const n=R.n,me=SP(St,n),lv=(R.x||{}).lv||[];
  if(R.ph==='q'){St.seen=St.seen||{};if(!St.seen[n]){St.seen[n]=Date.now();Z.saveSt()}const end=St.seen[n]+R.s*1000;
    if(Date.now()>=end){Z.page(`${Z.myTop()}<div class="center stack" style="margin:auto"><div style="font-size:84px">⏱</div><h1>Zeit um!</h1><h2 class="mute">${me.c} ${plural(me.c,'Aufgabe','Aufgaben')} gelöst</h2><p class="mute">Gleich kommt das Ergebnis.</p></div><div id="live"></div>`);write(true);return}
    const t=M.task(lv,St.id+'|'+n,me.i);
    Z.page(`<div style="display:flex;flex-direction:column;flex:1;padding-bottom:12px"><div class="top"><span class="pill">${esc(St.e)} ${esc(St.t)}</span><div class="ring" id="ring"><b id="rs"></b></div><span class="pill" style="font-size:22px">✓ <span id="spC">${me.c}</span></span></div>
      <div class="mtask" id="spT">${esc(t.q)} =</div><div class="mdisp empty" id="spD">?</div><div id="spF" class="center" style="min-height:30px"></div>
      ${M.pad('spPad')}<div class="center" style="margin-top:10px"><button class="s" data-act="spSkip">Überspringen ⏭</button></div><div id="live"></div></div>`,{foot:false});
    M.bindPad(app.querySelector('#spD'),v=>answer(v));
    const upd=()=>{const left=end-Date.now(),r=app.querySelector('#ring');if(!r)return Z.clearTick();r.style.setProperty('--p',Math.max(0,left/(R.s*1000)));app.querySelector('#rs').textContent=Math.max(0,Math.ceil(left/1000));
      if(left<=0){Z.clearTick();sDraw(Z.R(),St)}};upd();Z.setTick(upd,250);return}
  if(R.ph==='rev'){write(true);const m=Z.myRank();
    Z.page(`${Z.myTop()}<div class="stack" style="margin:auto 0;width:100%;max-width:640px;align-self:center">
      <div class="result yes pop"><b>${m.last} ${plural(m.last,'Aufgabe','Aufgaben')} richtig</b></div>
      <div class="row" style="justify-content:center;gap:16px"><span class="pill" style="font-size:24px">Platz ${m.rank} von ${m.of}</span><span class="pill" style="font-size:24px">${fmt(m.pts)} insgesamt</span></div>
      <p class="center mute">Schaut nach vorne – gleich geht's weiter.</p></div><div id="live"></div>`)}}
function nextTask(St,R,me){const t=M.task((R.x||{}).lv||[],St.id+'|'+R.n,me.i);const el=app.querySelector('#spT');if(el){el.textContent=t.q+' =';el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop')}M.padSet('')}
function answer(v){const R=Z.R(),St=Z.St();if(!R||R.ph!=='q'||!v)return;const me=SP(St,R.n);if(Date.now()>St.seen[R.n]+R.s*1000)return;
  const t=M.task((R.x||{}).lv||[],St.id+'|'+R.n,me.i),f=app.querySelector('#spF');
  if(M.same(M.num(v),t.a)){me.c++;me.i++;Z.saveSt();Z.beep(80,880);app.querySelector('#spC').textContent=me.c;if(f)f.innerHTML='<b style="color:var(--ok);font-size:24px">Richtig! ✓</b>';nextTask(St,R,me);write()}
  else{Z.beep(150,200);const d=app.querySelector('#spD');d.classList.remove('shake');void d.offsetWidth;d.classList.add('shake');M.padSet('');if(f)f.innerHTML='<b style="color:var(--bad);font-size:24px">Nochmal!</b>'}}
acts.spSkip=()=>{const R=Z.R(),St=Z.St();if(!R||R.ph!=='q')return;const me=SP(St,R.n);me.i++;Z.saveSt();const f=app.querySelector('#spF');if(f)f.innerHTML='';nextTask(St,R,me)};

Z.register({endBtn:true,ord:1,type:'sprint',group:'mathe',label:'Kopfrechen-Sprint',icon:'⚡',desc:'In 60 Sekunden so viele Aufgaben wie möglich – live als Balkenrennen',newName:'Neuer Sprint',
  intro:'Alle Teams rechnen gleichzeitig dieselben Aufgaben. Am Lehrer-iPad läuft ein Balkenrennen.',
  samples:SAMPLES,blank:()=>({levels:['mul'],secs:60,rounds:3}),
  summary:d=>(d.levels||[]).map(l=>M.LV[l]?M.LV[l].label.replace(/^\S+\s/,''):'').filter(Boolean).join(', ')+' · '+(d.rounds||3)+' '+plural(d.rounds||3,'Runde','Runden')+' à '+(d.secs<60?d.secs+' s':d.secs/60+' Min'),
  editor,prepare:async d=>prepare(d),count:G=>G.d.rounds,
  round:G=>{const o={};if(G.ph!=='lobby'&&G.n>=0){o.s=G.d.secs;o.x={lv:G.d.levels}}return o},
  next,onTeams,tDraw,score:(G,id)=>{const p=G.tot[id]||0;return {p,label:fmt(p)+' ✓'}},
  isLast:G=>G.n+1>=G.d.rounds,progressText:G=>'nach Runde '+(G.n+1)+' von '+G.d.rounds,nextLabel:'Nächste Runde ▶',backLabel:'← Balkenrennen',
  sDraw,busy:()=>false,endLine:(R,St,m)=>`<h2 class="mute">${fmt(m.pts)} Aufgaben gelöst</h2>`});
})();
