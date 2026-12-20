/* Mathe-Spiel Graphen-Treffer:
   pick = Graph sehen, passende Funktionsgleichung wählen
   eq   = Gleichung sehen, passenden Graphen wählen
   pt   = Punkt im Koordinatensystem antippen (z. B. Scheitelpunkt, Nullstelle) */
(()=>{
const {esc,fmt,plural,acts,app}=Z,M=Z.M;
const COL=[['c1','▲'],['c2','●'],['c3','■'],['c4','◆']],LET='ABCD';
const TIMES=[15,20,30,45,60,90];
const GRACE=3000,SLACK=4000;
const KINDS={pick:'📈 Graph → Gleichung',eq:'🔣 Gleichung → Graph',pt:'📍 Punkt setzen'};
const DEFQ={pick:'Welche Funktion gehört zu diesem Graphen?',eq:'Welcher Graph gehört zu dieser Funktion?',pt:''};
const T=(k,f,o,q,p)=>({k,f,o:o||['','',''],q:q||'',p:p||[0,0],s:k==='pt'?30:20});
const SAMPLES=[
  {name:'Lineare Funktionen',d:{r:6,tasks:[
    T('pick','2x-1',['-2x-1','2x+1','x-1']),
    T('pick','-0.5x+3',['0.5x+3','-2x+3','-0.5x-3']),
    T('eq','3x-2',['-3x-2','3x+2','2x-3']),
    T('pt','-x+4',null,'Markiert den Schnittpunkt des Graphen mit der y-Achse.',[0,4]),
    T('pt','2x-4',null,'Markiert die Nullstelle der Funktion.',[2,0]),
    T('pick','3',['3x','x+3','-3']),
    T('pt','',null,'Markiert den Punkt P(−3 | 2).',[-3,2]),
    T('eq','-x+2',['x+2','-x-2','x-2'])]}},
  {name:'Parabeln',d:{r:6,tasks:[
    T('pick','x^2-3',['x^2+3','(x-3)^2','-x^2-3']),
    T('pick','(x-2)^2',['(x+2)^2','x^2-2','x^2+2']),
    T('pt','',null,'Markiert den Scheitelpunkt von f(x) = (x + 1)² − 4.',[-1,-4]),
    T('eq','-x^2+4',['x^2+4','-x^2-4','-(x-4)^2']),
    T('pt','(x-3)^2+1',null,'Markiert den Scheitelpunkt.',[3,1]),
    T('pick','0.5x^2',['2x^2','x^2','-0.5x^2']),
    T('pt','x^2-4',null,'Markiert die rechte Nullstelle.',[2,0])]}}];
SAMPLES.forEach(s=>Z.late('graph',s.name));

/* ---------- Editor ---------- */
let E=null;
function editor(it){E=it;const d=it.d;Z.page(`${Z.editHead(it)}
  <div class="row" style="margin-top:12px"><label class="radio" style="font-size:16px">Koordinatensystem von <select data-gf="r" style="min-height:44px;width:auto">${[4,5,6,8,10].map(n=>`<option value="${n}"${n===d.r?' selected':''}>−${n} bis ${n}</option>`).join('')}</select></label></div>
  <p class="mute" style="font-size:15px">Funktionen schreiben Sie wie im Heft: <b>2x - 1</b>, <b>-0.5x + 3</b>, <b>x^2 - 4</b> oder <b>(x-2)^2 + 1</b>. Erlaubt sind auch sqrt(x), abs(x), sin(x).</p>
  <div id="gts">${d.tasks.map((t,k)=>card(t,k)).join('')}</div>
  <div class="row" style="margin-top:16px"><button class="violet" data-act="gAdd">+ Aufgabe</button></div>
  ${Z.editFoot(it)}`);d.tasks.forEach((_,k)=>prev(k))}
function card(t,k){return `<div class="qe" data-k="${k}"><div class="row"><b style="font-size:22px">${k+1}.</b>
  <select data-gf="k" style="min-height:44px;width:auto">${Object.entries(KINDS).map(([v,l])=>`<option value="${v}"${v===t.k?' selected':''}>${l}</option>`).join('')}</select><span class="grow"></span>
  <label class="radio" style="font-size:15px">⏱ <select data-gf="s" style="min-height:40px;width:auto">${TIMES.map(s=>`<option value="${s}"${s===t.s?' selected':''}>${s} s</option>`).join('')}</select></label>
  <button class="s" data-act="gMv" data-d="-1"${k?'':' disabled'} aria-label="Nach oben">↑</button><button class="s" data-act="gMv" data-d="1" aria-label="Nach unten">↓</button><button class="s" data-act="gDel" aria-label="Aufgabe löschen">🗑</button></div>
  <div class="gedit"><div class="stack">
    <div><label>${t.k==='pt'?'Auftrag (Pflicht)':'Frage (leer = Standardtext)'}</label><input data-gf="q" value="${esc(t.q)}" maxlength="160" placeholder="${esc(DEFQ[t.k]||'z. B. Markiert den Scheitelpunkt.')}"></div>
    <div><label>${t.k==='pt'?'Funktion, deren Graph gezeigt wird (optional)':'Richtige Funktion f(x) ='}</label><input data-gf="f" value="${esc(t.f)}" maxlength="60" placeholder="z. B. 2x - 1" spellcheck="false"></div>
    ${t.k==='pt'?`<div class="row"><label class="radio" style="font-size:16px">Lösung x <input data-gf="px" value="${esc(M.fmt(t.p[0]))}" inputmode="decimal" style="width:90px;min-height:44px"></label><label class="radio" style="font-size:16px">y <input data-gf="py" value="${esc(M.fmt(t.p[1]))}" inputmode="decimal" style="width:90px;min-height:44px"></label><span class="mute" style="font-size:14px">oder rechts ins Gitter tippen</span></div>`
      :`<div><label>Falsche Funktionen (Ablenker)</label>${t.o.map((o,j)=>`<input data-gf="o" data-j="${j}" value="${esc(o)}" maxlength="60" placeholder="Ablenker ${j+1}${j?' (optional)':''}" spellcheck="false" style="margin-top:6px">`).join('')}</div>`}
    <div class="gerr" style="color:var(--bad);font-weight:600"></div></div>
  <div class="gprev"></div></div></div>`}
function prev(k){const t=E.d.tasks[k],c=app.querySelector(`.qe[data-k="${k}"]`);if(!c)return;const el=c.querySelector('.gprev'),err=c.querySelector('.gerr');
  const bad=[];const f=t.f?M.parse(t.f):null;if(t.f&&!f)bad.push('Die Funktion ist nicht lesbar.');
  const fns=[];if(f)fns.push({f,col:'#ffcf33'});
  if(t.k!=='pt')t.o.forEach((o,j)=>{if(!o)return;const g=M.parse(o);if(!g)bad.push('Ablenker '+(j+1)+' ist nicht lesbar.');else fns.push({f:g,col:'#ffffff55'})});
  M.plot(el,{r:E.d.r,fns,thin:true,pts:t.k==='pt'?[{x:t.p[0],y:t.p[1],star:true}]:[],click:t.k==='pt'?(x,y)=>{t.p=[x,y];Z.saveItem(E);c.querySelector('[data-gf=px]').value=M.fmt(x);c.querySelector('[data-gf=py]').value=M.fmt(y);prev(k)}:null});
  err.textContent=bad.join(' ')}
const onEdit=e=>{const el=e.target,f=el.dataset.gf;if(!f||!E||Z.T.where!=='edit')return;
  if(f==='r'){E.d.r=+el.value;Z.saveItem(E);E.d.tasks.forEach((_,k)=>prev(k));return}
  const c=el.closest('.qe');if(!c)return;const k=+c.dataset.k,t=E.d.tasks[k];
  if(f==='k'){if(e.type!=='change')return;t.k=el.value;t.s=t.k==='pt'?30:20;Z.saveItem(E);c.outerHTML=card(t,k);prev(k);return}
  if(f==='s')t.s=+el.value;else if(f==='o')t.o[+el.dataset.j]=el.value.trim();else if(f==='px'||f==='py'){const n=M.num(el.value);if(n!=null)t.p[f==='px'?0:1]=n}else t[f]=f==='f'?el.value.trim():el.value;
  Z.saveItem(E);prev(k)};
app.addEventListener('input',onEdit);app.addEventListener('change',onEdit);
acts.gAdd=()=>{if(E.d.tasks.length>=60)return;E.d.tasks.push(T('pick','',null));Z.saveItem(E);editor(E);const l=app.querySelectorAll('.qe');const t=l[l.length-1];if(t)t.scrollIntoView({block:'center'})};
acts.gMv=(d,b)=>{const k=+b.closest('.qe').dataset.k,n=k+(+d.d),a=E.d.tasks;if(n<0||n>=a.length)return;[a[k],a[n]]=[a[n],a[k]];Z.saveItem(E);const y=scrollY;editor(E);scrollTo(0,y)};
acts.gDel=(d,b)=>{if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent='Löschen?';return}const k=+b.closest('.qe').dataset.k;E.d.tasks.splice(k,1);Z.saveItem(E);const y=scrollY;editor(E);scrollTo(0,y)};
function prepare(d){const errs=[];const tasks=(d.tasks||[]).map((t,i)=>{const F='Aufgabe '+(i+1)+': ',o={k:t.k,q:String(t.q||DEFQ[t.k]||'').trim().slice(0,160),f:t.f||'',s:t.s||20};
  if(t.f&&!M.parse(t.f))errs.push(F+'Die Funktion ist nicht lesbar.');
  if(t.k==='pt'){if(!o.q)errs.push(F+'Bitte einen Auftrag eintragen.');o.p=[+t.p[0]||0,+t.p[1]||0];return o}
  if(!t.f)errs.push(F+'Die richtige Funktion fehlt.');
  const opts=[t.f].concat((t.o||[]).filter(Boolean));if(opts.length<2)errs.push(F+'mindestens ein Ablenker.');
  opts.forEach((x,j)=>{if(j&&!M.parse(x))errs.push(F+'Ablenker „'+x+'“ ist nicht lesbar.')});
  const order=Z.shuffle(opts.map((_,j)=>j));o.o=order.map(j=>opts[j]);o.c=order.indexOf(0);return o});
  if(!tasks.length)errs.push('Bitte mindestens eine Aufgabe anlegen.');return {errs,d:{r:d.r||6,tasks}}}

/* ---------- Lehrer ---------- */
const TS=G=>G.d.tasks;
function next(G){if(G.ph!=='lobby'&&G.n+1>=TS(G).length)return Z.finish();
  if(G.n>=0)Z.rememberRanks();else G.prev={};G.n++;G.ph='q';G.view='';G.t0=Date.now();G.ans=G.ans||{};G.ans[G.n]={};Z.saveG();Z.T.draw();Z.pushSafe(true)}
function onTeams(G,teams){if(G.ph!=='q')return false;
  Object.entries(teams).forEach(([id,x])=>{if(x.n===G.n&&x.at&&!G.ans[G.n][id]){G.ans[G.n][id]={a:x.a,pos:x.pos,at:x.at.toMillis(),ms:typeof x.ms==='number'?x.ms:null};Z.saveG()}});
  const ids=Object.keys(teams);if(ids.length&&ids.every(id=>G.ans[G.n][id])){reveal(G);return true}return false}
const right=(t,a)=>a&&(t.k==='pt'?Array.isArray(a.pos)&&M.same(a.pos[0],t.p[0])&&M.same(a.pos[1],t.p[1]):a.a===t.c);
async function reveal(G){if(G.ph!=='q')return;Z.clearTick();const t=TS(G)[G.n],got=G.ans[G.n]||{};
  if(!G.stMs){try{const s=await Z.F.getDoc(Z.rDoc(G.id));G.stMs=s.data().st.toMillis()}catch(e){G.stMs=G.t0}}
  Object.keys(Z.teams()).forEach(id=>{const a=got[id];let p=0;if(right(t,a)){const srv=Math.max(0,a.at-G.stMs),ms=a.ms==null?srv:Math.min(srv,Math.max(a.ms,srv-SLACK));p=Math.round(1000-500*Math.min(1,ms/(t.s*1000)))}
    G.last[id]=p;G.tot[id]=(G.tot[id]||0)+p});
  G.ph='rev';G.view='';Z.saveG();Z.beep(220,660);Z.T.draw();Z.pushSafe(false)}
acts.gReveal=()=>reveal(Z.G());
const fnLine=src=>`<div class="fline">${esc(M.fx(src))}</div>`;
function tiles(t,rev,cnt,small){return `<div class="tiles small gtiles">${t.o.map((o,j)=>`<div class="tile ${COL[j][0]}${rev?(j===t.c?' right pop':' dim'):''}"><span class="sym">${COL[j][1]} ${LET[j]}${rev&&j===t.c?' ✓':''}</span>${t.k==='pick'?`<span class="ftile">${esc(M.fx(o))}</span>`:`<div class="gmini" data-j="${j}"></div>`}${cnt?`<span class="cnt">${cnt[j]} ${plural(cnt[j],'Team','Teams')}</span>`:''}</div>`).join('')}</div>`}
function miniPlots(t,r){app.querySelectorAll('.gmini').forEach(el=>M.plot(el,{r,fns:[{src:t.o[+el.dataset.j],col:'#fff'}],axisLab:false}))}
function tDraw(G){const t=TS(G)[G.n],teams=Z.teams(),ids=Object.keys(teams),R=G.d.r;
  const head=`<div class="top"><span class="pill">Aufgabe ${G.n+1} / ${TS(G).length}</span><span class="pill">${KINDS[t.k]}</span>${G.ph==='q'?'<div class="ring" id="ring"><b id="rs"></b></div>':'<span></span>'}</div>`;
  if(G.ph==='q'){const got=G.ans[G.n]||{},n=ids.filter(id=>got[id]).length;
    if(!app.querySelector('#gq')||+app.querySelector('#gq').dataset.n!==G.n){Z.page(`<div id="gq" data-n="${G.n}">${head}<div class="q">${esc(t.q)}</div>
      ${t.k==='eq'?fnLine(t.f)+tiles(t,false):`<div class="gbig"><div id="gPlot"></div>${t.k==='pick'?tiles(t,false):''}</div>`}
      <div class="chips" id="chips" style="margin-top:14px"></div><div id="live"></div>
      <div class="row" style="margin-top:16px"><span class="grow mute" id="cnt"></span><button class="gold" data-act="gReveal">Jetzt auflösen</button></div></div>`,{foot:false});
      const gp=app.querySelector('#gPlot');if(gp)M.plot(gp,{r:R,fns:t.f?[{src:t.f}]:[]});miniPlots(t,R);
      Z.setTick(()=>{const left=G.t0+t.s*1000-Date.now(),rg=app.querySelector('#ring');if(!rg)return Z.clearTick();rg.style.setProperty('--p',Math.max(0,left/(t.s*1000)));app.querySelector('#rs').textContent=Math.max(0,Math.ceil(left/1000));if(left<-GRACE)reveal(G)},250)}
    app.querySelector('#cnt').textContent=`${n} von ${ids.length} ${plural(ids.length,'Team','Teams')} ${plural(n,'hat','haben')} geantwortet`;
    app.querySelector('#chips').innerHTML=ids.map(id=>`<span class="chip${got[id]?' done':''}">${Z.tName(id)}${got[id]?' ✓':''}</span>`).join('');return}
  const got=G.ans[G.n]||{};let body;
  if(t.k==='pt')body=`<div class="gbig"><div id="gPlot"></div><div class="anslist" style="align-self:start">${ids.map(id=>{const a=got[id];return `<div class="trow"><span class="nm">${Z.tName(id)}</span><span class="grow">${a&&a.pos?M.pt(a.pos[0],a.pos[1]):'<span class="mute">–</span>'}</span><b>${G.last[id]?'✓ +'+G.last[id]:'✗'}</b></div>`}).join('')}</div></div>`;
  else{const cnt=t.o.map(()=>0);Object.values(got).forEach(a=>{if(cnt[a.a]!=null)cnt[a.a]++});
    body=t.k==='eq'?fnLine(t.f)+tiles(t,true,cnt):`<div class="gbig"><div id="gPlot"></div>${tiles(t,true,cnt)}</div>`}
  Z.page(`${head}<div class="q">${esc(t.q)}</div>${t.k==='pt'?`<div class="center" style="font-size:24px;margin-bottom:8px">Lösung: <b style="color:var(--ok)">${M.pt(t.p[0],t.p[1])}</b></div>`:''}${body}<div id="live"></div>
    <div class="row" style="margin-top:18px;justify-content:flex-end"><button class="big gold" data-act="showRank">Rangliste 🏆</button></div>`,{foot:false});
  const gp=app.querySelector('#gPlot');if(gp)M.plot(gp,{r:R,fns:t.f?[{src:t.f}]:[],pts:t.k==='pt'?[{x:t.p[0],y:t.p[1],star:true}].concat(ids.filter(id=>got[id]&&got[id].pos).map(id=>({x:got[id].pos[0],y:got[id].pos[1],label:teams[id].e,col:G.last[id]?'#2ec4b6':'#ff4d6d'}))):[]});
  miniPlots(t,R)}

/* ---------- Schüler ---------- */
function sDraw(R,St){const n=R.n,x=R.x||{},t=x.t||{},r=x.r||6;St.ans=St.ans||{};
  if(R.ph==='q'){const mine=St.ans[n];
    if(mine!=null){Z.page(`${Z.myTop()}<div class="center stack" style="margin:auto"><div class="card pop" style="font-size:34px;font-weight:700">${Array.isArray(mine)?'📍 '+M.pt(mine[0],mine[1]):COL[mine][1]+' '+LET[mine]}</div><h2>Antwort gesendet ✓</h2><p class="mute" id="late">Warte auf die Auflösung …</p></div><div id="live"></div>`);return}
    St.seen=St.seen||{};if(!St.seen[n]){St.seen[n]=Date.now();Z.saveSt()}const end=St.seen[n]+R.s*1000;
    let body;
    if(t.k==='pt')body=`<div class="gstu"><div id="gPlot"></div></div><div class="row" style="justify-content:center;margin-top:10px"><span class="pill" id="gSel" style="font-size:22px">Tippt einen Gitterpunkt an</span><button class="big gold" data-act="gSend" id="gSend" disabled>📍 Bestätigen</button></div>`;
    else if(t.k==='eq')body=`${fnLine(t.f)}<div class="tiles gtiles">${t.o.map((o,j)=>`<button class="tile ${COL[j][0]}" data-act="gAns" data-j="${j}"><span class="sym">${COL[j][1]} ${LET[j]}</span><div class="gmini" data-j="${j}"></div></button>`).join('')}</div>`;
    else body=`<div class="gstu"><div id="gPlot"></div></div><div class="tiles small gtiles" style="margin-top:10px">${t.o.map((o,j)=>`<button class="tile ${COL[j][0]}" data-act="gAns" data-j="${j}"><span class="sym">${COL[j][1]} ${LET[j]}</span><span class="ftile">${esc(M.fx(o))}</span></button>`).join('')}</div>`;
    Z.page(`<div style="display:flex;flex-direction:column;flex:1;padding-bottom:14px"><div class="top"><span class="pill">${esc(St.e)} ${esc(St.t)}</span><div class="ring" id="ring"><b id="rs"></b></div><span class="pill">${n+1} / ${R.tot}</span></div>
      <div class="q" style="font-size:clamp(22px,3.6vw,34px);margin-bottom:10px">${esc(R.qt)}</div>${body}<div id="live"></div></div>`,{foot:false});
    const gp=app.querySelector('#gPlot');St.pick=null;
    const draw=()=>M.plot(gp,{r,fns:t.f?[{src:t.f}]:[],pts:St.pick?[{x:St.pick[0],y:St.pick[1],col:'#ff4d6d'}]:[],click:t.k==='pt'?(px,py)=>{St.pick=[px,py];draw();app.querySelector('#gSel').textContent=M.pt(px,py);app.querySelector('#gSend').disabled=false}:null});
    if(gp)draw();app.querySelectorAll('.gmini').forEach(el=>M.plot(el,{r,fns:[{src:t.o[+el.dataset.j],col:'#fff'}],axisLab:false}));
    const upd=()=>{const left=end-Date.now(),rg=app.querySelector('#ring');if(!rg)return Z.clearTick();rg.style.setProperty('--p',Math.max(0,left/(R.s*1000)));app.querySelector('#rs').textContent=Math.max(0,Math.ceil(left/1000));
      if(left<=0){Z.clearTick();rg.classList.add('over');app.querySelectorAll('[data-act=gAns],[data-act=gSend]').forEach(b=>{b.disabled=true;b.classList.add('dim')});const l=app.querySelector('#live');if(l)l.innerHTML='<div class="msg err center">Zeit um!</div>'}};
    upd();Z.setTick(upd,250);return}
  if(R.ph==='rev'){const mine=St.ans[n],m=Z.myRank(),ok=m.last>0;
    let extra='';if(t.k==='pt')extra=`<div class="center" style="font-size:24px">Richtig: <b>${M.pt(x.p[0],x.p[1])}</b></div><div class="gstu"><div id="gPlot"></div></div>`;
    else if(R.r>=0)extra=`<div class="mute center">Richtig war:</div><div class="tile ${COL[R.r][0]}" style="min-height:100px;width:100%"><span class="sym">${COL[R.r][1]} ${LET[R.r]}</span>${t.k==='pick'?`<span class="ftile">${esc(M.fx(t.o[R.r]))}</span>`:esc(M.fx(t.o[R.r]))}</div>`;
    Z.page(`${Z.myTop()}<div class="stack" style="margin:auto 0;width:100%;max-width:640px;align-self:center">
      <div class="result ${mine==null?'none':ok?'yes':'no'} pop"><b>${mine==null?'Keine Antwort':ok?'Richtig! 🎉':'Leider falsch'}</b>${m.last?`<div style="font-size:30px;font-weight:700;margin-top:8px">+${fmt(m.last)} Punkte</div>`:''}</div>${extra}
      <div class="row" style="justify-content:center;gap:16px"><span class="pill" style="font-size:24px">Platz ${m.rank} von ${m.of}</span><span class="pill" style="font-size:24px">${fmt(m.pts)} Punkte</span></div></div><div id="live"></div>`);
    const gp=app.querySelector('#gPlot');if(gp)M.plot(gp,{r,fns:t.f?[{src:t.f}]:[],pts:[{x:x.p[0],y:x.p[1],star:true}].concat(Array.isArray(mine)?[{x:mine[0],y:mine[1],label:St.e,col:ok?'#2ec4b6':'#ff4d6d'}]:[])})}}
async function send(val,extra){const R=Z.R(),St=Z.St(),n=R.n;St.ans=St.ans||{};if(St.ans[n]!=null)return;
  const ms=Math.max(0,Math.min(130000,Math.round(Date.now()-((St.seen&&St.seen[n])||Date.now()))));St.ans[n]=val;Z.saveSt();Z.S.draw();
  try{await Z.teamWrite(Object.assign({n,ms},extra))}catch(e){const l=app.querySelector('#late');if(l){l.textContent=(e.code||'').includes('permission')?'Zu spät: Diese Antwort zählt leider nicht.':Z.errText(e);l.style.color='var(--bad)'}}}
acts.gAns=d=>send(+d.j,{a:+d.j});
acts.gSend=()=>{const St=Z.St();if(St.pick)send(St.pick,{pos:St.pick})};

Z.register({endBtn:true,ord:6,type:'graph',group:'mathe',label:'Graphen-Treffer',icon:'📈',desc:'Graph und Gleichung zuordnen, Punkte im Koordinatensystem treffen',newName:'Neue Graphen-Runde',
  intro:'Funktionsgraphen erkennen: Gleichung zum Graphen, Graph zur Gleichung oder einen Punkt antippen. Schnell sein bringt mehr Punkte.',
  samples:SAMPLES,blank:()=>({r:6,tasks:[T('pick','',null)]}),
  summary:d=>{const n=(d.tasks||[]).length;return n+' '+plural(n,'Aufgabe','Aufgaben')},
  editor,prepare:async d=>prepare(d),count:G=>TS(G).length,
  round:G=>{const o={};const t=TS(G)[G.n];if(!t||G.ph==='lobby')return o;o.qt=t.q;o.s=t.s;o.x={r:G.d.r,t:{k:t.k,f:t.f,o:t.o||[]}};
    if(G.ph==='rev'||G.ph==='end'){if(t.k==='pt')o.x.p=t.p;else o.r=t.c}return o},
  next,onTeams,tDraw,isLast:G=>G.n+1>=TS(G).length,progressText:G=>'nach Aufgabe '+(G.n+1)+' von '+TS(G).length,nextLabel:'Nächste Aufgabe ▶',backLabel:'← Auflösung',
  sDraw,busy:(R,St)=>(St.ans||{})[R.n]==null});
})();
