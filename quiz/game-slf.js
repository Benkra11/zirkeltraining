/* Spielart Stadt-Land-Fluss: Buchstabe ziehen, Teams füllen Kategorien, Lehrkraft wertet per Antippen */
(()=>{
const {esc,fmt,plural,acts,app,norm}=Z;
const SECS=[60,90,120,150,180,240,300];
const GRACE=4000;
const STOP_LEFT=10;// nach STOPP oder vollständig ausgefüllt noch so viele Sekunden
const CD=3;// Countdown 3-2-1 vor jedem Buchstaben
const DEF_LETTERS='ABCDEFGHIJKLMNOPRSTUVWZ';
const SAMPLES=[
  {name:'Klassiker',d:{cats:['Stadt','Land','Fluss','Name','Tier','Beruf'],secs:120,rounds:3,letters:DEF_LETTERS,stop:true}},
  {name:'Sport-Edition',d:{cats:['Sportart','Sportler/in','Land','Tier','Essen','Körperteil'],secs:120,rounds:3,letters:DEF_LETTERS,stop:true}}];
const SUGG=['Stadt','Land','Fluss','Name','Tier','Beruf','Pflanze','Obst','Gemüse','Essen','Getränk','Sportart','Sportler/in','Körperteil','Farbe','Kleidungsstück','Musikinstrument','Fahrzeug','Hobby','Schulfach','Marke','Film/Serie','Videospiel','Promi','Superheld/in','Spielzeug','Gegenstand im Klassenzimmer','Verb','Adjektiv','Mathebegriff','Computerbegriff','Berg','Insel','Hauptstadt'];
const MAXC=10;
const core=s=>norm(String(s||'').trim().replace(/^(der|die|das)\s+/i,''));
/* gültig nur mit richtigem Anfangsbuchstaben und mehr als einem Buchstaben (nur „Z“ wird gestrichen) */
const startOk=(a,L)=>{const c=core(a);return c.length>=2&&c.charAt(0)===norm(L).charAt(0)};

/* Countdown 3-2-1: Zahl (3,2,1), 0 = los, -1 = vorbei */
const cdNum=end=>{const l=end-Date.now();return l>0?Math.ceil(l/1000):l>-700?0:-1};
const cdHtml=k=>k>0?`<div class="slfcd"><b class="pop" key="${k}">${k}</b><span>Gleich kommt der Buchstabe …</span></div>`:'';
let cdLast=null;function cdBeep(k){if(k===cdLast)return;cdLast=k;if(k>0)Z.beep(150,520);else if(k===0)Z.beep(350,880)}
/* alle Rubriken ausgefüllt und mit dem richtigen Buchstaben */
const fullOk=(v,n,L)=>Array.isArray(v)&&v.length>=n&&v.slice(0,n).every(a=>startOk(a,L));
const warnHtml=(left,txt)=>`<div class="slfwarn"><b>⚠️ Achtung, noch ${Math.max(0,left)} s!</b><span>${txt}</span></div>`;

/* ---------- Editor ---------- */
let E=null;
function editor(it){E=it;const d=it.d;Z.page(`${Z.editHead(it)}
  <label style="margin-top:14px">Rubriken dieses Spiels (2 bis ${MAXC}) · antippen zum Entfernen</label><div id="catSel">${catSel(d)}</div>
  <label style="margin-top:14px">Vorschläge · antippen zum Hinzufügen</label><div class="chips" id="catSug">${catSug(d)}</div>
  <div class="row" style="margin-top:10px"><input id="catNew" maxlength="30" placeholder="Eigene Rubrik, z. B. Fußballverein" class="grow"><button class="violet" data-act="sCatAdd">+ Hinzufügen</button></div>
  <div class="row" style="margin-top:14px;gap:18px">
    <label class="radio" style="font-size:16px">⏱ Zeit pro Buchstabe <select data-sf="secs" style="min-height:44px;width:auto">${SECS.map(s=>`<option value="${s}"${s===d.secs?' selected':''}>${s>=60&&s%60===0?s/60+' Min':s+' s'}</option>`).join('')}</select></label>
    <label class="radio" style="font-size:16px">Runden <select data-sf="rounds" style="min-height:44px;width:auto">${[1,2,3,4,5,6,8,10].map(n=>`<option value="${n}"${n===d.rounds?' selected':''}>${n}</option>`).join('')}</select></label></div>
  <label style="margin-top:14px">Buchstaben, die gezogen werden können</label><input data-sf="letters" value="${esc(d.letters)}" maxlength="30" style="text-transform:uppercase;letter-spacing:3px">
  <label class="check" style="margin-top:14px"><input type="checkbox" data-sf="stop"${d.stop?' checked':''}> Sobald ein Team alle Rubriken ausgefüllt hat oder „STOPP“ ruft, haben alle noch ${STOP_LEFT} Sekunden</label>
  <p class="mute" style="font-size:15px;margin-top:14px">Wertung: 20 Punkte, wenn nur ein Team in der Kategorie etwas Gültiges hat · 10 Punkte für eine eigene Antwort · 5 Punkte, wenn ein anderes Team dasselbe hat · 0 für leer oder ungültig.</p>
  ${Z.editFoot(it)}`)}
function catSel(d){return `<div class="chips">${d.cats.map((c,i)=>`<button class="chip done" data-act="sCatDel" data-i="${i}" style="min-height:44px">${esc(c)} ✕</button>`).join('')||'<span class="mute">Noch keine Rubrik gewählt.</span>'}</div>`}
function catSug(d){return SUGG.filter(c=>!d.cats.includes(c)).map(c=>`<button class="chip" data-act="sCatSug" data-c="${esc(c)}" style="min-height:44px">+ ${esc(c)}</button>`).join('')}
function catRedraw(){app.querySelector('#catSel').innerHTML=catSel(E.d);app.querySelector('#catSug').innerHTML=catSug(E.d);Z.saveItem(E)}
function catAdd(c){c=String(c||'').trim().slice(0,30);if(!c||E.d.cats.includes(c))return;if(E.d.cats.length>=MAXC){Z.editMsg('Höchstens '+MAXC+' Rubriken.');return}E.d.cats.push(c);catRedraw()}
acts.sCatSug=d=>catAdd(d.c);
acts.sCatDel=d=>{E.d.cats.splice(+d.i,1);catRedraw()};
acts.sCatAdd=()=>{const i=app.querySelector('#catNew');catAdd(i.value);i.value='';i.focus()};
app.addEventListener('keydown',e=>{if(e.target.id==='catNew'&&e.key==='Enter'){e.preventDefault();acts.sCatAdd()}});
const onEdit=e=>{const el=e.target,f=el.dataset.sf;if(!f||!E||Z.T.where!=='edit')return;
  if(f==='secs'||f==='rounds')E.d[f]=+el.value;else if(f==='stop')E.d.stop=el.checked;
  else if(f==='letters')E.d.letters=el.value.toUpperCase().replace(/[^A-ZÄÖÜ]/g,'');
  Z.saveItem(E)};
app.addEventListener('input',onEdit);app.addEventListener('change',onEdit);
function prepare(d){const errs=[];const cats=(d.cats||[]).filter(Boolean);
  if(cats.length<2)errs.push('Bitte mindestens 2 Kategorien.');if(cats.length>10)errs.push('Höchstens 10 Kategorien.');
  const letters=Array.from(new Set(String(d.letters||DEF_LETTERS).toUpperCase().replace(/[^A-ZÄÖÜ]/g,'')));
  const rounds=Math.min(d.rounds||3,letters.length);
  if(!letters.length)errs.push('Bitte Buchstaben angeben.');
  return {errs,d:{cats,secs:d.secs||120,rounds,letters,stop:!!d.stop}}}

/* ---------- Wertung ---------- */
/* Zellstatus: gültig, wenn mit dem Buchstaben beginnt (Lehrkraft kann umschalten) */
function cellOk(G,id,c){const ov=((G.ov||{})[G.n]||{})[id+'|'+c];const v=ansOf(G,id)[c];
  if(!String(v||'').trim())return false;if(ov!=null)return ov;return startOk(v,G.L)}
const ansOf=(G,id)=>(((G.ans||{})[G.n]||{})[id])||[];
function points(G){const ids=Object.keys(Z.teams()),cats=G.d.cats,pts={},per={};
  ids.forEach(id=>{pts[id]=0;per[id]=cats.map(()=>0)});
  cats.forEach((_,c)=>{const valid=ids.filter(id=>cellOk(G,id,c));
    valid.forEach(id=>{const k=norm(ansOf(G,id)[c]);const dup=valid.some(o=>o!==id&&norm(ansOf(G,o)[c])===k);
      const p=valid.length===1?20:dup?5:10;per[id][c]=p;pts[id]+=p})});
  return {pts,per}}

/* ---------- Lehrer ---------- */
function next(G){if(G.ph!=='lobby'&&G.n+1>=G.d.rounds)return Z.finish();
  if(G.n>=0)Z.rememberRanks();else G.prev={};
  G.used=G.used||[];const pool=G.d.letters.filter(l=>!G.used.includes(l));G.L=(pool.length?pool:G.d.letters)[Math.floor(Math.random()*(pool.length||G.d.letters.length))];G.used.push(G.L);
  G.n++;G.ph='q';G.view='';G.t0=Date.now()+CD*1000;G.secs=G.d.secs;G.stopBy='';G.stopFull=false;G.ans=G.ans||{};G.ans[G.n]={};G.awarded=false;Z.saveG();Z.T.draw();Z.pushSafe(true)}
function onTeams(G,teams){if(G.ph!=='q')return false;
  Object.entries(teams).forEach(([id,x])=>{if(x.n===G.n&&Array.isArray(x.v))G.ans[G.n][id]=x.v});
  const ids=Object.keys(teams);
  const doneIds=ids.filter(id=>teams[id].n===G.n&&teams[id].done);
  if(ids.length&&doneIds.length===ids.length){evaluate(G);return true}
  const fullIds=ids.filter(id=>teams[id].n===G.n&&fullOk(teams[id].v,G.d.cats.length,G.L));
  const trig=doneIds.concat(fullIds.filter(id=>!doneIds.includes(id)));
  if(G.d.stop&&trig.length&&!G.stopBy){G.stopBy=trig[0];G.stopFull=!doneIds.includes(trig[0]);const el=Math.max(0,(Date.now()-G.t0)/1000);
    if(G.secs-el>STOP_LEFT){G.secs=Math.ceil(el+STOP_LEFT);Z.beep(300,520);setTimeout(()=>Z.beep(300,520),450)}Z.saveG();Z.pushSafe(false)}
  Z.saveG();return false}
function evaluate(G){if(G.ph!=='q')return;Z.clearTick();
  Object.entries(Z.teams()).forEach(([id,x])=>{if(x.n===G.n&&Array.isArray(x.v))G.ans[G.n][id]=x.v});
  G.ph='rev';G.view='';G.awarded=false;Z.saveG();Z.T.draw();Z.pushSafe(false)}
acts.sEnd=()=>evaluate(Z.G());
acts.sCell=d=>{const G=Z.G();if(G.awarded)return;G.ov=G.ov||{};G.ov[G.n]=G.ov[G.n]||{};const k=d.id+'|'+d.c;
  G.ov[G.n][k]=!cellOk(G,d.id,+d.c);Z.saveG();Z.T.draw()};
acts.sAward=()=>{const G=Z.G();if(G.awarded)return Z.showRank();const {pts,per}=points(G);
  Object.keys(pts).forEach(id=>{G.last[id]=pts[id];G.tot[id]=(G.tot[id]||0)+pts[id]});G.per=per;G.awarded=true;G.view='rank';Z.saveG();Z.T.draw();Z.pushSafe(false)};
function tDraw(G){const teams=Z.teams(),ids=Object.keys(teams),cats=G.d.cats;
  if(G.ph==='q'){
    if(!app.querySelector('#sq')||+app.querySelector('#sq').dataset.n!==G.n){Z.page(`<div id="sq" data-n="${G.n}">
      <div class="top"><span class="pill">Runde ${G.n+1} / ${G.d.rounds}</span><div class="ring" id="ring"><b id="rs"></b></div><span class="pill" id="cnt"></span></div>
      <div id="cd"></div><div id="lt" style="display:none"><div class="letter pop">${esc(G.L)}</div></div><div class="center mute" style="margin-bottom:18px">${esc(cats.join(' · '))}</div>
      <div id="stopmsg"></div><div class="chips" id="chips"></div><div id="live"></div>
      <div class="row" style="margin-top:22px;justify-content:flex-end"><button class="gold" data-act="sEnd">Runde beenden</button></div></div>`,{foot:false});
      let cdk=null;cdLast=null;
      Z.setTick(()=>{const tot=G.secs*1000,left=G.t0+tot-Date.now(),r=app.querySelector('#ring');if(!r)return Z.clearTick();
        const k=cdNum(G.t0);if(k!==cdk){cdk=k;app.querySelector('#cd').innerHTML=cdHtml(k);app.querySelector('#lt').style.display=k>0?'none':'';cdBeep(k)}
        r.style.setProperty('--p',Math.max(0,Math.min(1,left/tot)));app.querySelector('#rs').textContent=Math.max(0,Math.min(G.secs,Math.ceil(left/1000)));
        const sm=app.querySelector('#stopmsg');if(G.stopBy&&sm)sm.innerHTML=warnHtml(Math.ceil(left/1000),`${Z.tName(G.stopBy)} ${G.stopFull?'hat alle Rubriken ausgefüllt':'hat STOPP gerufen'}.`);
        if(left<-GRACE)evaluate(G)})}
    const filled=id=>(G.ans[G.n][id]||[]).filter(v=>String(v||'').trim()).length;
    app.querySelector('#cnt').textContent=`${ids.filter(id=>teams[id].done&&teams[id].n===G.n).length} von ${ids.length} fertig`;
    app.querySelector('#chips').innerHTML=ids.map(id=>`<span class="chip${teams[id].done&&teams[id].n===G.n?' done':''}">${Z.tName(id)} · ${filled(id)}/${cats.length}</span>`).join('');
return}
  /* Auswertung */
  const {pts,per}=points(G);
  Z.page(`<div class="top"><h2>Auswertung · Buchstabe ${esc(G.L)}</h2><span class="pill">Runde ${G.n+1} / ${G.d.rounds}</span></div>
    <p class="mute" style="margin:0 0 8px">Tippen Sie auf eine Antwort, um sie gültig oder ungültig zu machen.</p>
    <div style="overflow-x:auto"><table class="slft"><tr><th>Team</th>${cats.map(c=>`<th>${esc(c)}</th>`).join('')}<th>Punkte</th></tr>
    ${ids.map(id=>{const a=ansOf(G,id);return `<tr><th style="color:#fff;font-size:20px">${Z.tName(id)}</th>${cats.map((_,c)=>{const v=String(a[c]||'').trim();if(!v)return '<td class="empty">–</td>';
      const ok=cellOk(G,id,c),p=per[id][c];return `<td class="${ok?(p===5?'dup':'ok'):'bad'}" data-act="sCell" data-id="${id}" data-c="${c}">${esc(v)}<small>${ok?p+' P.':'ungültig'}</small></td>`}).join('')}<td class="tot">${pts[id]}</td></tr>`}).join('')}</table></div>
    <div class="legend"><span style="--b:#2ec4b6">eigene Antwort 10 · allein 20</span><span style="--b:#ffb703">doppelt 5</span><span style="--b:#ff4d6d">ungültig 0</span></div>
    <div id="live"></div>
    <div class="row" style="margin-top:20px;justify-content:flex-end"><button class="big gold" data-act="sAward">${G.awarded?'Rangliste 🏆':'Punkte vergeben ✓'}</button></div>`,{foot:false})}

/* ---------- Schüler ---------- */
const SL=St=>{St.sl=St.sl||{};return St.sl};
let saveT=null;
function flush(){clearTimeout(saveT);saveT=null;const R=Z.R(),St=Z.St();if(!R||R.ph!=='q')return Promise.resolve();const sl=SL(St),n=R.n;
  return Z.teamWrite({n,v:(sl[n]||{}).v||[],done:!!(sl[n]||{}).done}).catch(e=>{const l=app.querySelector('#live');if(l&&!(e.code||'').includes('permission'))Z.liveMsg(e)})}
function sDraw(R,St){const n=R.n,x=R.x||{},cats=x.c||[],sl=SL(St);sl[n]=sl[n]||{v:cats.map(()=>''),done:false};const me=sl[n];
  if(R.ph==='q'){St.seen=St.seen||{};if(!St.seen[n]){St.seen[n]=Date.now();Z.saveSt()}
    const cdEnd=St.seen[n]+CD*1000;
    St.stopAt=St.stopAt||{};if(x.sb&&!St.stopAt[n]){St.stopAt[n]=Date.now()+STOP_LEFT*1000;Z.saveSt()}
    const endAt=()=>Math.min(cdEnd+R.s*1000,St.stopAt[n]||Infinity);
    const mine=x.si&&x.si===St.tid;
    const exists=app.querySelector('#sl')&&+app.querySelector('#sl').dataset.n===n;
    if(!exists){Z.page(`<div id="sl" data-n="${n}"><div class="top"><span class="pill">${esc(St.e)} ${esc(St.t)}</span><div class="ring" id="ring"><b id="rs"></b></div><span class="pill">Runde ${n+1} / ${R.tot}</span></div>
      <div id="cd"></div><div id="sbody" style="display:none"><div class="letter pop" style="font-size:110px">${esc(x.L)}</div><div id="stopmsg"></div>
      <div class="slfin">${cats.map((c,j)=>`<div><label>${esc(c)}</label><input data-sl="${j}" value="${esc(me.v[j]||'')}" maxlength="40" autocomplete="off" spellcheck="false" placeholder="${esc(x.L)} …"${me.done?' readonly':''}></div>`).join('')}</div>
      <div id="live"></div>
      <div class="center" style="margin:22px 0"><button class="big ${x.stop?'red':'gold'}" data-act="sDone" id="sDone"${me.done?' disabled':''}>${me.done?'Abgegeben ✓':x.stop?'Fertig – STOPP! ✋':'Fertig ✓'}</button></div></div></div>`,{foot:false})}
    let cdk=null,warned=false;cdLast=null;
    const upd=()=>{const tot=R.s*1000,left=endAt()-Date.now(),r=app.querySelector('#ring');if(!r)return Z.clearTick();
      const k=cdNum(cdEnd);if(k!==cdk){cdk=k;app.querySelector('#cd').innerHTML=cdHtml(k);app.querySelector('#sbody').style.display=k>0?'none':'';cdBeep(k)}
      const sm=app.querySelector('#stopmsg');if(sm&&x.sb&&left>0){sm.innerHTML=warnHtml(Math.ceil(left/1000),mine?'Ihr seid fertig. Die anderen Teams schreiben noch.':`${esc(x.sb)} ${x.sf?'hat alle Rubriken ausgefüllt':'hat STOPP gerufen'}. Schnell noch fertig schreiben!`);
        if(!warned&&!mine){warned=true;Z.beep(250,660);setTimeout(()=>Z.beep(250,660),350)}}else if(sm&&left<=0)sm.innerHTML='';
      r.style.setProperty('--p',Math.max(0,Math.min(1,left/tot)));app.querySelector('#rs').textContent=Math.max(0,Math.min(R.s,Math.ceil(left/1000)));
      if(left<=0){Z.clearTick();r.classList.add('over');app.querySelectorAll('[data-sl]').forEach(i=>i.readOnly=true);const b=app.querySelector('#sDone');if(b)b.disabled=true;
        const l=app.querySelector('#live');if(l)l.innerHTML='<div class="msg err center">Zeit um!</div>';flush()}};
    upd();Z.setTick(upd);return}
  if(R.ph==='rev'){flush();const p=(x.p||{})[St.tid];const m=Z.myRank();
    Z.page(`${Z.myTop()}<div class="stack" style="margin:auto 0;width:100%;max-width:720px;align-self:center">
      <div class="letter" style="font-size:90px">${esc(x.L)}</div>
      ${R.r===1?`<div class="result yes pop"><b>+${fmt(m.last)} Punkte</b></div>`:'<h2 class="center">Die Lehrkraft wertet aus …</h2>'}
      <div class="card stack">${cats.map((c,j)=>`<div class="row"><span class="mute" style="min-width:130px">${esc(c)}</span><b class="grow">${esc(me.v[j]||'–')}</b>${p?`<span class="pill">${p[j]} P.</span>`:''}</div>`).join('')}</div>
      ${R.r===1?`<div class="row" style="justify-content:center;gap:16px"><span class="pill" style="font-size:24px">Platz ${m.rank} von ${m.of}</span><span class="pill" style="font-size:24px">${fmt(m.pts)} Punkte</span></div>`:''}</div><div id="live"></div>`)}}
app.addEventListener('input',e=>{const j=e.target.dataset.sl;if(j==null)return;const R=Z.R(),St=Z.St();if(!R||R.ph!=='q')return;
  const me=SL(St)[R.n];if(!me||me.done)return;me.v[+j]=e.target.value.slice(0,40);Z.saveSt();clearTimeout(saveT);saveT=setTimeout(flush,1000)});
app.addEventListener('pointerdown',()=>{if(!window.__slfAu){window.__slfAu=1;Z.beep(1,20)}},{once:true});
acts.sDone=async(d,b)=>{const R=Z.R(),St=Z.St(),me=SL(St)[R.n];if(!me||me.done)return;
  if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent='Sicher? Nochmal tippen';return}
  me.done=true;Z.saveSt();app.querySelectorAll('[data-sl]').forEach(i=>i.readOnly=true);b.disabled=true;b.textContent='Abgegeben ✓';await flush()};

Z.register({endBtn:true,type:'slf',label:'Stadt-Land-Fluss',icon:'🏙️',desc:'Buchstabe ziehen, Kategorien füllen, wer ruft zuerst STOPP?',newName:'Neues Stadt-Land-Fluss',
  samples:SAMPLES,blank:()=>({cats:['Stadt','Land','Fluss','Name','Tier','Beruf'],secs:120,rounds:3,letters:DEF_LETTERS,stop:true}),
  summary:d=>(d.cats||[]).length+' Kategorien · '+(d.rounds||3)+' '+plural(d.rounds||3,'Runde','Runden')+' · '+(d.secs>=60?(d.secs/60)+' Min':d.secs+' s'),
  editor,prepare:async d=>prepare(d),count:G=>G.d.rounds,
  round:G=>{const o={};if(G.ph!=='lobby'&&G.n>=0){o.s=G.secs||G.d.secs;o.x={L:G.L,c:G.d.cats,stop:G.d.stop,sb:G.stopBy?(Z.teams()[G.stopBy]||{}).t||'':'',si:G.stopBy||'',sf:!!G.stopFull};
    if(G.awarded){o.r=1;o.x.p=G.per}}return o},
  next,onTeams,tDraw,isLast:G=>G.n+1>=G.d.rounds,progressText:G=>'nach Runde '+(G.n+1)+' von '+G.d.rounds,nextLabel:'Nächster Buchstabe ▶',backLabel:'← Auswertung',
  sDraw,busy:()=>false});
})();
