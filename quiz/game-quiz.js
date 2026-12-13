/* Spielart Quiz: Fragen mit 2–4 Antworten, schnelle richtige Antworten bringen mehr Punkte */
(()=>{
const {esc,fmt,plural,acts,app}=Z;
const COL=[['c1','▲'],['c2','●'],['c3','■'],['c4','◆']];
const LET='ABCD';
const TIMES=[10,15,20,30,45,60,90];
const MAXQ=100;
const GRACE=3000;// so lange wartet das Lehrer-iPad nach Ablauf auf verspätete iPads
const SLACK=4000;// so viel Übertragungsverzögerung wird bei der Wertung herausgerechnet
const blankQ=()=>({q:'',a:['','','',''],c:0,s:20});
const SAMPLE={name:'Beispiel: Sport',d:{qs:[
  {q:'Wie viele Spieler stehen beim Volleyball pro Team auf dem Feld?',a:['4','6','7','11'],c:1,s:20},
  {q:'Wie lang ist ein Marathon?',a:['21,1 km','38,5 km','42,195 km','50 km'],c:2,s:20},
  {q:'Wie viele Punkte zählt ein Korb von außerhalb der Dreierlinie?',a:['1','2','3','4'],c:2,s:15},
  {q:'Welcher Muskel streckt das Kniegelenk?',a:['Bizeps','Quadrizeps','Wadenmuskel','Trapezmuskel'],c:1,s:20},
  {q:'Wie hoch ist ein Fußballtor?',a:['2,00 m','2,44 m','2,75 m','3,05 m'],c:1,s:20}]}};

function toText(it){return '# '+it.name+'\n\n'+it.d.qs.map(q=>'? '+q.q+'\n'+q.a.map((a,i)=>a.trim()?(i===q.c?'* ':'- ')+a:'').filter(Boolean).join('\n')+(q.s!==20?'\nZeit: '+q.s:'')).join('\n\n')+'\n'}
function parseText(txt){let name='',qs=[],cur=null;const errs=[];
  txt.split(/\r?\n/).forEach((raw,ln)=>{const l=raw.trim();if(!l)return;
    if(l.startsWith('#')){name=l.replace(/^#+\s*/,'');return}
    if(/^\?/.test(l)||/^\d+[.)]\s/.test(l)){cur={q:l.replace(/^\?\s*|^\d+[.)]\s*/,''),a:[],c:-1,s:20};qs.push(cur);return}
    if(!cur){errs.push('Zeile '+(ln+1)+': Eine Frage beginnt mit „?“.');return}
    const tm=l.match(/^(zeit|t)\s*:?\s*(\d+)/i);if(tm){const v=+tm[2];cur.s=TIMES.reduce((a,b)=>Math.abs(b-v)<Math.abs(a-v)?b:a);return}
    const am=l.match(/^([*+\-–]|[A-Da-d][).:])\s*(.*)$/);
    if(am){const right=am[1]==='*'||am[1]==='+';const t=am[2].replace(/\s*\(richtig\)\s*$/i,'');const isR=right||/\(richtig\)\s*$/i.test(am[2]);
      if(cur.a.length>=4){errs.push('Zeile '+(ln+1)+': Höchstens 4 Antworten pro Frage.');return}
      if(isR)cur.c=cur.a.length;cur.a.push(t.slice(0,90));return}
    cur.q+=(cur.q?' ':'')+l});
  qs.forEach((q,i)=>{q.q=q.q.slice(0,240);if(q.a.length<2)errs.push('Frage '+(i+1)+': mindestens 2 Antworten.');if(q.c<0)errs.push('Frage '+(i+1)+': richtige Antwort mit * markieren.');while(q.a.length<4)q.a.push('');if(q.c<0)q.c=0});
  if(!qs.length)errs.push('Keine Frage gefunden.');
  return {name,qs,errs}}

let E=null;
function editor(it){E=it;Z.page(`${Z.editHead(it)}
  <div id="qs">${it.d.qs.map((q,k)=>qCard(q,k)).join('')}</div>
  <div class="row" style="margin-top:16px"><button class="violet" data-act="qAdd">+ Frage</button><button data-act="qText" data-id="${it.id}">📋 Als Text</button></div>
  ${Z.editFoot(it)}`)}
function qCard(q,k){return `<div class="qe" data-k="${k}"><div class="row"><b style="font-size:22px">${k+1}.</b><span class="grow"></span>
  <label class="radio" style="font-size:15px">⏱ <select data-qf="s" style="min-height:40px;padding:4px 8px;width:auto">${TIMES.map(t=>`<option value="${t}"${t===q.s?' selected':''}>${t} s</option>`).join('')}</select></label>
  <button class="s" data-act="qMv" data-d="-1"${k?'':' disabled'} aria-label="Nach oben">↑</button><button class="s" data-act="qMv" data-d="1" aria-label="Nach unten">↓</button><button class="s" data-act="qDel" aria-label="Frage löschen">🗑</button></div>
  <textarea data-qf="q" rows="2" maxlength="240" placeholder="Frage eingeben" style="margin-top:10px">${esc(q.q)}</textarea>
  <div class="ans">${q.a.map((a,j)=>`<div class="a${j===q.c?' right':''}"><span class="m ${COL[j][0]}">${COL[j][1]}</span><input type="text" data-qf="a" data-j="${j}" value="${esc(a)}" maxlength="90" placeholder="Antwort ${LET[j]}${j>1?' (optional)':''}">
    <label class="radio"><input type="radio" name="c${k}" data-qf="c" data-j="${j}"${j===q.c?' checked':''}>richtig</label></div>`).join('')}</div></div>`}
const onEdit=e=>{const el=e.target,f=el.dataset.qf;if(!f||!E||Z.T.where!=='edit')return;
  const card=el.closest('.qe');if(!card)return;const q=E.d.qs[+card.dataset.k];
  if(f==='q')q.q=el.value;else if(f==='a')q.a[+el.dataset.j]=el.value;else if(f==='s')q.s=+el.value;
  else if(f==='c'){q.c=+el.dataset.j;card.querySelectorAll('.a').forEach((a,j)=>a.classList.toggle('right',j===q.c))}
  Z.saveItem(E)};
app.addEventListener('input',onEdit);app.addEventListener('change',onEdit);
acts.qAdd=()=>{if(E.d.qs.length>=MAXQ)return;E.d.qs.push(blankQ());Z.saveItem(E);editor(E);const l=app.querySelectorAll('.qe textarea');const t=l[l.length-1];if(t){t.scrollIntoView({block:'center'});t.focus()}};
acts.qMv=(d,b)=>{const k=+b.closest('.qe').dataset.k,n=k+(+d.d),qs=E.d.qs;if(n<0||n>=qs.length)return;[qs[k],qs[n]]=[qs[n],qs[k]];Z.saveItem(E);const y=scrollY;editor(E);scrollTo(0,y)};
acts.qDel=(d,b)=>{const k=+b.closest('.qe').dataset.k;E.d.qs.splice(k,1);Z.saveItem(E);const y=scrollY;editor(E);scrollTo(0,y)};
acts.qText=d=>{const it=d.id?Z.item(d.id):null;Z.T.where='text';Z.stop();
  Z.page(`<div class="top"><button class="s" data-act="${it?'edit':'cat'}" data-id="${it?it.id:''}" data-t="quiz">← Zurück</button><span class="pill">📋 Als Text</span></div>
  <p class="mute">So sieht das Format aus: <b>?</b> vor die Frage, <b>*</b> vor die richtige Antwort, <b>-</b> vor falsche Antworten (2 bis 4 Antworten). Optional <b>Zeit: 30</b> für Sekunden. Eine Zeile mit <b>#</b> gibt dem Quiz einen Namen. Sie können den Text kopieren, sichern und woanders wieder einfügen.</p>
  <textarea id="txt" rows="18" spellcheck="false" placeholder="# Mathe 7b&#10;&#10;? Was ist 7 · 8?&#10;- 54&#10;* 56&#10;- 64&#10;Zeit: 15">${it?esc(toText(it)):''}</textarea>
  <div id="m"></div>
  <div class="row" style="margin-top:14px"><button class="go" data-act="qApply" data-id="${it?it.id:''}">${it?'Übernehmen (ersetzt die Fragen)':'Als neues Quiz anlegen'}</button>${it?'<button data-act="qCopy">In die Zwischenablage</button>':''}</div>`)};
acts.qCopy=async()=>{const t=app.querySelector('#txt');try{await navigator.clipboard.writeText(t.value);Z.setMsg('#m','Kopiert.',true)}catch(e){t.select();Z.setMsg('#m','Text ist markiert. Jetzt „Kopieren“ wählen.',true)}};
acts.qApply=d=>{const r=parseText(app.querySelector('#txt').value);
  if(r.errs.length){Z.setMsg('#m',r.errs.slice(0,4).join(' '));return}
  if(r.qs.length>MAXQ){Z.setMsg('#m','Höchstens '+MAXQ+' Fragen.');return}
  let it=d.id?Z.item(d.id):null;
  if(!it)it=Z.addItem('quiz',r.name||'Neues Quiz',{qs:r.qs});else{it.d.qs=r.qs;if(r.name)it.name=r.name;Z.saveItem(it,true)}
  Z.T.edit(it.id)};

/* Für das Spiel: leere Antworten entfernen, Fehler melden */
function prepare(d){const errs=[];const qs=(d.qs||[]).map((q,i)=>{const a=[];let c=-1;q.a.forEach((t,j)=>{t=String(t).trim();if(!t)return;if(j===q.c)c=a.length;a.push(t)});
  if(!q.q.trim())errs.push('Frage '+(i+1)+' hat keinen Text.');else if(a.length<2)errs.push('Frage '+(i+1)+' braucht mindestens 2 Antworten.');else if(c<0)errs.push('Bei Frage '+(i+1)+' ist die richtige Antwort leer.');
  return {q:q.q.trim(),a,c,s:q.s||20}});if(!qs.length)errs.push('Das Quiz hat noch keine Fragen.');return {errs,d:{qs}}}

/* ---------- Lehrer ---------- */
const qs=G=>G.d.qs;
function next(G){if(G.ph!=='lobby'&&G.n+1>=qs(G).length)return Z.finish();
  if(G.n>=0)Z.rememberRanks();else G.prev={};
  G.n++;G.ph='q';G.view='';G.t0=Date.now();G.ans=G.ans||{};G.ans[G.n]={};Z.saveG();Z.T.draw();Z.pushSafe(true)}
function onTeams(G,teams){if(G.ph!=='q')return false;G.ans=G.ans||{};
  Object.entries(teams).forEach(([id,x])=>{if(x.n===G.n&&x.at&&!(G.ans[G.n]&&G.ans[G.n][id])){(G.ans[G.n]=G.ans[G.n]||{})[id]={a:x.a,at:x.at.toMillis(),ms:typeof x.ms==='number'?x.ms:null};Z.saveG()}});
  const ids=Object.keys(teams);if(ids.length&&ids.every(id=>G.ans[G.n]&&G.ans[G.n][id])){reveal(G);return true}return false}
async function reveal(G){if(G.ph!=='q')return;Z.clearTick();
  const q=qs(G)[G.n],got=G.ans[G.n]||{},teams=Z.teams();
  if(!G.stMs){try{const s=await Z.F.getDoc(Z.rDoc(G.id));const st=s.data().st;G.stMs=st.toMillis();G.stSec=st.seconds;G.stNs=st.nanoseconds}catch(e){G.stMs=G.t0}}
  Object.keys(teams).forEach(id=>{const a=got[id];let p=0;
    if(a&&a.a===q.c){const srv=Math.max(0,a.at-G.stMs);
      /* Zeit ab Anzeige auf dem Team-iPad; Verzögerung der Übertragung zählt so nicht, höchstens SLACK wird abgezogen */
      const ms=a.ms==null?srv:Math.min(srv,Math.max(a.ms,srv-SLACK));
      p=Math.round(1000-500*Math.min(1,ms/(q.s*1000)))}
    G.last[id]=p;G.tot[id]=(G.tot[id]||0)+p});
  G.ph='rev';G.view='';Z.saveG();Z.T.draw();Z.beep(220,660);Z.pushSafe(false)}
acts.qReveal=()=>reveal(Z.G());
function tDraw(G){const q=qs(G)[G.n],teams=Z.teams(),ids=Object.keys(teams);
  if(G.ph==='q'){const got=G.ans[G.n]||{},nGot=ids.filter(id=>got[id]).length;
    if(!app.querySelector('#tq')||+app.querySelector('#tq').dataset.n!==G.n){Z.page(`<div id="tq" data-n="${G.n}" style="display:flex;flex-direction:column;flex:1">
      <div class="top"><span class="pill">Frage ${G.n+1} / ${qs(G).length}</span><div class="ring" id="ring"><b id="rs">${q.s}</b></div><span class="pill" id="cnt"></span></div>
      <div class="q">${esc(q.q)}</div>
      <div class="tiles small">${q.a.map((a,j)=>`<div class="tile ${COL[j][0]}"><span class="sym">${COL[j][1]} ${LET[j]}</span>${esc(a)}</div>`).join('')}</div>
      <div class="chips" id="chips" style="margin-top:18px"></div><div id="live"></div>
      <div class="row" style="margin-top:18px"><span class="grow mute">Schnell sein lohnt sich: bis zu 1000 Punkte</span><button class="gold" data-act="qReveal">Jetzt auflösen</button></div></div>`,{foot:false});
      Z.setTick(()=>{const left=G.t0+q.s*1000-Date.now(),r=app.querySelector('#ring');if(!r)return Z.clearTick();
        r.style.setProperty('--p',Math.max(0,left/(q.s*1000)));app.querySelector('#rs').textContent=Math.max(0,Math.ceil(left/1000));
        if(left<-GRACE)reveal(G)})}
    app.querySelector('#cnt').textContent=`${nGot} von ${ids.length} ${plural(ids.length,'Team','Teams')} ${plural(nGot,'hat','haben')} geantwortet`;
    app.querySelector('#chips').innerHTML=ids.map(id=>`<span class="chip${got[id]?' done':''}">${Z.tName(id)}${got[id]?' ✓':''}</span>`).join('');return}
  /* Auflösung */
  const got=G.ans[G.n]||{},cnt=q.a.map(()=>0);Object.values(got).forEach(a=>{if(cnt[a.a]!=null)cnt[a.a]++});
  Z.page(`<div class="top"><span class="pill">Frage ${G.n+1} / ${qs(G).length}</span><span class="pill">${cnt[q.c]||0} von ${ids.length} richtig</span></div>
    <div class="q">${esc(q.q)}</div>
    <div class="tiles small">${q.a.map((a,j)=>`<div class="tile ${COL[j][0]} ${j===q.c?'right pop':'dim'}"><span class="sym">${COL[j][1]} ${LET[j]}${j===q.c?' ✓ richtig':''}</span>${esc(a)}<span class="cnt">${cnt[j]} ${plural(cnt[j],'Team','Teams')}</span></div>`).join('')}</div>
    <div id="live"></div>
    <div class="row" style="margin-top:20px;justify-content:flex-end"><button class="big gold" data-act="showRank">Rangliste 🏆</button></div>`,{foot:false})}

/* ---------- Schüler ---------- */
function sDraw(R,St){const n=R.n;
  if(R.ph==='q'){const mine=St.ans[n];
    if(mine!=null){const j=mine;Z.page(`${Z.myTop()}<div class="center stack" style="margin:auto;width:100%;max-width:520px;align-self:center">
      <div class="tile ${COL[j][0]} pop" style="min-height:160px;width:100%"><span class="sym">${COL[j][1]} ${LET[j]}</span>${esc(R.qa[j])}</div>
      <h2>Antwort gesendet ✓</h2><p class="mute" id="late">Warte auf die Auflösung …</p></div><div id="live"></div>`);return}
    St.seen=St.seen||{};if(!St.seen[n]){St.seen[n]=Date.now();Z.saveSt()}
    const end=St.seen[n]+R.s*1000;
    Z.page(`<div style="display:flex;flex-direction:column;flex:1;padding-bottom:16px"><div class="top"><span class="pill">${esc(St.e)} ${esc(St.t)}</span><div class="ring" id="ring"><b id="rs">${R.s}</b></div><span class="pill">${n+1} / ${R.tot}</span></div>
      <div class="tiles">${R.qa.map((a,j)=>`<button class="tile ${COL[j][0]}" data-act="qAnswer" data-j="${j}"><span class="sym">${COL[j][1]} ${LET[j]}</span>${esc(a)}</button>`).join('')}</div>
      <div id="live"></div></div>`,{foot:false});
    const upd=()=>{const left=end-Date.now(),r=app.querySelector('#ring');if(!r)return Z.clearTick();r.style.setProperty('--p',Math.max(0,left/(R.s*1000)));
      app.querySelector('#rs').textContent=Math.max(0,Math.ceil(left/1000));
      if(left<=0){Z.clearTick();r.classList.add('over');app.querySelectorAll('[data-act=qAnswer]').forEach(b=>{b.disabled=true;b.classList.add('dim')});
        const l=app.querySelector('#live');if(l)l.innerHTML='<div class="msg err center">Zeit um!</div>'}};
    upd();Z.setTick(upd);return}
  if(R.ph==='rev'){const mine=St.ans[n],m=Z.myRank(),ok=mine!=null&&mine===R.r;
    const cls=mine==null?'none':ok?'yes':'no';
    Z.page(`${Z.myTop()}<div class="stack" style="margin:auto 0;width:100%;max-width:620px;align-self:center">
      <div class="result ${cls} pop"><b>${mine==null?'Keine Antwort':ok?'Richtig! 🎉':'Leider falsch'}</b>${ok?`<div style="font-size:30px;font-weight:700;margin-top:8px">+${fmt(m.last)} Punkte</div>`:''}</div>
      ${ok?'':`<div class="mute center">Richtig war:</div><div class="tile ${COL[R.r]?COL[R.r][0]:'c1'}" style="min-height:100px;width:100%"><span class="sym">${COL[R.r]?COL[R.r][1]+' '+LET[R.r]:''}</span>${esc(R.qa[R.r])}</div>`}
      <div class="row" style="justify-content:center;gap:16px"><span class="pill" style="font-size:24px">Platz ${m.rank} von ${m.of}</span><span class="pill" style="font-size:24px">${fmt(m.pts)} Punkte</span></div></div><div id="live"></div>`)}}
acts.qAnswer=async d=>{const R=Z.R(),St=Z.St(),n=R.n,j=+d.j;if(St.ans[n]!=null)return;
  const ms=Math.max(0,Math.min(130000,Math.round(Date.now()-((St.seen&&St.seen[n])||Date.now()))));
  St.ans[n]=j;Z.saveSt();Z.S.draw();
  try{try{await Z.teamWrite({n,a:j,ms})}
    catch(e){if(e&&e.code&&e.code.includes('permission'))await Z.teamWrite({n,a:j});else throw e}}// ältere Regeln ohne ms
  catch(e){const l=app.querySelector('#late');if(l){l.textContent=e&&e.code&&e.code.includes('permission')?'Zu spät: Diese Antwort zählt leider nicht.':Z.errText(e);l.style.color='var(--bad)'}}};

Z.register({type:'quiz',label:'Quiz',icon:'🏆',desc:'Fragen mit vier Antworten, schnell sein lohnt sich',newName:'Neues Quiz',
  samples:[SAMPLE],blank:()=>({qs:[blankQ()]}),summary:d=>{const n=(d.qs||[]).length;return n+' '+plural(n,'Frage','Fragen')},
  extraCatButtons:()=>'<button data-act="qText" data-id="">📋 Quiz aus Text einfügen</button>',
  editor,prepare:async d=>prepare(d),count:G=>G.d.qs.length,
  round:G=>{const q=qs(G)[G.n];const o={};if(q&&G.ph!=='lobby'){o.qt=q.q;o.qa=q.a;o.s=q.s}if((G.ph==='rev'||G.ph==='end')&&q)o.r=q.c;return o},
  next,onTeams,tDraw,isLast:G=>G.n+1>=qs(G).length,progressText:G=>'nach Frage '+(G.n+1)+' von '+qs(G).length,nextLabel:'Nächste Frage ▶',backLabel:'← Auflösung',
  sDraw,busy:(R,St)=>St.ans[R.n]==null});
})();
