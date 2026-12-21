/* IT-Spiele „Typing Games“ (IT Modul 1.1 und 1.3, Zehnfingersystem) im Live-Modus.
   Die Spiele selbst stehen in einzeln/typing-games.html. Bei den Schülern laufen sie eingebettet (?live=1),
   am Beamer zeigt dieselbe Datei (?beamer=1) Rennstrecke, Türme, Würmer oder das Tauziehen.
   Jeder Spieler schreibt nur sein eigenes Team-Dokument (v = Zahlen des Spiels, w = Wagen bzw. letztes Wort).
   Das Lehrer-Gerät sammelt alles und schickt es gebündelt im Runden-Dokument zurück (x.p als JSON-Text).
   So liest jeder Spieler nur ein Dokument, auch bei 30 Teilnehmern bleibt das Firebase-Kontingent geschont.
   x.p: t = Spielstände, fx = Items im Rennen, enc/res = Begegnungen der Würmer, s/pos = Seiten und Seil beim Tauziehen. */
(()=>{
const {esc,fmt,plural,acts,app,mmss}=Z;
const TYPE='tipp',ICON='⌨️',GRACE=3500,PUSH=2000;
const GS={regen:{n:'Tasten-Regen',u:'Punkte',how:'Wer die meisten Punkte sammelt, gewinnt. Wer alle fünf Leben verliert, wartet bis zum Rundenende.'},
 rhythmus:{n:'Finger-Rhythmus',u:'Punkte',how:'Alle spielen dieselben Tasten zum selben Musikstück. Eine Runde dauert etwa eine Minute. Die Musik läuft auf den Schülergeräten, Kopfhörer sind sinnvoll. Der Ton lässt sich im Spiel ausschalten.'},
 rennen:{n:'Tipp-Rennen',u:'Cup-Punkte',how:'Ein Cup hat drei Rennen. Items bremsen den Ersten oder helfen dem eigenen Wagen. Münzen und Tuning bleiben auf dem Gerät des Spielers gespeichert und verändern nur die Optik.'},
 tau:{n:'Tauziehen',u:'Punkte',how:'Die Teams Rot und Blau werden automatisch eingeteilt. Es zählt die durchschnittliche Zugkraft, damit auch ungleich große Teams fair spielen. Das Siegerteam bekommt 100 Punkte extra.'},
 turm:{n:'Turmbau',u:'Stockwerke',how:'Alle bauen mit denselben Wörtern. Der höchste Turm gewinnt.'},
 wurm:{n:'Buchstabenwurm',u:'Glieder',how:'Etwa alle 20 Sekunden begegnen sich je zwei Würmer. Beide können das Wort des anderen klauen und das eigene verteidigen. Wer ein Wort schneller getippt hat, bekommt oder behält die Buchstaben.'}};
/* eigene Icons je Spiel, gezeichnet statt Emoji: sehen auf allen Geräten gleich aus */
const SVG={regen:'<g stroke="#1a1230" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><path d="M32 30v23q0 6-6 6t-6-6" fill="none" stroke-width="7"/><path d="M32 30v23q0 6-6 6t-6-6" fill="none" stroke="#c98a55" stroke-width="3"/><path d="M5 36C6 16 18 8 32 8s26 8 27 28q-5-4-9 0-4.500-4-9 0-4.500-4-9 0-4.500-4-9 0-4.500-4-9 0-4-4-9 0z" fill="#f0405f"/><path d="M32 8C24 14 22 24 23 36q4.500-4 9 0 4.500-4 9 0C42 24 40 14 32 8z" fill="#fff4e6"/><path d="M32 8V4"/><path d="M10 42q6 7 6 11a6 6 0 0 1-12 0q0-4 6-11zM52 40q7 8 7 13a7 7 0 0 1-14 0q0-5 7-13z" fill="#4fb3f2"/></g><text x="52" y="57" font-family="Fredoka,system-ui,sans-serif" font-weight="700" font-size="10" text-anchor="middle" fill="#fff">F</text>',
 rhythmus:'<g stroke="#1a1230" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><path d="M22 12 52 6v36" fill="none" stroke-width="9"/><path d="M22 12v36" stroke-width="9"/><path d="M22 12 52 6v9L22 21z" fill="#ffcf33"/><path d="M22 12v36M52 6v36" stroke="#ffcf33" stroke-width="4"/><ellipse cx="15.500" cy="49" rx="9" ry="7" transform="rotate(-18 15.500 49)" fill="#ff5d93"/><ellipse cx="45.500" cy="43" rx="9" ry="7" transform="rotate(-18 45.500 43)" fill="#6fd6e8"/></g><g stroke="#1a1230" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><rect x="27" y="46" width="17" height="15" rx="4" fill="#fff"/></g><text x="35.5" y="58" font-family="Fredoka,system-ui,sans-serif" font-weight="700" font-size="11" text-anchor="middle" fill="#1a1230">J</text>',
 rennen:'<g stroke="#1a1230" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><path d="M2 40h8M1 46h6" stroke="#fff" stroke-width="3"/><path d="M8 28v-9h11" fill="none" stroke-width="5"/><path d="M7 46C6 36 9 32 16 31l6-1c5-9 10-11 18-11s12 4 17 11c5 1 6 6 5 12q0 5-4 5H11q-4 0-4-1z" fill="#e5383b"/><path d="M27 30c3-5 6-7 11-7v7zM42 23c5 0 7 3 9 7h-9z" fill="#d8f0ff" stroke-width="2"/><circle cx="19" cy="47" r="8" fill="#23213a"/><circle cx="49" cy="47" r="8" fill="#23213a"/></g><circle cx="19" cy="47" r="3.600" fill="#ffcf33"/><circle cx="49" cy="47" r="3.600" fill="#ffcf33"/><circle cx="46.500" cy="27.500" r="3" fill="#ffcf33"/><path d="M10 38h15" stroke="#fff" stroke-width="2.500"/>',
 tau:'<g stroke="#1a1230" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><path d="M2 32h60" stroke-width="13"/><path d="M2 32h60" stroke="#e3b36b" stroke-width="8"/></g><path d="M6 35l4-6M13 35l4-6M29 35l4-6M36 35l4-6M50 35l4-6M57 35l4-6" stroke="#fff0c9" stroke-width="2.400" stroke-linecap="round"/><g stroke="#1a1230" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><path d="M27 30h10v26l-5-5-5 5z" fill="#ffcf33"/><path d="M8 20q0-5 5-5h8q5 0 5 5v19q0 6-6 6h-6q-6 0-6-6z" fill="#e5383b"/><path d="M38 20q0-5 5-5h8q5 0 5 5v19q0 6-6 6h-6q-6 0-6-6z" fill="#2f7bea"/><path d="M12 25h14M12 31h14M12 37h14M38 25h14M38 31h14M38 37h14" stroke-width="2.200"/></g>',
 turm:'<g stroke="#1a1230" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><path d="M4 6h52v6H4z" fill="#ffcf33"/><path d="M30 12v7" /><g transform="rotate(-7 31 26)"><rect x="16" y="19" width="30" height="12" rx="2.500" fill="#c2186b"/></g><rect x="15" y="36" width="34" height="12" rx="2.500" fill="#1e8f6b"/><rect x="11" y="48" width="40" height="13" rx="2.500" fill="#2f7bea"/></g><text x="31" y="58.5" font-family="Fredoka,system-ui,sans-serif" font-weight="700" font-size="10.5" text-anchor="middle" fill="#fff">ASDF</text><text x="32" y="45.7" font-family="Fredoka,system-ui,sans-serif" font-weight="700" font-size="10" text-anchor="middle" fill="#fff">JKLÖ</text>',
 wurm:'<g stroke="#1a1230" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><circle cx="10" cy="42" r="7" fill="#ff8fb8"/><circle cx="19" cy="49" r="7.6" fill="#ff8fb8"/><circle cx="29" cy="48" r="8.2" fill="#ff8fb8"/><circle cx="37" cy="40" r="9" fill="#ff8fb8"/><circle cx="46" cy="28" r="12.500" fill="#ff8fb8"/><circle cx="16" cy="16" r="9" fill="#ffd84d"/></g><text x="16" y="20.5" font-family="Fredoka,system-ui,sans-serif" font-weight="700" font-size="13" text-anchor="middle" fill="#4a2c00">A</text><text x="19" y="53" font-family="Fredoka,system-ui,sans-serif" font-weight="700" font-size="10" text-anchor="middle" fill="#5b1233">I</text><text x="29" y="52" font-family="Fredoka,system-ui,sans-serif" font-weight="700" font-size="10" text-anchor="middle" fill="#5b1233">P</text><circle cx="43" cy="23" r="4.500" fill="#fff"/><circle cx="52" cy="25" r="4.500" fill="#fff"/><circle cx="42" cy="22" r="2.200" fill="#1d120e"/><circle cx="51" cy="24" r="2.200" fill="#1d120e"/><path d="M42 33q4 4 9 1" fill="none" stroke="#1a1230" stroke-width="2.400" stroke-linecap="round"/>'};
const ic=k=>`<svg class="tgi" viewBox="0 0 64 64" aria-hidden="true">${SVG[k]||SVG.rennen}</svg>`;
const KEYS=Object.keys(GS);
const LV=['Grundreihe','Obere Reihe','Untere Reihe','Großschreibung','Ziffern und Zeichen'],DIFF=['Leicht','Mittel','Schwer'];
const SECS=[60,90,120,180,240,300],LEN={100:'Kurz',150:'Mittel',240:'Lang'};
const CUP=[15,12,10,9,8,7,6,5,4,3,2,1];
(()=>{const s=document.createElement('style');s.textContent=`
.tg-frame{flex:1;width:100%;border:0;border-radius:16px;background:#120c28;display:block}
#tgS{display:flex;flex-direction:column;flex:1}#tgS .tg-frame{min-height:calc(100vh - 34px)}
#tgT .tg-frame{height:calc(100vh - 250px);min-height:420px}
.tgi{width:1.35em;height:1.35em;vertical-align:-.32em;display:inline-block}.gic .tgi{width:46px;height:46px;vertical-align:middle;display:block}.tg-pick button{display:flex;align-items:center;gap:10px;text-align:left}.tg-pick .tgi{width:42px;height:42px;flex:none}
.tg-pick{display:grid;grid-template-columns:repeat(auto-fit,minmax(225px,1fr));gap:10px}.tg-pick button.on{background:var(--gold);color:#2a1a00}`;document.head.appendChild(s)})();
const roundsOf=d=>d.g==='rennen'?3:Math.max(1,Math.min(5,d.rounds||1));
const secsOf=d=>d.g==='rhythmus'?76:d.g==='rennen'?({100:240,150:330,240:480}[d.len]||330):Math.max(30,Math.min(600,d.secs||120));

/* ---------- Editor ---------- */
let E=null;
const summary=d=>`${LV[d.lv]||LV[0]} · ${DIFF[d.diff]||DIFF[0]} · `+(d.g==='rennen'?`3 Rennen, Strecke ${LEN[d.len]||'Mittel'}`:`${roundsOf(d)} ${plural(roundsOf(d),'Runde','Runden')}${d.g==='rhythmus'?'':' à '+mmss(secsOf(d)*1000)+' Min.'}`);
const sel=(f,o,v)=>`<select data-tgf="${f}" style="min-height:44px;width:auto">${o.map(([a,b])=>`<option value="${a}"${String(a)===String(v)?' selected':''}>${esc(b)}</option>`).join('')}</select>`;
function editor(it){E=it;const d=it.d;Z.page(`${Z.editHead(it)}
  <label style="margin-top:14px">Spiel</label><div class="tg-pick">${KEYS.map(k=>`<button data-act="tgG" data-g="${k}" class="${k===d.g?'on':''}">${ic(k)}<span>${GS[k].n}</span></button>`).join('')}</div>
  <div class="row" style="margin-top:16px;gap:18px">
    <label class="radio" style="font-size:16px">Lernstand ${sel('lv',LV.map((l,i)=>[i,l]),d.lv)}</label>
    <label class="radio" style="font-size:16px">Schwierigkeit ${sel('diff',DIFF.map((l,i)=>[i,l]),d.diff)}</label>
    ${d.g==='rennen'?`<label class="radio" style="font-size:16px">Strecke ${sel('len',Object.entries(LEN),d.len)}</label>`:`<label class="radio" style="font-size:16px">Runden ${sel('rounds',[1,2,3,4,5].map(n=>[n,n]),roundsOf(d))}</label>`}
    ${d.g==='rennen'||d.g==='rhythmus'?'':`<label class="radio" style="font-size:16px">⏱ Zeit pro Runde ${sel('secs',SECS.map(s=>[s,mmss(s*1000)+' Min.']),d.secs)}</label>`}</div>
  <p class="mute" style="margin-top:14px">${esc(GS[d.g].how)}</p>
  <details class="card" style="margin-top:14px"><summary style="cursor:pointer;font-weight:600">Hinweise für Lehrkräfte</summary><div class="mute" style="margin-top:8px;line-height:1.6">
    Zehnfingersystem, IT Modul 1.1 und 1.3. Jeder Schüler spielt an einem eigenen Gerät mit echter Tastatur (PC oder iPad mit Tastatur) und tritt mit dem Runden-Code bei.<br>
    Der Lernstand legt fest, welche Tasten vorkommen. Dieses Lehrer-Gerät muss während der Runde geöffnet und sichtbar bleiben, denn es verteilt Spielstände, Items und Begegnungen.<br>
    Zum Üben ohne Live-Modus: <b>${esc(location.origin+location.pathname.replace(/[^/]*$/,''))}einzeln/typing-games.html</b></div></details>
  ${Z.editFoot(it)}`)}
acts.tgG=d=>{if(!E||!GS[d.g])return;const old=GS[E.d.g].n;E.d.g=d.g;if(!E.name||E.name===old||E.name==='Neues Typing Game')E.name=GS[d.g].n;Z.saveItem(E);editor(E)};
app.addEventListener('change',e=>{const f=e.target.dataset.tgf;if(!f||!E||E.type!==TYPE||Z.T.where!=='edit')return;E.d[f]=+e.target.value;Z.saveItem(E)});
const int=(v,a,b,d)=>{v=Math.round(+v);return isFinite(v)?Math.max(a,Math.min(b,v)):d};
async function prepare(d){const g=GS[d.g]?d.g:'rennen';return {errs:[],d:{g,lv:int(d.lv,0,4,0),diff:int(d.diff,0,2,0),len:LEN[d.len]?+d.len:150,secs:int(d.secs,30,600,120),rounds:g==='rennen'?3:int(d.rounds,1,5,1)}}}

/* ---------- Lehrer: Runden und Verteiler ---------- */
const hubOn=G=>['rennen','tau','wurm'].includes(G.d.g);
let pushT=null,lastPush=0,lastP='';
function next(G){if(G.ph!=='lobby'&&G.n+1>=G.d.rounds)return Z.finish();
  if(G.n>=0)Z.rememberRanks();else G.prev={};
  G.n++;G.ph='q';G.view='';G.t0=Date.now();G.cur={};G.hub={fx:[],enc:null,res:{},s:{},pos:0,fxn:0,seen:{},wait:[]};
  Object.keys(Z.teams()).sort(()=>Math.random()-.5).forEach((id,i)=>G.hub.s[id]=(i+G.n)%2);
  lastP='';Z.saveG();Z.T.draw();Z.pushSafe(true)}
function hubText(G){const h=G.hub||{},T=Z.teams(),g=G.d.g,o={};if(!hubOn(G)||G.ph!=='q')return '';
  if(g!=='tau'){o.t={};Object.keys(T).slice(0,40).forEach(id=>{const c=(G.cur||{})[id];o.t[id]={n:T[id].t,e:T[id].e,v:c?c.v.slice(0,2):[0,0],w:c?c.w:''}})}
  if(g==='rennen')o.fx=h.fx.slice(-12);
  if(g==='wurm'){if(h.enc)o.enc=[h.enc.k,h.enc.p.map(x=>[x.a,x.b,x.wa,x.wb])];o.res=h.res}
  if(g==='tau'){o.s=h.s;o.pos=Math.round(h.pos*1000)/1000;o.tn=[0,1].map(s=>Object.keys(T).filter(id=>h.s[id]===s).length)}
  return JSON.stringify(o)}
function pushHub(G,now){if(!hubOn(G)||G.ph!=='q')return;clearTimeout(pushT);const w=(now?900:PUSH)-(Date.now()-lastPush);
  if(w>0){pushT=setTimeout(()=>pushHub(Z.G()||G,true),w);return}
  if(G!==Z.G()||!G.stMs)return;const s=hubText(G);if(s===lastP)return;lastP=s;lastPush=Date.now();Z.pushSafe(false)}
function onTeams(G,teams){if(G.ph!=='q'||!G.hub)return false;G.cur=G.cur||{};const h=G.hub;let urgent=false;
  Object.entries(teams).forEach(([id,x])=>{if(h.s[id]==null){const c=[0,1].map(s=>Object.values(h.s).filter(v=>v===s).length);h.s[id]=c[0]<=c[1]?0:1}
    if(x.n!==G.n||!Array.isArray(x.v))return;const v=x.v.map(n=>Number.isFinite(+n)?Math.max(0,Math.round(+n)):0),c={v,w:String(x.w||'').slice(0,20),done:!!x.done,num:+x.num||0};G.cur[id]=c;
    if(G.d.g==='rennen'){v[0]=Math.min(v[0],G.d.len*10);
      if(v[2]>(h.seen[id]||0)){h.seen[id]=v[2];/* Item: trifft den Führenden (führt der Werfer selbst, den Zweiten) */
        const o=order(G).filter(q=>q!==id&&!(G.cur[q]||{v:[]}).v[1]);if(o.length){h.fx.push([++h.fxn,v[3],o[0],teams[id].t]);urgent=true}}}
    if(G.d.g==='wurm'&&h.enc&&v[2]===h.enc.k){h.enc.p.forEach(p=>{const s=p.a===id?'ra':p.b===id?'rb':'';if(s&&!p[s]){p[s]=[v[3]||99999,v[4]||99999];urgent=true}});settle(G)}});
  if(G.d.g==='tau'&&!h.won){const f=[0,1].map(s=>{const a=Object.keys(teams).filter(id=>h.s[id]===s);return a.length?a.reduce((q,id)=>q+((G.cur[id]||{v:[0]}).v[0]||0),0)/a.length:0});h.pos=Math.max(-1,Math.min(1,(f[0]-f[1])/90));if(Math.abs(h.pos)>=1){h.won=Date.now();urgent=true}/* Sieg: alle sehen noch kurz den Jubel, dann endet die Runde (siehe tDraw) */}
  Z.saveG();pushHub(G,urgent);
  const ids=Object.keys(teams);if(ids.length&&G.d.g!=='wurm'&&G.d.g!=='turm'&&G.d.g!=='tau'&&Date.now()-G.t0>8000&&ids.every(id=>(G.cur[id]||{}).done)){endRound(G);return true}
  return false}
/* Begegnung auswerten, sobald beide Meldungen da sind oder die Zeit um ist. Meldung = [Zeit fürs Klauen, Zeit fürs Verteidigen], 99999 = nicht geschafft.
   res[Spieler] = [Nummer, geklaut?, bestohlen?]; 2 = niemand hat das Wort getippt */
function settle(G,force){const e=G.hub.enc;if(!e)return;e.p.forEach(p=>{if(p.ok||!(force||(p.ra&&p.rb)))return;p.ok=1;const N=99999,a=p.ra||[N,N],b=p.rb||[N,N],f=(att,def)=>att>=N&&def>=N?2:att<def?1:0,x=f(a[0],b[1]),y=f(b[0],a[1]);G.hub.res[p.a]=[e.k,x,y];G.hub.res[p.b]=[e.k,y,x]})}
function encounters(G){const h=G.hub,t=Date.now()-G.t0,e=h.enc;if(e&&!e.end&&Date.now()-e.at>24000){settle(G,true);e.end=1;pushHub(G,true)}
  const left=G.d.secs*1000-t;if(t<14000||left<22000||(e&&!e.end&&e.p.some(p=>!p.ok))||(e&&Date.now()-e.at<20000))return;
  const T=Z.teams(),ids=Object.keys(T).filter(id=>G.cur[id]).sort(()=>Math.random()-.5),p=[];
  for(let i=0;i+1<ids.length;i+=2){const a=ids[i],b=ids[i+1],F=[['falls','jagd'],['taste','quiz'],['wolke','banane'],['Wolke','Haus'],['2026','100%']][G.d.lv],W=id=>{const w=G.cur[id].w;return w&&w.length>2?w.slice(0,9):F[0]},wa=W(a);let wb=W(b);/* verschiedene Anfangsbuchstaben, damit klar ist, welches Wort gemeint ist */if(wa[0].toLowerCase()===wb[0].toLowerCase())wb=F.find(q=>q[0].toLowerCase()!==wa[0].toLowerCase());p.push({a,b,wa,wb})}
  if(!p.length)return;h.enc={k:(e?e.k:0)+1,at:Date.now(),p};Z.saveG();pushHub(G,true)}
const order=G=>Object.keys(Z.teams()).sort((a,b)=>{const x=(G.cur[a]||{v:[0,0]}).v,y=(G.cur[b]||{v:[0,0]}).v;if(x[1]||y[1])return (x[1]||1e9)-(y[1]||1e9)||y[0]-x[0];return y[0]-x[0]});
function endRound(G){if(!G||G.ph!=='q')return;Z.clearTick();clearTimeout(pushT);G.cur=G.cur||{};const ids=Object.keys(Z.teams()),g=G.d.g,ord=order(G);
  ids.forEach(id=>{const c=G.cur[id],v=c?c.v[0]||0:0;let p=v;if(g==='rennen'){const pl=ord.findIndex(q=>{const x=(G.cur[q]||{v:[0,0]}).v,y=c?c.v:[0,0];return x[0]===y[0]&&(x[1]||0)===(y[1]||0)});p=v?(CUP[pl]||1):0}
    if(g==='tau'){const w=G.hub.pos>0?0:G.hub.pos<0?1:-1;p=v+(G.hub.s[id]===w&&v?100:0)}
    G.last[id]=p;G.tot[id]=(G.tot[id]||0)+p});
  G.ph='rev';G.view='rank';const lastR=G.n+1>=G.d.rounds;Z.saveG();Z.beep(400,660);if(lastR&&g!=='tau'){Z.finish();return}Z.T.draw();Z.pushSafe(false)}
acts.tgEnd=(d,b)=>{if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent='Wirklich beenden?';return}endRound(Z.G())};
const post=(f,m)=>{if(f&&f.contentWindow)f.contentWindow.postMessage(m,location.origin)};
function beamData(G){const T=Z.teams(),h=G.hub||{};return {tg:'beam',g:G.d.g,len:G.d.len,encOn:!!(h.enc&&!h.enc.p.every(p=>p.ok)),p:{s:h.s,pos:h.pos,enc:h.enc?[h.enc.k,h.enc.p.map(p=>[p.a,p.b])]:null},rows:Object.keys(T).map((id,i)=>{const c=(G.cur||{})[id]||{v:[0,0],w:''};return {id,n:T[id].t,e:T[id].e,v:c.v,w:c.w,c:i}})}}
function tDraw(G){if(G.ph!=='q'){G.view='rank';return Z.T.rank(false)}
  const el=app.querySelector('#tgT');if(!el||+el.dataset.n!==G.n){const tot=roundsOf(G.d);
    Z.page(`<div id="tgT" data-n="${G.n}"><div class="top"><h2>${ic(G.d.g)} ${esc(G.name)}</h2><span class="pill">${G.d.g==='rennen'?'Rennen':'Runde'} ${G.n+1} / ${tot}</span><div class="clock" id="clk" style="font-size:46px"></div></div>
      <iframe class="tg-frame" src="einzeln/typing-games.html?beamer=1" title="Live-Ansicht"></iframe><div id="live"></div>
      <div class="row" style="margin-top:12px"><button class="s" data-act="svQr">📱 QR-Code zeigen</button><span class="grow mute">${esc(LV[G.d.lv])} · ${esc(DIFF[G.d.diff])}</span><button class="s gold" data-act="tgEnd">Runde beenden</button></div></div>`,{foot:false});
    const w=app.querySelector('.wrap');if(w)w.style.maxWidth='1700px'}
  post(app.querySelector('#tgT .tg-frame'),beamData(G));
  const tick=()=>{const c=app.querySelector('#clk');if(!c||G!==Z.G()||G.ph!=='q')return Z.clearTick();const left=G.t0+secsOf(G.d)*1000-Date.now();c.textContent=mmss(left);c.classList.toggle('low',left<15000);
    if(G.d.g==='wurm')encounters(G);if(G.hub&&G.hub.won&&Date.now()-G.hub.won>4500)return endRound(G);if(left<-GRACE)endRound(G)};tick();Z.setTick(tick,500)}

/* ---------- Schüler ---------- */
let shown='',wT=null,lastW=0,lastHub='';
const ME=(St,n)=>{St.tg=St.tg||{};return St.tg[n]=St.tg[n]||{v:[0],w:'',cpm:0,pct:0,done:false}};
function write(force){const R=Z.R(),St=Z.St();if(!R||!St||R.ph!=='q')return;const m=ME(St,R.n);clearTimeout(wT);
  const go=()=>{lastW=Date.now();Z.teamWrite({n:R.n,v:m.v.slice(0,8),w:String(m.w||'').slice(0,20),num:m.cpm,done:!!m.done}).catch(e=>{if(!String(e&&e.code||'').includes('permission'))Z.liveMsg(e)})};
  const w=(force?350:hubGame(R)?2200:3000)-(Date.now()-lastW);if(w<=0)go();else wT=setTimeout(go,w)}
const hubGame=R=>['rennen','tau','wurm'].includes((R.x||{}).g);
const startMsg=(R,St,end)=>{const x=R.x||{},m=ME(St,R.n);return {tg:'start',g:x.g,lv:x.lv,diff:x.diff,len:x.len,n:R.n,seed:St.id+'|'+R.n,secs:R.s,left:Math.max(1,(end-Date.now())/1000),me:St.tid,restore:m.v[0]||m.v[1]?m.v:null}};
addEventListener('message',e=>{if(e.origin!==location.origin||!e.data||!e.data.tg)return;
  const tf=app.querySelector('#tgT .tg-frame');if(tf&&e.source===tf.contentWindow){if(e.data.tg==='ready')post(tf,beamData(Z.G()));return}
  const f=app.querySelector('#tgS .tg-frame'),St=Z.St(),R=Z.R();if(!f||e.source!==f.contentWindow||!St||!R||R.ph!=='q')return;const d=e.data;
  if(d.tg==='ready'){post(f,startMsg(R,St,St.seen[R.n]+R.s*1000));lastHub='';hubTo(R);f.focus();return}
  if(d.tg!=='st'||!Array.isArray(d.v))return;const m=ME(St,R.n);m.v=d.v.slice(0,8).map(n=>Math.max(0,Math.round(+n)||0));m.w=String(d.w||'').slice(0,20);m.cpm=Math.round(+d.cpm)||0;m.pct=Math.round(+d.pct)||0;m.done=!!d.done;Z.saveSt();write(!!d.now)});
function hubTo(R){const p=(R.x||{}).p;if(!p||p===lastHub)return;lastHub=p;try{post(app.querySelector('#tgS .tg-frame'),{tg:'hub',p:JSON.parse(p)})}catch(e){}}
function sDraw(R,St){const n=R.n,x=R.x||{};
  if(R.ph!=='q'){shown='';clearTimeout(wT);const m=Z.myRank(),me=ME(St,n),u=(GS[x.g]||{}).u||'Punkte';
    Z.page(`${Z.myTop()}<div class="stack" style="margin:auto 0;width:100%;max-width:640px;align-self:center"><div class="result yes pop"><b>${fmt(m.last)} ${esc(u)}</b>${me.cpm} Anschläge pro Minute · ${me.pct} % Fehler</div>
      <div class="row" style="justify-content:center;gap:16px"><span class="pill" style="font-size:24px">Platz ${m.rank} von ${m.of}</span></div><p class="center mute">Schaut nach vorne, gleich geht's weiter.</p></div><div id="live"></div>`);return}
  St.seen=St.seen||{};if(!St.seen[n]){St.seen[n]=Date.now();Z.saveSt()}const end=St.seen[n]+R.s*1000,over=Date.now()>=end+500,key=[St.id,St.tid,n,over].join('|');
  if(!(shown===key&&app.querySelector('#tgS'))){shown=key;if(over){Z.page(`${Z.myTop()}<div class="center stack" style="margin:auto" id="tgS"><div style="font-size:84px">⏱</div><h1>Zeit um!</h1><p class="mute">Gleich kommt das Ergebnis.</p></div><div id="live"></div>`);write(true);return}
    lastHub='';Z.page(`<div id="tgS"><iframe class="tg-frame" src="einzeln/typing-games.html?live=1" title="${esc((GS[x.g]||{}).n||'Typing Games')}" allow="autoplay"></iframe></div><div id="live"></div>`,{foot:false});const w=app.querySelector('.wrap');if(w)w.style.maxWidth='1700px'}
  hubTo(R);if(over)return}

/* ---------- Anmelden ---------- */
const SAMPLES=KEYS.map(k=>({name:GS[k].n,d:{g:k,lv:0,diff:0,len:150,secs:k==='tau'?120:k==='regen'?180:120,rounds:k==='rennen'?3:k==='tau'?3:1}}));
SAMPLES.forEach(s=>Z.late(TYPE,s.name));
Z.GROUPS.it.solo.push({name:'Typing Games',icon:ICON,desc:'IT Modul 1.1 und 1.3 · Sechs Spiele zum Zehnfingersystem: Regen, Rhythmus, Rennen mit Tuning, Tauziehen, Turmbau und Buchstabenwurm',href:'einzeln/typing-games.html'});
Z.GROUPS.it.desc=Z.GROUPS.it.desc.replace(' (auch live)',', Typing Games (auch live)');
Z.register({ord:6,type:TYPE,group:'it',label:'Typing Games',icon:ICON,itemIcon:d=>ic(d&&d.g),newName:'Neues Typing Game',desc:'Zehnfingersystem live: Rennen, Wurm, Tauziehen, Turmbau, Regen und Rhythmus',
  intro:'Zehnfingersystem (IT Modul 1.1 und 1.3). Jeder Schüler spielt an einem Gerät mit echter Tastatur, der Beamer zeigt alle live.',
  samples:SAMPLES,blank:()=>({g:'rennen',lv:0,diff:0,len:150,secs:120,rounds:3}),summary,editor,prepare,count:G=>roundsOf(G.d),
  round:G=>{const o={x:{g:G.d.g}};if(G.ph!=='lobby'&&G.n>=0){o.s=secsOf(G.d);o.x={g:G.d.g,lv:G.d.lv,diff:G.d.diff,len:G.d.len,p:hubText(G)}}return o},
  next,onTeams,tDraw,score:(G,id)=>{const p=G.tot[id]||0;return {p,label:fmt(p)+' '+GS[G.d.g].u}},isLast:G=>G.n+1>=roundsOf(G.d),
  progressText:G=>(G.d.g==='tau'&&G.hub?(G.hub.pos>0?'Team Rot gewinnt! · ':G.hub.pos<0?'Team Blau gewinnt! · ':'Unentschieden · '):'')+(G.d.g==='rennen'?'nach Rennen ':'nach Runde ')+(G.n+1)+' von '+roundsOf(G.d),nextLabel:'Nächste Runde ▶',
  sDraw,busy:(R,St)=>{const s=(St.seen||{})[R.n];return !!s&&Date.now()<s+R.s*1000},
  endLine:(R,St,m)=>{const a=Object.values(St.tg||{}).filter(q=>q.cpm);const c=a.length?Math.max(...a.map(q=>q.cpm)):0;return `<h2 class="mute">${fmt(m.pts)} ${esc((GS[(R.x||{}).g]||{}).u||'Punkte')}${c?' · bis zu '+c+' Anschläge pro Minute':''}</h2>`}});
})();
