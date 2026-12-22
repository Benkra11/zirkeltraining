/* IT-Spiele: gemeinsamer Ablauf für Level-Spiele (Robo-Parcours, Logikgatter).
   Alle Teams spielen dieselben Level nacheinander, das Lehrer-iPad zeigt live, wer bei welchem Level ist.
   Sieger: die meisten geschafften Level, dann die kürzeste Zeit (wie beim Escape-Room). */
(()=>{
const {esc,plural,acts,app,mmss}=Z;
const MINS=[5,10,15,20,25,30,40,45,60];
const GRACE=3000;
Z.GROUPS.it={label:'IT-Spiele',icon:'💻',desc:'Live-Modus: Robo-Parcours, Logikgatter, Escape aus dem Serverraum, Mondbasis LUNA-5008, Zombie-Alarm in der Mensa, Tempel der Datenkrake · Ohne Live-Modus: Formatkalypse 2087, Briefwerk und BYTEWERK',
  solo:[{name:'Mondbasis LUNA-5008',icon:'🚀',desc:'IT Modul 2.1.1 · Escape-Game zu den wichtigsten DIN-5008-Regeln: Ausrüstung suchen, Stationen lösen, Raumschiff starten',href:'einzeln/mondbasis.html'},
    {name:'Formatkalypse 2087',icon:'☢️',desc:'IT Modul 2.1.1 · Pixel-Escape-Game im Endzeit-Bunker zu Schreibregeln und DIN 5008: fünf Bereiche, Stationen lösen, Codewort fürs Tor knacken',href:'einzeln/formatkalypse.html'},
    {name:'Zombie-Alarm in der Mensa',icon:'🧟',desc:'IT Modul 2.3.1 · Escape-Game zu Datenbanken: Zombies ausweichen, Abfragen lösen, Gegenmittel mixen',href:'einzeln/zombiemensa.html'},
    {name:'Tempel der Datenkrake',icon:'🐙',desc:'IT Modul 1.9 · Labyrinth-Escape-Game zu digitalen Medien: sechs dunkle Kammern, Tentakel, Endkampf (ca. 2 Schulstunden, Spielstand wird gespeichert)',href:'einzeln/datenkrake.html'},
    {name:'Feierabend im Briefwerk',icon:'✉️',desc:'DIN 5008 · Escape-Room im Büro: Anschriftfeld, Briefaufbau, Informationsblock, Fehlersuche, Leerzeilen',href:'einzeln/briefwerk-din5008.html'},
    {name:'Escape aus dem BYTEWERK',icon:'🤖',desc:'Dualzahlen · Stellenwerte, Umrechnen, Restverfahren, binär addieren – Zahlen werden jedes Mal neu ausgelost',href:'einzeln/bytewerk-dualzahlen.html'}]};
let E=null,ED=null;// gerade bearbeitetes Spiel und die Editor-Funktionen seiner Spielart
acts.lvAdd=()=>{if(!E||E.d.lv.length>=30)return;E.d.lv.push(ED.blankLevel());Z.saveItem(E);ED.rerender(E.d.lv.length-1)};
acts.lvMv=(d,b)=>{const k=+b.closest('.qe').dataset.k,n=k+(+d.d),a=E.d.lv;if(n<0||n>=a.length)return;[a[k],a[n]]=[a[n],a[k]];Z.saveItem(E);ED.rerender(n)};
acts.lvDel=(d,b)=>{if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent='Löschen?';return}const k=+b.closest('.qe').dataset.k;E.d.lv.splice(k,1);Z.saveItem(E);ED.rerender()};
app.addEventListener('input',e=>ED&&ED.onEdit(e));app.addEventListener('change',e=>ED&&ED.onEdit(e));

Z.levelGame=cfg=>{const T=cfg.type,U=cfg.unit||'Level';
  /* ---------- Editor ---------- */
  function editor(it){E=it;ED={rerender,onEdit,blankLevel:cfg.blankLevel};const d=it.d;Z.page(`${Z.editHead(it)}
    <div class="row" style="margin-top:12px"><label class="radio" style="font-size:16px">⏱ Zeit <select data-lf="mins" style="min-height:44px;width:auto">${MINS.map(m=>`<option value="${m}"${m===d.mins?' selected':''}>${m} Minuten</option>`).join('')}</select></label></div>
    ${cfg.editHelp?`<details class="card" style="margin-top:14px"><summary style="cursor:pointer;font-weight:600">So schreiben Sie eigene Level</summary><div class="mute" style="margin-top:8px;line-height:1.6">${cfg.editHelp}</div></details>`:''}
    <div id="lvs">${d.lv.map((l,k)=>card(l,k)).join('')}</div>
    <div class="row" style="margin-top:16px"><button class="violet" data-act="lvAdd">+ Leeres Level</button>
      <select id="lvPick" style="min-height:52px;width:auto"><option value="">Fertiges Level einfügen …</option>${cfg.LEVELS.map((l,i)=>`<option value="${i}">${i+1}. ${esc(l.ti)}</option>`).join('')}</select></div>
    ${Z.editFoot(it)}`);
    app.querySelector('#lvPick').onchange=e=>{const i=e.target.value;if(i==='')return;E.d.lv.push(JSON.parse(JSON.stringify(cfg.LEVELS[+i])));Z.saveItem(E);rerender(E.d.lv.length-1)};
    app.querySelectorAll('.qe[data-k]').forEach(c=>prev(c))}
  function card(l,k){return `<div class="qe" data-k="${k}"><div class="row"><b style="font-size:22px">${k+1}.</b>
    <input data-lf="ti" value="${esc(l.ti)}" maxlength="60" placeholder="Titel" class="grow" style="min-height:44px">
    <button class="s" data-act="lvMv" data-d="-1"${k?'':' disabled'} aria-label="Nach oben">↑</button><button class="s" data-act="lvMv" data-d="1" aria-label="Nach unten">↓</button><button class="s" data-act="lvDel" aria-label="Level löschen">🗑</button></div>
    <input data-lf="tx" value="${esc(l.tx)}" maxlength="300" placeholder="Aufgabe / Tipp für die Teams" style="margin-top:10px">
    ${cfg.cardBody(l)}<div class="lvErr"></div><div class="lvPrev" style="margin-top:10px"></div></div>`}
  function prev(c){const l=E.d.lv[+c.dataset.k];const errs=cfg.check(l);c.querySelector('.lvErr').innerHTML=errs.length?Z.msg(errs.slice(0,2).join(' ')):'';
    c.querySelector('.lvPrev').innerHTML=cfg.preview(l)}
  function rerender(k){const y=scrollY;editor(E);scrollTo(0,y);if(k!=null){const c=app.querySelector(`.qe[data-k="${k}"]`);if(c)c.scrollIntoView({block:'center'})}}
  const onEdit=e=>{const el=e.target,f=el.dataset.lf;if(!f||!E||E.type!==T||Z.T.where!=='edit')return;
    if(f==='mins'){E.d.mins=+el.value;Z.saveItem(E);return}
    const c=el.closest('.qe');if(!c)return;const l=E.d.lv[+c.dataset.k];l[f]=el.type==='number'||el.tagName==='SELECT'?+el.value:el.value;Z.saveItem(E);
    if(f!=='ti'&&f!=='tx'){clearTimeout(c._t);c._t=setTimeout(()=>prev(c),250)}};
  function prepare(d){const errs=[];const lv=(d.lv||[]).map((l,i)=>{cfg.check(l).slice(0,1).forEach(e=>errs.push(U+' '+(i+1)+': '+e));return cfg.clean(l)});
    if(!lv.length)errs.push('Es gibt noch kein '+U+'.');return {errs,d:{mins:d.mins||15,lv}}}

  /* ---------- Lehrer ---------- */
  const N=G=>G.d.lv.length;
  function next(G){if(G.ph!=='lobby')return Z.finish();
    G.prev={};G.n=0;G.ph='q';G.view='';G.t0=Date.now();G.reach={};Z.saveG();Z.T.draw();Z.pushSafe(true)}
  function onTeams(G,teams){if(G.ph!=='q')return false;G.reach=G.reach||{};
    Object.entries(teams).forEach(([id,x])=>{const st=x.st||0;if(x.at&&st>((G.reach[id]||{}).st||0))G.reach[id]={st,at:x.at.toMillis()}});Z.saveG();
    const ids=Object.keys(teams);if(ids.length&&ids.every(id=>(G.reach[id]||{}).st>=N(G))){Z.finish();return true}return false}
  function timeOf(G,id){const r=(G.reach||{})[id];if(!r)return null;return Math.max(0,r.at-(G.stMs||r.at))}
  function score(G,id){const r=(G.reach||{})[id]||{st:0},t=timeOf(G,id),n=N(G);
    return {p:r.st*100000-(t==null?99999:Math.min(99999,Math.round(t/1000))),label:r.st>=n?'✓ '+mmss(t):r.st+'/'+n+' '+U}}
  function tDraw(G){const ids=Object.keys(Z.teams()),n=N(G),{r}=Z.standings();
    const rows=ids.map(id=>({id,st:((G.reach||{})[id]||{}).st||0})).sort((a,b)=>r[a.id]-r[b.id]);
    Z.page(`<div class="top"><h2>${cfg.icon} ${esc(G.name)}</h2><div class="clock" id="clk">${mmss(G.d.mins*60000)}</div></div>
      ${rows.map(x=>`<div class="trow"><span class="nm">${Z.tName(x.id)}</span><div class="prog${x.st>=n?' fin':''}">${G.d.lv.map((_,i)=>`<i class="${i<x.st?'on':''}"></i>`).join('')}</div>
        <span style="min-width:150px;text-align:right;font-weight:600">${x.st>=n?'🎉 '+mmss(timeOf(G,x.id)):U+' '+(x.st+1)+' von '+n}</span></div>`).join('')||'<p class="mute">Keine Teams.</p>'}
      <div id="live"></div>
      <div class="row" style="margin-top:22px"><span class="grow mute">${esc(cfg.teacherLine||'')} Sieger: die meisten geschafften ${U}, dann die kürzeste Zeit.</span><button class="gold" data-act="lvEnd">Spiel beenden</button></div>`,{foot:false});
    const total=G.d.mins*60000;
    Z.setTick(()=>{const left=G.t0+total-Date.now(),c=app.querySelector('#clk');if(!c)return Z.clearTick();c.textContent=mmss(left);c.classList.toggle('low',left<60000);
      if(left<-GRACE){Z.clearTick();Z.finish()}},500)}
  acts.lvEnd=(d,b)=>{if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent='Wirklich beenden?';return}Z.finish()};

  /* ---------- Schüler ---------- */
  const ES=St=>{St.lg=St.lg||{st:0,lock:0,prog:{}};return St.lg};
  let shown='';
  function sDraw(R,St){const lv=(R.x||{}).lv||[],n=lv.length,es=ES(St);
    if(R.ph!=='q'){shown='';Z.page(`${Z.myTop()}<div class="center" style="margin:auto"><h2>Gleich geht's weiter …</h2></div>`);return}
    St.seen=St.seen||{};if(!St.seen[0]){St.seen[0]=Date.now();Z.saveSt()}
    const end=St.seen[0]+R.s*1000,over=Date.now()>=end;
    const key=St.id+'|'+es.st+'|'+over;if(shown===key&&app.querySelector('#lvBox'))return;shown=key;
    const top=`<div class="top"><span class="pill">${esc(St.e)} ${esc(St.t)}</span><div class="clock" id="clk" style="font-size:44px">${mmss(end-Date.now())}</div><span class="pill">${cfg.icon} ${Math.min(es.st+1,n)} / ${n}</span></div>`;
    let body;
    if(es.st>=n)body=`<div class="center stack pop" style="margin:auto"><div style="font-size:84px">🏆</div><h1>Alle ${U} geschafft!</h1><p class="mute">Wartet, bis alle fertig sind. Die Rangliste kommt am Lehrer-iPad.</p></div>`;
    else if(over)body=`<div class="center stack" style="margin:auto"><div style="font-size:84px">⌛</div><h1>Die Zeit ist um!</h1><p class="mute">Ihr habt ${es.st} von ${n} ${U} geschafft.</p></div>`;
    else{const l=lv[es.st];body=`<div class="card" id="lvCard" style="padding:14px 16px"><div class="row"><h2 class="grow" style="font-size:clamp(22px,3vw,30px)">${U} ${es.st+1}: ${esc(l.ti)}</h2></div>
      ${l.tx?`<div style="font-size:20px;margin:6px 0 10px">${esc(l.tx)}</div>`:''}<div id="lvBox"></div></div>`}
    Z.page(`${top}${body}<div id="live"></div>`,{foot:false});
    const box=app.querySelector('#lvBox');
    if(box){const i=es.st;cfg.mount(box,lv[i],{prog:es.prog[i],onChange:p=>{es.prog[i]=p;Z.saveSt()},
      locked:()=>Math.max(0,(es.lock||0)-Date.now()),
      onFail:()=>{if(cfg.lockMs){es.lock=Date.now()+cfg.lockMs;Z.saveSt()}Z.beep(200,220)},
      onSolved:()=>{if(es.st!==i)return;es.st=i+1;es.lock=0;Z.saveSt();Z.beep(150,880);
        Z.teamWrite({n:0,st:es.st}).catch(Z.liveMsg);
        setTimeout(()=>{const c=app.querySelector('#lvCard');if(c)c.innerHTML=`<div class="center stack pop" style="padding:30px 0"><div style="font-size:84px">${cfg.icon}</div><h1>${U} geschafft!</h1><p class="mute">${es.st<n?'Weiter zum nächsten '+U+' …':''}</p></div>`;
          setTimeout(()=>{shown='';Z.S.draw()},1400)},900)}})}
    const upd=()=>{const c=app.querySelector('#clk');if(!c)return Z.clearTick();const left=end-Date.now();c.textContent=mmss(left);c.classList.toggle('low',left<60000);
      if(left<=0&&es.st<n&&!over){Z.clearTick();shown='';Z.S.draw()}};
    upd();Z.setTick(upd,500)}

  return {ord:cfg.ord,type:T,group:'it',label:cfg.label,icon:cfg.icon,desc:cfg.desc,newName:cfg.newName,intro:cfg.intro,
    samples:cfg.samples,blank:()=>({mins:15,lv:[cfg.blankLevel()]}),
    summary:d=>{const n=(d.lv||[]).length;return n+' '+U+' · '+(d.mins||15)+' Minuten'},
    editor,prepare:async d=>prepare(d),count:()=>1,
    round:G=>{const o={x:{lv:G.d.lv}};if(G.ph!=='lobby')o.s=G.d.mins*60;o.n=Math.max(0,G.n);return o},
    next,onTeams,tDraw,score,isLast:()=>true,progressText:G=>G.name,nextLabel:'Endergebnis',
    sDraw,busy:()=>true,endLine:(R,St)=>{const es=St.lg||{st:0},n=(R.x&&R.x.lv||[]).length;return `<h2 class="mute">${es.st} von ${n} ${U} geschafft</h2>`}}};
})();
