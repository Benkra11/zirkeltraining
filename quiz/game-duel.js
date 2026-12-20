/* Mathe-Spiel Duell (K.-o.-Turnier): Je zwei Teams bekommen dieselbe Aufgabe,
   die schnellste richtige Antwort holt den Punkt. Wer zuerst genug Punkte hat, kommt weiter. */
(()=>{
const {esc,fmt,plural,acts,app}=Z,M=Z.M;
const SECS=[10,15,20,30,45,60];
const GRACE=3000,SLACK=4000;
const SAMPLES=[
  {name:'Einmaleins-Duell',d:{levels:['mul','div'],txt:'',win:3,secs:15}},
  {name:'Großes Mathe-Turnier (Klasse 7/8)',d:{levels:['neg','pct','eq','sq','ord'],txt:'',win:3,secs:20}},
  {name:'Duell mit eigenen Aufgaben',d:{levels:[],txt:['Wie viele Minuten hat ein Tag? = 1440','Wie viele Ecken hat ein Würfel? = 8','Wie viele cm sind 2,5 m? = 250','Wie viel Grad hat ein rechter Winkel? = 90','Was ist die Hälfte von 3/4? (als Dezimalzahl) = 0,375',
    'Wie viele Sekunden hat eine Stunde? = 3600','Wie viele Kanten hat ein Würfel? = 12','Wie viel sind 15 % von 60? = 9','Was ist 2⁵? = 32','Wie viele Gramm sind 1,2 kg? = 1200','Wie groß ist die Winkelsumme im Viereck? = 360','Wie viele Primzahlen liegen zwischen 1 und 20? = 8'].join('\n'),win:2,secs:20}}];
SAMPLES.forEach(s=>Z.late('duel',s.name));

/* ---------- Editor ---------- */
let E=null;
function editor(it){E=it;const d=it.d;Z.page(`${Z.editHead(it)}
  <label style="margin-top:14px">Aufgaben automatisch erzeugen aus (antippen, mehrere möglich)</label><div id="dlv">${M.levelPicker(d.levels,'data-act="dLv" data-l')}</div>
  <label style="margin-top:14px">… oder eigene Aufgaben, eine pro Zeile: Aufgabe = Ergebnis (wenn hier etwas steht, werden nur diese genommen)</label>
  <textarea data-df="txt" rows="6" spellcheck="false" placeholder="Wie viele Minuten hat ein Tag? = 1440&#10;7 · 8 = 56">${esc(d.txt)}</textarea><div id="dInfo" class="mute" style="margin-top:6px"></div>
  <div class="row" style="margin-top:14px;gap:18px">
    <label class="radio" style="font-size:16px">Sieg im Duell bei <select data-df="win" style="min-height:44px;width:auto">${[1,2,3,4,5].map(n=>`<option value="${n}"${n===d.win?' selected':''}>${n} ${plural(n,'Punkt','Punkten')}</option>`).join('')}</select></label>
    <label class="radio" style="font-size:16px">⏱ Zeit pro Aufgabe <select data-df="secs" style="min-height:44px;width:auto">${SECS.map(s=>`<option value="${s}"${s===d.secs?' selected':''}>${s} s</option>`).join('')}</select></label></div>
  <p class="mute" style="font-size:15px;margin-top:14px">Die Teams werden ausgelost und spielen paarweise gegeneinander, alle Duelle laufen gleichzeitig. Jedes Team hat pro Aufgabe einen Versuch. Bei ungerader Zahl hat ein Team ein Freilos. Die Sieger kommen in die nächste Runde, bis im Finale der Turniersieger feststeht.</p>
  ${Z.editFoot(it)}`);info()}
function info(){const el=app.querySelector('#dInfo');if(!el)return;const {tasks,errs}=M.parseTasks(E.d.txt);el.innerHTML=tasks.length?`${tasks.length} eigene ${plural(tasks.length,'Aufgabe','Aufgaben')}`+(errs.length?` · <span style="color:var(--bad)">${esc(errs[0])}</span>`:''):'Keine eigenen Aufgaben: Es werden automatisch Aufgaben erzeugt.'}
acts.dLv=d=>{const a=E.d.levels,i=a.indexOf(d.l);if(i>=0)a.splice(i,1);else a.push(d.l);Z.saveItem(E);app.querySelector('#dlv').innerHTML=M.levelPicker(a,'data-act="dLv" data-l')};
const onEdit=e=>{const el=e.target,f=el.dataset.df;if(!f||!E||Z.T.where!=='edit')return;if(f==='txt'){E.d.txt=el.value;info()}else E.d[f]=+el.value;Z.saveItem(E)};
app.addEventListener('input',onEdit);app.addEventListener('change',onEdit);
function prepare(d){const {tasks,errs}=M.parseTasks(d.txt);const levels=(d.levels||[]).filter(l=>M.LV[l]);
  if(!tasks.length&&!levels.length)errs.push('Bitte einen Aufgabenbereich wählen oder eigene Aufgaben eintragen.');
  return {errs,d:{levels,tasks:Z.shuffle(tasks),win:d.win||3,secs:d.secs||20}}}

/* ---------- Turnier ---------- */
const roundName=n=>n<=2?'Finale':n<=4?'Halbfinale':n<=8?'Viertelfinale':'Achtelfinale';
function pair(G,ids){const B=G.br;B.r++;B.names[B.r]=roundName(ids.length);B.m=[];
  for(let i=0;i<ids.length;i+=2){const a=ids[i],b=ids[i+1]||null;B.m.push({a,b,sa:0,sb:0,w:b?null:a})}
  ids.forEach(id=>B.reach[id]=B.r)}
const matchOf=(G,id)=>G.br&&G.br.m.find(m=>m.a===id||m.b===id);
const open=G=>G.br.m.filter(m=>!m.w);
function startTask(G){G.n++;const T=G.d.tasks;G.task=T.length?T[G.n%T.length]:(t=>({q:t.q,a:M.fmt(t.a)}))(M.task(G.d.levels,G.id+'|duel',G.n));
  G.ph='q';G.view='';G.t0=Date.now();G.ans=G.ans||{};G.ans[G.n]={};G.pts=G.pts||{};G.pts[G.n]={};Z.saveG();Z.T.draw();Z.pushSafe(true)}
function next(G){
  if(G.ph==='lobby'){const ids=Z.shuffle(Object.keys(Z.teams()));if(ids.length<2){Z.liveMsg({message:'Für ein Duell braucht es mindestens 2 Teams.'});const b=app.querySelector('#go');if(b)b.disabled=false;return}
    G.prev={};G.br={r:-1,names:[],m:[],reach:{},hist:[]};pair(G,ids);return startTask(G)}
  if(G.ph==='q')return reveal(G);
  if(open(G).length)return startTask(G);
  const win=G.br.m.map(m=>m.w);G.br.hist.push(G.br.m);
  if(win.length<=1){G.br.champ=win[0];return Z.finish()}
  Z.rememberRanks();pair(G,win);startTask(G)}
function onTeams(G,teams){if(G.ph!=='q')return false;
  Object.entries(teams).forEach(([id,x])=>{if(x.n===G.n&&x.at&&!G.ans[G.n][id]){G.ans[G.n][id]={w:x.w,at:x.at.toMillis(),ms:typeof x.ms==='number'?x.ms:null};Z.saveG()}});
  const act=[];open(G).forEach(m=>{act.push(m.a);if(m.b)act.push(m.b)});
  if(act.length&&act.every(id=>G.ans[G.n][id]||!teams[id])){reveal(G);return true}return false}
async function reveal(G){if(G.ph!=='q')return;Z.clearTick();
  if(!G.stMs){try{const s=await Z.F.getDoc(Z.rDoc(G.id));G.stMs=s.data().st.toMillis()}catch(e){G.stMs=G.t0}}
  const got=G.ans[G.n]||{},t=G.task;
  const eff=id=>{const a=got[id];if(!a||!M.check(a.w,t.a))return null;const srv=Math.max(0,a.at-G.stMs);return a.ms==null?srv:Math.min(srv,Math.max(a.ms,srv-SLACK))};
  Object.keys(Z.teams()).forEach(id=>G.last[id]=0);
  open(G).forEach(m=>{const ea=eff(m.a),eb=eff(m.b);let p=null;
    if(ea!=null&&(eb==null||ea<=eb))p='a';else if(eb!=null)p='b';
    if(!p)return;const id=m[p];m['s'+p]++;G.pts[G.n][id]=1;G.last[id]=1;G.tot[id]=(G.tot[id]||0)+1;
    if(m['s'+p]>=G.d.win)m.w=id});
  G.ph='rev';G.view='';Z.saveG();Z.beep(220,660);Z.T.draw();Z.pushSafe(false)}
acts.dReveal=()=>reveal(Z.G());
function score(G,id){const B=G.br;if(!B||B.reach[id]==null)return {p:0,label:'nicht im Turnier'};
  const champ=B.champ===id,reach=B.reach[id],m=matchOf(G,id),alive=m&&(!m.w||m.w===id);
  const p=reach*1000+(champ?5000:0)+(G.tot[id]||0);
  return {p,label:champ?'🏆 Turniersieg':alive&&G.ph!=='end'?esc(B.names[reach])+' ✓':'raus im '+esc(B.names[reach])}}
function matchRow(G,m,rev){const P=id=>id?Z.tName(id):'<span class="mute">Freilos</span>';const got=G.ans[G.n]||{},pts=(G.pts||{})[G.n]||{};
  const mark=id=>!id?'':rev?(pts[id]?' <span class="up">+1</span>':''):(got[id]?' ✓':'');
  return `<div class="duel${m.w?' done':''}"><span class="nm${m.w===m.a?' win':''}">${P(m.a)}${mark(m.a)}</span><b class="sc">${m.b?m.sa+' : '+m.sb:''}</b><span class="nm r${m.w&&m.w===m.b?' win':''}">${mark(m.b)}${P(m.b)}</span></div>`}
function tDraw(G){const B=G.br,rn=B.names[B.r];
  if(G.ph==='q'){if(!app.querySelector('#dq')||+app.querySelector('#dq').dataset.n!==G.n){Z.page(`<div id="dq" data-n="${G.n}">
      <div class="top"><span class="pill">⚔️ ${esc(rn)}</span><span class="pill">Sieg bei ${G.d.win} ${plural(G.d.win,'Punkt','Punkten')}</span><div class="ring" id="ring"><b id="rs"></b></div></div>
      <div class="mtask pop" style="font-size:clamp(40px,7vw,90px)">${esc(G.task.q)}</div><div id="ms" class="duels"></div><div id="live"></div>
      <div class="row" style="margin-top:18px"><span class="grow mute">Die schnellste richtige Antwort im Duell holt den Punkt.</span><button class="gold" data-act="dReveal">Jetzt auflösen</button></div></div>`,{foot:false});
      Z.setTick(()=>{const tot=G.d.secs*1000,left=G.t0+tot-Date.now(),rg=app.querySelector('#ring');if(!rg)return Z.clearTick();rg.style.setProperty('--p',Math.max(0,left/tot));app.querySelector('#rs').textContent=Math.max(0,Math.ceil(left/1000));if(left<-GRACE)reveal(G)},250)}
    app.querySelector('#ms').innerHTML=B.m.map(m=>matchRow(G,m,false)).join('');return}
  const done=!open(G).length,fin=done&&B.m.length===1;
  Z.page(`<div class="top"><span class="pill">⚔️ ${esc(rn)}</span><h2>${done?(fin?'Turniersieger steht fest!':esc(rn)+' beendet'):'Auflösung'}</h2><span></span></div>
    <div class="center" style="font-size:28px;margin-bottom:10px">${esc(G.task.q)} = <b style="color:var(--ok)">${esc(G.task.a)}</b></div>
    <div class="duels">${B.m.map(m=>matchRow(G,m,true)).join('')}</div>
    ${fin?`<div class="center pop" style="font-size:54px;margin-top:16px">🏆 ${Z.tName(B.m[0].w)}</div>`:''}<div id="live"></div>
    <div class="row" style="margin-top:20px"><button class="s" data-act="showRank">Rangliste</button><span class="grow"></span><button class="big gold" data-act="next">${fin?'Endergebnis 🏁':done?'Nächste Runde: '+esc(roundName(B.m.length))+' ▶':'Nächste Aufgabe ▶'}</button></div>`,{foot:false});
  if(done)Z.beep(400,880)}

/* ---------- Schüler ---------- */
function sDraw(R,St){const x=R.x||{},me=(x.m||{})[St.tid],n=R.n;St.ans=St.ans||{};
  const top=`<div class="top"><span class="pill">${esc(St.e)} ${esc(St.t)}</span>${R.ph==='q'&&me&&me[3]==='play'&&St.ans[n]==null?'<div class="ring" id="ring"><b id="rs"></b></div>':''}<span class="pill">⚔️ ${esc(x.rn||'')}</span></div>`;
  const vs=me&&me[0]?`<div class="center" style="font-size:24px">gegen <b>${esc(me[0])}</b> · <span class="pill" style="font-size:24px">${me[1]} : ${me[2]}</span></div>`:'';
  const info=(ic,h,p)=>Z.page(`${top}<div class="center stack" style="margin:auto"><div style="font-size:84px">${ic}</div><h1>${h}</h1>${p?`<p class="mute">${p}</p>`:''}</div><div id="live"></div>`);
  if(!me)return info('👀','Das Turnier läuft schon','Schaut am Lehrer-iPad zu.');
  const st=me[3];
  if(st==='out')return info('💪','Ausgeschieden','Gut gekämpft! Schaut zu, wer das Turnier gewinnt.');
  if(st==='bye')return info('🎟️','Freilos!','Ihr seid ohne Duell in der nächsten Runde.');
  if(R.ph==='q'){
    if(st==='won')return info('🎉','Duell gewonnen!','Ihr seid weiter. Wartet, bis die anderen Duelle fertig sind.');
    if(st==='lost')return info('💪','Ausgeschieden','Gut gekämpft! Schaut zu, wer das Turnier gewinnt.');
    if(St.ans[n]!=null)return Z.page(`${top}${vs}<div class="center stack" style="margin:auto"><div class="card pop" style="font-size:40px;font-weight:700">${esc(St.ans[n])}</div><h2>Antwort gesendet ✓</h2><p class="mute" id="late">Warte auf die Auflösung …</p></div><div id="live"></div>`);
    St.seen=St.seen||{};if(!St.seen[n]){St.seen[n]=Date.now();Z.saveSt()}const end=St.seen[n]+R.s*1000;
    Z.page(`<div style="display:flex;flex-direction:column;flex:1;padding-bottom:12px">${top}${vs}<div class="mtask" style="font-size:clamp(30px,6vw,60px)">${esc(R.qt)}</div><div class="mdisp empty" id="dD">?</div>${M.pad('dPad',{ok:'Senden ✓'})}<div id="live"></div></div>`,{foot:false});
    M.bindPad(app.querySelector('#dD'),v=>{if(v)send(v)});
    const upd=()=>{const left=end-Date.now(),rg=app.querySelector('#ring');if(!rg)return Z.clearTick();rg.style.setProperty('--p',Math.max(0,left/(R.s*1000)));app.querySelector('#rs').textContent=Math.max(0,Math.ceil(left/1000));
      if(left<=0){Z.clearTick();rg.classList.add('over');app.querySelectorAll('.mpad button').forEach(b=>b.disabled=true);const l=app.querySelector('#live');if(l)l.innerHTML='<div class="msg err center">Zeit um!</div>'}};upd();Z.setTick(upd,250);return}
  if(R.ph==='rev'){const got=(x.p||{})[St.tid],mine=St.ans[n];
    const res=st==='won'?'Duell gewonnen! 🎉':st==='lost'?'Duell verloren':got?'Punkt für euch! ✓':mine==null?'Keine Antwort':'Kein Punkt';
    Z.page(`${top}${vs}<div class="stack" style="margin:auto 0;width:100%;max-width:640px;align-self:center">
      <div class="result ${got||st==='won'?'yes':mine==null?'none':'no'} pop"><b>${res}</b></div>
      <div class="center" style="font-size:26px">${esc(R.qt)} = <b>${esc(x.a||'')}</b>${mine!=null?`<br><span class="mute">Eure Antwort: ${esc(mine)}</span>`:''}</div></div><div id="live"></div>`)}}
async function send(v){const R=Z.R(),St=Z.St(),n=R.n;if(St.ans[n]!=null)return;const w=String(v).slice(0,30);
  const ms=Math.max(0,Math.min(130000,Math.round(Date.now()-((St.seen&&St.seen[n])||Date.now()))));St.ans[n]=w;Z.saveSt();Z.S.draw();
  try{await Z.teamWrite({n,ms,w})}catch(e){const l=app.querySelector('#late');if(l){l.textContent=(e.code||'').includes('permission')?'Zu spät: Diese Antwort zählt leider nicht.':Z.errText(e);l.style.color='var(--bad)'}}}

/* Zustand je Team für die Team-iPads: [Gegner, eigene Punkte, Gegnerpunkte, Status] */
function states(G){const B=G.br,o={},T=Z.teams(),nm=id=>id&&T[id]?((T[id].e||'')+' '+T[id].t).trim():'';
  Object.keys(B.reach).forEach(id=>o[id]=['',0,0,'out']);
  B.m.forEach(m=>{const S=(me,op,sm,so)=>{if(!me)return;o[me]=[nm(op),sm,so,!op?'bye':m.w?(m.w===me?'won':'lost'):'play']};S(m.a,m.b,m.sa,m.sb);S(m.b,m.a,m.sb,m.sa)});
  /* Verlierer bleiben bis zur nächsten Runde bei "lost", danach "out" */
  return o}
Z.register({endBtn:true,ord:8,type:'duel',group:'mathe',label:'Mathe-Duell',icon:'⚔️',desc:'Zwei Teams, eine Aufgabe – wer zuerst richtig rechnet, kommt weiter (K.-o.-Turnier)',newName:'Neues Duell',
  intro:'K.-o.-Turnier: Die Teams treten paarweise gegeneinander an, alle Duelle laufen gleichzeitig.',
  samples:SAMPLES,blank:()=>({levels:['mul'],txt:'',win:3,secs:20}),
  summary:d=>{const n=M.parseTasks(d.txt).tasks.length;return (n?n+' eigene Aufgaben':(d.levels||[]).map(l=>M.LV[l]?M.LV[l].label.replace(/^\S+\s/,''):'').filter(Boolean).join(', '))+' · Sieg bei '+(d.win||3)+' '+plural(d.win||3,'Punkt','Punkten')},
  editor,prepare:async d=>prepare(d),count:()=>1,
  round:G=>{const o={};if(G.ph==='lobby'||!G.br)return o;o.n=Math.max(0,G.n);o.qt=String(G.task.q).slice(0,240);o.s=G.d.secs;
    o.x={m:states(G),rn:G.br.names[G.br.r]};if(G.ph==='rev'||G.ph==='end'){o.x.a=G.task.a;o.x.p=Object.assign({},G.pts[G.n]||{},{_:G.n})}return o},
  next,onTeams,tDraw,score,isLast:G=>!open(G).length&&G.br.m.length<=1,progressText:G=>G.br?G.br.names[G.br.r]:'',nextLabel:'Weiter ▶',
  sDraw,busy:(R,St)=>{const me=((R.x||{}).m||{})[St.tid];return !!me&&me[3]==='play'&&(St.ans||{})[R.n]==null},
  endLine:(R,St,m)=>`<h2 class="mute">${m.rank===1?'Turniersieg! 🏆':'Gut gekämpft!'}</h2>`});
})();
