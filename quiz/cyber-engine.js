/* Cybermobbing-Escape: Pixel-Schulhaus mit vier Stationen und einer Code-Tür (IT Modul 1.4).
   Jede Station ist ein Level: Level 1 Klassenzimmer, 2 Pausenhalle, 3 Computerraum, 4 Büro, 5 Ausgangstür.
   Ohne Abhängigkeiten, damit es auch in quiz/einzeln/ (offline) läuft. Alle Personen und Fälle sind erfunden. */
(()=>{
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ================= KARTE ================= */
const MAP=[
"########################",
"#...BBBB..#LLLLLLLLLLLL#",
"#....a....#....b.......#",
"#.TT.TT.TT#............#",
"#.........1............#",
"#.TT.TT.TT#.P........P.#",
"#.........#............#",
"#.TT.TT.TT#............#",
"#################2######",
"#.........#............#",
"#..d......#...CC.CC.CC.#",
"#.PP......#............#",
"E.........3....c.......#",
"#.........#...CC.CC.CC.#",
"#..P....P.#............#",
"########################"];
const W=24,H=16,T=16;
const ROOMS={A:'Klassenzimmer',B:'Pausenhalle',C:'Computerraum',D:'Büro der Vertrauenslehrkraft'};
const roomAt=(x,y)=>y<8?(x<10?'A':'B'):(x<10?'D':'C');
const ORDER=['a','b','c','d','exit'];
const ROOM_OF={a:'A',b:'B',c:'C',d:'D',exit:'D'};
const START={a:[3,6],b:[11,4],c:[17,9],d:[9,12],exit:[4,11]};
const DOOR={a:'1',b:'2',c:'3'};
const GIVE={a:'P',b:'O',c:'T',d:'S'};// kommen durcheinander an – die Teams bilden daraus STOP
const CODE='STOP';
const tileAt=(x,y)=>(MAP[y]||'')[x]||'#';
const FLOOR={A:['#C9A06E','#BF955F'],B:['#B5BCC6','#A9B1BC'],C:['#5D7FB0','#5677A6'],D:['#7FA36B','#769A62']};
const RECT={A:[1,1,9,7],B:[11,1,12,7],C:[11,9,12,6],D:[1,9,9,6]};

const SPR={
  player:{rows:['..HHHH..','.HHHHHH.','.FEFFEF.','..FFFF..','.SSSSSS.','FSSSSSSF','..LLLL..','..L..L..'],pal:{H:'#4A2C17',F:'#F2C9A0',E:'#14213D',S:'#F28C28',L:'#2B3A67'}},
  teacher:{rows:['.HHHHHH.','HHHHHHHH','HFEFFEFH','HFFFFFFH','.SSSSSS.','FSSSSSSF','..SSSS..','..L..L..'],pal:{H:'#A0522D',F:'#F2C9A0',E:'#14213D',S:'#8E44AD',L:'#333'}},
  student:{rows:['..HHHH..','.HHHHHH.','.FEFFEF.','..FFFF..','.SSSSSS.','FSSSSSSF','..LLLL..','..L..L..'],pal:{H:'#E5C04A',F:'#F2C9A0',E:'#14213D',S:'#2E8B57',L:'#2B3A67'}},
  counselor:{rows:['..HHHH..','.HHHHHH.','.FEFFEF.','..FFFF..','.SSWSSS.','FSSWSSSF','..LLLL..','..L..L..'],pal:{H:'#222',F:'#C68E5E',E:'#14213D',S:'#0F7C8C',W:'#fff',L:'#333'}}};
function sprite(c,s,x,y,k){const sp=SPR[s];sp.rows.forEach((row,r)=>[...row].forEach((ch,i)=>{if(ch!=='.'){c.fillStyle=sp.pal[ch];c.fillRect(x+i*k,y+r*k,k,k)}}))}

/* ================= INHALTE (nach AB 07 Cybermobbing) ================= */
const CONTENT={
 a:{who:'Frau Berger',role:'Klassenleitung · Klassenzimmer',sprite:'teacher',
   intro:'„Gut, dass du da bist! Bevor du Jana helfen kannst, musst du wissen, was Cybermobbing überhaupt ist.“',
   items:[
    {type:'mc',q:'Was bedeutet Cybermobbing?',opts:[
      'Jemand wird absichtlich und wiederholt mithilfe digitaler Medien beleidigt, bloßgestellt, bedroht oder ausgegrenzt.',
      'Zwei Freunde haben einmal kurz Streit im Chat und vertragen sich wieder.',
      'Jemand bekommt sehr viele Nachrichten in der Klassengruppe.'],a:0,
      hint:'Achte auf die Wörter „absichtlich“ und „wiederholt“.'},
    {type:'mc',q:'Warum verletzt Cybermobbing oft besonders stark?',opts:[
      'Weil man das Handy in der Schule nicht benutzen darf.',
      'Weil es rund um die Uhr passiert, viele es sehen und das Internet nichts vergisst.',
      'Weil es nur im Unterricht passieren kann.'],a:1,
      hint:'Überlege: Wann, vor wie vielen Leuten und wie lange ist etwas online sichtbar?'},
    {type:'mc',q:'Welcher Fall ist Cybermobbing?',opts:[
      'Max verliert ein Online-Spiel und ärgert sich darüber.',
      'Lena schickt ihrer Freundin ein lustiges Katzenvideo.',
      'Aus einem Foto von Sophie wird ein peinlicher Sticker gemacht, den seit Wochen fast die ganze Jahrgangsstufe verschickt.'],a:2,
      hint:'Gesucht ist ein Fall, in dem jemand wiederholt bloßgestellt wird.'}]},
 b:{who:'Tim',role:'Mitschüler · Pausenhalle',sprite:'student',chat:true,
   intro:'„Schau mal, das ist die neue Klassengruppe – Jana wurde vorher rausgeworfen. Wer spielt hier welche Rolle?“',
   items:[
    {type:'roles',q:'Ordne jeder Person ihre Rolle zu.',roles:['Täter/in','Mitläufer/in','Zuschauer/in','Opfer'],
     people:[['Leon','schreibt: „Habt ihr Janas Jacke heute gesehen? 🤮 Voll peinlich.“',0],
             ['Mia','antwortet mit „😂😂😂“',1],
             ['Paul','hat alles gelesen, schreibt aber nichts',2],
             ['Jana','wurde aus der Gruppe entfernt',3]],
     hint:'Wer startet das Mobbing? Wer macht mit? Wer schaut nur zu? Wem wird geschadet?'},
    {type:'mc',q:'Was kann Paul als Zuschauer tun?',opts:[
      'Nichts – er hat ja selbst nichts Böses geschrieben.',
      'Die Nachricht weiterleiten, damit alle Bescheid wissen.',
      'Zu Jana halten, Screenshots sichern und einer Lehrkraft Bescheid geben.'],a:2,
      hint:'Wer nur zuschaut, ist nicht unbeteiligt.'}]},
 c:{who:'Schul-PC',role:'Computerraum',sprite:null,
   intro:'Auf dem Bildschirm blinkt: „Sicherheits-Check! Entscheide bei jeder Aussage: richtig oder falsch?“',
   items:[
    {type:'tf',q:'Richtig oder falsch?',rows:[
      ['Wer bei Cybermobbing nur zuschaut, ist unbeteiligt.',false],
      ['Bei Cybermobbing sollte man Screenshots als Beweise sichern.',true],
      ['Am besten beleidigt man den Täter zurück.',false],
      ['Fotos von anderen darf man nur mit deren Erlaubnis verschicken.',true],
      ['Cybermobbing kann strafbar sein.',true],
      ['Ein Fake-Profil im Namen eines Mitschülers ist nur ein harmloser Spaß.',false]],
     hint:'Die rot markierten Aussagen sind noch falsch bewertet.'}]},
 d:{who:'Herr Yilmaz',role:'Vertrauenslehrkraft · Büro',sprite:'counselor',
   intro:'„Jana darf mit dem Problem nicht allein bleiben. Wo kann sie Hilfe bekommen – und was kann sie selbst tun?“',
   items:[
    {type:'multi',q:'Wo bekommt Jana Hilfe? Wähle ALLE richtigen Möglichkeiten.',opts:[
      'Bei ihren Eltern oder einer anderen Vertrauensperson',
      'Bei einer Lehrkraft, der Klassenleitung oder der Vertrauenslehrkraft',
      'Bei der Nummer gegen Kummer: 116 111 (kostenlos und anonym)',
      'Bei juuuport.de – Online-Beratung von Jugendlichen für Jugendliche',
      'Am besten bei niemandem – sonst wird alles nur schlimmer',
      'Bei der Polizei, wenn sie bedroht wird (z. B. „Morgen bist du dran!“)',
      'Indem sie die Täter selbst im Netz bloßstellt'],a:[0,1,2,3,5],
      hint:'Es sind fünf richtige Antworten. Rache und Schweigen helfen nicht.'},
    {type:'mc',q:'Was kann Jana zusätzlich direkt in der App tun?',opts:[
      'Ihr Konto löschen und nie wieder darüber sprechen',
      'Die Täter blockieren und die Inhalte beim Anbieter melden',
      'Allen Mitschülern drohen'],a:1,
      hint:'Apps haben dafür eigene Funktionen.'}]}};

const CHAT=[
 {t:'note',x:'Heute, 15:42'},
 {t:'in',x:'Hey… bist du noch in der Schule?'},
 {t:'in',x:'Hast du gesehen, was in der neuen Klassengruppe abgeht? 😢'},
 {t:'in',shot:true,x:'Das hat mir jemand geschickt. Leon hat mich aus der alten Gruppe geworfen und eine neue ohne mich gemacht.'},
 {t:'in',x:'Das geht seit zwei Wochen so. Jeden Tag kommt was Neues.'},
 {t:'in',x:'Jetzt hat jemand aus einem Foto von mir einen Sticker gemacht. Den schicken alle rum 😭'},
 {t:'in',x:'Ich will morgen gar nicht mehr in die Schule.'},
 {t:'in',x:'Aber bitte sag niemandem was!! Sonst wird es nur noch schlimmer…'}];

const LEVELS=[
 {ti:'Klassenzimmer',tx:'Lest Janas Nachrichten. Sprecht dann mit Frau Berger (!).',k:'a'},
 {ti:'Pausenhalle',tx:'Geht durch die offene Tür und sucht Tim (!).',k:'b'},
 {ti:'Computerraum',tx:'Geht in den Computerraum und startet den Schul-PC (!).',k:'c'},
 {ti:'Büro',tx:'Sprecht mit der Vertrauenslehrkraft Herrn Yilmaz (!).',k:'d'},
 {ti:'Ausgangstür',tx:'Geht zur roten Ausgangstür und knackt das Code-Schloss.',k:'exit'}];
const STATION_NAMES={a:'Klassenzimmer – Was ist Cybermobbing?',b:'Pausenhalle – Rollen im Klassenchat',c:'Computerraum – Richtig oder falsch?',d:'Büro – Wo gibt es Hilfe?',exit:'Ausgangstür – Code STOP'};

/* ================= CSS ================= */
let cssDone=false;
function css(){if(cssDone)return;cssDone=true;const s=document.createElement('style');s.textContent=`
.cyb{color:#1F2937;font-family:"Segoe UI",system-ui,Arial,sans-serif}
.cyb .cy-hud{display:flex;gap:10px;flex-wrap:wrap;align-items:center;justify-content:space-between;margin-bottom:10px;color:#fff;font-family:inherit}
.cyb .cy-box{background:#1c2a4a;border-radius:12px;padding:8px 14px;font-weight:700;display:flex;align-items:center;gap:10px;font-size:17px}
.cyb .cy-slots{display:flex;gap:6px}
.cyb .cy-slot{width:34px;height:40px;border-radius:8px;background:#0d1528;border:2px dashed #4a5b80;display:grid;place-items:center;font-family:Consolas,monospace;font-size:22px;font-weight:800;color:#F28C28}
.cyb .cy-slot.got{border:2px solid #F28C28;background:#2b2414}
.cyb .cy-main{display:flex;gap:16px;align-items:center;justify-content:center}
.cyb .cy-stage{position:relative;background:#000;border-radius:14px;overflow:hidden;flex:1;max-width:max(320px,calc((100vh - 280px) * 1.5))}
.cyb canvas.cy-cv{display:block;width:100%;height:auto;image-rendering:pixelated;image-rendering:crisp-edges;touch-action:none}
.cyb .cy-msg{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);background:rgba(20,33,61,.92);color:#fff;padding:8px 14px;border-radius:12px;font-weight:700;max-width:90%;text-align:center;border:2px solid #F28C28;display:none;font-size:16px}
.cyb .cy-ctrl{display:flex;justify-content:space-between;align-items:center;margin-top:12px;gap:12px;flex-wrap:wrap}
.cyb .cy-help{color:#c9c2ea;font-size:15px;max-width:520px;line-height:1.45}
.cyb .cy-dpad{display:grid;grid-template-columns:repeat(3,60px);grid-template-rows:repeat(3,60px);gap:6px;touch-action:none;flex:none}
.cyb .cy-dpad button{min-height:0;padding:0;border:0;border-radius:14px;background:#24365e;color:#fff;font-size:26px;font-weight:800;cursor:pointer;touch-action:none;box-shadow:0 4px 0 #0004}
.cyb .cy-dpad button.pressed{background:#F28C28}
.cyb .cy-dpad .u{grid-column:2;grid-row:1}.cyb .cy-dpad .l{grid-column:1;grid-row:2}.cyb .cy-dpad .r{grid-column:3;grid-row:2}.cyb .cy-dpad .d{grid-column:2;grid-row:3}
.cy-ov{position:fixed;inset:0;background:rgba(8,13,28,.85);display:none;align-items:flex-start;justify-content:center;padding:24px 14px;overflow-y:auto;z-index:50}
.cy-ov.show{display:flex}.cy-ov.mid{align-items:center}
.cy-panel{background:#fff;color:#1F2937;border-radius:18px;max-width:720px;width:100%;padding:22px;box-shadow:0 20px 50px rgba(0,0,0,.4);font:17px/1.45 "Segoe UI",system-ui,Arial,sans-serif;text-align:left}
.cy-panel h2{margin:0 0 4px;color:#14213D;font-size:24px}
.cy-panel button{font:inherit;box-shadow:none;min-height:0;color:inherit}
.cy-who{display:flex;align-items:center;gap:12px;margin-bottom:10px}
.cy-who canvas{width:56px;height:56px;border-radius:12px;background:#E6F2F4;flex:none}
.cy-who .t{color:#5B6474;font-size:15px}
.cy-q{border:2px solid #DDE3E8;border-radius:14px;padding:14px;margin:12px 0}
.cy-q.right{border-color:#2E8B57;background:#E3F3EA}.cy-q.wrong{border-color:#C0392B;background:#FBE9E7}
.cy-q .qt{font-weight:700;margin-bottom:10px;color:#14213D}
.cy-opt{display:block!important;width:100%;text-align:left;background:#fff!important;border:2px solid #DDE3E8!important;border-radius:12px!important;padding:10px 14px!important;margin:6px 0;cursor:pointer;color:#1F2937!important;font-weight:400!important}
.cy-opt.sel{border-color:#0F7C8C!important;background:#E6F2F4!important;font-weight:700!important}
.cy-row{display:flex;align-items:center;gap:10px;justify-content:space-between;flex-wrap:wrap;padding:8px 0;border-bottom:1px solid #DDE3E8}
.cy-row:last-child{border-bottom:0}.cy-row.bad{background:#FBE9E7;border-radius:8px;padding:8px}.cy-row.good{background:#E3F3EA;border-radius:8px;padding:8px}
.cy-chips{display:flex;gap:6px;flex-wrap:wrap}
.cy-chip{border:2px solid #DDE3E8!important;background:#fff!important;border-radius:999px!important;padding:6px 12px!important;font-size:15px!important;cursor:pointer;font-weight:600!important;color:#1F2937!important}
.cy-chip.sel{background:#0F7C8C!important;border-color:#0F7C8C!important;color:#fff!important}
.cy-chat{background:#E9EDF2;border-radius:14px;padding:12px;margin-bottom:12px}
.cy-chat .head{font-weight:700;color:#14213D;margin-bottom:8px;font-size:15px}
.cy-bub{background:#fff;border-radius:12px;padding:8px 12px;margin:6px 0;max-width:85%;font-size:16px}.cy-bub b{color:#0F7C8C}
.cy-sys{text-align:center;color:#5B6474;font-size:14px;font-style:italic;margin:6px 0}
.cy-hint{font-size:15px;color:#C0392B;margin-top:6px;font-weight:600}
.cy-btns{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}
.cy-btn{background:#14213D!important;color:#fff!important;border:0;border-radius:12px!important;padding:12px 20px!important;font-weight:700!important;cursor:pointer}
.cy-btn.alt{background:#F28C28!important}.cy-btn.teal{background:#0F7C8C!important}.cy-btn.light{background:#E6F2F4!important;color:#14213D!important}
.cy-btn:disabled{opacity:.5}
.cy-fb{margin-top:14px;padding:12px 16px;border-radius:12px;font-weight:700}
.cy-fb.ok{background:#E3F3EA;color:#2E8B57}.cy-fb.bad{background:#FBE9E7;color:#C0392B}
.cy-big{font-family:Consolas,monospace;font-size:56px;font-weight:800;color:#F28C28;text-align:center;margin:6px 0}
.cy-code{font-family:Consolas,monospace;font-size:32px;letter-spacing:.4em;text-transform:uppercase;text-align:center;width:100%;padding:12px;border:3px solid #DDE3E8;border-radius:14px;outline:none;color:#14213D;background:#fff}
.cy-c{text-align:center}
.cy-story{background:#E6F2F4;border-radius:14px;padding:14px 16px;margin:12px 0}
.cy-story ul{margin:8px 0 0;padding-left:20px}
.cy-phone{width:min(360px,100%);margin:0 auto;background:#111;border-radius:36px;padding:12px;box-shadow:0 20px 50px rgba(0,0,0,.5)}
.cy-screen{background:#ECE5DD;border-radius:26px;overflow:hidden;display:flex;flex-direction:column;height:min(600px,74vh);font:16px/1.35 "Segoe UI",system-ui,Arial,sans-serif;color:#1F2937}
.cy-ptop{background:#075E54;color:#fff;padding:12px 14px;display:flex;align-items:center;gap:10px}
.cy-pav{width:38px;height:38px;border-radius:50%;background:#F2C9A0;display:grid;place-items:center;font-weight:800;color:#7a4a2a}
.cy-pname{font-weight:700}.cy-pst{font-size:13px;color:#CDE7E2}
.cy-pbody{flex:1;overflow-y:auto;padding:12px 10px;display:flex;flex-direction:column;gap:6px}
.cy-pm{max-width:82%;padding:8px 10px 6px;border-radius:10px;box-shadow:0 1px 1px rgba(0,0,0,.12);animation:cypop .25s ease-out}
.cy-pm .tm{display:block;text-align:right;font-size:11px;color:#7b8790;margin-top:2px}
.cy-pm.in{background:#fff;align-self:flex-start;border-top-left-radius:2px}
.cy-pm.out{background:#DCF8C6;align-self:flex-end;border-top-right-radius:2px}
.cy-pm.note{align-self:center;background:#FFF3C4;color:#5b4a00;font-size:13px;text-align:center;border-radius:8px}
.cy-shot{background:#E9EDF2;border-radius:8px;padding:6px 8px;margin-bottom:4px;font-size:14px;border-left:4px solid #0F7C8C}
.cy-shot .h{font-weight:700;color:#14213D;font-size:13px;margin-bottom:3px}
.cy-typing{align-self:flex-start;background:#fff;border-radius:10px;padding:10px 14px;display:flex;gap:4px}
.cy-typing i{width:7px;height:7px;border-radius:50%;background:#9aa;animation:cyblink 1s infinite}
.cy-typing i:nth-child(2){animation-delay:.2s}.cy-typing i:nth-child(3){animation-delay:.4s}
@keyframes cyblink{0%,100%{opacity:.3}50%{opacity:1}}@keyframes cypop{from{transform:scale(.9);opacity:0}to{transform:none;opacity:1}}
.cy-pbot{background:#F0F0F0;padding:10px;min-height:62px;display:flex;flex-direction:column;justify-content:center}
.cy-reply{background:#25D366!important;color:#fff!important;border:0;border-radius:22px!important;padding:11px 16px!important;font-weight:700!important;cursor:pointer}
.cy-skip{display:block!important;margin:12px auto 0!important;background:transparent!important;border:0;color:#B8C4DA!important;text-decoration:underline;cursor:pointer;box-shadow:none!important;min-height:0!important}
@media(max-width:760px){.cyb .cy-main{flex-direction:column}.cyb .cy-stage{width:100%}.cyb .cy-dpad{grid-template-columns:repeat(3,52px);grid-template-rows:repeat(3,52px)}}`;document.head.appendChild(s)}

/* ================= MOUNT =================
   lv: {ti,tx,k}  o: {prog, onChange(prog), onSolved(), onFail(), locked()} */
const kOf=l=>{const k=l&&l.k;return typeof k==='number'?(ORDER[k]||'a'):ORDER.includes(k)?k:'a'};
function mount(el,lv,o){css();o=o||{};
  const k=kOf(lv),stage=ORDER.indexOf(k),prog=Object.assign({},o.prog||{});
  const solved={},open={'1':false,'2':false,'3':false,E:false},visited={},fog={};
  ORDER.slice(0,stage).forEach(s=>{if(s!=='exit')solved[s]=true;if(DOOR[s])open[DOOR[s]]=true});
  ORDER.slice(0,stage+1).forEach(s=>visited[ROOM_OF[s]]=true);
  Object.keys(RECT).forEach(r=>fog[r]=visited[r]?0:1);
  const letters=ORDER.slice(0,stage).filter(s=>GIVE[s]).map(s=>GIVE[s]);
  let [px,py]=START[k],dx=px,dy=py,room=roomAt(px,py),busy=false,finished=false,alive=true,chatT=[];

  el.innerHTML=`<div class="cyb"><div class="cy-hud"><div class="cy-box">📍 <span class="cy-room"></span></div><div class="cy-box">Code: <div class="cy-slots"></div></div></div>
    <div class="cy-main"><div class="cy-stage"><canvas class="cy-cv" width="${W*T}" height="${H*T}"></canvas><div class="cy-msg"></div></div>
    <div class="cy-dpad"><button class="u" data-cd="0,-1" aria-label="Hoch">▲</button><button class="l" data-cd="-1,0" aria-label="Links">◀</button><button class="r" data-cd="1,0" aria-label="Rechts">▶</button><button class="d" data-cd="0,1" aria-label="Runter">▼</button></div></div>
    <div class="cy-ctrl"><div class="cy-help"><b>Steuerung:</b> Pfeiltasten / WASD oder das Steuerkreuz. Lauft zu der Person oder dem Gerät mit dem gelben <b style="color:#FFD54A">!</b>.</div></div></div>`;
  const ov=document.createElement('div');ov.className='cy-ov';document.body.appendChild(ov);
  const $=s=>el.querySelector(s),cv=$('.cy-cv'),ctx=cv.getContext('2d');ctx.imageSmoothingEnabled=false;
  const R=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
  $('.cy-room').textContent=ROOMS[room];
  const slots=()=>{$('.cy-slots').innerHTML=[0,1,2,3].map(i=>`<div class="cy-slot ${letters[i]?'got':''}">${letters[i]||'?'}</div>`).join('')};slots();
  let mt=null;const say=(t,ms)=>{const m=$('.cy-msg');m.textContent=t;m.style.display='block';clearTimeout(mt);mt=setTimeout(()=>m.style.display='none',ms||2600)};

  function tile(x,y,t){const X=x*T,Y=y*T,f=FLOOR[roomAt(x,y)],floor=()=>R(X,Y,T,T,(x+y)%2?f[0]:f[1]);
    switch(t){
      case '#':R(X,Y,T,T,'#26324F');R(X,Y,T,1,'#33416A');R(X,Y+8,T,1,'#1B2540');R(X+(y%2?4:12),Y,1,8,'#1B2540');R(X+(y%2?12:4),Y+8,1,8,'#1B2540');break;
      case '1':case '2':case '3':
        if(open[t]){floor();R(X,Y,T,2,'#6B4A2B');R(X,Y+14,T,2,'#6B4A2B')}
        else{R(X,Y,T,T,'#8B5A2B');R(X+2,Y+2,12,12,'#A0692F');R(X+6,Y+6,4,5,'#F28C28');R(X+7,Y+4,2,3,'#F28C28')}break;
      case 'E':if(open.E)R(X,Y,T,T,'#FFF6C8');else{R(X,Y,T,T,'#B03A2E');R(X+2,Y+2,12,12,'#C0392B');R(X+11,Y+7,3,3,'#FFD54A')}break;
      case 'B':floor();R(X,Y+1,T,10,'#5C3A1E');R(X+1,Y+2,T-2,8,'#2F6B45');if(x===5){R(X+3,Y+4,9,1,'#E8F0E8');R(X+3,Y+7,6,1,'#E8F0E8')}break;
      case 'L':floor();R(X+1,Y,T-2,14,'#3E8E9B');R(X+1,Y,1,14,'#2C6E79');R(X+T-2,Y,1,14,'#2C6E79');R(X+11,Y+6,2,3,'#DDE3E8');R(X+3,Y+2,8,1,'#2C6E79');R(X+3,Y+4,8,1,'#2C6E79');break;
      case 'T':floor();R(X,Y+3,T,9,'#8B5E34');R(X,Y+3,T,2,'#A87442');R(X+2,Y+12,2,3,'#5C3A1E');R(X+12,Y+12,2,3,'#5C3A1E');break;
      case 'C':floor();R(X,Y+8,T,6,'#8B8F98');R(X+3,Y+1,10,8,'#222');R(X+4,Y+2,8,6,'#3B5A8C');R(X+7,Y+9,2,1,'#222');break;
      case 'P':floor();R(X+5,Y+10,6,5,'#B5651D');R(X+3,Y+3,10,8,'#2E8B57');R(X+5,Y+1,6,4,'#3BA56A');break;
      default:floor()}}
  function station(x,y,s,t){const X=x*T,Y=y*T;tile(x,y,'.');
    if(s==='c'){R(X,Y+8,T,6,'#8B8F98');R(X+3,Y+1,10,8,'#222');R(X+4,Y+2,8,6,solved.c?'#2E8B57':(Math.floor(t/300)%2?'#E04B3A':'#7ED0FF'))}
    else sprite(ctx,CONTENT[s].sprite,X,Y,2);
    const bob=Math.sin(t/200)*1.5;
    if(!solved[s]){R(X+6,Y-9+bob,4,6,'#FFD54A');R(X+6,Y-2+bob,4,2,'#FFD54A')}
    else{ctx.fillStyle='#2E8B57';ctx.font='bold 10px sans-serif';ctx.fillText('✓',X+4,Y-1)}}
  function render(t){
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=tileAt(x,y);if(!'abcd'.includes(c))tile(x,y,c)}
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=tileAt(x,y);if('abcd'.includes(c))station(x,y,c,t)}
    if(!open.E){R(0,11*T+6,T,6,'#2E8B57');ctx.fillStyle='#fff';ctx.font='bold 7px monospace';ctx.fillText('EXIT',0,11*T+11)}
    for(const r in RECT){if(visited[r])fog[r]=Math.max(0,fog[r]-.04);const a=fog[r];if(a<=0)continue;const [x,y,w,h]=RECT[r];
      ctx.fillStyle=`rgba(88,92,102,${a})`;ctx.fillRect(x*T,y*T,w*T,h*T);
      ctx.globalAlpha=a;ctx.fillStyle='#C9CED8';ctx.font='bold 28px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.fillText('?',(x+w/2)*T,(y+h/2)*T);ctx.textAlign='start';ctx.textBaseline='alphabetic';ctx.globalAlpha=1}
    dx+=(px-dx)*.35;dy+=(py-dy)*.35;sprite(ctx,'player',Math.round(dx*T),Math.round(dy*T),2)}
  const loop=t=>{if(!el.isConnected||!cv.isConnected){destroy();return}if(alive){render(t);requestAnimationFrame(loop)}};requestAnimationFrame(loop);

  /* ---------- Bewegung ---------- */
  function move(ax,ay){if(busy||finished)return;const nx=px+ax,ny=py+ay,t=tileAt(nx,ny);
    if('abcd'.includes(t)){openStation(t);return}
    if('123'.includes(t)&&!open[t]){say('🔒 Verschlossen! Löst zuerst die Station in diesem Raum.');return}
    if(t==='E'){openExit();return}
    if('#BLTCP'.includes(t))return;
    px=nx;py=ny;if('123'.includes(t))return;
    const r=roomAt(nx,ny);if(r!==room){room=r;visited[r]=true;$('.cy-room').textContent=ROOMS[r];say('📍 '+ROOMS[r],1800)}}
  let rep=null;const hold=v=>{stop();move(...v);rep=setInterval(()=>move(...v),150)},stop=()=>{clearInterval(rep);rep=null};
  const KEYS={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],w:[0,-1],s:[0,1],a:[-1,0],d:[1,0],W:[0,-1],S:[0,1],A:[-1,0],D:[1,0]};
  const kd=e=>{if(!el.isConnected)return destroy();if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||busy)return;const v=KEYS[e.key];if(!v)return;e.preventDefault();if(!e.repeat)hold(v)};
  const ku=e=>{if(KEYS[e.key])stop()};
  document.addEventListener('keydown',kd);document.addEventListener('keyup',ku);
  el.querySelectorAll('[data-cd]').forEach(b=>{const v=b.dataset.cd.split(',').map(Number);
    b.addEventListener('pointerdown',e=>{e.preventDefault();b.classList.add('pressed');hold(v)});
    ['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>{b.classList.remove('pressed');stop()}))});

  /* ---------- Overlay ---------- */
  const show=(html,mid)=>{busy=true;stop();ov.className='cy-ov show'+(mid?' mid':'');ov.innerHTML=html;ov.scrollTop=0};
  const hide=()=>{ov.className='cy-ov';ov.innerHTML='';busy=false};
  function avatar(sp){const c=document.createElement('canvas');c.width=48;c.height=48;const g=c.getContext('2d');g.imageSmoothingEnabled=false;
    if(sp)sprite(g,sp,8,8,4);else{g.fillStyle='#222';g.fillRect(6,8,36,26);g.fillStyle='#7ED0FF';g.fillRect(10,12,28,18);g.fillStyle='#8B8F98';g.fillRect(4,36,40,6)}return c}

  let cur=null,ans=null;
  function openStation(s){if(solved[s]){say('✓ Diese Station habt ihr schon gelöst.');return}
    cur=s;const S=CONTENT[s];ans=S.items.map(it=>it.type==='multi'?[]:it.type==='tf'?it.rows.map(()=>null):it.type==='roles'?it.people.map(()=>null):null);
    show('<div class="cy-panel"></div>');panel()}
  function panel(result){const S=CONTENT[cur],P=ov.querySelector('.cy-panel');
    let h=`<div class="cy-who"><span class="av"></span><div><h2>${S.who}</h2><div class="t">${S.role}</div></div></div><p>${S.intro}</p>`;
    if(S.chat)h+=`<div class="cy-chat"><div class="head">💬 Klasse 7b – NEU</div>
      <div class="cy-sys">Leon hat Jana aus „Klasse 7b“ entfernt · Leon hat die Gruppe „Klasse 7b – NEU“ erstellt</div>
      <div class="cy-bub"><b>Leon:</b> Habt ihr Janas Jacke heute gesehen? 🤮 Voll peinlich.</div>
      <div class="cy-bub"><b>Mia:</b> 😂😂😂</div><div class="cy-sys">Gelesen von: Paul, Mia, Tim, + 17</div></div>`;
    S.items.forEach((it,qi)=>{const res=result?result[qi]:null;
      h+=`<div class="cy-q ${res===true?'right':res===false?'wrong':''}"><div class="qt">${qi+1}. ${esc(it.q)}</div>`;
      if(it.type==='mc'||it.type==='multi')it.opts.forEach((op,oi)=>{const sel=it.type==='mc'?ans[qi]===oi:ans[qi].includes(oi);
        h+=`<button class="cy-opt ${sel?'sel':''}" data-q="${qi}" data-o="${oi}">${it.type==='multi'?(sel?'☑ ':'☐ '):''}${esc(op)}</button>`});
      else if(it.type==='tf')it.rows.forEach((r,ri)=>{const v=ans[qi][ri],m=res===false?(v===r[1]?'good':'bad'):'';
        h+=`<div class="cy-row ${m}"><span>${esc(r[0])}</span><div class="cy-chips"><button class="cy-chip ${v===true?'sel':''}" data-q="${qi}" data-r="${ri}" data-v="1">richtig</button><button class="cy-chip ${v===false?'sel':''}" data-q="${qi}" data-r="${ri}" data-v="0">falsch</button></div></div>`});
      else if(it.type==='roles')it.people.forEach((p,pi)=>{const v=ans[qi][pi],m=res===false?(v===p[2]?'good':'bad'):'';
        h+=`<div class="cy-row ${m}"><span><b>${esc(p[0])}</b> ${esc(p[1])}</span><div class="cy-chips">${it.roles.map((r,ri)=>`<button class="cy-chip ${v===ri?'sel':''}" data-q="${qi}" data-p="${pi}" data-v="${ri}">${r}</button>`).join('')}</div></div>`});
      if(res===false)h+=`<div class="cy-hint">💡 ${esc(it.hint)}</div>`;h+='</div>'});
    if(result){const n=result.filter(x=>x).length;h+=`<div class="cy-fb bad">${n} von ${result.length} Aufgaben richtig. Schaut euch die Tipps an und versucht es noch einmal!</div>`}
    h+=`<div class="cy-btns"><button class="cy-btn teal" data-x="check">Überprüfen</button><button class="cy-btn light" data-x="close">Später lösen</button></div>`;
    const y=ov.scrollTop;P.innerHTML=h;ov.scrollTop=y;P.querySelector('.av').replaceWith(avatar(S.sprite));lockBtn()}
  function lockBtn(){const b=ov.querySelector('[data-x="check"],[data-x="code"]');if(!b||!o.locked)return;const l=o.locked();
    if(l>0){b.disabled=true;b.textContent='Kurz warten … '+Math.ceil(l/1000)+' s';setTimeout(lockBtn,250)}else{b.disabled=false;b.textContent=b.dataset.x==='code'?'Öffnen':'Überprüfen'}}
  ov.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const S=cur&&CONTENT[cur];
    if(b.classList.contains('cy-opt')){const qi=+b.dataset.q,oi=+b.dataset.o;if(S.items[qi].type==='mc')ans[qi]=oi;else{const a=ans[qi],i=a.indexOf(oi);i<0?a.push(oi):a.splice(i,1)}panel();return}
    if(b.classList.contains('cy-chip')){const qi=+b.dataset.q;if(b.dataset.r!=null)ans[qi][+b.dataset.r]=b.dataset.v==='1';else ans[qi][+b.dataset.p]=+b.dataset.v;panel();return}
    const x=b.dataset.x;
    if(x==='close')hide();
    else if(x==='check')check();
    else if(x==='go'){hide();o.onSolved&&o.onSolved()}
    else if(x==='code')tryCode();
    else if(x==='skip')endChat();
    else if(x==='reply')reply()});

  function check(){if(o.locked&&o.locked()>0)return;const S=CONTENT[cur];
    const res=S.items.map((it,qi)=>{const a=ans[qi];
      if(it.type==='mc')return a===it.a;
      if(it.type==='multi')return a.length===it.a.length&&it.a.every(v=>a.includes(v));
      if(it.type==='tf')return it.rows.every((r,ri)=>a[ri]===r[1]);
      return it.people.every((p,pi)=>a[pi]===p[2])});
    if(res.every(v=>v))win();else{o.onFail&&o.onFail();panel(res)}}
  function win(){const s=cur;solved[s]=true;letters.push(GIVE[s]);slots();if(DOOR[s])open[DOOR[s]]=true;
    const next={a:'Die Tür zur Pausenhalle ist jetzt offen!',b:'Die Tür zum Computerraum ist jetzt offen!',c:'Die Tür zum Büro der Vertrauenslehrkraft ist jetzt offen!',d:'Ihr habt alle Buchstaben! Jetzt fehlt nur noch die Ausgangstür.'}[s];
    ov.querySelector('.cy-panel').innerHTML=`<h2 class="cy-c">Station gelöst! 🎉</h2><p class="cy-c">Ihr erhaltet den Buchstaben:</p><div class="cy-big">${GIVE[s]}</div>
      <p class="cy-c"><b>${next}</b></p><div class="cy-btns" style="justify-content:center"><button class="cy-btn alt" data-x="go">Weiter ➜</button></div>`;ov.scrollTop=0}

  /* ---------- Ausgang ---------- */
  function openExit(){if(open.E)return;
    if(k!=='exit'||letters.length<4){say('🔒 Die Ausgangstür hat ein Code-Schloss. Euch fehlen noch Buchstaben!');return}
    cur=null;show(`<div class="cy-panel"><h2>🔐 Ausgangstür</h2>
      <p>Eure Buchstaben: <b style="font-family:Consolas,monospace;font-size:24px;letter-spacing:.2em;color:#F28C28">${letters.join(' ')}</b></p>
      <p>Bringt sie in die richtige Reihenfolge! Tipp: Das Wort sagt, was mit Cybermobbing passieren soll.</p>
      <input class="cy-code" maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false"><div class="cy-cfb"></div>
      <div class="cy-btns"><button class="cy-btn teal" data-x="code">Öffnen</button><button class="cy-btn light" data-x="close">Zurück</button></div></div>`);
    const inp=ov.querySelector('.cy-code');setTimeout(()=>inp.focus(),50);inp.addEventListener('keydown',e=>{if(e.key==='Enter')tryCode()});lockBtn()}
  function tryCode(){if(o.locked&&o.locked()>0)return;const inp=ov.querySelector('.cy-code');if(!inp)return;
    if(inp.value.trim().toUpperCase()===CODE){open.E=true;finished=true;
      ov.querySelector('.cy-panel').innerHTML=`<h2 class="cy-c">🎉 Ihr seid entkommen! 🎉</h2><div class="cy-big">STOP</div>
        <p class="cy-c" style="font-size:19px"><b>STOP Cybermobbing!</b><br>Hinsehen – Hilfe holen – zu Betroffenen halten.</p>
        <div class="cy-story"><b>Das nehmt ihr mit:</b><ul>
          <li>Cybermobbing ist <b>absichtlich</b> und <b>wiederholt</b> – und kann strafbar sein.</li>
          <li>Wer zuschaut, ist <b>nicht unbeteiligt</b>.</li>
          <li><b>Screenshots</b> sichern, Täter <b>blockieren</b> und <b>melden</b> – nicht zurückbeleidigen.</li>
          <li>Hilfe holen: Eltern, Lehrkräfte, <b>Nummer gegen Kummer 116 111</b>, <b>juuuport.de</b>, bei Drohungen die Polizei.</li></ul></div>
        <div class="cy-btns" style="justify-content:center"><button class="cy-btn alt" data-x="go">Fertig ✓</button></div>`;ov.scrollTop=0}
    else{o.onFail&&o.onFail();ov.querySelector('.cy-cfb').innerHTML='<div class="cy-fb bad">Falscher Code. Tipp: Was soll mit Cybermobbing passieren?</div>';lockBtn()}}

  /* ---------- Handy-Intro (nur Level 1, einmal) ---------- */
  function startChat(){show(`<div style="width:100%"><div class="cy-phone"><div class="cy-screen">
      <div class="cy-ptop"><div class="cy-pav">J</div><div><div class="cy-pname">Jana</div><div class="cy-pst">online</div></div></div>
      <div class="cy-pbody"></div><div class="cy-pbot"></div></div></div><button class="cy-skip" data-x="skip">Intro überspringen</button></div>`,true);
    let t=1200;const body=ov.querySelector('.cy-pbody'),st=ov.querySelector('.cy-pst');
    CHAT.forEach((m,i)=>{if(m.t==='in'){chatT.push(setTimeout(()=>{st.textContent='schreibt…';const ty=document.createElement('div');ty.className='cy-typing';ty.innerHTML='<i></i><i></i><i></i>';body.appendChild(ty);body.scrollTop=1e6},t));
        t+=1800+Math.min(3200,m.x.length*35)}
      chatT.push(setTimeout(()=>{const ty=body.querySelector('.cy-typing');if(ty)ty.remove();st.textContent='online';add(m);
        if(i===CHAT.length-1)ov.querySelector('.cy-pbot').innerHTML='<button class="cy-reply" data-x="reply">Oh nein 😟 Halt durch – ich helfe dir!</button>'},t));t+=1600})}
  function add(m){const body=ov.querySelector('.cy-pbody');if(!body)return;const d=document.createElement('div');d.className='cy-pm '+m.t;
    if(m.t==='note')d.textContent=m.x;
    else d.innerHTML=(m.shot?'<div class="cy-shot"><div class="h">📷 Screenshot · Klasse 7b – NEU</div><b>Leon:</b> Habt ihr Janas Jacke heute gesehen? 🤮 Voll peinlich.<br><b>Mia:</b> 😂😂😂</div>':'')+esc(m.x)+`<span class="tm">15:4${Math.min(9,2+body.children.length)}</span>`;
    body.appendChild(d);body.scrollTop=body.scrollHeight}
  function reply(){ov.querySelector('.cy-pbot').innerHTML='';add({t:'out',x:'Oh nein 😟 Halt durch – ich helfe dir!'});
    chatT.push(setTimeout(()=>add({t:'in',x:'Danke… ❤️'}),2500));
    chatT.push(setTimeout(()=>add({t:'note',x:'🔒 Hausmeister: Schulhaus wird abgeschlossen.'}),5000));
    chatT.push(setTimeout(endChat,8000))}
  function endChat(){chatT.forEach(clearTimeout);chatT=[];prog.intro=true;o.onChange&&o.onChange(Object.assign({},prog));
    ov.innerHTML=`<div class="cy-panel"><h2>🔒 Eingeschlossen in der Schule!</h2><div class="cy-story">
      <p style="margin-top:0">Ihr wollt Jana helfen – aber wie? Und dann merkt ihr: Es ist schon spät, alle sind weg. Ihr seid noch im Schulhaus und <b>alle Türen sind verschlossen!</b></p>
      <p>Zum Glück sind noch ein paar Leute im Haus, die euch weiterhelfen können.</p>
      <p style="margin-bottom:0">Löst in jedem Raum die Station. Für jede gelöste Station bekommt ihr einen <b>Buchstaben</b>. Zusammen ergeben sie den Code für die <b>Ausgangstür</b>.</p></div>
      <p style="color:#5B6474;font-size:15px">Alle Personen und Fälle sind erfunden.</p>
      <div class="cy-btns"><button class="cy-btn alt" data-x="close">Los geht's ➜</button></div></div>`;ov.className='cy-ov show mid'}

  if(k==='a'&&!prog.intro)startChat();
  else say('📍 '+ROOMS[room]+(k==='exit'?' – geht zur roten Ausgangstür!':''),3000);

  function destroy(){if(!alive)return;alive=false;stop();chatT.forEach(clearTimeout);document.removeEventListener('keydown',kd);document.removeEventListener('keyup',ku);ov.remove()}
  return {destroy:()=>{destroy();el.innerHTML=''}}}

function check(l){const k=l&&l.k;return ORDER.includes(k)||ORDER[k]?[]:['Bitte eine Station auswählen.']}
function preview(l){const s=kOf(l);return `<div style="opacity:.85;font-size:16px">${'🚪'.repeat(ORDER.indexOf(s)+1)} ${esc(STATION_NAMES[s])}</div>`}
window.Cyber={LEVELS,ORDER,kOf,STATION_NAMES,CONTENT,mount,check,preview};
})();
