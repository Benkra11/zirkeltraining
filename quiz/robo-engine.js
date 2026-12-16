/* Robo-Parcours – Spielmechanik (ohne Firebase, auch für die Einzel-HTML).
   Ein Level ist {ti, tx, map, max}:
     map = Raster als Text: # Wand · . Weg · Z Ziel · * Stern · > < ^ v Roboter mit Blickrichtung
     max = höchstens so viele Bausteine (0 = beliebig)
   Befehle: F vor · L links drehen · R rechts drehen · W Wiederhole n-mal … E Ende */
(()=>{
const DIRS=[[0,-1],[1,0],[0,1],[-1,0]];
const DCH={'^':0,'>':1,'v':2,'<':3};
const MAXW=12,MAXH=10;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function parse(map){const rows=String(map||'').replace(/\r/g,'').split('\n').map(r=>r.replace(/\s+$/,'')).filter(r=>r.length);
  const h=rows.length,w=Math.max(0,...rows.map(r=>r.length));const g=[],stars=[],errs=[];let start=null,goal=null;
  for(let y=0;y<h;y++){g.push([]);for(let x=0;x<w;x++){let ch=rows[y][x]||' ';
    if(DCH[ch]!=null){if(start)errs.push('Es darf nur einen Roboter geben.');start={x,y,d:DCH[ch]};ch='.'}
    if(ch==='Z'||ch==='z'){if(goal)errs.push('Es darf nur ein Ziel Z geben.');goal={x,y};ch='Z'}
    if(ch==='*')stars.push({x,y});
    g[y].push(ch==='#'||ch===' '?'#':ch)}}
  if(!h)errs.push('Das Spielfeld ist leer.');
  if(w>MAXW||h>MAXH)errs.push(`Das Spielfeld darf höchstens ${MAXW} breit und ${MAXH} hoch sein.`);
  if(!start)errs.push('Der Roboter fehlt (> < ^ oder v).');if(!goal)errs.push('Das Ziel Z fehlt.');
  return {g,w,h,start,goal,stars,errs}}
const wall=(L,x,y)=>x<0||y<0||x>=L.w||y>=L.h||L.g[y][x]==='#';

/* Programm → einzelne Schritte (Wiederholungen ausgerollt). Jeder Schritt merkt sich seinen Baustein. */
function flatten(prog){let pos=0;
  function block(){const out=[];while(pos<prog.length){const t=prog[pos],k=pos;pos++;
      if(t.c==='E')return out;
      if(t.c==='W'){const body=block();for(let i=0;i<(t.n||2);i++)out.push(...body.map(s=>Object.assign({},s,{loop:k})));}
      else out.push({c:t.c,k})}
    return out}
  const all=[];while(pos<prog.length){all.push(...block())}return all.slice(0,2000)}
const blocks=prog=>prog.filter(t=>t.c!=='E').length;
/* Simulation: Liste von Zuständen, Ergebnis ok / crash / short / stars */
function simulate(L,prog){const steps=flatten(prog);let s={x:L.start.x,y:L.start.y,d:L.start.d},got=new Set();const out=[];
  const allStars=()=>L.stars.every(p=>got.has(p.x+','+p.y));
  for(const st of steps){if(st.c==='L')s={...s,d:(s.d+3)%4};else if(st.c==='R')s={...s,d:(s.d+1)%4};
    else if(st.c==='F'){const nx=s.x+DIRS[s.d][0],ny=s.y+DIRS[s.d][1];if(wall(L,nx,ny)){out.push({...s,k:st.k,c:'F',bump:true});return {out,res:'crash'}}
      s={...s,x:nx,y:ny};if(L.g[ny][nx]==='*')got.add(nx+','+ny)}
    out.push({...s,k:st.k,c:st.c,stars:got.size});
    if(s.x===L.goal.x&&s.y===L.goal.y&&allStars())return {out,res:'ok'}}
  const atGoal=s.x===L.goal.x&&s.y===L.goal.y;
  return {out,res:atGoal?(allStars()?'ok':'stars'):'short'}}
/* Kürzeste Lösung ohne Schleifen (nur zur Prüfung im Editor: Ist das Level lösbar?) */
function solvable(L){if(L.errs.length)return false;const si=L.stars.map(p=>p.x+','+p.y);const full=(1<<si.length)-1;
  const key=(x,y,d,m)=>x+'|'+y+'|'+d+'|'+m;const seen=new Set();let q=[[L.start.x,L.start.y,L.start.d,0]];seen.add(key(...q[0]));
  while(q.length){const nq=[];for(const [x,y,d,m] of q){if(x===L.goal.x&&y===L.goal.y&&m===full)return true;
      for(const [nx,ny,nd] of [[x,y,(d+3)%4],[x,y,(d+1)%4],[x+DIRS[d][0],y+DIRS[d][1],d]]){if(wall(L,nx,ny))continue;
        let nm=m;const i=si.indexOf(nx+','+ny);if(i>=0)nm|=1<<i;const k=key(nx,ny,nd,nm);if(!seen.has(k)){seen.add(k);nq.push([nx,ny,nd,nm])}}}q=nq}
  return false}
function check(lv){const L=parse(lv.map);const errs=L.errs.slice();if(!errs.length&&!solvable(L))errs.push('Der Roboter kann das Ziel nicht erreichen.');return errs}

/* ---------- Darstellung ---------- */
const CS=64;
const robotSvg=`<g class="rb-bot-in"><rect x="-21" y="-17" width="42" height="38" rx="11" fill="#7b61ff" stroke="#fff" stroke-width="3"/>
  <line x1="0" y1="-17" x2="0" y2="-26" stroke="#fff" stroke-width="3"/><circle cx="0" cy="-28" r="4" fill="#ffcf33"/>
  <circle cx="-9" cy="-4" r="5.5" fill="#fff"/><circle cx="9" cy="-4" r="5.5" fill="#fff"/><circle cx="-9" cy="-6" r="2.6" fill="#120c28"/><circle cx="9" cy="-6" r="2.6" fill="#120c28"/>
  <rect x="-9" y="8" width="18" height="4" rx="2" fill="#fff"/></g>`;
function boardSvg(L,stat){let h='';
  for(let y=0;y<L.h;y++)for(let x=0;x<L.w;x++){const c=L.g[y][x],X=x*CS,Y=y*CS;
    if(c==='#')h+=`<rect x="${X+2}" y="${Y+2}" width="${CS-4}" height="${CS-4}" rx="8" fill="#06030f"/>`;
    else{h+=`<rect x="${X+2}" y="${Y+2}" width="${CS-4}" height="${CS-4}" rx="10" fill="#3d2f78" stroke="#7b61ff66" stroke-width="2"/>`;
      if(c==='Z')h+=`<rect x="${X+4}" y="${Y+4}" width="${CS-8}" height="${CS-8}" rx="9" fill="#5dffa033" stroke="#5dffa0" stroke-width="3" stroke-dasharray="6 5"/><text x="${X+CS/2}" y="${Y+CS/2+13}" font-size="36" text-anchor="middle">🏁</text>`;
      if(c==='*')h+=`<text class="rb-star" data-s="${x},${y}" x="${X+CS/2}" y="${Y+CS/2+12}" font-size="34" text-anchor="middle">⭐</text>`}}
  return `<svg class="rb-board" viewBox="0 0 ${L.w*CS} ${L.h*CS}" role="img" aria-label="Spielfeld">${h}<g class="rb-trail"></g>${stat&&L.start?`<g transform="translate(${L.start.x*CS+CS/2} ${L.start.y*CS+CS/2}) rotate(${L.start.d*90})">${robotSvg}</g>`:`<g class="rb-bot">${robotSvg}</g>`}</svg>`}

const CMDS=[['F','⬆','Vor'],['L','↺','Links'],['R','↻','Rechts'],['W','🔁','Wiederhole'],['E','⤶','Ende']];
const CSS=`.robo{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(280px,1fr);gap:16px;align-items:start}
.robo .rb-board{width:100%;height:auto;max-height:62vh;display:block;background:#0d0820;border-radius:18px;padding:6px}
.robo .rb-bot{transition:transform .32s cubic-bezier(.3,.8,.4,1.1)}
.robo .rb-bot-in{transition:transform .32s ease}
.robo .rb-bot.bump .rb-bot-in rect{fill:#ff4d6d}
.robo .rb-star.got{opacity:.15}
.robo .rb-pal{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.robo .rb-pal button{min-height:64px;font-size:20px;flex-direction:column;gap:0;line-height:1.1;padding:6px}
.robo .rb-pal button b{font-size:28px}
.robo .rb-pal .F{background:#2ec4b6}.robo .rb-pal .L,.robo .rb-pal .R{background:#7b61ff}.robo .rb-pal .W,.robo .rb-pal .E{background:#ff8c42}
.robo .rb-prog{background:#0d0820;border:2px solid #ffffff2e;border-radius:16px;min-height:150px;max-height:44vh;overflow:auto;padding:8px;display:flex;flex-direction:column;gap:5px;margin-top:10px}
.robo .rb-prog .empty{color:#ffffff60;padding:10px;text-align:center}
.robo .rb-tok{display:flex;align-items:center;gap:8px;border-radius:10px;padding:3px 10px;font-weight:600;font-size:17px;min-height:36px;flex:none;box-shadow:none;justify-content:flex-start;background:#2ec4b6;width:auto}
.robo .rb-tok.L,.robo .rb-tok.R{background:#7b61ff}.robo .rb-tok.W,.robo .rb-tok.E{background:#ff8c42}
.robo .rb-tok.cur{outline:4px solid #ffcf33;outline-offset:-2px}
.robo .rb-tok .n{background:#0004;border-radius:99px;padding:0 10px}
.robo .rb-cnt{display:flex;justify-content:space-between;align-items:center;margin-top:8px;font-weight:600;color:#c9c2ea}
.robo .rb-cnt.over{color:#ff6b81}
.robo .rb-run{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}
.robo .rb-run .go{flex:1;min-height:64px;font-size:24px}
.robo .rb-fb{min-height:34px;margin-top:8px;font-weight:700;font-size:20px;text-align:center}
.robo .rb-help{font-size:15px;color:#c9c2ea;margin-top:6px}
@media (max-width:820px){.robo{grid-template-columns:1fr}.robo .rb-board{max-height:46vh}}`;
function css(){if(document.getElementById('robo-css'))return;const s=document.createElement('style');s.id='robo-css';s.textContent=CSS;document.head.appendChild(s)}

/* Ein Level in el anzeigen.
   o: {prog (Startprogramm), onChange(prog), onSolved({blocks}), onFail(res), speed} */
function mount(el,lv,o){css();o=o||{};const L=parse(lv.map);const max=+lv.max||0;let prog=(o.prog||[]).map(t=>Object.assign({},t));let busy=false,rot=0;
  el.innerHTML=`<div class="robo"><div>${boardSvg(L)}</div>
    <div><div class="rb-pal">${CMDS.map(([c,i,l])=>`<button type="button" class="${c}" data-rb="${c}"><b>${i}</b>${l}</button>`).join('')}<button type="button" data-rb="back" class="s" style="background:#ffffff26"><b>⌫</b>Zurück</button></div>
    <div class="rb-prog" aria-label="Programm"></div>
    <div class="rb-cnt"><span class="rb-n"></span><button type="button" class="s" data-rb="clear" style="min-height:38px">🗑 Leeren</button></div>
    <div class="rb-run"><button type="button" class="go" data-rb="run">▶ Start</button></div>
    <div class="rb-fb" aria-live="polite"></div>
    <div class="rb-help">Antippen fügt einen Baustein an. 🔁 wiederholt alles bis ⤶ Ende. Auf 🔁 im Programm tippen ändert die Anzahl, auf andere Bausteine tippen löscht sie.</div></div></div>`;
  const svg=el.querySelector('.rb-board'),bot=el.querySelector('.rb-bot'),pg=el.querySelector('.rb-prog'),fb=el.querySelector('.rb-fb'),trail=el.querySelector('.rb-trail');
  const place=(s,instant)=>{if(instant)bot.style.transition='none';
    const want=s.d*90;let d=((want-rot)%360+540)%360-180;rot+=d;
    bot.style.transform=`translate(${s.x*CS+CS/2}px,${s.y*CS+CS/2}px)`;bot.firstElementChild.style.transform=`rotate(${rot}deg)`;
    if(instant){bot.getBoundingClientRect();bot.style.transition=''}};
  const reset=()=>{rot=L.start.d*90;bot.classList.remove('bump');bot.firstElementChild.style.transition='none';place(L.start,true);bot.firstElementChild.getBoundingClientRect();bot.firstElementChild.style.transition='';
    trail.innerHTML='';el.querySelectorAll('.rb-star').forEach(s=>s.classList.remove('got'))};
  const draw=(cur)=>{let dep=0;pg.innerHTML=prog.length?prog.map((t,k)=>{if(t.c==='E')dep=Math.max(0,dep-1);const m=dep*22;if(t.c==='W')dep++;
      const c=CMDS.find(x=>x[0]===t.c);return `<button type="button" class="rb-tok ${t.c}${cur===k?' cur':''}" data-k="${k}" style="margin-left:${m}px">${c[1]} ${c[2]}${t.c==='W'?` <span class="n">${t.n}×</span>`:''}</button>`}).join('')
      :'<div class="empty">Noch leer – tippt oben auf die Befehle.</div>';
    const n=blocks(prog),cn=el.querySelector('.rb-cnt');el.querySelector('.rb-n').textContent=max?`Bausteine: ${n} von höchstens ${max}`:`Bausteine: ${n}`;cn.classList.toggle('over',!!max&&n>max);
    el.querySelectorAll('[data-rb]').forEach(b=>b.disabled=busy||(b.dataset.rb==='run'&&!prog.length));
    if(cur!=null){const c=pg.querySelector('.cur');if(c)c.scrollIntoView({block:'nearest'})}};
  const changed=()=>{draw();o.onChange&&o.onChange(prog)};
  const say=(t,col)=>{fb.innerHTML=t?`<span style="color:${col||'#fff'}">${t}</span>`:''};
  el.addEventListener('click',async e=>{const b=e.target.closest('[data-rb],[data-k]');if(!b||busy||b.disabled)return;
    if(b.dataset.k!=null){const k=+b.dataset.k,t=prog[k];if(t.c==='W'){t.n=t.n>=9?2:t.n+1}else prog.splice(k,1);changed();return}
    const a=b.dataset.rb;say('');
    if(a==='back'){prog.pop();changed();return}
    if(a==='clear'){prog=[];changed();reset();return}
    if(a==='run'){run();return}
    if(prog.length>=60)return;
    if(max&&a!=='E'&&blocks(prog)>=max){say(`Höchstens ${max} Bausteine! Nutzt 🔁 Wiederhole.`,'#ffb703');return}
    prog.push(a==='W'?{c:'W',n:2}:{c:a});changed();
    const last=pg.lastElementChild;if(last&&last.scrollIntoView)last.scrollIntoView({block:'nearest'})});
  async function run(){if(busy)return;if(o.locked&&o.locked()>0)return;
    if(max&&blocks(prog)>max){say(`Zu viele Bausteine: höchstens ${max}.`,'#ff6b81');return}
    busy=true;reset();draw();say('');await new Promise(r=>setTimeout(r,250));
    const {out,res}=simulate(L,prog),sp=o.speed||330;
    for(const s of out){if(!el.isConnected)return;draw(s.k);
      if(s.bump){const dx=DIRS[s.d][0]*14,dy=DIRS[s.d][1]*14;bot.style.transform=`translate(${s.x*CS+CS/2+dx}px,${s.y*CS+CS/2+dy}px)`;bot.classList.add('bump');await new Promise(r=>setTimeout(r,sp));break}
      if(s.c==='F')trail.insertAdjacentHTML('beforeend',`<circle cx="${s.x*CS+CS/2}" cy="${s.y*CS+CS/2}" r="6" fill="#ffcf3366"/>`);
      place(s);const st=el.querySelector(`.rb-star[data-s="${s.x},${s.y}"]`);if(st)st.classList.add('got');
      await new Promise(r=>setTimeout(r,sp))}
    if(!el.isConnected)return;
    busy=false;draw();
    if(res==='ok'){say('Ziel erreicht! 🎉','#5dffa0');o.onSolved&&o.onSolved({blocks:blocks(prog)});return}
    say(res==='crash'?'Autsch! Der Roboter ist gegen eine Wand gefahren.':res==='stars'?'Im Ziel, aber es fehlen noch Sterne ⭐.':'Das Programm ist zu Ende, das Ziel ist noch nicht erreicht.','#ff6b81');
    o.onFail&&o.onFail(res);
    setTimeout(()=>{if(!busy&&el.isConnected)reset()},1400)}
  reset();draw();
  return {get prog(){return prog},destroy(){el.innerHTML=''}}}

/* Vorschau für den Editor */
function preview(map,maxW){css();const L=parse(map);return L.w&&L.h?`<div class="robo" style="display:block;max-width:${maxW||420}px">${boardSvg(L,true)}</div>`:''}

const LEVELS=[
 {ti:'Der erste Schritt',tx:'Fahrt den Roboter ins Ziel 🏁.',max:0,map:'#######\n#>...Z#\n#######'},
 {ti:'Um die Ecke',tx:'Der Roboter kann sich nur auf der Stelle drehen.',max:0,map:'######\n#>..##\n###.##\n###.##\n###Z##\n######'},
 {ti:'Zickzack',tx:'Zwei Kurven – links oder rechts?',max:0,map:'#######\n#v#####\n#..####\n##...##\n####.Z#\n#######'},
 {ti:'Sternensammler',tx:'Sammelt erst alle Sterne ⭐ ein, dann ab ins Ziel.',max:0,map:'#######\n#>.*..#\n####.##\n#Z..*.#\n#######'},
 {ti:'Lange Gerade',tx:'Höchstens 3 Bausteine! Nutzt 🔁 Wiederhole.',max:3,map:'###########\n#>.......Z#\n###########'},
 {ti:'Die Treppe',tx:'Höchstens 6 Bausteine. Was wiederholt sich?',max:6,map:'#######\n#>.####\n##..###\n###..##\n####.Z#\n#######'},
 {ti:'Einmal rundherum',tx:'Fahrt einmal um den Block und sammelt alle Sterne. Höchstens 6 Bausteine.',max:6,map:'#######\n#>..*.#\n#Z###.#\n#*###*#\n#.###.#\n#..*..#\n#######'},
 {ti:'Das Labyrinth',tx:'Findet den Weg durch das Labyrinth.',max:0,map:'#########\n#>..#...#\n###.#.#.#\n#...#.#.#\n#.###.#.#\n#.....#Z#\n#########'},
 {ti:'Spirale',tx:'Ein langer Weg nach innen. Mit 🔁 spart ihr viele Bausteine.',max:0,map:'#########\n#>......#\n#######.#\n#....Z#.#\n#.#####.#\n#.......#\n#########'},
 {ti:'Meisterprüfung',tx:'Alle Sterne einsammeln, dann ins Ziel. Höchstens 11 Bausteine.',max:11,map:'#########\n#>*.*.*.#\n#######.#\n#.*.*.*.#\n#.#######\n#Z......#\n#########'}];

window.Robo={parse,check,simulate,flatten,blocks,mount,preview,LEVELS,CMDS};
})();
