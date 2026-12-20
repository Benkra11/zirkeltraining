/* Mathe-Spiel Live-Statistik: Teams würfeln, messen oder zählen, am Lehrer-iPad wächst live ein Diagramm.
   Danach berechnen die Teams eine Kennzahl (Mittelwert, Median, Modalwert, Spannweite) und bekommen Punkte. */
(()=>{
const {esc,fmt,plural,acts,app}=Z,M=Z.M;
const ASK_S=90,GRACE=3000;
const KINDS={dice:'🎲 Würfeln',num:'🔢 Zahlen eingeben',cat:'📊 Kategorien zählen'};
const ASKS={'':'keine Frage (nur Diagramm)',mean:'Mittelwert',median:'Median (Zentralwert)',mode:'Modalwert (häufigster Wert)',range:'Spannweite'};
const FACES=['⚀','⚁','⚂','⚃','⚄','⚅'];
const SAMPLES=[
  {name:'Würfel-Experiment',d:{rounds:[
    {k:'dice',q:'Würfelt 20-mal mit einem Würfel und tippt jede Augenzahl an.',c:20,u:'',o:'',ask:'mean'},
    {k:'dice',q:'Noch einmal: 30 Würfe! Wird die Verteilung gleichmäßiger?',c:30,u:'',o:'',ask:'mode'}]}},
  {name:'Unsere Klasse in Zahlen',d:{rounds:[
    {k:'num',q:'Wie groß seid ihr? Jedes Teammitglied eine Zahl.',c:5,u:'cm',o:'',ask:'median'},
    {k:'num',q:'Wie viele Minuten braucht ihr morgens zur Schule?',c:5,u:'min',o:'',ask:'mean'},
    {k:'cat',q:'Wie kommt ihr zur Schule? Zählt in eurem Team.',c:5,u:'',o:'zu Fuß\nFahrrad\nBus/Bahn\nAuto',ask:'mode'},
    {k:'num',q:'Welche Schuhgröße habt ihr?',c:5,u:'',o:'',ask:'range'}]}}];
SAMPLES.forEach(s=>Z.late('stat',s.name));
const blankR=()=>({k:'num',q:'',c:5,u:'',o:'',ask:'mean'});
const optsOf=r=>String(r.o||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean).slice(0,8);

/* ---------- Kennzahlen und Diagramm ---------- */
function stats(k,h){/* h: {l:[Beschriftung], c:[Anzahl], vals:[Zahlen]} */
  if(k==='cat'){const max=Math.max(0,...h.c);return {N:h.c.reduce((a,b)=>a+b,0),mode:max?h.l.filter((_,i)=>h.c[i]===max):[]}}
  const v=h.vals.slice().sort((a,b)=>a-b),N=v.length;if(!N)return {N:0};
  const mean=v.reduce((a,b)=>a+b,0)/N,median=N%2?v[(N-1)/2]:(v[N/2-1]+v[N/2])/2;
  const cnt={};v.forEach(x=>cnt[x]=(cnt[x]||0)+1);const mx=Math.max(...Object.values(cnt));
  return {N,mean,median,mode:Object.keys(cnt).filter(x=>cnt[x]===mx).map(Number).sort((a,b)=>a-b),range:v[N-1]-v[0],min:v[0],max:v[N-1]}}
function hist(r,vs){/* vs: Liste der Team-Daten (Listen) */
  if(r.k==='dice'){const c=[0,0,0,0,0,0],vals=[];vs.forEach(v=>v.forEach((n,i)=>{if(i<6){c[i]+=n;for(let j=0;j<n;j++)vals.push(i+1)}}));return {l:['1','2','3','4','5','6'],c,vals}}
  if(r.k==='cat'){const o=optsOf(r),c=o.map(()=>0);vs.forEach(v=>v.forEach((n,i)=>{if(i<c.length)c[i]+=n}));return {l:o,c,vals:[]}}
  const vals=[];vs.forEach(v=>v.forEach(n=>{if(typeof n==='number'&&isFinite(n))vals.push(n)}));vals.sort((a,b)=>a-b);
  const d=[...new Set(vals)];if(d.length<=14)return {l:d.map(M.fmt),c:d.map(x=>vals.filter(y=>y===x).length),vals};
  const lo=vals[0],hi=vals[vals.length-1],raw=(hi-lo)/8,p=Math.pow(10,Math.floor(Math.log10(raw))),w=[1,2,2.5,5,10].map(f=>f*p).find(s=>s>=raw)||raw;
  const s0=Math.floor(lo/w)*w,nb=Math.floor((hi-s0)/w)+1,c=Array(nb).fill(0);vals.forEach(x=>c[Math.min(nb-1,Math.floor((x-s0)/w))]++);
  return {l:c.map((_,i)=>M.fmt(s0+i*w)+'–'+M.fmt(s0+(i+1)*w)),c,vals,bin:true}}
function chart(h,big){const max=Math.max(1,...h.c);
  return `<div class="chart${big?' big':''}">${h.c.map((n,i)=>`<div class="col"><b>${n||''}</b><div class="bar c${i%4+1}" style="height:${n/max*100}%"></div><span>${esc(h.l[i])}</span></div>`).join('')||'<p class="mute">Noch keine Daten.</p>'}</div>`}
function statTiles(r,s,hide){if(!s.N)return '';const u=r.u?' '+esc(r.u):'';const T=(k,l,v)=>`<div class="stile${hide===k?' ask':''}"><small>${l}</small><b>${hide===k?'?':v}</b></div>`;
  if(r.k==='cat')return `<div class="stiles">${T('N','Anzahl',s.N)}${T('mode','Modalwert',esc(s.mode.join(', ')))}</div>`;
  return `<div class="stiles">${T('N','Anzahl',s.N)}${T('mean','Mittelwert',M.fmt(Math.round(s.mean*100)/100)+u)}${T('median','Median',M.fmt(s.median)+u)}${T('mode','Modalwert',s.mode.length>3?'mehrere':s.mode.map(M.fmt).join(', ')+u)}${T('range','Spannweite',M.fmt(s.range)+u)}</div>`}

/* ---------- Editor ---------- */
let E=null;
function editor(it){E=it;Z.page(`${Z.editHead(it)}
  <div id="sts">${it.d.rounds.map((r,k)=>card(r,k)).join('')}</div>
  <div class="row" style="margin-top:16px"><button class="violet" data-act="stAdd">+ Runde</button></div>
  <p class="mute" style="font-size:15px;margin-top:14px">Ablauf je Runde: Die Teams sammeln Daten, das Diagramm wächst live. Dann tippen Sie auf „Daten fertig“, und die Teams berechnen die gewählte Kennzahl. Genau richtig (auf eine Stelle nach dem Komma) = 1000 Punkte, knapp daneben = 500.</p>
  ${Z.editFoot(it)}`)}
function card(r,k){return `<div class="qe" data-k="${k}"><div class="row"><b style="font-size:22px">${k+1}.</b>
  <select data-tf="k" style="min-height:44px;width:auto">${Object.entries(KINDS).map(([v,l])=>`<option value="${v}"${v===r.k?' selected':''}>${l}</option>`).join('')}</select><span class="grow"></span>
  <button class="s" data-act="stDel" aria-label="Runde löschen">🗑</button></div>
  <label style="margin-top:10px">Auftrag an die Teams</label><textarea data-tf="q" rows="2" maxlength="200">${esc(r.q)}</textarea>
  <div class="row" style="margin-top:10px;gap:16px"><label class="radio" style="font-size:16px">${r.k==='dice'?'Würfe pro Team':r.k==='cat'?'Stimmen pro Team':'Werte pro Team'} <select data-tf="c" style="min-height:44px;width:auto">${(r.k==='dice'?[6,10,12,20,30,40,50,60]:[1,2,3,4,5,6,8,10]).map(n=>`<option${n===r.c?' selected':''}>${n}</option>`).join('')}</select></label>
  ${r.k==='num'?`<label class="radio" style="font-size:16px">Einheit <input data-tf="u" value="${esc(r.u)}" maxlength="12" placeholder="z. B. cm" style="width:110px;min-height:44px"></label>`:''}
  <label class="radio" style="font-size:16px">Danach fragen <select data-tf="ask" style="min-height:44px;width:auto">${Object.entries(ASKS).filter(([v])=>r.k!=='cat'||v===''||v==='mode').map(([v,l])=>`<option value="${v}"${v===r.ask?' selected':''}>${l}</option>`).join('')}</select></label></div>
  ${r.k==='cat'?`<label style="margin-top:10px">Kategorien, eine pro Zeile (2 bis 8)</label><textarea data-tf="o" rows="4" maxlength="300">${esc(r.o)}</textarea>`:''}</div>`}
const onEdit=e=>{const el=e.target,f=el.dataset.tf;if(!f||!E||Z.T.where!=='edit')return;const c=el.closest('.qe');if(!c)return;const k=+c.dataset.k,r=E.d.rounds[k];
  if(f==='c')r.c=+el.value;else r[f]=el.value;
  if(f==='k'&&e.type==='change'){r.c=r.k==='dice'?20:5;if(r.k==='cat'&&!['','mode'].includes(r.ask))r.ask='mode';if(r.k==='cat'&&!r.o)r.o='Ja\nNein';Z.saveItem(E);c.outerHTML=card(r,k);return}
  Z.saveItem(E)};
app.addEventListener('input',onEdit);app.addEventListener('change',onEdit);
acts.stAdd=()=>{if(E.d.rounds.length>=20)return;E.d.rounds.push(blankR());Z.saveItem(E);editor(E);const l=app.querySelectorAll('.qe textarea');const t=l[l.length-1];if(t){t.scrollIntoView({block:'center'});t.focus()}};
acts.stDel=(d,b)=>{const k=+b.closest('.qe').dataset.k;E.d.rounds.splice(k,1);Z.saveItem(E);const y=scrollY;editor(E);scrollTo(0,y)};
function prepare(d){const errs=[];const rounds=(d.rounds||[]).map((r,i)=>{const o={k:r.k,q:String(r.q||'').trim().slice(0,200),c:r.c||5,u:String(r.u||'').slice(0,12),o:r.o||'',ask:r.ask||''};
  if(!o.q)errs.push('Runde '+(i+1)+': Der Auftrag fehlt.');if(o.k==='cat'&&optsOf(o).length<2)errs.push('Runde '+(i+1)+': mindestens 2 Kategorien.');
  if(o.k==='cat'&&o.ask&&o.ask!=='mode')o.ask='mode';return o});
  if(!rounds.length)errs.push('Bitte mindestens eine Runde anlegen.');return {errs,d:{rounds}}}

/* ---------- Lehrer ---------- */
const RD=G=>G.d.rounds[G.n];
function data(G){const ids=Object.keys(Z.teams());return hist(RD(G),ids.map(id=>{const x=Z.teams()[id];return x.n===G.n&&Array.isArray(x.v)?x.v:[]}))}
function next(G){
  if(G.ph==='lobby'||G.ph==='rev'){if(G.ph==='rev'&&G.n+1>=G.d.rounds.length)return Z.finish();
    if(G.n>=0)Z.rememberRanks();else G.prev={};G.n++;G.ph='q';G.step='col';G.view='';G.t0=Date.now();G.H=G.H||{};G.H[G.n]=null;G.ans=G.ans||{};G.ans[G.n]={};Z.saveG();Z.T.draw();Z.pushSafe(true);return}
  if(G.step==='col'){G.H[G.n]=data(G);if(RD(G).ask){G.step='ask';G.t0=Date.now();Z.saveG();Z.T.draw();Z.pushSafe(true);return}return reveal(G)}
  reveal(G)}
function onTeams(G,teams){if(G.ph!=='q')return false;
  if(G.step==='ask'){Object.entries(teams).forEach(([id,x])=>{if(x.n===G.n&&x.a===1&&!G.ans[G.n][id])G.ans[G.n][id]={num:x.num,w:x.w}});Z.saveG();
    const ids=Object.keys(teams);if(ids.length&&ids.every(id=>G.ans[G.n][id])){reveal(G);return true}}
  return false}
function judge(r,s,a){if(!a||!s.N)return 0;
  if(r.ask==='mode'){if(r.k==='cat')return s.mode.includes(a.w)?1000:0;return s.mode.some(m=>M.same(a.num,m))?1000:0}
  const want=s[r.ask];if(typeof a.num!=='number'||want==null)return 0;const d=Math.abs(a.num-want);
  if(d<=0.051)return 1000;const tol=Math.max(0.5,(s.range||0)*0.1);return d<=tol?500:0}
function reveal(G){if(G.ph!=='q')return;Z.clearTick();const r=RD(G);if(!G.H[G.n])G.H[G.n]=data(G);const s=stats(r.k,G.H[G.n]);
  Object.keys(Z.teams()).forEach(id=>{const p=r.ask?judge(r,s,G.ans[G.n][id]):0;G.last[id]=p;G.tot[id]=(G.tot[id]||0)+p});
  G.ph='rev';G.view='';Z.saveG();Z.beep(220,660);Z.T.draw();Z.pushSafe(false)}
acts.stNext=(d,b)=>{if(b)b.disabled=true;next(Z.G())};
function tDraw(G){const r=RD(G),teams=Z.teams(),ids=Object.keys(teams);
  const head=`<div class="top"><span class="pill">Runde ${G.n+1} / ${G.d.rounds.length}</span><h2>📊 ${esc(KINDS[r.k].slice(2))}</h2>${G.ph==='q'&&G.step==='ask'?'<div class="ring" id="ring"><b id="rs"></b></div>':'<span></span>'}</div>
    <div class="q" style="font-size:clamp(24px,3.4vw,36px)">${esc(r.q)}</div>`;
  if(G.ph==='q'&&G.step==='col'){const h=data(G),done=ids.filter(id=>teams[id].n===G.n&&teams[id].done);
    Z.page(`${head}${chart(h,true)}<div class="center mute" style="margin-top:8px">${h.c.reduce((a,b)=>a+b,0)} ${plural(h.c.reduce((a,b)=>a+b,0),'Wert','Werte')} · ${done.length} von ${ids.length} Teams fertig</div>
      <div class="chips" style="margin-top:12px">${ids.map(id=>`<span class="chip${done.includes(id)?' done':''}">${Z.tName(id)}${done.includes(id)?' ✓':''}</span>`).join('')}</div><div id="live"></div>
      <div class="row" style="margin-top:20px;justify-content:flex-end"><button class="big gold" data-act="stNext">Daten fertig ▶</button></div>`,{foot:false});return}
  const h=G.H[G.n]||data(G),s=stats(r.k,h);
  if(G.ph==='q'){const got=G.ans[G.n]||{},n=Object.keys(got).length;
    if(!app.querySelector('#stA')){Z.page(`${head}<div id="stA">${chart(h,true)}${statTiles(r,s,r.ask)}
      <div class="center" style="font-size:28px;margin-top:12px">Berechnet: <b>${esc(ASKS[r.ask])}</b>${r.k!=='cat'&&r.ask!=='mode'?' <span class="mute">(auf eine Stelle nach dem Komma)</span>':''}</div>
      <div class="chips" id="chips" style="margin-top:12px"></div><div id="live"></div>
      <div class="row" style="margin-top:20px"><span class="grow mute" id="cnt"></span><button class="gold" data-act="stNext">Jetzt auflösen</button></div></div>`,{foot:false});
      Z.setTick(()=>{const tot=ASK_S*1000,left=G.t0+tot-Date.now(),rg=app.querySelector('#ring');if(!rg)return Z.clearTick();rg.style.setProperty('--p',Math.max(0,left/tot));app.querySelector('#rs').textContent=Math.max(0,Math.ceil(left/1000));if(left<-GRACE)reveal(G)},250)}
    app.querySelector('#cnt').textContent=`${n} von ${ids.length} Teams haben geantwortet`;
    app.querySelector('#chips').innerHTML=ids.map(id=>`<span class="chip${got[id]?' done':''}">${Z.tName(id)}${got[id]?' ✓':''}</span>`).join('');return}
  const got=G.ans[G.n]||{};
  Z.page(`${head}${chart(h,false)}${statTiles(r,s,'')}
    ${r.ask?`<div class="anslist">${ids.map(id=>{const a=got[id];return `<div class="trow"><span class="nm">${Z.tName(id)}</span><span class="grow" style="font-size:22px">${a?(r.k==='cat'?esc(a.w||''):M.fmt(a.num)):'<span class="mute">keine Antwort</span>'}</span><b>${G.last[id]?'+'+G.last[id]:'✗'}</b></div>`}).join('')}</div>`:''}
    <div id="live"></div>
    <div class="row" style="margin-top:20px;justify-content:flex-end">${r.ask?'<button data-act="showRank">Rangliste 🏆</button>':''}<button class="big gold" data-act="stNext">${G.n+1>=G.d.rounds.length?'Endergebnis 🏁':'Nächste Runde ▶'}</button></div>`,{foot:false})}

/* ---------- Schüler ---------- */
const ST=(St,n,r)=>{St.stt=St.stt||{};if(!St.stt[n])St.stt[n]={v:r.k==='dice'?[0,0,0,0,0,0]:r.k==='cat'?optsOf(r).map(()=>0):[],seq:[],done:false,ans:null};return St.stt[n]};
const rOf=R=>(R.x||{}).r||{};
function send(extra){const R=Z.R(),St=Z.St(),me=ST(St,R.n,rOf(R));return Z.teamWrite(Object.assign({n:R.n,v:me.v.slice(0,10),done:me.done},extra||{})).catch(e=>{if(!(e.code||'').includes('permission'))Z.liveMsg(e)})}
let sT=null;const sendSoon=()=>{clearTimeout(sT);sT=setTimeout(()=>send(),700)};
function sDraw(R,St){const x=R.x||{},r=rOf(R),me=ST(St,R.n,r),top=`<div class="top"><span class="pill">${esc(St.e)} ${esc(St.t)}</span>${R.ph==='q'&&x.st==='ask'?'<div class="ring" id="ring"><b id="rs"></b></div>':''}<span class="pill">Runde ${R.n+1} / ${R.tot}</span></div>`;
  if(R.ph==='q'&&x.st==='col'){let body='';const tot=me.v.reduce((a,b)=>a+(+b||0),0);
    if(me.done)body=`<div class="center stack pop" style="margin:auto"><div style="font-size:72px">✅</div><h2>Daten gesendet!</h2><p class="mute">Schaut nach vorne: Das Diagramm wächst.</p></div>`;
    else if(r.k==='dice')body=`<div class="center" style="font-size:24px;margin-bottom:10px">Würfe: <b id="stN">${tot}</b> / ${r.c}</div>
      <div class="dice">${FACES.map((f,i)=>`<button data-act="stFace" data-i="${i}"><span>${f}</span><small>${me.v[i]}×</small></button>`).join('')}</div>
      <div class="row" style="margin-top:14px;justify-content:center"><button data-act="stUndo"${me.seq.length?'':' disabled'}>↩ Rückgängig</button><button class="violet" data-act="stRoll">🎲 Virtuell würfeln</button></div>`;
    else if(r.k==='cat')body=`<div class="center" style="font-size:22px;margin-bottom:10px">Stimmen: <b>${tot}</b> / ${r.c}</div><div class="stack">${optsOf(r).map((o,i)=>`<div class="trow"><span class="nm grow">${esc(o)}</span><button class="s" data-act="stCat" data-i="${i}" data-d="-1">−</button><b style="font-size:30px;min-width:40px;text-align:center">${me.v[i]}</b><button class="s" data-act="stCat" data-i="${i}" data-d="1"${tot>=r.c?' disabled':''}>＋</button></div>`).join('')}</div>
      <div class="center" style="margin-top:16px"><button class="big gold" data-act="stDone"${tot?'':' disabled'}>Senden ✓</button></div>`;
    else body=`<div class="slfin">${[...Array(r.c)].map((_,i)=>`<div><label>Wert ${i+1}${r.u?' ('+esc(r.u)+')':''}</label><input data-stv="${i}" inputmode="decimal" autocomplete="off" value="${me.v[i]!=null?esc(M.fmt(me.v[i])):''}" style="font-size:28px;text-align:center"></div>`).join('')}</div>
      <div class="center" style="margin-top:16px"><button class="big gold" data-act="stDone">Senden ✓</button></div>`;
    Z.page(`${top}<div class="q" style="font-size:clamp(22px,3.4vw,32px)">${esc(R.qt)}</div>${body}<div id="live"></div>`,{foot:false});return}
  const h=x.h||{l:[],c:[]};
  if(R.ph==='q'&&x.st==='ask'){St.seen=St.seen||{};const sk='a'+R.n;if(!St.seen[sk]){St.seen[sk]=Date.now();Z.saveSt()}const end=St.seen[sk]+R.s*1000;
    let body;
    if(me.ans!=null)body=`<div class="center stack pop" style="margin-top:20px"><div class="card" style="font-size:36px;font-weight:700">${esc(String(me.ans))}${r.u&&r.k!=='cat'?' '+esc(r.u):''}</div><h2>Antwort gesendet ✓</h2><p class="mute">Warte auf die Auflösung …</p></div>`;
    else if(r.k==='cat')body=`<div class="opts" style="margin-top:14px">${optsOf(r).map(o=>`<button data-act="stAnsW" data-w="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
    else body=`<div class="mdisp empty" id="stD">?</div>${M.pad('stPad',{ok:'Senden ✓'})}`;
    Z.page(`${top}<div class="center" style="font-size:26px">Berechnet: <b>${esc(ASKS[r.ask])}</b>${r.k!=='cat'&&r.ask!=='mode'?'<br><span class="mute" style="font-size:18px">auf eine Stelle nach dem Komma</span>':''}</div>
      ${chart(h,false)}${x.raw&&x.raw.length?`<details class="card" style="margin-top:8px"><summary style="cursor:pointer;font-weight:600">Alle ${x.raw.length} Werte der Größe nach</summary><div style="margin-top:6px;line-height:1.7">${x.raw.map(M.fmt).join(' · ')}</div></details>`:''}
      ${body}<div id="live"></div>`,{foot:false});
    if(me.ans==null&&r.k!=='cat')M.bindPad(app.querySelector('#stD'),v=>{const n=M.num(v);if(n==null)return;answer({num:n},M.fmt(n))});
    const upd=()=>{const rg=app.querySelector('#ring');if(!rg)return Z.clearTick();const left=end-Date.now();rg.style.setProperty('--p',Math.max(0,left/(R.s*1000)));app.querySelector('#rs').textContent=Math.max(0,Math.ceil(left/1000));
      if(left<=0){Z.clearTick();rg.classList.add('over');app.querySelectorAll('.mpad button,.opts button').forEach(b=>b.disabled=true)}};upd();Z.setTick(upd,250);return}
  if(R.ph==='rev'){const m=Z.myRank(),s=x.s||{};
    Z.page(`${Z.myTop()}${r.ask?`<div class="result ${me.ans==null?'none':m.last?'yes':'no'} pop" style="margin-bottom:12px"><b>${me.ans==null?'Keine Antwort':m.last>=1000?'Genau richtig! 🎯':m.last?'Knapp daneben!':'Leider falsch'}</b>${m.last?`<div style="font-size:28px;font-weight:700">+${fmt(m.last)} Punkte</div>`:''}</div>`:''}
      <div class="q" style="font-size:24px">${esc(R.qt)}</div>${chart(h,false)}${statTiles(r,s,'')}
      ${r.ask?`<div class="row" style="justify-content:center;gap:16px;margin-top:12px"><span class="pill" style="font-size:22px">Platz ${m.rank} von ${m.of}</span><span class="pill" style="font-size:22px">${fmt(m.pts)} Punkte</span></div>`:''}<div id="live"></div>`)}}
function answer(extra,shown){const R=Z.R(),St=Z.St(),me=ST(St,R.n,rOf(R));if(me.ans!=null)return;me.ans=shown;Z.saveSt();send(Object.assign({a:1},extra));Z.S.draw()}
acts.stAnsW=d=>answer({w:d.w},d.w);
acts.stFace=d=>{const R=Z.R(),St=Z.St(),r=rOf(R),me=ST(St,R.n,r);const tot=me.v.reduce((a,b)=>a+b,0);if(me.done||tot>=r.c)return;
  me.v[+d.i]++;me.seq.push(+d.i);if(tot+1>=r.c)me.done=true;Z.saveSt();Z.beep(40,700);sDraw(R,St);if(me.done)send();else sendSoon()};
acts.stRoll=()=>{const i=Math.floor(Math.random()*6);const b=app.querySelector(`[data-act=stFace][data-i="${i}"]`);acts.stFace({i});const nb=app.querySelector(`[data-act=stFace][data-i="${i}"]`);if(nb)nb.classList.add('pop')};
acts.stUndo=()=>{const R=Z.R(),St=Z.St(),me=ST(St,R.n,rOf(R));if(me.done||!me.seq.length)return;me.v[me.seq.pop()]--;Z.saveSt();sDraw(R,St);sendSoon()};
acts.stCat=d=>{const R=Z.R(),St=Z.St(),r=rOf(R),me=ST(St,R.n,r);const tot=me.v.reduce((a,b)=>a+b,0),i=+d.i,dd=+d.d;if(me.done)return;
  if(dd>0&&tot>=r.c)return;me.v[i]=Math.max(0,me.v[i]+dd);Z.saveSt();sDraw(R,St);sendSoon()};
app.addEventListener('input',e=>{const i=e.target.dataset.stv;if(i==null)return;const R=Z.R(),St=Z.St();if(!R||R.ph!=='q')return;const me=ST(St,R.n,rOf(R));
  const n=M.num(e.target.value);me.v[+i]=n;Z.saveSt()});
acts.stDone=()=>{const R=Z.R(),St=Z.St(),r=rOf(R),me=ST(St,R.n,r);if(me.done)return;
  if(r.k==='num'){me.v=[...Array(r.c)].map((_,i)=>me.v[i]).filter(v=>typeof v==='number'&&isFinite(v));if(!me.v.length){Z.liveMsg({message:'Bitte mindestens einen Wert eintragen.'});return}}
  me.done=true;Z.saveSt();send();sDraw(R,St)};

Z.register({endBtn:true,ord:5,type:'stat',group:'mathe',label:'Live-Statistik',icon:'📊',desc:'Würfeln, messen, zählen – das Diagramm wächst live, dann Kennwerte berechnen',newName:'Neue Statistik',
  intro:'Die Teams sammeln Daten, am Lehrer-iPad wächst live ein Säulendiagramm. Danach berechnen alle eine Kennzahl.',
  samples:SAMPLES,blank:()=>({rounds:[blankR()]}),
  summary:d=>{const n=(d.rounds||[]).length;return n+' '+plural(n,'Runde','Runden')+' · '+[...new Set((d.rounds||[]).map(r=>KINDS[r.k]))].join(', ')},
  editor,prepare:async d=>prepare(d),count:G=>G.d.rounds.length,
  round:G=>{const o={};if(G.ph==='lobby'||G.n<0)return o;const r=RD(G);o.qt=r.q;o.x={r:{k:r.k,c:r.c,u:r.u,o:r.o,ask:r.ask},st:G.step};
    if(G.ph==='q'&&G.step==='col')o.s=3600;
    if(G.ph==='q'&&G.step==='ask'){o.s=ASK_S;const h=G.H[G.n]||{l:[],c:[],vals:[]};o.x.h={l:h.l,c:h.c};if(r.k==='num')o.x.raw=h.vals.slice(0,400)}
    if(G.ph==='rev'||G.ph==='end'){const h=G.H[G.n]||{l:[],c:[],vals:[]};o.x.h={l:h.l,c:h.c};o.x.s=stats(r.k,h)}
    return o},
  next,onTeams,tDraw,isLast:G=>G.n+1>=G.d.rounds.length,progressText:G=>'nach Runde '+(G.n+1)+' von '+G.d.rounds.length,nextLabel:'Nächste Runde ▶',backLabel:'← Diagramm',
  sDraw,busy:(R,St)=>{const me=((St.stt||{})[R.n])||{};return (R.x||{}).st==='col'&&!me.done}});
})();
