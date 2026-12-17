/* Baut die Einzel-HTML-Dateien (ohne Firebase, eine Datei, offline nutzbar):
   node quiz/einzeln/build.js */
const fs=require('fs'),path=require('path');const Q=path.join(__dirname,'..');
const GAMES={
 'robo-parcours.html':{title:'Robo-Parcours',icon:'🤖',engine:'robo-engine.js',api:'Robo',
   sub:'Steuert den Roboter mit Befehlen ins Ziel. Sammelt unterwegs alle Sterne ein.',
   help:'<b>⬆ Vor</b> fährt ein Feld weiter, <b>↺ Links</b> und <b>↻ Rechts</b> drehen den Roboter auf der Stelle. <b>🔁 Wiederhole</b> wiederholt alle Befehle bis <b>⤶ Ende</b> (auf 🔁 im Programm tippen ändert die Anzahl). Bei manchen Leveln sind die Bausteine begrenzt – dann braucht ihr Wiederholungen.',
   mountOpts:''},
 'logikgatter.html':{title:'Logikgatter',icon:'💡',engine:'logic-engine.js',api:'Logic',
   sub:'Stellt die Schalter so, dass die Lampen richtig leuchten – oder findet das fehlende Gatter.',
   help:'Gatter nach DIN EN 60617: <b>&amp;</b> UND · <b>≥1</b> ODER · <b>1</b> mit Kreis NICHT · Kreis am Ausgang = verneint (NAND, NOR) · <b>=1</b> XOR (Antivalenz) · <b>=</b> XNOR (Äquivalenz). Erst beim <b>💡 Prüfen</b> zeigt sich, ob die Lampe leuchtet. Mit <b>🔌 Strom zeigen</b> seht ihr beim Üben sofort, wo Strom fließt (1 = gelb).',
   mountOpts:'liveToggle:true,live:false,'},
 'cybermobbing-escape.html':{title:'Escape-Game: Cybermobbing',icon:'🔒',engine:'cyber-engine.js',api:'Cyber',
   sub:'Hilf Jana! Löst die Stationen im Schulhaus und knackt den Code der Ausgangstür.',
   help:'Lauft mit den Pfeiltasten, WASD oder dem Steuerkreuz zu der Person oder dem Gerät mit dem gelben <b>!</b>. Jede gelöste Station öffnet die nächste Tür und bringt einen Buchstaben für den Code. Beginnt mit Level 1 – dort kommt zuerst Janas Chat.',
   mountOpts:''}};
for(const [file,g] of Object.entries(GAMES)){const eng=fs.readFileSync(path.join(Q,g.engine),'utf8');
const html=`<!DOCTYPE html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${g.title}</title><meta name="theme-color" content="#120c28">
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
:root{--bg:#120c28;--bg2:#3b1f8f;--card:#ffffff12;--card2:#ffffff1f;--mute:#c9c2ea;--c2:#2ec4b6;--c4:#7b61ff;--gold:#ffcf33}
*{box-sizing:border-box;min-width:0}html,body{height:100%}
body{margin:0;background:radial-gradient(circle at 30% 0,var(--bg2),var(--bg) 70%) fixed;background-color:var(--bg);color:#fff;font:18px/1.4 Fredoka,system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
#app{max-width:1150px;margin:0 auto;padding:max(14px,env(safe-area-inset-top)) 18px 30px}
h1,h2{margin:0;line-height:1.1}h1{font-size:clamp(34px,6vw,52px)}h2{font-size:clamp(24px,3.4vw,32px)}
.mute{color:var(--mute)}
button{font:inherit;font-weight:600;color:#fff;background:var(--card2);border:0;border-radius:16px;min-height:52px;padding:10px 20px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:8px;box-shadow:0 5px 0 #0004}
button:active{transform:translateY(3px);box-shadow:0 2px 0 #0004}button:disabled{opacity:.4;cursor:default}
button:focus-visible{outline:3px solid var(--gold);outline-offset:2px}
button.go{background:var(--c2)}button.gold{background:var(--gold);color:#2a1a00}button.s{min-height:42px;padding:6px 14px;font-size:16px;border-radius:12px}
.top{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px}.grow{flex:1}
.card{background:var(--card);border-radius:22px;padding:16px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px;margin-top:18px}
.grid button{flex-direction:column;align-items:flex-start;text-align:left;min-height:110px;padding:16px;border-radius:20px;background:var(--c4)}
.grid button small{font-weight:500;opacity:.85;font-size:15px}.grid button.done{background:var(--c2)}
.grid button b{font-size:22px}
.help{margin-top:16px;line-height:1.55}
.pop{animation:pop .35s cubic-bezier(.2,.9,.3,1.3) both}@keyframes pop{0%{transform:scale(.7);opacity:0}100%{transform:scale(1);opacity:1}}
footer{text-align:center;color:#ffffff70;font-size:14px;margin-top:26px}
</style></head><body><div id="app"></div>
<script>
${eng}
</script>
<script>
(()=>{const A=window.${g.api},LV=A.LEVELS,app=document.getElementById('app'),K='einzeln.${g.api}.done';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let done=[];try{done=JSON.parse(localStorage.getItem(K)||'[]')}catch(e){}
const save=()=>{try{localStorage.setItem(K,JSON.stringify(done))}catch(e){}};
function home(){app.innerHTML=\`<div class="top"><span style="font-size:56px">${g.icon}</span><div class="grow"><h1>${g.title}</h1><div class="mute">${g.sub}</div></div></div>
  <div class="grid">\${LV.map((l,i)=>\`<button data-l="\${i}" class="\${done.includes(i)?'done':''}"><b>\${i+1}. \${esc(l.ti)}</b><small>\${done.includes(i)?'✓ geschafft':esc(l.tx)}</small></button>\`).join('')}</div>
  <div class="card help"><b>So geht's:</b> ${g.help}</div>
  <footer>\${done.length} von \${LV.length} Level geschafft · <button class="s" data-reset style="min-height:32px">Fortschritt löschen</button></footer>\`}
function play(i){const l=LV[i];app.innerHTML=\`<div class="top"><button class="s" data-home>← Alle Level</button><h2 class="grow">Level \${i+1}: \${esc(l.ti)}</h2><span class="mute">\${i+1} / \${LV.length}</span></div>
  <div class="card"><div style="font-size:20px;margin-bottom:10px">\${esc(l.tx)}</div><div id="box"></div><div id="after"></div></div>\`;
  A.mount(app.querySelector('#box'),l,{${g.mountOpts}onSolved:()=>{if(!done.includes(i)){done.push(i);save()}
    setTimeout(()=>{const a=app.querySelector('#after');if(a)a.innerHTML=\`<div class="top pop" style="justify-content:center;margin-top:14px">\${i+1<LV.length?\`<button class="gold" data-l="\${i+1}" style="min-height:64px;font-size:22px">Nächstes Level ▶</button>\`:'<h2>🏆 Alle Level geschafft!</h2>'}<button data-home>Alle Level</button></div>\`;a&&a.scrollIntoView({block:'nearest'})},700)}});scrollTo(0,0)}
app.addEventListener('click',e=>{const b=e.target.closest('[data-l],[data-home],[data-reset]');if(!b)return;
  if(b.dataset.l!=null)play(+b.dataset.l);else if(b.hasAttribute('data-home'))home();
  else if(b.dataset.arm){done=[];save();home()}else{b.dataset.arm='1';b.textContent='Wirklich löschen?'}});
home()})();
</script></body></html>
`;fs.writeFileSync(path.join(__dirname,file),html);console.log(file,html.length)}
