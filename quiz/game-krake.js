/* IT-Spiel „Tempel der Datenkrake“ (IT Modul 1.9, Digitale Medien) im Live-Modus.
   Das Labyrinth-Escape-Game selbst ist einzeln/datenkrake.html. Auf den Team-iPads läuft es eingebettet (?live=1)
   und meldet seinen Fortschritt per postMessage: st = geschaffte Kammern (die 6. zählt nach Endkampf und Tresor-Code),
   v = Fehlversuche je Kammer (6 Werte) + Kammer, in der das Team gerade steckt; dazu den ganzen Spielstand, damit ein Neuladen des iPads nichts verliert.
   Das Lehrer-iPad (Beamer) zeigt live, in welcher Kammer jedes Team steckt, Fehlversuche und wo die Klasse hängt.
   Sieger: die meisten geschafften Kammern, dann die kürzeste Zeit. */
(()=>{
const {esc,plural,acts,app,mmss}=Z;
const TYPE='krake',ICON='🐙',GRACE=3000;
const MINS=[30,40,45,60,70,80,90];
const ROOMS=[
 {name:'Halle der Werkzeuge',sh:'Werkzeuge',ic:'🛠️',who:'Cloud, Kollaboration, KI'},
 {name:'Kammer der Spuren',sh:'Spuren',ic:'👣',who:'Cookies, Fingerprinting'},
 {name:'Kammer der Masken',sh:'Masken',ic:'🎭',who:'Datensparsamkeit'},
 {name:'Kammer der Schlangen',sh:'Schlangen',ic:'🐍',who:'Betrug, Fake News'},
 {name:'Kammer der Stimmen',sh:'Stimmen',ic:'💬',who:'Netiquette, Privatsphäre'},
 {name:'Herz der Krake',sh:'Herz',ic:'🐙',who:'Sucht, Nachhaltigkeit, Endkampf'}];
const N=ROOMS.length;// 6 Kammern
const CSS=`
#kkS{display:flex;flex-direction:column;flex:1}
#kkS .top{margin-bottom:6px}
.kk-frame{flex:1;width:100%;min-height:calc(100vh - 110px);border:0;border-radius:16px;background:#0b0f0a;display:block}`;
(()=>{const s=document.createElement('style');s.id='krake-css';s.textContent=CSS;document.head.appendChild(s)})();

/* ---------- Editor ---------- */
let E=null;
const summary=d=>`6 Labyrinth-Kammern + Endkampf · ${d.mins||80} Minuten`;
function editor(it){E=it;const d=it.d;
  Z.page(`${Z.editHead(it)}
    <div class="row" style="margin-top:12px"><label class="radio" style="font-size:16px">⏱ Zeit <select data-kkf="mins" style="min-height:44px;width:auto">${MINS.map(m=>`<option value="${m}"${m===d.mins?' selected':''}>${m} Minuten</option>`).join('')}</select></label></div>
    <h3 style="margin-top:20px">Ablauf</h3>
    <div class="hub small">${ROOMS.map((r,i)=>`<button disabled style="background:var(--c${i%4+1});opacity:1;${i%4===2?'color:#2a1a00':''}"><span class="ic">${r.ic}</span>${esc(r.name)}<small>${esc(r.who)}</small></button>`).join('')}</div>
    <p class="mute" style="margin-top:12px">${esc(summary(d))}. Die Teams steuern eine Spielfigur durch sechs dunkle Labyrinth-Kammern, weichen Tentakeln aus, suchen in Truhen den Schlüssel und lösen an Steintafeln und Altären Aufgaben zu digitalen Medien (Werkzeuge, Datenspuren und Cookies, Datensparsamkeit, Betrug und Desinformation, Netiquette, Sucht und Nachhaltigkeit). Zum Schluss: Endkampf gegen die Datenkrake.</p>
    <details class="card" style="margin-top:14px"><summary style="cursor:pointer;font-weight:600">Hinweise für Lehrkräfte</summary><div class="mute" style="margin-top:8px;line-height:1.6">
      IT Modul 1.9, Digitale Medien. Dauer ca. 60–90 Minuten (zwei Schulstunden), allein oder zu zweit. Gesteuert wird mit dem Steuerkreuz auf dem iPad.<br>
      Am Beamer sehen Sie live, in welcher Kammer jedes Team steckt, wie viele Fehlversuche es dort hatte und wo die Klasse hängt.<br>
      Die Fackel brennt langsam ab; Tentakel-Kontakt und falsche Antworten kosten zusätzlich. Ist sie aus, zünden die Teams sie mit einem Geschicklichkeitsspiel wieder an (zählt als Fehlversuch). Sieger: die meisten geschafften Kammern, dann die kürzeste Zeit. Ohne Live-Modus finden Sie das Spiel bei den IT-Spielen unter „Ohne Live-Modus“; dort wird der Spielstand auf dem Gerät gespeichert.</div></details>
    ${Z.editFoot(it)}`)}
app.addEventListener('change',e=>{if(e.target.dataset.kkf==='mins'&&E&&E.type===TYPE&&Z.T.where==='edit'){E.d.mins=+e.target.value;Z.saveItem(E);const y=scrollY;editor(E);scrollTo(0,y)}});
async function prepare(d){return {errs:[],d:{mins:Math.min(90,Math.max(5,+d.mins||80))}}}

/* ---------- Lehrer (Beamer) ---------- */
function next(G){if(G.ph!=='lobby')return Z.finish();
  G.prev={};G.n=0;G.ph='q';G.view='';G.t0=Date.now();G.reach={};G.err={};G.at={};Z.saveG();Z.T.draw();Z.pushSafe(true)}
function onTeams(G,teams){if(G.ph!=='q')return false;G.reach=G.reach||{};G.err=G.err||{};G.at=G.at||{};
  Object.entries(teams).forEach(([id,x])=>{const st=x.st||0;const v=Array.isArray(x.v)?x.v.map(n=>+n||0):[];G.err[id]=v.slice(0,6);G.at[id]=v[6]||0;
    if(x.at&&st>((G.reach[id]||{}).st||0))G.reach[id]={st,at:x.at.toMillis()}});Z.saveG();
  const ids=Object.keys(teams);if(ids.length&&ids.every(id=>(G.reach[id]||{}).st>=N)){Z.finish();return true}return false}
function timeOf(G,id){const r=(G.reach||{})[id];if(!r)return null;return Math.max(0,r.at-(G.stMs||r.at))}
const posOf=(G,id,st)=>st>=N?N:Math.max(st,Math.min(N-1,(G.at||{})[id]||0));
function score(G,id){const r=(G.reach||{})[id]||{st:0},st=Math.min(N,r.st),t=timeOf(G,id);
  const p=st*100000-(t==null?99999:Math.min(99999,Math.round(t/1000)));
  const label=st>=N?'🏆 '+mmss(t):`${st} von ${N} Kammern`;
  return {p,label}}
function rowsOf(G){const teams=Z.teams(),{r}=Z.standings();
  return Object.keys(teams).map(id=>{const st=Math.min(N,((G.reach||{})[id]||{}).st||0),done=st>=N;
    return {id,st,done,e:(G.err||{})[id]||[],p:posOf(G,id,st),rk:r[id]}}).sort((a,b)=>a.rk-b.rk)}
function boardHtml(rows){
  if(!rows.length)return '<p class="mute">Noch keine Teams. Zeigen Sie den QR-Code, damit Nachzügler einsteigen können.</p>';
  return `<div class="sv-row sv-head"><div></div><div>Team</div><div class="sv-segs">${ROOMS.map(r=>`<span>${esc(r.sh)}</span>`).join('')}</div><div style="text-align:right">Status</div></div>`+
    rows.map(x=>{const segs=ROOMS.map((_,k)=>{const f=x.done||k<x.st?1:0;return `<div class="sv-seg${k===x.p&&!x.done?' cur':''}"><i style="width:${f*100}%"></i></div>`}).join('');
      const err=x.e.reduce((a,b)=>a+b,0);
      return `<div class="sv-row${x.done?' done':''}"><div class="rk">${x.rk}</div><div class="nm">${Z.tName(x.id)}<small>${x.st} von ${N} Kammern · ${err} ${plural(err,'Fehlversuch','Fehlversuche')}</small></div>
        <div class="sv-segs">${segs}</div><div class="stt">${x.done?'🏆 '+mmss(timeOf(Z.G(),x.id)):esc(ROOMS[x.p].name)}</div></div>`}).join('')}
function distHtml(rows){const max=Math.max(1,rows.length);
  const line=(name,here,err)=>`<div class="sv-drow"><span>${name}</span><div class="b"><i style="width:${here/max*100}%"></i></div><b>${here}</b>${err==null?'':`<span class="e">${err} ${plural(err,'Fehlversuch','Fehlversuche')}</span>`}</div>`;
  return `<h3>Wo steckt die Klasse?</h3>`+ROOMS.map((rm,k)=>line(esc(rm.ic+' '+rm.name),rows.filter(x=>!x.done&&x.p===k).length,rows.reduce((a,x)=>a+(x.e[k]||0),0))).join('')+
    line('🏆 Daten zurückerobert',rows.filter(x=>x.done).length,null)+
    `<p class="mute" style="font-size:14px;margin:10px 0 0">Viele Fehlversuche zeigen, bei welchem Thema die Klasse noch Unterstützung braucht.</p>`}
function kpiHtml(rows){const n=rows.length,done=rows.filter(x=>x.done).length,e=rows.reduce((a,x)=>a+x.e.reduce((s,v)=>s+v,0),0);
  return `<div><b>${n}</b>${plural(n,'Team','Teams')}</div><div><b>${done}</b>geschafft</div><div><b>${e}</b>${plural(e,'Fehlversuch','Fehlversuche')}</div>`}
function tDraw(G){const rows=rowsOf(G),total=G.d.mins*60000;
  if(!app.querySelector('#zmT'))Z.page(`<div id="zmT"><div class="top"><h2>${ICON} ${esc(G.name)}</h2><div class="clock" id="clk">${mmss(G.t0+total-Date.now())}</div></div>
      <div class="sv-kpi" id="zmKpi"></div>
      <div class="sv-trun"><div id="zmBoard"></div><aside class="card sv-dist" id="zmDist"></aside></div><div id="live"></div>
      <div class="row" style="margin-top:22px"><button class="s" data-act="svQr">📱 QR-Code zeigen</button><span class="grow mute">Sieger: die meisten geschafften Kammern, dann die kürzeste Zeit.</span><button class="gold" data-act="svEnd">Spiel beenden</button></div></div>`,{foot:false});
  {const w=app.querySelector('.wrap');if(w)w.style.maxWidth='1600px'}
  app.querySelector('#zmKpi').innerHTML=kpiHtml(rows);app.querySelector('#zmBoard').innerHTML=boardHtml(rows);app.querySelector('#zmDist').innerHTML=distHtml(rows);
  Z.setTick(()=>{const left=G.t0+total-Date.now(),c=app.querySelector('#clk');if(!c)return Z.clearTick();c.textContent=mmss(left);c.classList.toggle('low',left<60000);
    if(left<-GRACE){Z.clearTick();Z.finish()}},500)}

/* ---------- Schüler: das Spiel läuft eingebettet ---------- */
let shown='',sendT=null,last=null;
const LS=St=>St.kk||(St.kk={st:0,v:[0,0,0,0,0,0],r:0,state:null,doneAt:0});
function send(){clearTimeout(sendT);const St=Z.St(),l=St&&St.kk;if(!l)return;
  Z.teamWrite({n:0,st:l.st,h:0,v:l.v.slice(0,6).concat([0,0,0,0,0,0]).slice(0,6).concat([l.r])}).catch(e=>{if(!String(e&&e.code||'').includes('permission'))Z.liveMsg(e)})}
const sendSoon=()=>{clearTimeout(sendT);sendT=setTimeout(send,1500)};
addEventListener('message',e=>{if(e.origin!==location.origin||!e.data)return;const St=Z.St(),R=Z.R();
  if(!St||!R)return;
  const f=app.querySelector('.kk-frame');if(!f||e.source!==f.contentWindow)return;const l=LS(St);
  if(e.data.krakeReady){if(l.state)f.contentWindow.postMessage({krakeInit:1,restore:l.state},location.origin);return}
  if(!e.data.krake)return;const d=e.data;
  // nur einen Schritt auf einmal weiter (wie es die Regeln erlauben)
  const st=Math.max(l.st,Math.min(l.st+1,+d.st||0)),up=st>l.st;
  l.st=st;l.r=Math.max(0,Math.min(5,+d.room||0));l.v=(Array.isArray(d.err)?d.err:[]).slice(0,6).map(n=>Math.max(0,+n||0));l.state=d.state||l.state;
  if(st>=N&&!l.doneAt)l.doneAt=Date.now();Z.saveSt();up?send():sendSoon()});
function sDraw(R,St){const l=LS(St);
  if(R.ph!=='q'){shown='';Z.page(`${Z.myTop()}<div class="center" style="margin:auto"><h2>Gleich geht's weiter …</h2></div>`);return}
  St.seen=St.seen||{};if(!St.seen[0]){St.seen[0]=Date.now();Z.saveSt()}
  const end=St.seen[0]+R.s*1000,over=Date.now()>=end&&l.st<N,fin=l.st>=N&&!app.querySelector('.kk-frame');
  const key=[St.id,St.tid,over,fin].join('|');
  if(!(shown===key&&app.querySelector('#kkS'))){shown=key;render(R,St,l,end,over,fin)}
  const upd=()=>{const c=app.querySelector('#clk');if(!c)return Z.clearTick();const left=end-Date.now();c.textContent=mmss(left);c.classList.toggle('low',left<60000);
    if(left<=0&&l.st<N&&!over){Z.clearTick();send();shown='';sDraw(Z.R(),St)}};
  upd();Z.setTick(upd,500)}
function render(R,St,l,end,over,fin){
  const top=`<div class="top"><span class="pill">${esc(St.e)} ${esc(St.t)}</span><span class="grow"></span><div class="clock" id="clk" style="font-size:40px">${mmss(end-Date.now())}</div></div>`;
  let body;
  if(fin){const t=Math.max(0,(l.doneAt||Date.now())-St.seen[0]);
    body=`<div class="card stack center pop" style="margin:auto 0;max-width:760px;align-self:center"><div style="font-size:64px">🏆</div><h1>Ihr habt eure Daten zurückerobert!</h1>
      <div class="sv-res"><div><b>${mmss(t)}</b>Zeit</div><div><b>${l.v.reduce((a,b)=>a+b,0)}</b>Fehlversuche</div></div>
      <p class="mute">Schaut zum Beamer – dort seht ihr eure Platzierung.</p></div>`}
  else if(over)body=`<div class="center stack" style="margin:auto"><div style="font-size:84px">🐙</div><h1>Die Zeit ist um!</h1><p class="mute">Die Krake hat euch erwischt. Ihr habt ${l.st} von ${N} Kammern geschafft.</p></div>`;
  else body=`<iframe class="kk-frame" src="einzeln/datenkrake.html?live=1" title="Tempel der Datenkrake" allow="fullscreen"></iframe>`;
  Z.page(`<div id="zmS">${top}${body}</div><div id="live"></div>`,{foot:false});
  {const w=app.querySelector('.wrap');if(w&&!over&&!fin)w.style.maxWidth='1400px'}}

/* ---------- Anmelden ---------- */
const NAME='Tempel der Datenkrake';
Z.late(TYPE,NAME);
Z.register({ord:6,type:TYPE,group:'it',label:NAME,icon:ICON,newName:'Neuer Datenkraken-Tempel',
  desc:'Digitale Medien als Labyrinth-Escape-Game: Tentakeln ausweichen, Rätsel lösen, Krake besiegen',
  intro:'Escape-Game zu IT Modul 1.9 (Digitale Medien), ca. zwei Schulstunden: Die Teams steuern eine Spielfigur durch sechs dunkle Labyrinth-Kammern eines Dschungeltempels, weichen Tentakeln aus und lösen interaktive Aufgaben zu Cookies, Datensparsamkeit, Phishing, Netiquette, Mediensucht und Nachhaltigkeit. Am Beamer läuft live mit, wer in welcher Kammer steckt.',
  samples:[{name:NAME,d:{mins:80}}],blank:()=>({mins:80}),
  summary,editor,prepare,count:()=>1,
  round:G=>{const o={x:{}};if(G.ph!=='lobby')o.s=G.d.mins*60;o.n=Math.max(0,G.n);return o},
  next,onTeams,tDraw,score,isLast:()=>true,progressText:G=>G.name,nextLabel:'Endergebnis',
  sDraw,busy:()=>true,
  endLine:(R,St)=>{const l=St.kk;if(!l)return '';
    if(l.st>=N)return `<h2 class="mute">🏆 Krake besiegt!</h2>`;
    return `<h2 class="mute">${l.st} von ${N} Kammern geschafft · zuletzt: ${esc(ROOMS[Math.min(5,l.r)].name)}</h2>`}});
})();
