/* Mathe-Spiel Bingo: Das Lehrer-iPad zeigt eine Aufgabe, die Teams suchen das Ergebnis auf ihrer Karte.
   Jede Karte ist anders (Zufall mit Team-Kennung). Markieren geht nur, solange die Aufgabe läuft. */
(()=>{
const {esc,plural,acts,app}=Z,M=Z.M;
/* Zeit pro Aufgabe (Feld zt): −1 = je nach Schwierigkeit, −2 = je nach Schwierigkeit mit doppelter Zeit,
   0 = keine Zeit (Lehrkraft drückt „Weiter“), sonst feste Sekunden. Läuft die Zeit ab, geht es automatisch weiter. */
const ZT=[-1,-2,10,15,20,30,45,60,90,0];
const LOCK=4000,CD=3000;
const LVL=[['leicht',5],['mittel',8],['schwer',12],['knifflig',20]];
/* Schwierigkeit einer Aufgabe grob schätzen: kleines Einmaleins = leicht, Brüche/Gleichungen = schwer */
function diff(q){q=String(q||'');let p=0;const nums=(q.match(/\d+(?:,\d+)?/g)||[]).map(n=>+n.replace(',','.'));
  const ops=(q.match(/(?<=[\d)²³⁰¹⁴⁵⁶⁷⁸⁹x▢])\s*[+\-−·×*:÷]\s*(?=[\d(√−\-▢x])/g)||[]).length;
  if(ops>1)p+=ops-1;
  const dv=q.match(/^\s*(\d+)\s*[:÷]\s*(\d+)\s*$/);/* Geteilt im Einmaleins (56 : 7) zählt als leicht */
  const big=dv?(+dv[2]>10||+dv[1]/+dv[2]>10?[1]:[]):nums.filter(n=>n>10&&n!==100&&n!==1000);
  if(/[·×*:÷]/.test(q)&&big.length&&!/[+−\-]/.test(q.replace(/^\s*[−-]/,'')))p+=1;
  const eq=/\dx|\bx\b/.test(q),pm=/[+−\-]/.test(q)&&!/[·×*:÷%]/.test(q)&&!eq;
  if(pm&&Math.max(0,...nums)>20)p+=1;
  if(pm&&Math.max(0,...nums)>100)p+=1;
  if(/\(\s*[−-]|^\s*[−-]|[·×*:÷+]\s*[−-]\s*\d/.test(q))p+=1;
  if(/\d,\d/.test(q))p+=1;
  if(/\d\s*\/\s*\d|▢/.test(q))p+=2;
  if(/%/.test(q))p+=2;
  if(eq)p+=2;
  if(/[√²³⁰¹⁴⁵⁶⁷⁸⁹^]/.test(q))p+=1;
  return Math.min(3,p)}
const ztOf=d=>d.zt!=null?d.zt:(d.secs>0?d.secs:-1);
const ztLabel=z=>z===-1?'je nach Schwierigkeit (leicht 5 s … knifflig 20 s)':z===-2?'je nach Schwierigkeit, doppelte Zeit':z?z+' s pro Aufgabe':'ohne Zeit, Lehrkraft drückt „Weiter“';
const secsFor=(z,q)=>z>0?z:z<0?LVL[diff(q)][1]*(z===-2?2:1):0;
const T1=['3 · 4 = 12','6 · 7 = 42','8 · 8 = 64','9 · 6 = 54','7 · 7 = 49','5 · 9 = 45','4 · 8 = 32','6 · 6 = 36','9 · 9 = 81','7 · 8 = 56','3 · 9 = 27','4 · 4 = 16',
  '5 · 5 = 25','6 · 8 = 48','7 · 9 = 63','2 · 9 = 18','3 · 7 = 21','4 · 6 = 24','8 · 9 = 72','5 · 7 = 35','3 · 5 = 15','4 · 7 = 28','2 · 7 = 14','10 · 10 = 100'];
const T2=['3/4 von 40 = 30','25 % von 80 = 20','1/2 + 1/4 = ▢/4 → ▢ = 3','10 % von 110 = 11','3x = 27 → x = 9','x + 15 = 23 → x = 8','2x − 4 = 10 → x = 7','(−3) · (−5) = 15',
  '12² = 144','√81 + 1 = 10','2³ + 4 = 12','50 % von 26 = 13','0,5 · 28 = 14','1,5 + 3,5 = 5','3 · (4 + 2) = 18','20 − 4 · 4 = 4','4x = 24 → x = 6','1/3 von 51 = 17',
  '√361 = 19','(−7) · (−3) = 21','75 % von 32 = 24','2/5 von 55 = 22','−5 − 6 = −11','(−8) : 4 = −2','7² − 50 = −1','1/4 von 100 = 25'];
const SAMPLES=[{name:'Einmaleins-Bingo',d:{size:4,zt:-1,txt:T1.join('\n')}},{name:'Bingo Klasse 7: Brüche, Prozent, Gleichungen',d:{size:4,zt:-1,txt:T2.join('\n')}}];
/* "Aufgabe → x = Ergebnis": angezeigt wird nur der Teil vor dem Pfeil */
SAMPLES.forEach(s=>Z.late('bingo',s.name));

const parse=txt=>{const {tasks,errs}=M.parseTasks(txt);tasks.forEach(t=>{const k=t.q.indexOf('→');if(k>0)t.q=t.q.slice(0,k).trim()});return {tasks,errs}};
const lines=sz=>{const L=[];for(let i=0;i<sz;i++){L.push([...Array(sz)].map((_,j)=>i*sz+j));L.push([...Array(sz)].map((_,j)=>j*sz+i))}
  L.push([...Array(sz)].map((_,j)=>j*sz+j));L.push([...Array(sz)].map((_,j)=>j*sz+sz-1-j));return L};
const cardOf=(code,tid,N,sz)=>M.shuffle(M.rng('bingo|'+code+'|'+tid),[...Array(N).keys()]).slice(0,sz*sz);
const hasBingo=(card,marked,sz)=>lines(sz).some(l=>l.every(c=>marked.has(card[c])));

/* ---------- Editor ---------- */
let E=null;
function editor(it){E=it;const d=it.d;Z.page(`${Z.editHead(it)}
  <div class="row" style="margin-top:14px;gap:18px">
    <label class="radio" style="font-size:16px">Karte <select data-bf="size" style="min-height:44px;width:auto">${[3,4,5].map(n=>`<option value="${n}"${n===d.size?' selected':''}>${n} × ${n}</option>`).join('')}</select></label>
    <label class="radio" style="font-size:16px">⏱ Zeit <select data-bf="zt" style="min-height:44px;width:auto">${ZT.map(s=>`<option value="${s}"${s===ztOf(d)?' selected':''}>${ztLabel(s)}</option>`).join('')}</select></label></div>
  <label style="margin-top:14px">Aufgaben, eine pro Zeile: Aufgabe = Ergebnis · jedes Ergebnis nur einmal</label>
  <textarea data-bf="txt" rows="12" spellcheck="false" placeholder="7 · 8 = 56&#10;9 · 6 = 54&#10;3/4 von 40 = 30">${esc(d.txt)}</textarea>
  <div id="bInfo" class="mute" style="margin-top:6px"></div>
  <div class="card row" style="margin-top:14px"><span>Aufgaben erzeugen:</span><select id="bLv" style="width:auto;min-height:44px">${M.LEVELS.map(l=>`<option value="${l.id}">${esc(l.label)}</option>`).join('')}</select>
    <select id="bN" style="width:auto;min-height:44px">${[8,12,16,24].map(n=>`<option${n===16?' selected':''}>${n}</option>`).join('')}</select><button class="violet" data-act="bGen">+ Hinzufügen</button></div>
  <p class="mute" style="font-size:15px;margin-top:14px">Jedes Team bekommt eine eigene Karte mit ${d.size*d.size} Ergebnissen aus der Liste. Tipp: mindestens ${d.size*d.size+8} Aufgaben, damit nicht jede Karte alles enthält. Wer ein falsches Feld antippt, muss ${LOCK/1000} Sekunden warten. Bingo = volle Reihe, Spalte oder Diagonale. Vor jeder Aufgabe läuft ein Countdown 3-2-1. Ist die Zeit einer Aufgabe um, lässt sich ihr Ergebnis nicht mehr antippen und die nächste Aufgabe kommt.</p>
  ${Z.editFoot(it)}`);info()}
function info(){const el=app.querySelector('#bInfo');if(!el)return;const {tasks,errs}=parse(E.d.txt);const dup=dups(tasks);
  el.innerHTML=`${tasks.length} ${plural(tasks.length,'Aufgabe','Aufgaben')}`+(errs.length?` · <span style="color:var(--bad)">${esc(errs[0])}</span>`:'')+(dup.length?` · <span style="color:var(--bad)">Doppeltes Ergebnis: ${esc(dup.slice(0,3).join(', '))}</span>`:'')+(tasks.length<E.d.size*E.d.size?` · <span style="color:var(--bad)">zu wenige für die Karte</span>`:'')+timeInfo(tasks,ztOf(E.d))}
function timeInfo(tasks,z){if(z>=0||!tasks.length)return '';const c=[0,0,0,0];tasks.forEach(t=>c[diff(t.q)]++);
  return '<br>⏱ '+LVL.map(([l,s],i)=>c[i]?`${c[i]}× ${l} (${s*(z===-2?2:1)} s)`:'').filter(Boolean).join(' · ')}
const key=a=>{const n=M.num(a);return n!=null?'n'+Math.round(n*1e6):'t'+Z.norm(a)};
function dups(tasks){const seen={},out=[];tasks.forEach(t=>{const k=key(t.a);if(seen[k]&&!out.includes(t.a))out.push(t.a);seen[k]=1});return out}
const onEdit=e=>{const el=e.target,f=el.dataset.bf;if(!f||!E||Z.T.where!=='edit')return;
  if(f==='txt')E.d.txt=el.value;else E.d[f]=+el.value;Z.saveItem(E);info()};
app.addEventListener('input',onEdit);app.addEventListener('change',onEdit);
acts.bGen=()=>{const lv=app.querySelector('#bLv').value,n=+app.querySelector('#bN').value;const {tasks}=parse(E.d.txt);const used=new Set(tasks.map(t=>key(t.a)));
  const add=[];const r=M.rng(Math.random());for(let k=0;k<400&&add.length<n;k++){const t=M.LV[lv].gen(r);const kk=key(M.fmt(t.a));if(used.has(kk))continue;used.add(kk);add.push(t.q+' = '+M.fmt(t.a))}
  E.d.txt=(E.d.txt.trim()?E.d.txt.trim()+'\n':'')+add.join('\n');Z.saveItem(E);const y=scrollY;editor(E);scrollTo(0,y);
  if(add.length<n)Z.editMsg('Nur '+add.length+' neue Aufgaben gefunden, deren Ergebnis noch nicht vorkommt.')};
function prepare(d){const {tasks,errs}=parse(d.txt);const sz=d.size||4;const dup=dups(tasks);
  if(dup.length)errs.push('Diese Ergebnisse kommen mehrfach vor: '+dup.slice(0,4).join(', ')+'.');
  if(tasks.length<sz*sz)errs.push('Für eine '+sz+' × '+sz+'-Karte braucht es mindestens '+sz*sz+' Aufgaben.');
  if(tasks.length>99)errs.push('Höchstens 99 Aufgaben.');
  /* Ergebnisse sortiert: so verrät die Liste nicht die Reihenfolge der Aufgaben */
  const idx=tasks.map((_,i)=>i).sort((i,j)=>{const a=M.num(tasks[i].a),b=M.num(tasks[j].a);return a!=null&&b!=null?a-b:String(tasks[i].a).localeCompare(tasks[j].a)});
  const ts=idx.map(i=>tasks[i]);
  const z=ztOf(d);
  return {errs,d:{size:sz,zt:z,tt:ts.map(t=>secsFor(z,t.q)),ans:ts.map(t=>t.a.replace(/^-/,'−')),qs:ts.map(t=>t.q),order:Z.shuffle(ts.map((_,i)=>i))}}}

/* ---------- Lehrer ---------- */
/* Sekunden der laufenden Aufgabe (ältere Runden ohne tt: feste Zeit aus secs) */
const tOf=G=>G.d.tt?G.d.tt[G.n]||0:G.d.secs||0;
function next(G){if(G.ph==='lobby'){G.prev={};G.k=-1;G.shown=[];G.bingo={};G.marks={};G.ph='q'}
  if(G.k+1>=G.d.order.length)return Z.finish();
  G.k++;G.n=G.d.order[G.k];G.shown.push(G.n);G.view='';G.t0=Date.now();Z.saveG();Z.T.draw();Z.pushSafe(true)}
function valid(G,id,x){const N=G.d.ans.length,sz=G.d.size,card=cardOf(G.id,id,N,sz),shown=new Set(G.shown);
  const m=new Set(String(x.w||'').split(',').filter(Boolean).map(Number).filter(i=>shown.has(i)&&card.includes(i)));return {card,m}}
function onTeams(G,teams){if(G.ph!=='q')return false;G.marks=G.marks||{};G.bingo=G.bingo||{};let neu=false;
  Object.entries(teams).forEach(([id,x])=>{const {card,m}=valid(G,id,x);G.marks[id]=[...m];
    if(!G.bingo[id]&&hasBingo(card,m,G.d.size)){G.bingo[id]={rk:Object.keys(G.bingo).length+1,k:G.k};neu=true}});
  Z.saveG();if(neu){Z.beep(500,990);Z.pushSafe(false)}return false}
function score(G,id){const b=(G.bingo||{})[id],m=((G.marks||{})[id]||[]).length;
  return b?{p:100000-b.rk*1000+m,label:`🎉 BINGO (${b.rk}.)`}:{p:m,label:m+' '+plural(m,'Treffer','Treffer')}}
acts.bNext=(d,b)=>{if(b)b.disabled=true;next(Z.G())};
acts.bEnd=(d,b)=>{if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent='Wirklich beenden?';return}Z.finish()};
function miniCard(G,id){const N=G.d.ans.length,sz=G.d.size,card=cardOf(G.id,id,N,sz),m=new Set((G.marks||{})[id]||[]);
  return `<div class="mini" style="grid-template-columns:repeat(${sz},1fr)">${card.map(i=>`<i class="${m.has(i)?'on':''}"></i>`).join('')}</div>`}
function tDraw(G){const teams=Z.teams(),ids=Object.keys(teams),k=G.k,N=G.d.order.length,last=k>0?G.d.order[k-1]:null;
  if(!app.querySelector('#bg')||+app.querySelector('#bg').dataset.k!==k){Z.page(`<div id="bg" data-k="${k}">
    <div class="top"><span class="pill">Aufgabe ${k+1} / ${N}</span><h2>🎱 ${esc(G.name)}</h2>${tOf(G)?'<div class="ring" id="ring"><b id="rs"></b></div>':'<span></span>'}</div>
    <div class="mtask" id="bQ" style="font-size:clamp(54px,9vw,110px)"></div>
    ${last!=null?`<div class="center mute" style="font-size:22px">Letzte Aufgabe: ${esc(G.d.qs[last])} = <b style="color:#fff">${esc(G.d.ans[last])}</b></div>`:''}
    <div id="bWin"></div><div class="minis" id="minis"></div><div id="live"></div>
    <div class="row" style="margin-top:20px"><button class="s" data-act="bEnd">Spiel beenden</button><span class="grow"></span><button class="big gold" data-act="bNext">${k+1>=N?'Endergebnis 🏁':'Nächste Aufgabe ▶'}</button></div></div>`,{foot:false});
    const tot=tOf(G)*1000;let lastCd=0;
    const tk=()=>{const q=app.querySelector('#bQ');if(!q||Z.G()!==G||G.k!==k)return Z.clearTick();const el=Date.now()-G.t0;
      if(el<CD){const c=Math.ceil((CD-el)/1000);if(c!==lastCd){lastCd=c;q.innerHTML=`<span class="bcd pop">${c}</span>`;Z.beep(120,660)}}
      else if(q.dataset.on!=='1'){q.dataset.on='1';q.innerHTML=esc(G.d.qs[G.n]);q.classList.add('pop');Z.beep(250,990)}
      if(!tot)return;const left=G.t0+CD+tot-Date.now(),r=app.querySelector('#ring');
      r.style.setProperty('--p',Math.max(0,Math.min(1,left/tot)));app.querySelector('#rs').textContent=Math.max(0,Math.ceil(Math.min(left,tot)/1000));
      if(left<=0&&!r.dataset.up){r.dataset.up='1';Z.beep(300,300)}
      if(left<-1500){Z.clearTick();next(G)}};
    tk();Z.setTick(tk,200)}
  const w=Object.entries(G.bingo||{}).sort((a,b)=>a[1].rk-b[1].rk);
  app.querySelector('#bWin').innerHTML=w.length?`<div class="msg ok center" style="font-size:24px">🎉 BINGO: ${w.map(([id,b])=>b.rk+'. '+Z.tName(id)).join(' · ')}</div>`:'';
  app.querySelector('#minis').innerHTML=ids.map(id=>`<div class="mc${(G.bingo||{})[id]?' win':''}"><div class="nm">${Z.tName(id)}</div>${miniCard(G,id)}<small>${((G.marks||{})[id]||[]).length} Treffer</small></div>`).join('')}

/* ---------- Schüler ---------- */
let cdBeep='';
/* cd = Countdown 3-2-1 läuft, go = antippen erlaubt, up = Zeit der Aufgabe um */
function phase(R,St){const x=R.x||{},t0=(St.seen||{})[R.n]||Date.now(),el=Date.now()-t0;
  return el<CD?'cd':x.auto&&el>=CD+x.auto*1000?'up':'go'}
if(!document.getElementById('bingoCss')){const st=document.createElement('style');st.id='bingoCss';
  st.textContent='.bcd{display:inline-block;font-size:clamp(90px,16vw,180px);font-weight:700;color:var(--gold,#ffd23f);line-height:1}#bCd{position:fixed;left:0;right:0;top:38%;pointer-events:none;z-index:5}#bCd .bcd{font-size:clamp(120px,24vw,220px);text-shadow:0 6px 30px #000a}.bcard.wait{opacity:.35}';document.head.appendChild(st)}
const BG=St=>{St.bg=St.bg||{m:[],lock:0,done:false};return St.bg};
function sDraw(R,St){const x=R.x||{},sz=x.sz||4,N=(x.a||[]).length,me=BG(St),card=cardOf(St.id,St.tid,N,sz),m=new Set(me.m);
  if(R.ph!=='q')return;
  St.seen=St.seen||{};if(!St.seen[R.n]){St.seen[R.n]=Date.now();Z.saveSt()}
  const win=(x.p&&x.p.w)||[];
  Z.page(`<div style="display:flex;flex-direction:column;flex:1;padding-bottom:12px"><div class="top"><span class="pill">${esc(St.e)} ${esc(St.t)}</span>${x.auto?'<div class="ring" id="ring"><b id="rs"></b></div>':''}<span class="pill">Aufgabe ${(x.k||0)+1}</span></div>
    <div class="center mute" style="font-size:20px">Rechnet die Aufgabe vorne. Steht das Ergebnis auf eurer Karte? Antippen!</div>
    ${me.done?'<div class="result yes pop" style="margin:10px 0"><b>BINGO! 🎉</b></div>':''}
    ${win.length?`<div class="msg ok center">🎉 BINGO: ${win.map((n,i)=>esc((i+1)+'. '+n)).join(' · ')}</div>`:''}
    <div id="bCd" class="center"></div>
    <div class="bcard" id="bCard" style="grid-template-columns:repeat(${sz},1fr)">${card.map(i=>`<button data-act="bTap" data-i="${i}" class="${m.has(i)?'on':''}"${m.has(i)?' disabled':''}>${esc((x.a||[])[i])}</button>`).join('')}</div>
    <div id="bFb" class="center" style="min-height:34px;margin-top:8px"></div><div id="live"></div></div>`,{foot:false});
  const n=R.n,t0=St.seen[n];
  const upd=()=>{const fb=app.querySelector('#bFb');if(!fb)return Z.clearTick();const ph=phase(R,St),el=Date.now()-t0;
    const r=app.querySelector('#ring');if(r){const tot=x.auto*1000,left=t0+CD+tot-Date.now();r.style.setProperty('--p',Math.max(0,Math.min(1,left/tot)));app.querySelector('#rs').textContent=Math.max(0,Math.ceil(Math.min(left,tot)/1000))}
    const cd=app.querySelector('#bCd'),c=ph==='cd'?Math.ceil((CD-el)/1000):0;
    if(+cd.dataset.c!==c){cd.dataset.c=c;cd.innerHTML=c?`<span class="bcd pop">${c}</span>`:'';if(c&&cdBeep!==n+'|'+c){cdBeep=n+'|'+c;Z.beep(120,660)}}
    app.querySelector('#bCard').classList.toggle('wait',ph!=='go');
    const w=me.lock-Date.now();
    app.querySelectorAll('#bCard button:not(.on)').forEach(b=>b.disabled=w>0||ph!=='go');
    const h=ph==='up'?'<b style="color:var(--gold,#ffd23f);font-size:22px">⏱ Zeit um! Gleich kommt die nächste Aufgabe.</b>':ph==='cd'?'<b style="font-size:22px">Achtung, gleich geht’s los …</b>':w>0?`<b style="color:var(--bad);font-size:22px">Falsch! Warten … ${Math.ceil(w/1000)} s</b>`:'';
    if(fb.dataset.h!==h){fb.dataset.h=h;fb.innerHTML=h}};
  upd();Z.setTick(upd,250)}
acts.bTap=(d,b)=>{const R=Z.R(),St=Z.St();if(!R||R.ph!=='q'||phase(R,St)!=='go')return;const me=BG(St),i=+d.i;if(me.lock>Date.now()||me.m.includes(i))return;
  if(i!==R.n){me.lock=Date.now()+LOCK;Z.saveSt();Z.beep(200,200);const c=app.querySelector('#bCard');c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake');return}
  me.m.push(i);b.classList.add('on','pop');b.disabled=true;Z.beep(100,880);
  const x=R.x||{},sz=x.sz||4,card=cardOf(St.id,St.tid,(x.a||[]).length,sz);
  if(!me.done&&hasBingo(card,new Set(me.m),sz)){me.done=true;Z.beep(500,990);Z.saveSt();Z.S.draw()}else Z.saveSt();
  Z.teamWrite({n:R.n,w:me.m.join(',').slice(0,80),num:me.m.length,done:me.done}).catch(Z.liveMsg)};

Z.register({ord:2,type:'bingo',group:'mathe',label:'Mathe-Bingo',icon:'🎱',desc:'Aufgabe vorne, Ergebnis auf der eigenen Karte finden – wer hat zuerst eine Reihe?',newName:'Neues Bingo',
  intro:'Jedes Team hat eine eigene Bingo-Karte mit Ergebnissen. Am Lehrer-iPad erscheint eine Aufgabe nach der anderen.',
  samples:SAMPLES,blank:()=>({size:4,zt:-1,txt:''}),
  summary:d=>{const n=parse(d.txt).tasks.length,z=ztOf(d);return n+' '+plural(n,'Aufgabe','Aufgaben')+' · Karte '+(d.size||4)+' × '+(d.size||4)+' · '+(z<0?'Zeit je nach Schwierigkeit':z?z+' s pro Aufgabe':'ohne Zeit')},
  editor,prepare:async d=>prepare(d),count:G=>G.d.order.length,
  round:G=>{const o={};if(G.ph!=='lobby'){o.x={a:G.d.ans,sz:G.d.size,auto:tOf(G),k:Math.max(0,G.k),p:{w:Object.entries(G.bingo||{}).sort((a,b)=>a[1].rk-b[1].rk).map(([id])=>(Z.teams()[id]||{}).t||'?')}};
    if(G.ph==='q'){o.qt=String(G.d.qs[G.n]||'').slice(0,240);o.s=tOf(G)?Math.max(5,tOf(G)+4):3600}}return o},
  next,onTeams,tDraw,score,isLast:()=>true,progressText:G=>G.name,nextLabel:'Endergebnis',
  sDraw,busy:()=>false,endLine:(R,St,m)=>{const me=St.bg||{m:[]};return `<h2 class="mute">${me.done?'BINGO! 🎉 · ':''}${me.m.length} Treffer</h2>`}});
})();
