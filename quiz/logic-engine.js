/* Logikgatter – Spielmechanik (ohne Firebase, auch für die Einzel-HTML).
   Ein Level ist {ti, tx, c}. c beschreibt die Schaltung, eine Zeile pro Gatter:
     Schalter: A B C
     X = A UND B
     Y = NICHT C
     L = X ODER Y
     Lampen: L an            (mehrere: „Lampen: S aus, Ü an“; ohne Zeile: letztes Gatter, an)
   Gatter: UND, ODER, NICHT, NAND, NOR, XOR (Antivalenz), XNOR (Äquivalenz).
   Steht vor einem Gatter ein ?, z. B. „L = A ?XOR B“, müssen die Teams dieses Gatter finden
   (Gatter-Modus, die Lampe muss sich wie in der Wahrheitstabelle verhalten). Sonst stellen die
   Teams die Schalter so, dass alle Lampen wie verlangt an oder aus sind. */
(()=>{
const OPS={UND:{s:'&',f:a=>a.every(Boolean)},ODER:{s:'≥1',f:a=>a.some(Boolean)},NICHT:{s:'1',neg:1,f:a=>!a[0]},
  NAND:{s:'&',neg:1,f:a=>!a.every(Boolean)},NOR:{s:'≥1',neg:1,f:a=>!a.some(Boolean)},
  XOR:{s:'=1',f:a=>a.filter(Boolean).length%2===1},XNOR:{s:'=',f:a=>a.filter(Boolean).length%2===0}};
const ALIAS={UND:'UND',AND:'UND','&':'UND',ODER:'ODER',OR:'ODER','≥1':'ODER',NICHT:'NICHT',NOT:'NICHT',NAND:'NAND',NOR:'NOR',
  XOR:'XOR',EXOR:'XOR',ANTIVALENZ:'XOR',XNOR:'XNOR',ÄQUIVALENZ:'XNOR',AEQUIVALENZ:'XNOR',EQUIVALENZ:'XNOR'};
const PICK=['UND','ODER','NAND','NOR','XOR','XNOR'];
const LONG={UND:'UND',ODER:'ODER',NICHT:'NICHT',NAND:'NAND',NOR:'NOR',XOR:'XOR · Antivalenz',XNOR:'XNOR · Äquivalenz'};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const NAME=/^[A-Za-zÄÖÜäöü][A-Za-z0-9ÄÖÜäöüß_]{0,7}$/;

function parse(text){const ins=[],gates=[],errs=[];let lamps=null;const known=new Set();
  String(text||'').replace(/\r/g,'').split('\n').forEach((raw,ln)=>{const l=raw.replace(/#.*$/,'').trim();if(!l)return;const Z='Zeile '+(ln+1)+': ';let m;
    if((m=l.match(/^schalter\s*:\s*(.*)$/i))){m[1].split(/[\s,;]+/).filter(Boolean).forEach(n=>{if(!NAME.test(n))errs.push(Z+'Ungültiger Name „'+n+'“.');else if(known.has(n))errs.push(Z+n+' gibt es schon.');else{ins.push(n);known.add(n)}});return}
    if((m=l.match(/^lampen?\s*:\s*(.*)$/i))){lamps=[];m[1].split(/[,;]+/).map(x=>x.trim()).filter(Boolean).forEach(x=>{const p=x.split(/\s+/);lamps.push({name:p[0],want:!/^aus$/i.test(p[1]||'an')})});return}
    if((m=l.match(/^([^=\s]+)\s*=\s*(.+)$/))){const name=m[1];const t=m[2].replace(/[()]/g,' ').split(/\s+/).filter(Boolean);
      if(!NAME.test(name)){errs.push(Z+'Ungültiger Name „'+name+'“.');return}if(known.has(name)){errs.push(Z+name+' gibt es schon.');return}
      let op=null,hid=false,src=[];const opOf=w=>{const h=w.startsWith('?');const o=ALIAS[w.replace(/^\?/,'').toUpperCase()];return o?{o,h}:null};
      const first=opOf(t[0]);
      if(first&&first.o==='NICHT'){op='NICHT';if(first.h)errs.push(Z+'Ein NICHT-Gatter kann nicht gesucht werden.');src=t.slice(1)}
      else{src=[t[0]];for(let i=1;i<t.length;i+=2){const o=opOf(t[i]);if(!o){errs.push(Z+'Unbekanntes Gatter „'+t[i]+'“.');return}
          if(op&&o.o!==op){errs.push(Z+'Pro Zeile nur eine Gatterart. Bitte Zwischenergebnisse in eigene Zeilen schreiben.');return}op=o.o;hid=hid||o.h;if(t[i+1]!=null)src.push(t[i+1])}}
      if(!op){errs.push(Z+'Gatter fehlt, z. B. „'+name+' = A UND B“.');return}
      if(op==='NICHT'&&src.length!==1){errs.push(Z+'NICHT hat genau einen Eingang.');return}
      if(op!=='NICHT'&&(src.length<2||src.length>4)){errs.push(Z+'Ein Gatter hat 2 bis 4 Eingänge.');return}
      src.forEach(s=>{if(!known.has(s))errs.push(Z+'„'+s+'“ ist noch nicht festgelegt (Schalter oder Gatter weiter oben).')});
      gates.push({name,op,hid,src});known.add(name);return}
    errs.push(Z+'Nicht verstanden. Beispiel: „L = A UND B“.')});
  if(!ins.length)errs.push('Die Zeile „Schalter: A B“ fehlt.');if(ins.length>6)errs.push('Höchstens 6 Schalter.');
  if(!gates.length)errs.push('Es fehlt mindestens ein Gatter.');if(gates.length>12)errs.push('Höchstens 12 Gatter.');
  if(!lamps&&gates.length)lamps=[{name:gates[gates.length-1].name,want:true}];lamps=lamps||[];
  lamps.forEach(l=>{if(!gates.some(g=>g.name===l.name))errs.push('Lampe „'+l.name+'“: Dazu gibt es kein Gatter.')});
  if(lamps.length>3)errs.push('Höchstens 3 Lampen.');
  const mode=gates.some(g=>g.hid)?'gate':'sw';
  return {ins,gates,lamps,mode,errs}}
/* Werte aller Knoten; ops: gewählte Gatter für gesuchte Gatter (Name → Op), sonst die echten */
function evaluate(C,sw,ops){const v={};C.ins.forEach((n,i)=>v[n]=!!sw[i]);
  C.gates.forEach(g=>{const op=(ops&&g.hid)?ops[g.name]:g.op;v[g.name]=op&&OPS[op]?OPS[op].f(g.src.map(s=>v[s])):null});return v}
const combos=n=>Array.from({length:1<<n},(_,m)=>Array.from({length:n},(_,i)=>!!(m>>(n-1-i)&1)));
const swOk=(C,sw)=>{const v=evaluate(C,sw);return C.lamps.every(l=>v[l.name]===l.want)};
const gateOk=(C,ops)=>combos(C.ins.length).every(sw=>{const a=evaluate(C,sw),b=evaluate(C,sw,ops);return C.lamps.every(l=>a[l.name]===b[l.name])});
function check(lv){const C=parse(lv.c);const errs=C.errs.slice();if(errs.length)return errs;
  if(C.mode==='sw'){const all=combos(C.ins.length);const ok=all.filter(s=>swOk(C,s)).length;
    if(!ok)errs.push('Keine Schalterstellung bringt die Lampen in den verlangten Zustand.');else if(ok===all.length)errs.push('Jede Schalterstellung ist richtig – das Rätsel ist zu leicht.')}
  return errs}

/* ---------- Darstellung ---------- */
const CW=200,GW=78,X0=70;
function layout(C){const pos={},col={};C.ins.forEach((n,i)=>{col[n]=0;pos[n]={x:X0,y:70+i*100}});
  let maxc=0;C.gates.forEach(g=>{col[g.name]=1+Math.max(...g.src.map(s=>col[s]));maxc=Math.max(maxc,col[g.name])});
  for(let c=1;c<=maxc;c++){const gs=C.gates.filter(g=>col[g.name]===c);
    const want=gs.map(g=>({g,y:g.src.reduce((a,s)=>a+pos[s].y,0)/g.src.length,h:Math.max(80,g.src.length*30+20)})).sort((a,b)=>a.y-b.y);
    for(let i=1;i<want.length;i++){const need=want[i-1].y+want[i-1].h/2+want[i].h/2+34;if(want[i].y<need)want[i].y=need}
    const avg=want.reduce((a,w)=>a+w.y,0)/want.length,orig=want.reduce((a,w)=>a+w.g.src.reduce((x,s)=>x+pos[s].y,0)/w.g.src.length,0)/want.length;
    let shift=orig-avg;const top=want[0].y-want[0].h/2+shift;if(top<20)shift+=20-top;
    want.forEach(w=>pos[w.g.name]={x:X0+c*CW,y:w.y+shift,h:w.h})}
  const lx=X0+(maxc+1)*CW-40;C.lamps.forEach(l=>{pos['💡'+l.name]={x:lx,y:pos[l.name].y}});
  const H=Math.max(...Object.values(pos).map(p=>p.y+(p.h||80)/2))+40,W=lx+70;
  return {pos,col,W,H}}
function circuitSvg(C,st){const {pos,W,H}=layout(C);const v=st.v;let wires='',gates='',ins='',lamps='';
  const on=n=>v&&v[n]===true,off=n=>v&&v[n]===false;
  const wcol=n=>on(n)?'#ffcf33':off(n)?'#6b6390':'#d9d3ff';
  const outPt=n=>{const p=pos[n];if(C.ins.includes(n))return [p.x+34,p.y];const g=C.gates.find(x=>x.name===n);const neg=OPS[(st.ops&&g.hid&&st.ops[g.name])||g.op]?.neg&&!(g.hid&&!(st.ops&&st.ops[g.name]));return [p.x+GW/2+(neg?12:0),p.y]};
  /* Je Zielspalte bekommt jede Quelle eine eigene senkrechte Leitung; Abzweige mit Punkt */
  const lanes={},uses={};C.gates.forEach(g=>{const cx=pos[g.name].x;g.src.forEach(s=>{const k=cx+'|'+s;uses[k]=(uses[k]||0)+1;(lanes[cx]=lanes[cx]||[]).includes(s)||lanes[cx].push(s)})});
  Object.values(lanes).forEach(a=>a.sort((u,w)=>pos[u].y-pos[w].y));
  const dots=new Set();
  C.gates.forEach(g=>{const p=pos[g.name],n=g.src.length;g.src.forEach((s,j)=>{const [sx,sy]=outPt(s);const ty=p.y-p.h/2+(p.h/(n+1))*(j+1),tx=p.x-GW/2;
      const L=lanes[p.x],li=L.indexOf(s),mx=Math.max(sx+14,tx-20-(L.length-1-li)*14);
      wires+=`<path d="M${sx} ${sy}H${mx}V${ty}H${tx}" fill="none" stroke="${wcol(s)}" stroke-width="5" stroke-linejoin="round"/>`;
      if(uses[p.x+'|'+s]>1||C.gates.some(h=>h!==g&&pos[h.name].x!==p.x&&h.src.includes(s)))dots.add(`${mx},${sy},${s}`)})});
  dots.forEach(d=>{const [x,y,s]=d.split(',');wires+=`<circle cx="${x}" cy="${y}" r="7" fill="${wcol(s)}"/>`});
  C.lamps.forEach(l=>{const [sx,sy]=outPt(l.name),p=pos['💡'+l.name];wires+=`<path d="M${sx} ${sy}H${p.x-26}" fill="none" stroke="${wcol(l.name)}" stroke-width="5"/>`});
  C.gates.forEach(g=>{const p=pos[g.name];const cho=g.hid?(st.ops&&st.ops[g.name]):g.op;const o=OPS[cho];const sel=st.sel===g.name;
    const x=p.x-GW/2,y=p.y-p.h/2;
    gates+=`<g class="lg-gate${g.hid?' hid':''}" ${g.hid?`data-g="${esc(g.name)}" role="button" tabindex="0" aria-label="Gesuchtes Gatter ${esc(g.name)}"`:''}>
      <rect x="${x}" y="${y}" width="${GW}" height="${p.h}" rx="8" fill="${g.hid?(sel?'#ffcf3340':'#ffcf331c'):'#1d1240'}" stroke="${g.hid?'#ffcf33':'#fff'}" stroke-width="4" ${g.hid?'stroke-dasharray="9 6"':''}/>
      <text x="${p.x}" y="${p.y+12}" text-anchor="middle" font-size="${o?34:44}" font-weight="700" fill="${g.hid?'#ffcf33':'#fff'}">${o?esc(o.s):'?'}</text>
      ${o&&o.neg?`<circle cx="${x+GW+6}" cy="${p.y}" r="6" fill="#1d1240" stroke="${g.hid?'#ffcf33':'#fff'}" stroke-width="3"/>`:''}
      ${st.names!==false&&(o||g.hid)?`<text x="${p.x}" y="${y+p.h+20}" text-anchor="middle" font-size="16" fill="#c9c2ea">${g.hid?(o?cho:'gesucht'):esc(cho)}</text>`:''}</g>`});
  C.ins.forEach((n,i)=>{const p=pos[n],val=!!st.sw[i];
    ins+=`<g class="lg-sw" data-sw="${i}" role="button" tabindex="0" aria-label="Schalter ${esc(n)}: ${val?'an':'aus'}">
      <text x="${p.x-36}" y="${p.y+9}" text-anchor="middle" font-size="26" font-weight="700" fill="#fff">${esc(n)}</text>
      <rect x="${p.x-18}" y="${p.y-22}" width="52" height="44" rx="22" fill="${val?'#2ec4b6':'#3a2f66'}" stroke="#fff" stroke-width="3"/>
      <circle cx="${val?p.x+12:p.x+4}" cy="${p.y}" r="15" fill="#fff"/><text x="${val?p.x+12:p.x+4}" y="${p.y+7}" text-anchor="middle" font-size="19" font-weight="700" fill="#120c28">${val?1:0}</text></g>`});
  C.lamps.forEach(l=>{const p=pos['💡'+l.name],lit=on(l.name);
    lamps+=`<g class="lg-lamp"><circle cx="${p.x}" cy="${p.y}" r="26" fill="${lit?'#ffe066':v?'#2a2250':'#2a2250'}" stroke="${lit?'#fff3a0':'#fff'}" stroke-width="4" ${lit?'filter="url(#glow)"':''}/>
      <path d="M${p.x-11} ${p.y-6}l6 10l5-10l5 10l6-10" fill="none" stroke="${lit?'#a06a00':'#ffffff60'}" stroke-width="3"/>
      <text x="${p.x}" y="${p.y+50}" text-anchor="middle" font-size="18" font-weight="700" fill="#fff">${esc(l.name)}</text>
      ${st.goal!==false&&C.mode==='sw'?`<text x="${p.x}" y="${p.y+70}" text-anchor="middle" font-size="15" fill="${l.want?'#ffcf33':'#c9c2ea'}">soll ${l.want?'AN':'AUS'}</text>`:''}</g>`});
  return `<svg class="lg-svg" viewBox="0 0 ${W} ${H+20}" role="img" aria-label="Schaltung"><defs><filter id="glow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>${wires}${gates}${ins}${lamps}</svg>`}
function tableHtml(C,mark){const all=combos(C.ins.length);
  return `<table class="lg-tab"><tr>${C.ins.map(n=>`<th>${esc(n)}</th>`).join('')}${C.lamps.map(l=>`<th>💡 ${esc(l.name)}</th>`).join('')}${mark?'<th></th>':''}</tr>
    ${all.map((sw,r)=>{const v=evaluate(C,sw);return `<tr>${sw.map(b=>`<td>${b?1:0}</td>`).join('')}${C.lamps.map(l=>`<td class="${v[l.name]?'on':''}">${v[l.name]?1:0}</td>`).join('')}${mark?`<td>${mark[r]?'✓':'<b style="color:#ff6b81">✗</b>'}</td>`:''}</tr>`}).join('')}</table>`}

const CSS=`.logic{display:flex;flex-direction:column;gap:12px}
.logic .lg-wrap{background:#0d0820;border-radius:18px;padding:8px;overflow:auto}
.logic .lg-svg{width:100%;height:auto;max-height:58vh;display:block;font-family:Fredoka,system-ui,sans-serif}
.logic .lg-sw,.logic .lg-gate.hid{cursor:pointer}
.logic .lg-sw:focus,.logic .lg-gate:focus{outline:none}
.logic .lg-row{display:flex;gap:12px;flex-wrap:wrap;align-items:center}
.logic .lg-pick{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px}
.logic .lg-pick button{min-height:58px;font-size:18px;background:#7b61ff;flex-direction:column;gap:0;line-height:1.1}
.logic .lg-pick button b{font-size:24px}
.logic .lg-pick button.on{background:#ffcf33;color:#2a1a00}
.logic .lg-tab{border-collapse:separate;border-spacing:4px;font-size:20px;text-align:center;margin:0 auto}
.logic .lg-tab th{color:#c9c2ea;padding:2px 12px}.logic .lg-tab td{background:#ffffff14;border-radius:8px;padding:4px 14px;font-variant-numeric:tabular-nums}
.logic .lg-tab td.on{background:#ffcf3355}
.logic .lg-fb{min-height:30px;font-weight:700;font-size:20px;text-align:center}
.logic .lg-go{min-height:64px;font-size:24px;flex:1}
.logic .lg-side{display:grid;grid-template-columns:auto 1fr;gap:16px;align-items:start}
.logic .lg-side .lg-svg{max-height:44vh}
@media (max-width:760px){.logic .lg-side{grid-template-columns:1fr}}`;
function css(){if(document.getElementById('logic-css'))return;const s=document.createElement('style');s.id='logic-css';s.textContent=CSS;document.head.appendChild(s)}

/* o: {onSolved(), onFail(), locked() → ms, live (Strom immer zeigen), names} */
function mount(el,lv,o){css();o=o||{};const C=parse(lv.c);const n=C.ins.length;
  let sw=Array(n).fill(false),ops={},sel=null,solved=false,show=false,mark=null;
  if(C.mode==='sw'){const bad=combos(n).filter(s=>!swOk(C,s));if(bad.length)sw=bad[Math.floor(Math.random()*bad.length)].slice()}
  else{sel=(C.gates.find(g=>g.hid)||{}).name;if(C.mode==='gate')sw=Array(n).fill(false)}
  const st=()=>({sw,ops,sel,names:o.names,v:(o.live||show||solved)?evaluate(C,sw,C.mode==='gate'?ops:null):null});
  function draw(){const hidGates=C.gates.filter(g=>g.hid);
    el.innerHTML=`<div class="logic">
      ${C.mode==='gate'?`<div class="lg-side"><div><div style="font-weight:600;color:#c9c2ea;margin-bottom:4px">So soll es sein:</div>${tableHtml(C,mark)}</div>
        <div class="lg-wrap">${circuitSvg(C,st())}</div></div>
        ${!solved?`<div style="font-weight:600;color:#c9c2ea">${hidGates.length>1?'Gesuchtes Gatter antippen, dann ein Gatter wählen':'Welches Gatter gehört an die Stelle mit dem ?'}${hidGates.length>1&&sel?': <b style="color:#ffcf33">'+esc(sel)+'</b>':''}</div>
        <div class="lg-pick">${PICK.map(p=>`<button type="button" data-op="${p}" class="${sel&&ops[sel]===p?'on':''}"><b>${esc(OPS[p].s)}${OPS[p].neg?'○':''}</b>${LONG[p]}</button>`).join('')}</div>`:''}`
      :`<div class="lg-wrap">${circuitSvg(C,st())}</div>
        <div style="font-weight:600;color:#c9c2ea">Tippt auf die Schalter. ${C.lamps.map(l=>`💡 ${esc(l.name)} soll <b style="color:${l.want?'#ffcf33':'#fff'}">${l.want?'leuchten':'aus sein'}</b>`).join(' · ')}.</div>`}
      <div class="lg-fb" aria-live="polite"></div>
      ${solved?'':`<div class="lg-row"><button type="button" class="gold lg-go" data-lg="check">💡 Prüfen</button>${o.liveToggle&&C.mode==="sw"?`<button type="button" class="s" data-lg="live">${o.live?'🔌 Strom aus':'🔌 Strom zeigen'}</button>`:''}</div>`}</div>`;
    if(fbText)el.querySelector('.lg-fb').innerHTML=fbText;upd()}
  let fbText='';const say=(t,c)=>{fbText=t?`<span style="color:${c||'#fff'}">${t}</span>`:'';const f=el.querySelector('.lg-fb');if(f)f.innerHTML=fbText};
  function upd(){const b=el.querySelector('[data-lg=check]');if(!b)return;const w=o.locked?o.locked():0;
    if(w>0){b.disabled=true;b.textContent='Warten … '+Math.ceil(w/1000)+' s'}else{b.disabled=C.mode==='gate'&&C.gates.some(g=>g.hid&&!ops[g.name]);b.textContent='💡 Prüfen'}}
  el.onclick=e=>{if(solved)return;const t=e.target.closest('[data-sw],[data-g],[data-op],[data-lg]');if(!t)return;
    if(t.dataset.sw!=null){if(C.mode==='gate')return;const i=+t.dataset.sw;sw[i]=!sw[i];show=false;if(C.mode==='sw')say('');draw();return}
    if(t.dataset.g!=null){sel=t.dataset.g;draw();return}
    if(t.dataset.op){if(!sel)return;ops[sel]=t.dataset.op;const nx=C.gates.find(g=>g.hid&&!ops[g.name]);if(nx)sel=nx.name;mark=null;say('');draw();return}
    if(t.dataset.lg==='live'){o.live=!o.live;draw();return}
    if(t.dataset.lg==='check'){if(o.locked&&o.locked()>0)return;
      const ok=C.mode==='sw'?swOk(C,sw):gateOk(C,ops);
      if(ok){solved=true;show=true;say('Richtig! Die Schaltung stimmt. 🎉','#5dffa0');draw();o.onSolved&&o.onSolved();return}
      if(C.mode==='sw'){show=true;const v=evaluate(C,sw);say(C.lamps.filter(l=>v[l.name]!==l.want).map(l=>`💡 ${esc(l.name)} ist ${v[l.name]?'an':'aus'}, soll aber ${l.want?'an':'aus'} sein.`).join(' '),'#ff6b81')}
      else{mark=combos(n).map(s=>{const a=evaluate(C,s),b=evaluate(C,s,ops);return C.lamps.every(l=>a[l.name]===b[l.name])});say('Noch nicht richtig. Die Zeilen mit ✗ stimmen nicht.','#ff6b81')}
      o.onFail&&o.onFail();draw()}};
  el.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest('[data-sw],[data-g]')){e.preventDefault();e.target.closest('[data-sw],[data-g]').dispatchEvent(new MouseEvent('click',{bubbles:true}))}};
  draw();const iv=setInterval(()=>{if(!el.isConnected)return clearInterval(iv);upd()},250);
  return {destroy(){clearInterval(iv);el.innerHTML=''}}}
function preview(text){css();const C=parse(text);if(C.errs.length)return '';
  return `<div class="logic"><div class="lg-wrap">${circuitSvg(C,{sw:Array(C.ins.length).fill(false),ops:{},v:null})}</div>${C.mode==='gate'?tableHtml(C):''}</div>`}

const LEVELS=[
 {ti:'NICHT',tx:'Das NICHT-Gatter kehrt das Signal um. Bringt die Lampe zum Leuchten.',c:'Schalter: A\nL = NICHT A\nLampen: L an'},
 {ti:'UND',tx:'Beim UND-Gatter (&) müssen alle Eingänge 1 sein.',c:'Schalter: A B\nL = A UND B\nLampen: L an'},
 {ti:'ODER – aber aus!',tx:'Diesmal soll die Lampe AUS sein.',c:'Schalter: A B\nL = A ODER B\nLampen: L aus'},
 {ti:'Gatter-Detektiv 1',tx:'Welches Gatter passt zur Wahrheitstabelle?',c:'Schalter: A B\nL = A ?ODER B'},
 {ti:'Zwei Stufen',tx:'Mehrere Gatter hintereinander. Die Lampe soll AUS sein.',c:'Schalter: A B C\nX = A UND B\nY = NICHT C\nL = X ODER Y\nLampen: L aus'},
 {ti:'Gatter-Detektiv 2',tx:'Die Lampe leuchtet nur, wenn die Schalter verschieden sind.',c:'Schalter: A B\nL = A ?XOR B'},
 {ti:'Zwei Lampen',tx:'Lampe L1 soll leuchten, L2 soll aus sein.',c:'Schalter: A B C\nL1 = A UND B\nL2 = B XOR C\nLampen: L1 an, L2 aus'},
 {ti:'Gatter-Detektiv 3',tx:'Ein Gatter mit Kreis am Ausgang ist verneint.',c:'Schalter: A B\nL = A ?NAND B'},
 {ti:'Halbaddierer',tx:'Diese Schaltung addiert zwei Bits: S ist die Summe, Ü der Übertrag. Stellt 1 + 1 ein!',c:'Schalter: A B\nS = A XOR B\nÜ = A UND B\nLampen: S aus, Ü an'},
 {ti:'Gatter-Detektiv 4',tx:'Die Lampe leuchtet, wenn beide Schalter gleich stehen.',c:'Schalter: A B\nL = A ?XNOR B'},
 {ti:'Alarmanlage',tx:'Die Sirene S heult, wenn die Anlage scharf ist (A) und Tür (T) oder Fenster (F) offen sind. Lampe Zu leuchtet, wenn die Tür geschlossen ist. Bringt beide Lampen zum Leuchten!',c:'Schalter: A T F\nO = T ODER F\nS = A UND O\nZu = NICHT T\nLampen: S an, Zu an'},
 {ti:'Meisterschaltung',tx:'Vier Schalter, vier Gatter. Bringt die Lampe zum Leuchten.',c:'Schalter: A B C D\nX = A NAND B\nY = C NOR D\nZ = X XOR Y\nL = Z UND A\nLampen: L an'},
 {ti:'Doppel-Detektiv',tx:'Zwei Gatter fehlen. Tippt nacheinander auf die beiden ?.',c:'Schalter: A B C\nX = A ?UND B\nL = X ?ODER C'}];

window.Logic={parse,evaluate,check,mount,preview,combos,swOk,gateOk,OPS,LEVELS};
})();
