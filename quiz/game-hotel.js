/* IT-Spiel „Grand Hotel Subnetz“ (IT Modul 2.5.1, Datennetze I) im Live-Modus.
   Das Escape-Game selbst ist einzeln/spukhotel.html. Auf den Team-Geräten läuft es eingebettet (?live=1)
   und meldet seinen Fortschritt per postMessage: st = gelöste Aufgaben (10) + 1 für die geöffnete Turmtür,
   v = Fehlversuche je Stockwerk und im Duell (6 Werte) + Stockwerk, in dem das Team gerade steht; dazu den ganzen Spielstand,
   damit ein Neuladen nichts verliert. Der Beamer zeigt das Hotel im Querschnitt mit den Teams in ihrem Stockwerk,
   dazu Rangliste, Fehlversuche und wo die Klasse hängt. Sieger: die meisten gelösten Aufgaben, dann die kürzeste Zeit. */
(()=>{
const {esc,plural,acts,app,mmss}=Z;
const TYPE='hotel',ICON='👻',GRACE=3000;
const MINS=[20,25,30,35,40,45,60];
const ROOMS=[
 {name:'Keller',sh:'Keller',ic:'🔌',who:'Komponenten, Medien, Datendurchsatz',bg:'#3b4a58'},
 {name:'Lobby',sh:'Lobby',ic:'🔑',who:'MAC, IP, DHCP',bg:'#7a2c3e'},
 {name:'Zimmerflur',sh:'Zimmer',ic:'🛏️',who:'Subnetze, Gateway, Fehlersuche',bg:'#2f5348'},
 {name:'Bibliothek',sh:'Bibliothek',ic:'📚',who:'DNS und Webadressen',bg:'#6b4629'},
 {name:'Dachboden',sh:'Dachboden',ic:'🕸️',who:'Protokolle, Schichten, Routing',bg:'#4c3a62'},
 {name:'Turmtür',sh:'Turm',ic:'🌅',who:'Code und Duell mit Graf Timeout',bg:'#3a2a5c'}];
const NR=ROOMS.length,NA=10,N=NA+1;// 10 Aufgaben + Turmtür
const CSS=`
#htS{display:flex;flex-direction:column;flex:1}
#htS .top{margin-bottom:6px}
.ht-frame{flex:1;width:100%;min-height:calc(100vh - 110px);border:0;border-radius:16px;background:#130e24;display:block}
.ht-run{display:grid;grid-template-columns:minmax(330px,5fr) 7fr;gap:26px;align-items:start}
@media(max-width:1000px){.ht-run{grid-template-columns:1fr}}
.ht-house{position:relative;padding-top:34px}
.ht-roof{height:0;border-left:40px solid transparent;border-right:40px solid transparent;border-bottom:34px solid #241739;margin:0 6px}
.ht-tower{width:44%;margin:0 auto;border-radius:12px 12px 0 0}
.ht-fl{display:flex;align-items:center;gap:12px;min-height:84px;padding:8px 14px;border:3px solid #1d1433;border-bottom-width:0}
.ht-fl:last-child{border-bottom-width:3px}
.ht-fl .lb{flex:none;width:118px;line-height:1.15;font-weight:700;font-size:17px}.ht-fl .lb span{font-size:24px;display:block}
.ht-tower .lb{width:auto}
.ht-fl .gs{display:flex;flex-wrap:wrap;gap:6px;flex:1}
.ht-g{background:#fff;color:#1d1433;border-radius:16px 16px 5px 5px;padding:4px 10px;font-weight:700;font-size:15px;line-height:1.2;white-space:nowrap}
.ht-g.new{animation:htUp .8s ease-out}
@keyframes htUp{from{transform:translateY(60px);opacity:0}}
.ht-sun{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;min-height:44px;margin-bottom:6px;align-items:center}
.ht-sun .ht-g{background:#ffd54a}
@media (prefers-reduced-motion:reduce){.ht-g.new{animation:none}}`;
(()=>{const s=document.createElement('style');s.id='hotel-css';s.textContent=CSS;document.head.appendChild(s)})();

/* ---------- Editor ---------- */
let E=null;
const summary=d=>`${NA} Aufgaben + Duell · ${d.mins||40} Minuten`;
function editor(it){E=it;const d=it.d;
  Z.page(`${Z.editHead(it)}
    <div class="row" style="margin-top:12px"><label class="radio" style="font-size:16px">⏱ Zeit <select data-htf="mins" style="min-height:44px;width:auto">${MINS.map(m=>`<option value="${m}"${m===d.mins?' selected':''}>${m} Minuten</option>`).join('')}</select></label></div>
    <h3 style="margin-top:20px">Ablauf</h3>
    <div class="hub small">${ROOMS.map((r,i)=>`<button disabled style="background:var(--c${i%4+1});opacity:1;${i%4===2?'color:#2a1a00':''}"><span class="ic">${r.ic}</span>${esc(r.name)}<small>${esc(r.who)}</small></button>`).join('')}</div>
    <p class="mute" style="margin-top:12px">${esc(summary(d))}. Die Teams laufen als Nachtportier durch ein Spukhotel, vom Keller bis zum Dachboden. In jedem Stockwerk lösen sie zwei Aufgaben, suchen ein verstecktes Teil und weichen Poltergeistern aus.</p>
    <details class="card" style="margin-top:14px"><summary style="cursor:pointer;font-weight:600">Hinweise für Lehrkräfte</summary><div class="mute" style="margin-top:8px;line-height:1.6">
      IT Modul 2.5.1, Datennetze I. Gedacht für eine Schulstunde, allein oder zu zweit, auf iPad oder PC. Ist die Zeit um, zählt der erreichte Stand.<br>
      Am Beamer sehen Sie das Hotel im Querschnitt: in welchem Stockwerk jedes Team steckt, wie viele Fehlversuche es gab und wo die Klasse hängt.<br>
      Aufgaben zum Anfassen: Hotel verkabeln (Medien, Sterntopologie), DHCP-Server spielen, Geister ins richtige Subnetz bringen, Einstellungen korrigieren wie in Filius, Namensgeister befragen (DNS), Pakete mit Routing-Tabellen zustellen.<br>
      Codewort an der Turmtür: PAKET. Danach folgt ein Duell mit acht Behauptungen, sechs müssen richtig beurteilt werden.<br>
      Falsche Antworten und Poltergeister kosten Kerzenlicht. Ist die Kerze aus, wird sie mit einem Geschicklichkeitsspiel wieder angezündet; das zählt als Fehlversuch. Sieger: die meisten gelösten Aufgaben, dann die kürzeste Zeit. Ohne Teams finden Sie das Spiel bei den IT-Spielen unter „Einzel-Modus“; dort wird der Spielstand auf dem Gerät gespeichert.</div></details>
    ${Z.editFoot(it)}`)}
app.addEventListener('change',e=>{if(e.target.dataset.htf==='mins'&&E&&E.type===TYPE&&Z.T.where==='edit'){E.d.mins=+e.target.value;Z.saveItem(E);const y=scrollY;editor(E);scrollTo(0,y)}});
async function prepare(d){return {errs:[],d:{mins:Math.min(60,Math.max(5,+d.mins||40))}}}

/* ---------- Lehrer (Beamer) ---------- */
function next(G){if(G.ph!=='lobby')return Z.finish();
  G.prev={};G.n=0;G.ph='q';G.view='';G.t0=Date.now();G.reach={};G.err={};G.at={};Z.saveG();Z.T.draw();Z.pushSafe(true)}
function onTeams(G,teams){if(G.ph!=='q')return false;G.reach=G.reach||{};G.err=G.err||{};G.at=G.at||{};
  Object.entries(teams).forEach(([id,x])=>{const st=x.st||0;const v=Array.isArray(x.v)?x.v.map(n=>+n||0):[];G.err[id]=v.slice(0,6);G.at[id]=v[6]||0;
    if(x.at&&st>((G.reach[id]||{}).st||0))G.reach[id]={st,at:x.at.toMillis()}});Z.saveG();
  const ids=Object.keys(teams);if(ids.length&&ids.every(id=>(G.reach[id]||{}).st>=N)){Z.finish();return true}return false}
function timeOf(G,id){const r=(G.reach||{})[id];if(!r)return null;return Math.max(0,r.at-(G.stMs||r.at))}
const posOf=(G,id,st)=>st>=N?NR:st>=NA?NR-1:Math.min(NR-2,Math.max(0,(G.at||{})[id]||0));
function score(G,id){const r=(G.reach||{})[id]||{st:0},st=Math.min(N,r.st),t=timeOf(G,id);
  const p=st*100000-(t==null?99999:Math.min(99999,Math.round(t/1000)));
  const label=st>=N?'🎉 '+mmss(t):`${Math.min(NA,st)} von ${NA} Aufgaben`;
  return {p,label}}
function rowsOf(G){const teams=Z.teams(),{r}=Z.standings();
  return Object.keys(teams).map(id=>{const st=Math.min(N,((G.reach||{})[id]||{}).st||0),done=st>=N;
    return {id,st,done,e:(G.err||{})[id]||[],p:posOf(G,id,st),rk:r[id]}}).sort((a,b)=>a.rk-b.rk)}
function boardHtml(rows){
  if(!rows.length)return '<p class="mute">Noch keine Teams. Zeigen Sie den QR-Code, damit Nachzügler einsteigen können.</p>';
  return `<div class="sv-row sv-head"><div></div><div>Team</div><div class="sv-segs">${ROOMS.map(r=>`<span>${esc(r.sh)}</span>`).join('')}</div><div style="text-align:right">Status</div></div>`+
    rows.map(x=>{const segs=ROOMS.map((_,k)=>{const f=x.done?1:k<NR-1?Math.max(0,Math.min(2,x.st-2*k))/2:0;return `<div class="sv-seg${k===x.p&&!x.done?' cur':''}"><i style="width:${f*100}%"></i></div>`}).join('');
      const err=x.e.reduce((a,b)=>a+b,0);
      return `<div class="sv-row${x.done?' done':''}"><div class="rk">${x.rk}</div><div class="nm">${Z.tName(x.id)}<small>${Math.min(NA,x.st)} von ${NA} Aufgaben · ${err} ${plural(err,'Fehlversuch','Fehlversuche')}</small></div>
        <div class="sv-segs">${segs}</div><div class="stt">${x.done?'🎉 '+mmss(timeOf(Z.G(),x.id)):esc(ROOMS[x.p].name)}</div></div>`}).join('')}
function distHtml(rows){const max=Math.max(1,rows.length);
  const line=(name,here,err)=>`<div class="sv-drow"><span>${name}</span><div class="b"><i style="width:${here/max*100}%"></i></div><b>${here}</b>${err==null?'':`<span class="e">${err} ${plural(err,'Fehlversuch','Fehlversuche')}</span>`}</div>`;
  return `<h3>Wo steckt die Klasse?</h3>`+ROOMS.map((rm,k)=>line(esc(rm.ic+' '+rm.name),rows.filter(x=>!x.done&&x.p===k).length,rows.reduce((a,x)=>a+(x.e[k]||0),0))).join('')+
    line('🌅 Schichtende',rows.filter(x=>x.done).length,null)+
    `<p class="mute" style="font-size:14px;margin:10px 0 0">Viele Fehlversuche zeigen, bei welchem Thema die Klasse noch Unterstützung braucht.</p>`}
let seen={};
function houseHtml(rows){const g=x=>{const nw=seen[x.id]!==x.p;seen[x.id]=x.p;return `<span class="ht-g${nw?' new':''}">${Z.tName(x.id)}</span>`},at=p=>rows.filter(x=>x.p===p).map(g).join('');
  const fl=(k,c)=>`<div class="ht-fl${c||''}" style="background:${ROOMS[k].bg}"><div class="lb"><span>${ROOMS[k].ic}</span>${esc(ROOMS[k].name)}</div><div class="gs">${at(k)}</div></div>`;
  return `<div class="ht-sun">${at(NR)||'<span class="mute">🌙 Noch ist es Nacht …</span>'}</div>${fl(5,' ht-tower')}<div class="ht-roof"></div>${[4,3,2,1,0].map(k=>fl(k)).join('')}`}
function kpiHtml(rows){const n=rows.length,done=rows.filter(x=>x.done).length,e=rows.reduce((a,x)=>a+x.e.reduce((s,v)=>s+v,0),0);
  return `<div><b>${n}</b>${plural(n,'Team','Teams')}</div><div><b>${done}</b>am Ziel</div><div><b>${e}</b>${plural(e,'Fehlversuch','Fehlversuche')}</div>`}
function tDraw(G){const rows=rowsOf(G),total=G.d.mins*60000;
  if(!app.querySelector('#htT'))Z.page(`<div id="htT"><div class="top"><h2>${ICON} ${esc(G.name)}</h2><div class="clock" id="clk">${mmss(G.t0+total-Date.now())}</div></div>
      <div class="sv-kpi" id="htKpi"></div>
      <div class="ht-run"><div class="ht-house" id="htHouse"></div><div><div id="htBoard"></div><aside class="card sv-dist" id="htDist" style="margin-top:18px"></aside></div></div><div id="live"></div>
      <div class="row" style="margin-top:22px"><button class="s" data-act="svQr">📱 QR-Code zeigen</button><span class="grow mute">Sieger: die meisten gelösten Aufgaben, dann die kürzeste Zeit.</span><button class="gold" data-act="svEnd">Spiel beenden</button></div></div>`,{foot:false});
  {const w=app.querySelector('.wrap');if(w)w.style.maxWidth='1600px'}
  app.querySelector('#htHouse').innerHTML=houseHtml(rows);app.querySelector('#htKpi').innerHTML=kpiHtml(rows);app.querySelector('#htBoard').innerHTML=boardHtml(rows);app.querySelector('#htDist').innerHTML=distHtml(rows);
  Z.setTick(()=>{const left=G.t0+total-Date.now(),c=app.querySelector('#clk');if(!c)return Z.clearTick();c.textContent=mmss(left);c.classList.toggle('low',left<60000);
    if(left<-GRACE){Z.clearTick();Z.finish()}},500)}

/* ---------- Schüler: das Spiel läuft eingebettet ---------- */
let shown='',sendT=null,last=null;
const LS=St=>St.ht||(St.ht={st:0,v:[0,0,0,0,0,0],r:0,state:null,doneAt:0});
function send(){clearTimeout(sendT);const St=Z.St(),l=St&&St.ht;if(!l)return;
  Z.teamWrite({n:0,st:l.st,h:0,v:l.v.concat([0,0,0,0,0,0]).slice(0,6).concat([l.r])}).catch(e=>{if(!String(e&&e.code||'').includes('permission'))Z.liveMsg(e)})}
const sendSoon=()=>{clearTimeout(sendT);sendT=setTimeout(send,1500)};
addEventListener('message',e=>{if(e.origin!==location.origin||!e.data)return;const St=Z.St(),R=Z.R();
  if(!St||!R)return;
  const f=app.querySelector('.ht-frame');if(!f||e.source!==f.contentWindow)return;const l=LS(St);
  if(e.data.hotelReady){if(l.state)f.contentWindow.postMessage({hotelInit:1,restore:l.state},location.origin);return}
  if(!e.data.hotel)return;const d=e.data;
  // nur einen Schritt auf einmal weiter (wie es die Regeln erlauben)
  const st=Math.max(l.st,Math.min(l.st+1,+d.st||0)),up=st>l.st;
  l.st=st;l.r=Math.max(0,Math.min(4,+d.room||0));l.v=(Array.isArray(d.err)?d.err:[]).slice(0,6).map(n=>Math.max(0,+n||0));l.state=d.state||l.state;
  if(st>=N&&!l.doneAt)l.doneAt=Date.now();Z.saveSt();up?send():sendSoon()});
function sDraw(R,St){const l=LS(St);
  if(R.ph!=='q'){shown='';Z.page(`${Z.myTop()}<div class="center" style="margin:auto"><h2>Gleich geht's weiter …</h2></div>`);return}
  St.seen=St.seen||{};if(!St.seen[0]){St.seen[0]=Date.now();Z.saveSt()}
  const end=St.seen[0]+R.s*1000,over=Date.now()>=end&&l.st<N,fin=l.st>=N&&!app.querySelector('.ht-frame');
  const key=[St.id,St.tid,over,fin].join('|');
  if(!(shown===key&&app.querySelector('#htS'))){shown=key;render(R,St,l,end,over,fin)}
  const upd=()=>{const c=app.querySelector('#clk');if(!c)return Z.clearTick();const left=end-Date.now();c.textContent=mmss(left);c.classList.toggle('low',left<60000);
    if(left<=0&&l.st<N&&!over){Z.clearTick();send();shown='';sDraw(Z.R(),St)}};
  upd();Z.setTick(upd,500)}
function render(R,St,l,end,over,fin){
  const top=`<div class="top"><span class="pill">${esc(St.e)} ${esc(St.t)}</span><span class="grow"></span><div class="clock" id="clk" style="font-size:40px">${mmss(end-Date.now())}</div></div>`;
  let body;
  if(fin){const t=Math.max(0,(l.doneAt||Date.now())-St.seen[0]);
    body=`<div class="card stack center pop" style="margin:auto 0;max-width:760px;align-self:center"><div style="font-size:64px">🎉</div><h1>Schichtende! Das Netz läuft wieder.</h1>
      <div class="sv-res"><div><b>${mmss(t)}</b>Zeit</div><div><b>${l.v.reduce((a,b)=>a+b,0)}</b>Fehlversuche</div></div>
      <p class="mute">Schaut zum Beamer – dort seht ihr eure Platzierung.</p></div>`}
  else if(over)body=`<div class="center stack" style="margin:auto"><div style="font-size:84px">👻</div><h1>Die Zeit ist um!</h1><p class="mute">Ihr habt ${Math.min(NA,l.st)} von ${NA} Aufgaben gelöst.</p></div>`;
  else body=`<iframe class="ht-frame" src="einzeln/spukhotel.html?live=1" title="Grand Hotel Subnetz" allow="fullscreen"></iframe>`;
  Z.page(`<div id="htS">${top}${body}</div><div id="live"></div>`,{foot:false});
  {const w=app.querySelector('.wrap');if(w&&!over&&!fin)w.style.maxWidth='1400px'}}

/* ---------- Anmelden ---------- */
const NAME='Grand Hotel Subnetz';
Z.late(TYPE,NAME);
Z.register({ord:7,type:TYPE,group:'it',label:NAME,icon:ICON,newName:'Neues Spukhotel',
  desc:'Datennetze als Escape-Game im Spukhotel: verkabeln, Adressen vergeben, Geister ins richtige Subnetz bringen',
  intro:'Escape-Game zu IT Modul 2.5.1 (Datennetze I): Graf Timeout hat das Hotelnetz lahmgelegt. Die Teams arbeiten sich als Nachtportier vom Keller bis zum Dachboden hoch. Am Beamer steht das Hotel im Querschnitt, und man sieht live, welches Team in welchem Stockwerk spukt.',
  samples:[{name:NAME,d:{mins:40}}],blank:()=>({mins:40}),
  summary,editor,prepare,count:()=>1,
  round:G=>{const o={x:{}};if(G.ph!=='lobby')o.s=G.d.mins*60;o.n=Math.max(0,G.n);return o},
  next,onTeams,tDraw,score,isLast:()=>true,progressText:G=>G.name,nextLabel:'Endergebnis',
  sDraw,busy:()=>true,
  endLine:(R,St)=>{const l=St.ht;if(!l)return '';
    if(l.st>=N)return `<h2 class="mute">🌅 Turmtür geöffnet!</h2>`;
    return `<h2 class="mute">${Math.min(NA,l.st)} von ${NA} Aufgaben gelöst · zuletzt: ${esc(ROOMS[l.r].name)}</h2>`}});
})();
