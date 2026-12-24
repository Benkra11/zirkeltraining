/* Spielesammlung – gemeinsamer Unterbau: Firebase, Bibliothek, Runden-Code, Teams, Rangliste.
   Jede Spielart (game-*.js) meldet sich mit Z.register({...}) an. */
(()=>{
const Z=window.Z={GAMES:{},ORDER:[],GROUPS:{
  mathe:{label:'Mathe-Spiele',icon:'🧮',desc:'Kopfrechen-Sprint, Bingo, Statistik, Graphen, Escape-Room, Duell'}}};
const VERSION='Spiele 29';
const app=document.getElementById('app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const K='quiz.v1.';
const load=(k,d)=>{try{const v=localStorage.getItem(K+k);return v?JSON.parse(v):d}catch(e){return d}};
const save=(k,v)=>{try{v==null?localStorage.removeItem(K+k):localStorage.setItem(K+k,JSON.stringify(v))}catch(e){}};
const newCode=()=>{const a='ABCDEFGHJKLMNPRSTUVWXYZ';let s='';for(let i=0;i<6;i++)s+=a[Math.floor(Math.random()*a.length)];return s};
const newTid=()=>{const a='abcdefghijkmnpqrstuvwxyz23456789';let s='';for(let i=0;i<12;i++)s+=a[Math.floor(Math.random()*a.length)];return s};
const EMO=['🦅','🦈','⚡','🐯','🚀','🐺','🦊','🐼','🐙','🦁','🐝','🐬','🔥','🌵','🐉','🦖','🏀','⚽'];
const fmt=n=>Number(n||0).toLocaleString('de-DE');
const plural=(n,a,b)=>n===1?a:b;
const mmss=ms=>{ms=Math.max(0,Math.ceil(ms/1000));return Math.floor(ms/60)+':'+String(ms%60).padStart(2,'0')};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* Text vergleichen: klein, ohne Akzente/Satzzeichen, ß=ss */
const norm=s=>String(s??'').toLowerCase().replace(/ß/g,'ss').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'');
Object.assign(Z,{VERSION,app,esc,load,save,newCode,newTid,EMO,fmt,plural,mmss,shuffle,norm});

let tick=null,unsubs=[];
Z.stop=()=>{clearInterval(tick);tick=null;unsubs.forEach(u=>{try{u()}catch(e){}});unsubs=[]};
Z.setTick=(fn,ms)=>{clearInterval(tick);tick=setInterval(fn,ms||200)};
Z.clearTick=()=>{clearInterval(tick);tick=null};
Z.onStop=u=>unsubs.push(u);

/* ---------- Firebase ---------- */
const EXP_MS=3*24*3600*1000;
let F=null,fs=null,fbErr='';
const dbReady=(async()=>{
  const cfg=window.FIREBASE_CONFIG;
  if(!(cfg&&cfg.apiKey&&cfg.projectId)){fbErr='Firebase ist nicht eingerichtet (firebase-config.js).';return false}
  try{const V='13.4.0',B='https://www.gstatic.com/firebasejs/'+V+'/';
    const [{initializeApp},Fx]=await Promise.all([import(B+'firebase-app.js'),import(B+'firebase-firestore.js')]);
    F=Fx;fs=F.initializeFirestore(initializeApp(cfg,'quiz'),{experimentalForceLongPolling:true});
    if(cfg.emulator)F.connectFirestoreEmulator(fs,cfg.emulator[0],cfg.emulator[1]);
    Z.F=F;Z.fs=fs;return true}catch(e){fbErr='Keine Verbindung zu Firebase ('+(e&&e.message||e)+').';return false}})();
Z.dbReady=dbReady;Z.fbErr=()=>fbErr;
const rDoc=id=>F.doc(fs,'quiz',id);
const tDoc=(id,t)=>F.doc(fs,'quiz',id,'teams',t);
const tCol=id=>F.collection(fs,'quiz',id,'teams');
const expTs=()=>F.Timestamp.fromMillis(Date.now()+EXP_MS);
const errText=e=>{const c=e&&e.code||'';if(c.includes('permission'))return 'Firebase hat die Anfrage abgelehnt. Sind die neuen Regeln aus firestore.rules veröffentlicht?';if(c.includes('unavailable'))return 'Keine Verbindung. Ist das iPad im WLAN?';return (e&&e.message)||String(e)};
Object.assign(Z,{rDoc,tDoc,tCol,expTs,errText});
async function delRound(id){try{const q=await F.getDocs(tCol(id));await Promise.all(q.docs.map(d=>F.deleteDoc(d.ref)));await F.deleteDoc(rDoc(id))}catch(e){}}
const enc=s=>new TextEncoder().encode(s);
const hex=b=>Array.from(new Uint8Array(b)).map(x=>x.toString(16).padStart(2,'0')).join('');
Z.sha=async s=>hex(await crypto.subtle.digest('SHA-256',enc(s)));
async function pinKey(pin){const k=await crypto.subtle.importKey('raw',enc(pin),'PBKDF2',false,['deriveBits']);
  return hex(await crypto.subtle.deriveBits({name:'PBKDF2',salt:enc('zirkel-spiele-v1'),iterations:200000,hash:'SHA-256'},k,256))}

/* ---------- Rahmen ---------- */
let role=load('role',null);
Z.role=()=>role;
function page(html,{foot=true}={}){document.body.classList.toggle('isT',role==='teacher');document.body.classList.remove('endOn');fsSync();app.innerHTML=`<div class="wrap">${html}</div>`+(foot?`<footer>${VERSION} · <button class="ghost" data-act="role">Gerät umstellen</button> · <a href="../" style="color:#ffffff90">Zirkeltraining</a></footer>`:'');window.scrollTo(0,0)}
/* ---------- Vollbild (Lehrer-iPad) ---------- */
const de=document.documentElement;
const fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement;
const fsCan=()=>!!(de.requestFullscreen||de.webkitRequestFullscreen);
const isApp=()=>navigator.standalone||matchMedia('(display-mode: fullscreen),(display-mode: standalone)').matches;
const fsBtn=document.createElement('button');fsBtn.id='fsBtn';fsBtn.type='button';
const fsTip=document.createElement('div');fsTip.id='fsTip';fsTip.className='hidden';
fsTip.innerHTML=`<div class="h">Vollbild auf dem iPad</div><p>Dieser Browser erlaubt kein Vollbild per Knopf. So geht es trotzdem:</p><ol><li>In Safari oben auf <b>Teilen</b> (Quadrat mit Pfeil) tippen.</li><li><b>„Zum Home-Bildschirm“</b> wählen und <b>Hinzufügen</b>.</li><li>Die Spielesammlung ab jetzt über das neue Symbol öffnen – sie startet dann ohne Adressleiste.</li></ol><button class="s" type="button">Verstanden</button>`;
function fsSync(){const on=!!fsEl();fsBtn.textContent=on?'✕ Vollbild':'⛶ Vollbild';fsBtn.setAttribute('aria-label',on?'Vollbild beenden':'Vollbild');
  fsBtn.classList.toggle('hidden',isApp()&&!on)}
fsBtn.addEventListener('click',async()=>{
  if(fsEl()){try{await(document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch(e){}return}
  if(fsCan()){try{await(de.requestFullscreen?de.requestFullscreen({navigationUI:'hide'}):de.webkitRequestFullscreen());return}catch(e){}}
  fsTip.classList.remove('hidden')});
fsTip.addEventListener('click',e=>{if(e.target.tagName==='BUTTON'||e.target===fsTip)fsTip.classList.add('hidden')});
document.addEventListener('fullscreenchange',fsSync);document.addEventListener('webkitfullscreenchange',fsSync);
/* Dezenter Knopf „Spiel beenden“ links unten (laufende Runde, wenn die Spielart endBtn:true setzt; Spielarten mit eigenem Beenden-Knopf brauchen ihn nicht) */
const endBtn=document.createElement('button');endBtn.id='endBtn';endBtn.type='button';endBtn.textContent='Spiel beenden';let endArm=0;
endBtn.addEventListener('click',()=>{if(!G||G.ph==='end'||G.ph==='lobby')return;
  if(!endArm){endBtn.textContent='Wirklich beenden?';endBtn.classList.add('arm');endArm=setTimeout(endReset,4000);return}
  endReset();Z.finish()});
function endReset(){clearTimeout(endArm);endArm=0;endBtn.textContent='Spiel beenden';endBtn.classList.remove('arm')}
function endSync(){const on=role==='teacher'&&!!G&&T.where==='live'&&G.ph!=='lobby'&&G.ph!=='end'&&!!(Z.GAMES[G.type]||{}).endBtn;
  document.body.classList.toggle('endOn',on);if(!on)endReset()}
document.body.append(fsBtn,fsTip,endBtn);
Z.fsSync=fsSync;
const msg=(text,ok)=>text?`<div class="msg ${ok?'ok':'err'}">${esc(text)}</div>`:'';
function setMsg(sel,text,ok){const el=app.querySelector(sel);if(el)el.innerHTML=msg(text,ok)}
const acts={};
app.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b||b.disabled)return;const f=acts[b.dataset.act];if(f){e.preventDefault();f(b.dataset,b)}});
Object.assign(Z,{page,msg,setMsg,acts});
acts.role=()=>{Z.stop();role=null;save('role',null);startView()};
let wake=null;const keepAwake=async()=>{try{if(navigator.wakeLock&&!wake){wake=await navigator.wakeLock.request('screen');wake.onrelease=()=>wake=null}}catch(e){}};
Z.keepAwake=keepAwake;
let actx=null;Z.beep=(ms,f)=>{try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=f;o.connect(g);g.connect(actx.destination);g.gain.value=.15;o.start();o.stop(actx.currentTime+ms/1000)}catch(e){}};
Z.register=m=>{Z.GAMES[m.type]=m;Z.ORDER.push(m.type)};
Z.liveMsg=e=>{const m=app.querySelector('#live');if(m)m.innerHTML=msg(errText(e))};

function startView(){Z.stop();page(`
  <div class="center stack" style="margin:auto 0;padding:30px 0">
    <div style="font-size:64px">🎲</div>
    <h1>Spielesammlung</h1>
    <p class="mute">Quiz, Escape-Room, Stadt-Land-Fluss und mehr. Teams spielen auf ihren iPads, die Rangliste läuft live mit.</p>
    <div class="row" style="justify-content:center;margin-top:26px">
      <button class="big gold" data-act="beTeacher">👩‍🏫 Lehrer-iPad<br><small style="font-size:16px;font-weight:500">Spiele &amp; Rangliste</small></button>
      <button class="big violet" data-act="beStudent">🙋 Mitspielen<br><small style="font-size:16px;font-weight:500">mit Runden-Code</small></button>
    </div>
  </div>`)}
acts.beTeacher=()=>{role='teacher';save('role',role);T.home()};
acts.beStudent=()=>{role='student';save('role',role);S.join()};
document.addEventListener('visibilitychange',()=>{if(document.visibilityState!=='visible')return;keepAwake();if(role==='student')pollRound()});

/* ---------- Bibliothek (in Firebase, geschützt durch Lehrer-Kennwort) ---------- */
let lib=load('lib',null);// {key, items:[{id,type,name,d}]}
const saveLib=()=>save('lib',lib);
const gCol=()=>F.collection(fs,'lib',lib.key,'games');
const gDoc=id=>F.doc(fs,'lib',lib.key,'games',id);
Z.items=type=>lib?lib.items.filter(i=>i.type===type):[];
Z.item=id=>lib&&lib.items.find(i=>i.id===id);
const pending={};
Z.saveItem=(it,now)=>{saveLib();clearTimeout(pending[it.id]);
  const go=()=>{delete pending[it.id];dbReady.then(ok=>{if(ok)F.setDoc(gDoc(it.id),{type:it.type,name:String(it.name||'').slice(0,80),data:JSON.stringify(it.d),at:F.serverTimestamp()}).catch(e=>console.warn(e))})};
  if(now)go();else pending[it.id]=setTimeout(go,800)};
Z.addItem=(type,name,d)=>{const it={id:newTid(),type,name,d};lib.items.push(it);Z.saveItem(it,true);return it};
Z.delItem=id=>{lib.items=lib.items.filter(i=>i.id!==id);saveLib();dbReady.then(ok=>{if(ok)F.deleteDoc(gDoc(id)).catch(()=>{})})};
async function fetchLib(key){const q=await F.getDocs(F.collection(fs,'lib',key,'games'));
  return q.docs.map(d=>{const x=d.data();let dd={};try{dd=JSON.parse(x.data)}catch(e){}return {id:d.id,type:x.type,name:x.name,d:dd}})}
async function refreshLib(){if(!lib||!lib.key||!await dbReady)return;try{const items=await fetchLib(lib.key);
  // Lokale, noch nicht gespeicherte Änderungen behalten
  Object.keys(pending).forEach(id=>{const loc=lib.items.find(i=>i.id===id);const k=items.findIndex(i=>i.id===id);if(loc){if(k>=0)items[k]=loc;else items.push(loc)}});
  if(JSON.stringify(items)!==JSON.stringify(lib.items)){lib.items=items;saveLib();if(T.where==='home')T.home();else if(T.where&&T.where.startsWith('cat:'))T.cat(T.where.slice(4));else if(T.where&&T.where.startsWith('grp:'))T.group(T.where.slice(4))}}catch(e){}}
function seedItems(){const out=[];
  const old=load('cats',null);// Kataloge aus Version 1–3
  if(Array.isArray(old))old.forEach(c=>out.push({type:'quiz',name:c.name,d:{qs:c.qs}}));
  Z.ORDER.forEach(t=>(Z.GAMES[t].samples||[]).forEach(s=>{if(!out.some(o=>o.type===t&&o.name===s.name))out.push({type:t,name:s.name,d:JSON.parse(JSON.stringify(s.d))})}));
  return out}
/* Beispiele, die nach dem Anlegen einer Sammlung dazukamen, einmal ergänzen */
const LATE=[['quiz','Großer Fragenpool']];
Z.late=(t,name,fn)=>LATE.push([t,name,fn]);
function addLate(){if(!lib||!lib.key)return;const done=load('late.'+lib.key,[]);let ch=false;
  LATE.forEach(([t,name,fn])=>{if(done.includes(name))return;done.push(name);ch=true;
    if(fn){try{fn(lib.items)}catch(e){console.warn(e)}return}// Ergänzung bestehender Spiele
    if(lib.items.some(i=>i.type===t&&i.name===name))return;
    const s=(Z.GAMES[t].samples||[]).find(x=>x&&x.name===name);if(s)Z.addItem(t,name,JSON.parse(JSON.stringify(s.d)))});
  if(ch)save('late.'+lib.key,done)}

/* ---------- LEHRER ---------- */
const T=Z.T={where:''};
let G=load('game',null);const saveG=()=>save('game',G);
Z.G=()=>G;Z.saveG=saveG;
let teams={};Z.teams=()=>teams;
const tName=id=>teams[id]?`${esc(teams[id].e||'')} ${esc(teams[id].t)}`:'?';
Z.tName=tName;

T.login=(note)=>{Z.stop();T.where='login';page(`<div class="stack" style="margin:auto 0;padding:24px 0;max-width:560px;align-self:center;width:100%">
  <div class="center" style="font-size:56px">🔑</div><h2 class="center">Lehrer-Kennwort</h2>
  <p class="mute center">Ihre Spiele werden in Ihrem Firebase-Projekt gespeichert. Mit demselben Kennwort sehen und bearbeiten Sie sie auf jedem Gerät, auch am PC. Mindestens 6 Zeichen, gut merken!</p>
  <input id="pin" type="password" autocomplete="current-password" placeholder="Kennwort" style="font-size:24px;text-align:center">
  <button class="big gold" data-act="login" style="width:100%">Weiter ▶</button><div id="m">${msg(note)}</div></div>`);
  const i=app.querySelector('#pin');i.onkeydown=e=>{if(e.key==='Enter')acts.login()};setTimeout(()=>i.focus(),50)};
let pendingKey=null;
acts.login=async()=>{const pin=app.querySelector('#pin').value;if(pin.length<6){setMsg('#m','Bitte mindestens 6 Zeichen.');return}
  setMsg('#m','Prüfe Kennwort …',true);
  try{const key=await pinKey(pin);if(!await dbReady){setMsg('#m',fbErr);return}
    const items=await fetchLib(key);
    if(items.length){lib={key,items};saveLib();addLate();T.home();return}
    pendingKey=key;app.querySelector('#m').innerHTML=`<div class="msg ok">Zu diesem Kennwort gibt es noch keine Spiele.</div>
      <div class="row" style="margin-top:12px"><button class="go" data-act="newLib">Neue Sammlung anlegen</button><button data-act="relogin">Kennwort nochmal eingeben</button></div>`}
  catch(e){setMsg('#m',errText(e))}};
acts.relogin=()=>T.login();
acts.newLib=async(d,b)=>{if(!pendingKey)return;b.disabled=true;lib={key:pendingKey,items:[]};
  seedItems().forEach(s=>Z.addItem(s.type,s.name,s.d));save('late.'+lib.key,LATE.map(x=>x[1]));saveLib();T.home('Sammlung angelegt. Beispiele sind schon drin.')};
acts.logout=(d,b)=>{if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent='Wirklich abmelden?';return}lib=null;saveLib();T.login('Abgemeldet. Ihre Spiele bleiben in Firebase gespeichert.')};

T.home=(note)=>{Z.stop();if(!lib||!lib.key)return T.login();addLate();T.where='home';const run=G&&G.ph!=='end'&&G.id;
  const COLS=['var(--c1)','var(--c4)','var(--c2)','var(--c3)'];
  page(`<div class="top"><h2>Spielesammlung</h2><span class="pill">👩‍🏫 Lehrer-iPad</span></div>
  ${run?`<div class="card row" style="background:#ffcf3326;margin-bottom:18px"><div class="grow"><h3>Laufende Runde ${esc(G.id)}</h3><span class="mute">${esc(G.name)}</span></div><button class="gold" data-act="resume">Fortsetzen</button></div>`:''}
  <div class="hub">${hubTiles().map((x,k)=>{const n=x.types.reduce((a,t)=>a+Z.items(t).length,0);
    return `<button data-act="${x.solo?'mode':x.grp?'group':'cat'}" data-t="${x.grp||x.types[0]}" style="background:${COLS[k%4]};${k%4===3?'color:#2a1a00':''}"><span class="ic">${x.icon}</span>${esc(x.label)}<small>${esc(x.desc)}</small><span class="badge">${x.grp?x.types.length+' Spielarten · ':''}${n} ${plural(n,'Spiel','Spiele')}</span></button>`}).join('')}
    <button class="soon" disabled><span class="ic">✨</span>Weitere Spiele<small>bald verfügbar</small></button></div>
  <div id="m">${msg(note,true)}</div>
  <div class="row" style="margin-top:26px"><span class="grow"></span><button class="s" data-act="logout">Abmelden</button></div>`);
  refreshLib()};
acts.resume=()=>T.live();
/* Zusatz in der Überschrift über den Spielen: jede angemeldete Spielart läuft live mit Runden-Code, Einzelspiele (solo) nicht */
const LIVE_TAG=' <span class="livetag">(Live-Modus)</span>',SOLO_TAG=' <span class="livetag">(Einzel-Modus)</span>';
/* Kacheln der Startseite: einzelne Spielarten und Kategorien (z. B. Mathe-Spiele) */
function hubTiles(){const out=[],seen={};Z.ORDER.forEach(t=>{const g=Z.GAMES[t];
  if(g.group&&Z.GROUPS[g.group]){if(seen[g.group]){seen[g.group].types.push(t);return}const gr=Z.GROUPS[g.group];
    out.push(seen[g.group]={grp:g.group,types:[t],icon:gr.icon,label:gr.label,desc:gr.desc||groupDesc(g.group),solo:hasSolo(gr)});return}
  out.push({types:[t],icon:g.icon,label:g.label,desc:g.desc,solo:hasSolo(g)})});return out.filter(x=>!x.grp).concat(out.filter(x=>x.grp))}
/* Kategorie ohne eigenen Text: alle Spiele aufzählen, live und einzeln, jedes einmal */
const groupTypes=grp=>Z.ORDER.filter(t=>Z.GAMES[t].group===grp).sort((a,b)=>(Z.GAMES[a].ord||0)-(Z.GAMES[b].ord||0));
const groupDesc=grp=>[...new Set(groupTypes(grp).map(t=>Z.GAMES[t].label).concat((Z.GROUPS[grp].solo||[]).map(x=>x.name)))].join(', ');
acts.group=d=>T.group(d.t);
T.group=(grp,note)=>{Z.stop();if(!lib||!lib.key)return T.login();T.where='grp:'+grp;const gr=Z.GROUPS[grp];
  const types=groupTypes(grp),COLS=['var(--c2)','var(--c4)','var(--c1)','var(--c3)'];
  page(`<div class="top">${backBtn(gr,grp)}<span class="pill">${gr.icon} ${esc(gr.label)}</span></div>
  <h2 style="margin-bottom:14px">${esc(gr.label)}${LIVE_TAG}</h2>
  <div class="hub">${types.map((t,k)=>{const g=Z.GAMES[t],n=Z.items(t).length;
    return `<button data-act="cat" data-t="${t}" style="background:${COLS[k%4]};${k%4===3?'color:#2a1a00':''}"><span class="ic">${g.icon}</span>${esc(g.label)}<small>${esc(g.desc)}</small><span class="badge">${n} ${plural(n,'Spiel','Spiele')}</span></button>`}).join('')}</div>
  <div id="m">${msg(note,true)}</div>`);refreshLib()};
/* Farben für die Spielkacheln in den Untermenüs (reihum) */
const KCOLS=['#ff4d6d','#2ec4b6','#ffb703','#7b61ff','#3a86ff','#ff7b39','#06d6a0','#f15bb5'];
const kcol=k=>`--k:${KCOLS[k%KCOLS.length]}`;
/* Rubriken mit fertigen Einzelspielen (Liste solo an einer Spielart oder Kategorie): erst Live- oder Einzel-Modus wählen */
const modeOf=t=>Z.GROUPS[t]||Z.GAMES[t];
const hasSolo=x=>!!(x&&x.solo&&x.solo.length);
const backBtn=(x,t)=>hasSolo(x)?`<button class="s" data-act="mode" data-t="${t}">← ${esc(x.label)}</button>`:'<button class="s" data-act="home">← Spielesammlung</button>';
/* Symbol Live-Modus: Klasse vor der Leinwand (selbst gezeichnet) */
const LIVE_ICON='<svg viewBox="0 0 64 64" width="1.25em" height="1.25em" aria-hidden="true" style="display:block;margin:-.125em 0"><rect x="4" y="3" width="56" height="5" rx="2.5" fill="#2b2350"/><rect x="8" y="8" width="48" height="32" fill="#fff"/><path d="M26 15v18l15-9z" fill="#ff4d6d" stroke="#ff4d6d" stroke-width="3" stroke-linejoin="round"/><g transform="translate(14 47) scale(1.15)"><circle r="4.6" fill="#ffcf33"/><path d="M-8 14a8 8.5 0 0 1 16 0z" fill="#ffcf33"/></g><g transform="translate(32 47) scale(1.15)"><circle r="4.6" fill="#2ec4b6"/><path d="M-8 14a8 8.5 0 0 1 16 0z" fill="#2ec4b6"/></g><g transform="translate(50 47) scale(1.15)"><circle r="4.6" fill="#ff8fa3"/><path d="M-8 14a8 8.5 0 0 1 16 0z" fill="#ff8fa3"/></g></svg>';
acts.mode=d=>T.mode(d.t);
T.mode=t=>{Z.stop();if(!lib||!lib.key)return T.login();T.where='mode:'+t;const x=modeOf(t);
  page(`<div class="top"><button class="s" data-act="home">← Spielesammlung</button><span class="pill">${x.icon} ${esc(x.label)}</span></div>
  <h2 style="margin-bottom:14px">${esc(x.label)}</h2><p class="mute" style="margin:-6px 0 14px">Wie möchten Sie spielen?</p>
  <div class="hub"><button data-act="${Z.GROUPS[t]?'group':'cat'}" data-t="${t}" style="background:var(--c4)"><span class="ic">${LIVE_ICON}</span><span>Live-Modus</span><small>Mit Teams: Runden-Code, Spielverlauf auf dem Lehrer-Gerät und Rangliste</small></button>
    <button data-act="solo" data-t="${t}" style="background:var(--c2)"><span class="ic">👤</span><span>Einzel-Modus</span><small>QR-Code scannen, jeder spielt für sich, ohne Runden-Code und Teams</small></button></div>`)};
acts.solo=d=>T.solo(d.t);
T.solo=t=>{Z.stop();T.where='solo:'+t;const x=modeOf(t),COLS=['var(--c2)','var(--c4)','var(--c1)','var(--c3)'];
  page(`<div class="top"><button class="s" data-act="mode" data-t="${t}">← ${esc(x.label)}</button><span class="pill">${x.icon} ${esc(x.label)}</span></div>
  <h2 style="margin-bottom:14px">${esc(x.label)}${SOLO_TAG}</h2>
  <div class="hub">${x.solo.map((g,k)=>{const i=g.desc.indexOf(' · '),tag=i>0?g.desc.slice(0,i):'';// Thema vor dem Punkt wird zum Schildchen
    return `<button data-act="soloQr" data-t="${t}" data-k="${k}" style="background:${COLS[k%4]};${k%4===3?'color:#2a1a00':''}"><span class="ic">${g.icon||x.icon||'🎮'}</span>${esc(g.name)}<small>${esc(tag?g.desc.slice(i+3):g.desc)}</small>${tag?`<span class="badge">${esc(tag)}</span>`:''}</button>`}).join('')}</div>`)};
acts.cat=d=>T.cat(d.t);
acts.openSolo=d=>{location.href=d.href};
/* Einzelspiel: QR-Code für die Schüler-Tablets, darunter Öffnen auf diesem Gerät */
acts.soloQr=d=>T.soloQr(d.t,+d.k);
T.soloQr=(t,k)=>{Z.stop();T.where='soloQr:'+t;const x=modeOf(t),g=x.solo[k],u=new URL(g.href,location.origin+location.pathname).href;
  page(`<div class="top"><button class="s" data-act="solo" data-t="${t}">← Einzel-Modus</button><span class="pill">${x.icon} ${esc(x.label)}</span></div>
  <h2 style="margin-bottom:14px">${g.icon||x.icon||'🎮'} ${esc(g.name)}</h2>
  <div class="card row" style="gap:28px;align-items:center"><div class="qr big" id="qr"></div><div class="grow stack">
    <h3>Mit dem Tablet scannen und losspielen</h3><div class="mute">Jeder spielt für sich, ohne Runden-Code. Am PC diese Adresse öffnen:</div>
    <div style="font-size:20px;overflow-wrap:anywhere"><b>${esc(u.replace(/^https?:\/\//,''))}</b></div>
    <div><button class="s" data-act="copyLink" data-u="${esc(u)}" title="Link zum Spiel kopieren, z. B. für den Klassenchat">🔗 Link kopieren</button></div></div></div>
  <p class="mute" style="margin:18px 0">${esc(g.desc)}</p>
  <div class="row"><button class="big gold" data-act="openSolo" data-href="${esc(g.href)}">▶ Auf diesem Gerät öffnen</button></div>`);
  drawQr(u)};
acts.home=()=>T.home();
T.cat=(type,note)=>{Z.stop();T.where='cat:'+type;const g=Z.GAMES[type],its=Z.items(type);
  const gr=g.group&&Z.GROUPS[g.group];
  page(`<div class="top">${gr?`<button class="s" data-act="group" data-t="${g.group}">← ${esc(gr.label)}</button>`:backBtn(g,type)}<span class="pill">${g.icon} ${esc(g.label)}</span></div>
  <h2 style="margin-bottom:14px">${esc(g.label)}${LIVE_TAG}</h2>${g.intro?`<p class="mute" style="margin:-6px 0 14px">${esc(g.intro)}</p>`:''}
  ${g.catTop?g.catTop(its):''}
  <div class="stack">${its.map((it,k)=>`<div class="card row gcard" style="${kcol(k)}"><span class="gic">${g.itemIcon?g.itemIcon(it.d):esc(g.icon)}</span><div class="grow"><h3>${esc(it.name||'Ohne Namen')}</h3><span class="mute">${esc(g.summary(it.d))}</span></div>
    <button class="s" data-act="edit" data-id="${it.id}">✏️ Bearbeiten</button><button class="go" data-act="startGame" data-id="${it.id}">▶ ${esc(g.startLabel||'Starten')}</button></div>`).join('')||'<p class="mute">Noch keine Spiele in dieser Rubrik.</p>'}</div>
  <div id="m">${msg(note)}</div>
  <div class="row" style="margin-top:20px"><button class="violet" data-act="newItem" data-t="${type}">+ Neu</button>${g.extraCatButtons?g.extraCatButtons():''}</div>`);g.catInit&&g.catInit()};
acts.newItem=d=>{const g=Z.GAMES[d.t];const it=Z.addItem(d.t,g.newName||'Neues Spiel',g.blank());T.edit(it.id)};
acts.edit=d=>T.edit(d.id);
T.edit=id=>{Z.stop();const it=Z.item(id);if(!it)return T.home();T.where='edit';Z.GAMES[it.type].editor(it)};
/* Gemeinsame Kopf- und Fußzeile für Editoren */
Z.editHead=it=>`<div class="top"><button class="s" data-act="cat" data-t="${it.type}">← ${esc(Z.GAMES[it.type].label)}</button><span class="pill">${Z.GAMES[it.type].itemIcon?Z.GAMES[it.type].itemIcon(it.d):Z.GAMES[it.type].icon} wird automatisch gespeichert</span></div>
  <label for="iname">Name</label><input id="iname" data-item="${it.id}" data-f="iname" value="${esc(it.name)}" maxlength="60">`;
Z.editFoot=it=>`<div id="editMsg"></div><div class="row" style="margin-top:18px"><span class="grow"></span><button class="go big" data-act="startGame" data-id="${it.id}">▶ ${esc(Z.GAMES[it.type].startLabel||'Starten')}</button></div>
  <div class="row" style="margin-top:28px"><button class="s red" data-act="delItem" data-id="${it.id}">Spiel löschen</button><button class="s" data-act="dupItem" data-id="${it.id}">Kopie anlegen</button></div>`;
app.addEventListener('input',e=>{if(e.target.dataset.f==='iname'){const it=Z.item(e.target.dataset.item);if(it){it.name=e.target.value;Z.saveItem(it)}}});
acts.delItem=(d,b)=>{if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent='Wirklich löschen?';return}const it=Z.item(d.id);Z.delItem(d.id);T.cat(it.type,'')};
acts.dupItem=d=>{const it=Z.item(d.id);const n=Z.addItem(it.type,it.name+' (Kopie)',JSON.parse(JSON.stringify(it.d)));T.edit(n.id)};
Z.editMsg=t=>{const b=app.querySelector('#editMsg')||app.querySelector('#m');if(b){b.innerHTML=msg(t);b.scrollIntoView({block:'center'})}};

/* ---------- Runde ---------- */
acts.startGame=d=>{const it=Z.item(d.id);if(!it)return;const g=Z.GAMES[it.type];
  if(g.setup&&g.setup(it))return;Z.beginGame(it,it.d)};
/* data: Spieldaten (bei Rubrikenwahl nur die gewählten Fragen) */
Z.beginGame=async(it,data)=>{const g=Z.GAMES[it.type];
  if(!await dbReady){Z.editMsg(fbErr);return}
  const id=newCode();const r=await g.prepare(data,id);
  if(r.errs&&r.errs.length){Z.editMsg(r.errs.slice(0,3).join(' '));return}
  const old=G&&G.id;
  const ng={id,type:it.type,itemId:it.id,name:it.name,d:r.d,n:-1,ph:'lobby',tot:{},last:{},prev:{},stMs:0,t0:0,view:''};
  const keep=G;G=ng;
  try{await F.setDoc(rDoc(id),roundData())}catch(e){G=keep;Z.editMsg(errText(e));return}
  if(old)delRound(old);
  saveG();T.live()};
/* Rundendokument, das alle Team-iPads lesen */
function roundData(newQ){const g=Z.GAMES[G.type];
  const st=newQ?F.serverTimestamp():(G.stSec!=null?new F.Timestamp(G.stSec,G.stNs):F.Timestamp.now());
  const base={g:G.type,ph:G.ph,n:G.n,tot:g.count(G),qt:'',qa:[],s:20,st,r:-1,sc:scMap(),x:{},at:F.serverTimestamp(),exp:expTs()};
  return Object.assign(base,g.round?g.round(G):{})}
/* newQ: neue Frage/Runde startet jetzt (Serverzeit) */
Z.push=async newQ=>{if(newQ){G.stSec=null;G.stMs=0}
  await F.setDoc(rDoc(G.id),roundData(newQ));
  if(newQ){const s=await F.getDoc(rDoc(G.id));const st=s.data().st;G.stSec=st.seconds;G.stNs=st.nanoseconds;G.stMs=st.toMillis();saveG()}};
Z.pushSafe=newQ=>Z.push(newQ).catch(Z.liveMsg);
function standings(){const g=Z.GAMES[G.type];const ids=Object.keys(teams);
  const arr=ids.map(id=>g.score?Object.assign({id},g.score(G,id)):{id,p:G.tot[id]||0,label:fmt(G.tot[id]||0)}).sort((a,b)=>b.p-a.p);
  const r={};arr.forEach((x,i)=>{r[x.id]=i&&arr[i-1].p===x.p?r[arr[i-1].id]:i+1});return {arr,r}}
Z.standings=standings;
function scMap(){const o={};if(!G)return o;const {arr}=standings();arr.slice(0,40).forEach(x=>o[x.id]=[x.p,G.last[x.id]||0]);return o}
Z.rememberRanks=()=>{G.prev=standings().r};

T.live=async()=>{Z.stop();keepAwake();T.where='live';
  if(!await dbReady){T.home(fbErr);return}
  teams={};
  unsubs.push(F.onSnapshot(tCol(G.id),qs=>{teams={};qs.docs.forEach(d=>teams[d.id]=d.data());
      const g=Z.GAMES[G.type];if(g.onTeams&&g.onTeams(G,teams))return;T.draw()},Z.liveMsg));
  T.draw()};
T.draw=()=>{if(role!=='teacher'||!G||T.where!=='live')return;
  if(G.ph==='lobby')T.lobby();else if(G.ph==='end')T.rank(true);else if(G.view==='rank')T.rank(false);
  else Z.GAMES[G.type].tDraw(G);endSync()};
/* QR-Code in das Feld #qr der aktuellen Seite zeichnen */
function drawQr(u){const el=app.querySelector('#qr');try{const q=qrcode(0,'M');q.addData(u);q.make();el.innerHTML=q.createSvgTag({cellSize:6,margin:2,scalable:true})}catch(e){el.textContent='QR nicht verfügbar'}}
const joinUrl=()=>location.origin+location.pathname+'#join='+G.id;
/* Link samt Runden-Code in die Zwischenablage, z. B. für Teams oder mebis */
acts.copyLink=async(d,b)=>{const u=d.u||joinUrl(),ok=t=>{b.textContent=t;clearTimeout(b._t);b._t=setTimeout(()=>b.textContent='🔗 Link kopieren',2500)};
  try{await navigator.clipboard.writeText(u);ok('✔ Kopiert')}catch(e){const a=document.createElement('textarea');a.value=u;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();let r=false;try{r=document.execCommand('copy')}catch(x){}a.remove();ok(r?'✔ Kopiert':'Kopieren nicht möglich')}};
T.lobby=()=>{const ids=Object.keys(teams),g=Z.GAMES[G.type];
  if(!app.querySelector('#lobby')){page(`<div id="lobby"><div class="top"><h2>${g.itemIcon?g.itemIcon(G.d):g.icon} ${esc(G.name)}</h2><span class="pill">${esc(g.label)}</span></div>
    <div class="card row" style="gap:28px;align-items:center"><div class="qr" id="qr"></div><div class="grow stack">
      <div class="mute">Am iPad den QR-Code scannen, am PC diese Adresse öffnen:</div><div class="row" style="gap:12px"><div style="font-size:20px;overflow-wrap:anywhere"><b>${esc(location.host+location.pathname)}</b></div><button class="s" data-act="copyLink" title="Link mit Runden-Code kopieren, z. B. für den Klassenchat">🔗 Link kopieren</button></div>
      <div class="mute">Runden-Code</div><div class="code">${esc(G.id)}</div></div></div>
    <div class="top" style="margin-top:18px"><h3 id="cnt"></h3></div><div class="chips" id="chips"></div><div id="live"></div>
    <div class="row" style="margin-top:24px"><button class="big gold" data-act="next" id="go">Los geht's ▶</button><span class="grow"></span><button class="s" data-act="abort">Runde beenden</button></div></div>`);
    drawQr(joinUrl())}
  app.querySelector('#cnt').textContent=ids.length?`${ids.length} ${plural(ids.length,'Team ist','Teams sind')} dabei`:'Warte auf Teams …';
  app.querySelector('#chips').innerHTML=ids.map(id=>`<span class="chip pop">${tName(id)}</span>`).join('');
  app.querySelector('#go').disabled=!ids.length};
acts.abort=async(d,b)=>{if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent='Wirklich beenden?';return}const id=G.id,type=G.type;Z.stop();G=null;saveG();await delRound(id);T.cat(type,'')};
acts.next=async(d,b)=>{if(b)b.disabled=true;Z.GAMES[G.type].next(G)};
Z.finish=async()=>{G.ph='end';G.view='';saveG();T.draw();try{await Z.push(false)}catch(e){Z.liveMsg(e)}};
Z.showRank=()=>{G.view='rank';saveG();T.draw()};
acts.showRank=()=>Z.showRank();
T.rank=fin=>{Z.clearTick();const {arr,r}=standings();const prev=G.prev||{},g=Z.GAMES[G.type];
  const mv=id=>{if(fin||!prev[id])return '';const d=prev[id]-r[id];return d>0?` <span class="up">▲${d}</span>`:d<0?` <span class="down">▼${-d}</span>`:''};
  const gain=id=>!fin&&G.last[id]?` <span class="up">+${fmt(G.last[id])}</span>`:'';
  const p=[arr[1],arr[0],arr[2]];const H=[220,290,160],C=['var(--c2)','var(--gold)','var(--c1)'];
  const last=g.isLast(G);
  page(`<div class="top"><h2>${fin?'Endergebnis 🎉':'Rangliste'}</h2><span class="pill">${esc(fin?G.name:g.progressText(G))}</span></div>
    ${arr.length?`<div class="pod">${p.map((x,k)=>x?`<div>${k===1?'<div class="crown">👑</div>':''}<div class="nm">${tName(x.id)}</div><div class="pt">${x.label}${gain(x.id)}${mv(x.id)}</div>
      <div class="blk" style="height:${H[k]}px;background:${C[k]};${k===1?'color:#2a1a00':''}">${r[x.id]}</div></div>`:'<div></div>').join('')}</div>
    <div class="rest">${arr.slice(3).map(x=>`<div>${r[x.id]} · ${tName(x.id)} ${x.label}${gain(x.id)}${mv(x.id)}</div>`).join('')}</div>`:'<p class="mute center">Keine Teams.</p>'}
    <div id="live"></div>
    <div class="row" style="margin-top:26px;justify-content:flex-end">${fin?`<button data-act="cat" data-t="${G.type}">Zurück zu ${esc(g.label)}</button><button class="gold" data-act="again">Nochmal spielen</button>`
      :`${g.backLabel?`<button class="s" data-act="backView">${g.backLabel}</button>`:''}<span class="grow"></span><button class="big gold" data-act="next">${last?'Endergebnis zeigen 🏁':g.nextLabel}</button>`}</div>`,{foot:fin});
  if(fin)Z.beep(400,880)};
acts.backView=()=>{G.view='';saveG();T.draw()};
acts.again=()=>{if(Z.item(G.itemId))acts.startGame({id:G.itemId});else T.home()};

/* ---------- SCHÜLER ---------- */
let St=load('st',null);const saveSt=()=>save('st',St);
Z.St=()=>St;Z.saveSt=saveSt;
const S=Z.S={};
S.join=(code,note)=>{Z.stop();page(`<div class="center stack" style="margin:auto 0;padding:24px 0;max-width:520px;align-self:center;width:100%">
  <div style="font-size:56px">🙋</div><h1>Mitspielen</h1>
  <p class="mute">Runden-Code vom Lehrer-iPad eingeben</p>
  <input id="code" maxlength="6" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${esc(code||'')}" placeholder="ABCDEF" style="text-align:center;font-size:40px;letter-spacing:8px;font-weight:700;text-transform:uppercase">
  <button class="big gold" data-act="joinGo" style="width:100%">Weiter ▶</button><div id="m">${msg(note)}</div></div>`);
  const i=app.querySelector('#code');i.onkeydown=e=>{if(e.key==='Enter')acts.joinGo()};if(code)acts.joinGo();else setTimeout(()=>i.focus(),50)};
acts.joinGo=async()=>{const code=app.querySelector('#code').value.trim().toUpperCase().replace(/\s/g,'');
  if(!/^[A-Z]{6}$/.test(code)){setMsg('#m','Der Code hat sechs Buchstaben.');return}
  setMsg('#m','Suche Runde …',true);if(!await dbReady){setMsg('#m',fbErr);return}
  try{const s=await F.getDoc(rDoc(code));if(!s.exists()){setMsg('#m','Diese Runde gibt es nicht. Code am Lehrer-iPad prüfen.');return}
    if(St&&St.id===code&&St.tid){S.play();return}
    S.team(code)}catch(e){setMsg('#m',errText(e))}};
let emo='';
S.team=code=>{emo=EMO[Math.floor(Math.random()*EMO.length)];page(`<div class="stack" style="margin:auto 0;padding:24px 0;max-width:620px;align-self:center;width:100%">
  <div class="center"><span class="pill">Runde ${esc(code)}</span></div><h2 class="center">Wie heißt euer Team?</h2>
  <input id="tn" maxlength="24" autocomplete="off" placeholder="z. B. Die Blitze" style="font-size:26px;text-align:center">
  <p class="mute center" style="font-size:15px">Bitte keine echten Namen verwenden.</p>
  <label class="center">Teamzeichen</label><div class="emos">${EMO.map(e=>`<button data-act="emo" data-e="${e}" class="${e===emo?'on':''}">${e}</button>`).join('')}</div>
  <button class="big gold" data-act="teamGo" data-c="${esc(code)}" style="width:100%">Mitspielen ▶</button><div id="m"></div>
  <button class="ghost" data-act="rejoin">Anderer Code</button></div>`);
  const i=app.querySelector('#tn');i.onkeydown=e=>{if(e.key==='Enter')app.querySelector('[data-act=teamGo]').click()};setTimeout(()=>i.focus(),50)};
acts.emo=(d,b)=>{emo=d.e;app.querySelectorAll('.emos button').forEach(x=>x.classList.toggle('on',x===b))};
acts.rejoin=()=>{Z.stop();St=null;saveSt();S.join()};
acts.teamGo=async(d,b)=>{const t=app.querySelector('#tn').value.trim().replace(/\s+/g,' ');if(!t){app.querySelector('#tn').focus();return}
  b.disabled=true;const st={id:d.c,tid:newTid(),t,e:emo,ans:{},seen:{}};
  try{await F.setDoc(tDoc(st.id,st.tid),{t,e:emo,n:-1,a:-1,at:F.serverTimestamp(),exp:expTs()});St=st;saveSt();S.play()}
  catch(e){b.disabled=false;setMsg('#m',errText(e))}};
/* Team-Dokument schreiben (vollständig, Name und Zeichen bleiben) */
Z.teamWrite=extra=>F.setDoc(tDoc(St.id,St.tid),Object.assign({t:St.t,e:St.e,n:-1,a:-1},extra,{at:F.serverTimestamp(),exp:expTs()}));
let R=null;Z.R=()=>R;
const sig=d=>d?[d.g,d.ph,d.n,d.r,d.s,JSON.stringify(d.sc||{}),JSON.stringify(d.x&&d.x.p||{})].join('|'):'x';
function gotRound(d){if(sig(d)===sig(R))return;R=d;S.draw()}
let pollBusy=false;
/* Rückfallebene: falls die Live-Verbindung im Schul-WLAN hängt, alle 2 s direkt nachfragen */
async function pollRound(){if(pollBusy||!St||role!=='student'||!F||document.visibilityState!=='visible')return;
  const g=R&&Z.GAMES[R.g||'quiz'];if(R&&R.ph==='q'&&g&&g.busy&&g.busy(R,St))return;
  pollBusy=true;try{const s=await F.getDocFromServer(rDoc(St.id));gotRound(s.exists()?s.data():null)}catch(e){}pollBusy=false}
S.play=async()=>{Z.stop();if(!await dbReady){S.join('',fbErr);return}R=undefined;S.draw();keepAwake();
  unsubs.push(F.onSnapshot(rDoc(St.id),s=>gotRound(s.exists()?s.data():null),Z.liveMsg));
  const iv=setInterval(pollRound,2000);unsubs.push(()=>clearInterval(iv))};
Z.myTop=()=>`<div class="top"><span class="pill">${esc(St.e)} ${esc(St.t)}</span>${R&&R.n>=0&&R.ph!=='end'&&R.tot>1?`<span class="pill">${R.n+1} / ${R.tot}</span>`:''}</div>`;
Z.myRank=()=>{const sc=R.sc||{};const ids=Object.keys(sc);const me=sc[St.tid]?sc[St.tid][0]:0;return {rank:1+ids.filter(id=>sc[id][0]>me).length,of:ids.length,pts:me,last:sc[St.tid]?sc[St.tid][1]:0}};
S.draw=()=>{if(role!=='student'||!St)return;Z.clearTick();const myTop=Z.myTop;
  if(R===undefined){page(`${myTop()}<div class="center mute" style="margin:auto">Verbinde …</div><div id="live"></div>`);return}
  if(R===null){page(`${myTop()}<div class="center stack" style="margin:auto"><h2>Diese Runde ist beendet.</h2><button class="gold" data-act="rejoin">Neuen Code eingeben</button></div>`);return}
  const g=Z.GAMES[R.g||'quiz'];
  if(R.ph==='lobby'){page(`${myTop()}<div class="center stack" style="margin:auto"><div class="big-emo pop">${esc(St.e)}</div><h1>Ihr seid dabei!</h1><p class="mute">${g?esc(g.label)+': ':''}Gleich geht's los. Schaut nach vorne.</p></div><div id="live"></div>`);return}
  if(R.ph==='end'){const m=Z.myRank();
    page(`${myTop()}<div class="center stack" style="margin:auto"><div style="font-size:84px" class="pop">${m.rank===1?'🏆':m.rank<=3?'🥇🥈🥉'.slice((m.rank-1)*2,(m.rank)*2):'💪'}</div>
      <h1>Platz ${m.rank} von ${m.of}</h1>${g&&g.endLine?g.endLine(R,St,m):`<h2 class="mute">${fmt(m.pts)} Punkte</h2>`}<p class="mute">Danke fürs Mitspielen!</p></div>`);return}
  if(!g){page(`${myTop()}<div class="center" style="margin:auto"><h2>Bitte die Seite neu laden.</h2></div>`);return}
  g.sDraw(R,St)};

/* ---------- Start ---------- */
function route(){const m=location.hash.match(/join=([A-Za-z]{6})/);
  if(m){history.replaceState(null,'',location.pathname+location.search);role='student';save('role',role);const code=m[1].toUpperCase();
    if(St&&St.id===code&&St.tid)S.play();else S.join(code);return}
  if(role==='teacher')T.home();else if(role==='student'){if(St&&St.tid)S.play();else S.join()}else startView()}
Z.boot=()=>{window.addEventListener('hashchange',route);route()};
})();
