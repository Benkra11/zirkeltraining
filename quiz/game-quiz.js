/* Spielart Quiz mit fünf Fragearten:
   mc  = Multiple Choice (optional mit Bild, z. B. Flagge)
   pic = Bilderrätsel (Bild verpixelt oder hineingezoomt, dann 4 Antworten)
   vow = Konsonanten-Chaos (nur Konsonanten sichtbar, Begriff eintippen)
   est = Schätzfrage (Zahl eintippen, nächster Wert gewinnt)
   map = Ortung (Pin auf der Weltkarte, kürzeste Entfernung gewinnt)
   who = Wer bin ich? (Hinweise werden nach und nach aufgedeckt, je früher richtig, desto mehr Punkte)
   ord = Zeitstrahl (Ereignisse in die richtige Reihenfolge bringen) */
(()=>{
const {esc,fmt,plural,acts,app,norm}=Z;
const COL=[['c1','▲'],['c2','●'],['c3','■'],['c4','◆']];
const LET='ABCD';
const TIMES=[10,15,20,30,45,60,90,120];
const MAXQ=400;
const GRACE=3000;// so lange wartet das Lehrer-iPad nach Ablauf auf verspätete iPads
const SLACK=4000;// so viel Übertragungsverzögerung wird bei der Wertung herausgerechnet
const CAT_IC={'Allgemeinwissen':'🧠','Gaming':'🎮','Social Media':'📱','Mathematik':'➗','Geografie':'🌍','Flaggen':'🏳️','Logos':'🏷️','Sport':'⚽'};
const TYPES={mc:['🔤','Multiple Choice'],pic:['🖼️','Bilderrätsel'],vow:['🔡','Konsonanten-Chaos'],est:['📏','Schätzfrage'],map:['📍','Ortung'],who:['🕵️','Wer bin ich?'],ord:['⏳','Zeitstrahl']};
const TXT_TYPE={'multiple choice':'mc',mc:'mc',bilderrätsel:'pic',bild:'pic','konsonanten-chaos':'vow',konsonanten:'vow',vokale:'vow','schätzfrage':'est','schätzen':'est',ortung:'map',karte:'map',ort:'map',
  'wer bin ich?':'who','wer bin ich':'who','wer-bin-ich':'who',zeitstrahl:'ord',reihenfolge:'ord'};
const DEF_S={mc:20,pic:30,vow:45,est:30,map:45,who:60,ord:45};
/* Wer bin ich?: Hinweis i erscheint nach i·(Zeit/Anzahl); Punkte nach der Zahl der sichtbaren Hinweise, 1000 bis 300 */
const whoStep=(q,ms)=>Math.min(q.hints.length-1,Math.floor(ms/(q.s*1000/q.hints.length)));
const whoPts=(q,ms)=>{const k=q.hints.length;return k>1?Math.round(1000-700*whoStep(q,ms)/(k-1)):1000};
/* Zeitstrahl: v = gewählte Reihenfolge (Positionen in der gemischten Liste), mix[i] = richtige Stelle von Eintrag i */
const ordHits=(mix,v)=>Array.isArray(v)?v.filter((mi,pos)=>mix[mi]===pos).length:0;
const FX={'':'kein Effekt',pix:'verpixelt',zoom:'hineingezoomt'};
const RANKPTS=[1000,700,500];const RESTPTS=300;
const isMC=t=>!t||t==='mc'||t==='pic';
const tOf=q=>q.t||'mc';
const VOW='aeiouäöüAEIOUÄÖÜ';
const pattern=s=>Array.from(String(s||'')).map(ch=>/[a-zA-ZäöüÄÖÜß]/.test(ch)?(VOW.includes(ch)?'_':(ch==='ß'?'ß':ch.toUpperCase())):ch).join('');
const patHtml=p=>`<div class="pat">${String(p).split(' ').map(w=>`<span class="word">${Array.from(w).map(ch=>ch==='_'?'<span class="ch gap"></span>':/[A-ZÄÖÜß]/.test(ch)?`<span class="ch">${esc(ch)}</span>`:`<span class="ch pun">${esc(ch)}</span>`).join('')}</span>`).join('')}</div>`;
/* Auflösung: gleiches Raster wie in der Frage, die Vokale erscheinen nacheinander gelb in ihren Lücken */
const fullHtml=s=>{let k=0;return `<div class="pat">${String(s).split(' ').map(w=>`<span class="word">${Array.from(w).map(ch=>!/[a-zA-ZäöüÄÖÜß]/.test(ch)?`<span class="ch pun">${esc(ch)}</span>`:VOW.includes(ch)?`<span class="ch gap fill" style="animation-delay:${(0.3+0.18*k++).toFixed(2)}s">${esc(ch.toUpperCase())}</span>`:`<span class="ch">${esc(ch==='ß'?'ß':ch.toUpperCase())}</span>`).join('')}</span>`).join('')}</div>`};
const num=v=>{const n=parseFloat(String(v).replace(/\s/g,'').replace(/\.(?=\d{3}(\D|$))/g,'').replace(',','.'));return isFinite(n)?n:null};
const fmtNum=n=>Number(n).toLocaleString('de-DE',{maximumFractionDigits:3});
const blankQ=t=>{t=t||'mc';const b={t,cat:'',q:'',s:DEF_S[t]};
  if(isMC(t))Object.assign(b,{a:['','','',''],c:0,img:'',fx:t==='pic'?'pix':''});
  if(t==='vow')b.sol=[''];if(t==='est')Object.assign(b,{v:'',u:''});if(t==='map')Object.assign(b,{lat:'',lon:''});
  if(t==='who')Object.assign(b,{q:'Wer bin ich?',hints:[],sol:['']});if(t==='ord')Object.assign(b,{q:'Bringt die Ereignisse in die richtige Reihenfolge – das früheste zuerst.',it:[]});return b};
const SAMPLE={name:'Beispiel: Sport',d:{qs:[
  {t:'mc',cat:'Sport',q:'Wie viele Spieler stehen beim Volleyball pro Team auf dem Feld?',a:['4','6','7','11'],c:1,s:20},
  {t:'mc',cat:'Sport',q:'Wie lang ist ein Marathon?',a:['21,1 km','38,5 km','42,195 km','50 km'],c:2,s:20},
  {t:'mc',cat:'Sport',q:'Wie viele Punkte zählt ein Korb von außerhalb der Dreierlinie?',a:['1','2','3','4'],c:2,s:15},
  {t:'mc',cat:'Sport',q:'Welcher Muskel streckt das Kniegelenk?',a:['Bizeps','Quadrizeps','Wadenmuskel','Trapezmuskel'],c:1,s:20},
  {t:'mc',cat:'Sport',q:'Wie hoch ist ein Fußballtor?',a:['2,00 m','2,44 m','2,75 m','3,05 m'],c:1,s:20}]}};

/* ---------- Text-Format ---------- */
function toText(it){return '# '+it.name+'\n\n'+it.d.qs.map(q=>{const t=tOf(q),L=['? '+q.q];
  if(q.cat)L.push('Rubrik: '+q.cat);if(t!=='mc')L.push('Typ: '+TYPES[t][1]);
  if(isMC(t)){if(q.img)L.push('Bild: '+q.img);if(q.fx)L.push('Effekt: '+FX[q.fx]);q.a.forEach((a,i)=>{if(String(a).trim())L.push((i===q.c?'* ':'- ')+a)})}
  if(t==='vow')(q.sol||[]).filter(Boolean).forEach(s=>L.push('~ '+s));
  if(t==='est')L.push('= '+q.v+(q.u?' '+q.u:''));
  if(t==='map')L.push('@ '+q.lat+', '+q.lon);
  if(t==='who'){(q.hints||[]).forEach(h=>L.push('> '+h));(q.sol||[]).filter(Boolean).forEach(x=>L.push('~ '+x))}
  if(t==='ord')(q.it||[]).forEach(x=>L.push('| '+x.y+' | '+x.e));
  if(q.s!==DEF_S[t])L.push('Zeit: '+q.s);return L.join('\n')}).join('\n\n')+'\n'}
function parseText(txt){let name='',qs=[],cur=null;const errs=[];
  const nq=q=>{cur={t:'mc',cat:'',q,a:[],c:-1,s:0,img:'',fx:'',sol:[],v:'',u:'',lat:'',lon:'',hints:[],it:[]};qs.push(cur)};
  txt.split(/\r?\n/).forEach((raw,ln)=>{const l=raw.trim();if(!l)return;const z='Zeile '+(ln+1)+': ';
    if(l.startsWith('#')){name=l.replace(/^#+\s*/,'');return}
    if(/^\?/.test(l)||/^\d+[.)]\s/.test(l)){nq(l.replace(/^\?\s*|^\d+[.)]\s*/,''));return}
    if(!cur){errs.push(z+'Eine Frage beginnt mit „?“.');return}
    let m;
    if((m=l.match(/^(zeit|t)\s*:\s*(\d+)/i))){const v=+m[2];cur.s=TIMES.reduce((a,b)=>Math.abs(b-v)<Math.abs(a-v)?b:a);return}
    if((m=l.match(/^rubrik\s*:\s*(.*)$/i))){cur.cat=m[1].trim().slice(0,40);return}
    if((m=l.match(/^typ\s*:\s*(.*)$/i))){const t=TXT_TYPE[m[1].trim().toLowerCase()];if(!t)errs.push(z+'Unbekannter Typ.');else cur.t=t;return}
    if((m=l.match(/^bild\s*:\s*(.*)$/i))){cur.img=m[1].trim().slice(0,20);return}
    if((m=l.match(/^effekt\s*:\s*(.*)$/i))){const e=m[1].toLowerCase();cur.fx=e.includes('pix')?'pix':e.includes('zoom')?'zoom':'';if(cur.fx&&cur.t==='mc')cur.t='pic';return}
    if((m=l.match(/^~\s*(.*)$/))){if(cur.t!=='who')cur.t='vow';cur.sol.push(m[1].trim().slice(0,60));return}
    if((m=l.match(/^>\s*(.*)$/))){cur.t='who';cur.hints.push(m[1].trim().slice(0,160));return}
    if((m=l.match(/^\|\s*([^|]*?)\s*\|\s*(.*?)\s*\|?$/))){cur.t='ord';cur.it.push({y:m[1].slice(0,24),e:m[2].slice(0,80)});return}
    if((m=l.match(/^=\s*([-\d.,\s]+)(.*)$/))){cur.t='est';cur.v=num(m[1]);cur.u=m[2].trim().slice(0,20);return}
    if((m=l.match(/^@\s*(-?[\d.]+)\s*[,;]\s*(-?[\d.]+)/))){cur.t='map';cur.lat=+m[1];cur.lon=+m[2];return}
    const am=l.match(/^([*+\-–]|[A-Da-d][).:])\s*(.*)$/);
    if(am){const right=am[1]==='*'||am[1]==='+';const t=am[2].replace(/\s*\(richtig\)\s*$/i,'');const isR=right||/\(richtig\)\s*$/i.test(am[2]);
      if(cur.a.length>=4){errs.push(z+'Höchstens 4 Antworten pro Frage.');return}
      if(isR)cur.c=cur.a.length;cur.a.push(t.slice(0,90));return}
    cur.q+=(cur.q?' ':'')+l});
  qs=qs.map((q,i)=>{const t=q.t,o={t,cat:q.cat,q:q.q.slice(0,240),s:q.s||DEF_S[t]},F='Frage '+(i+1)+': ';
    if(isMC(t)){if(q.a.length<2)errs.push(F+'mindestens 2 Antworten.');if(q.c<0)errs.push(F+'richtige Antwort mit * markieren.');
      while(q.a.length<4)q.a.push('');Object.assign(o,{a:q.a,c:Math.max(0,q.c),img:q.img,fx:q.fx})}
    if(t==='vow'){if(!q.sol.length)errs.push(F+'Lösung mit ~ angeben.');o.sol=q.sol}
    if(t==='est'){if(q.v==null||q.v==='')errs.push(F+'Wert mit = angeben.');o.v=q.v;o.u=q.u}
    if(t==='map')Object.assign(o,{lat:q.lat,lon:q.lon});
    if(t==='who'){if(q.hints.length<2)errs.push(F+'mindestens 2 Hinweise mit > angeben.');if(!q.sol.length)errs.push(F+'Lösung mit ~ angeben.');o.hints=q.hints.slice(0,6);o.sol=q.sol}
    if(t==='ord'){if(q.it.length<3)errs.push(F+'mindestens 3 Ereignisse mit | Jahr | Ereignis angeben.');o.it=q.it.slice(0,6)}
    return o});
  if(!qs.length)errs.push('Keine Frage gefunden.');
  return {name,qs,errs}}

/* ---------- Editor ---------- */
let E=null,filt='';
function cats(d){return Array.from(new Set((d.qs||[]).map(q=>q.cat).filter(Boolean)))}
function editor(it){E=it;const cs=cats(it.d);if(filt&&!cs.includes(filt))filt='';
  Z.page(`${Z.editHead(it)}
  <datalist id="catList">${cs.map(c=>`<option value="${esc(c)}">`).join('')}</datalist>
  ${cs.length>1?`<div class="row" style="margin-top:14px"><label class="radio" style="font-size:16px">Rubrik anzeigen <select id="qFilt" style="min-height:44px;width:auto"><option value="">alle (${it.d.qs.length})</option>${cs.map(c=>`<option${c===filt?' selected':''}>${esc(c)}</option>`).join('')}</select></label></div>`:''}
  <div id="qs">${it.d.qs.map((q,k)=>!filt||q.cat===filt?qCard(q,k):'').join('')}</div>
  <div class="row" style="margin-top:16px"><button class="violet" data-act="qAdd">+ Frage</button><button data-act="qText" data-id="${it.id}">📋 Als Text</button></div>
  ${Z.editFoot(it)}`);
  const f=app.querySelector('#qFilt');if(f)f.onchange=()=>{filt=f.value;editor(E)}}
function qCard(q,k){const t=tOf(q),lab={mc:'Frage',pic:'Frage',vow:'Hinweis, z. B. Redewendung oder Sportart',est:'Frage',map:'Frage, z. B. Wo liegt der Eiffelturm?',who:'Frage, z. B. Welches Tier bin ich?',ord:'Aufgabe, z. B. Ordnet die Erfindungen – die älteste zuerst'}[t];
  let body='';
  if(isMC(t))body=`<div class="row" style="margin-top:10px"><input data-qf="img" value="${esc(q.img||'')}" maxlength="20" placeholder="${t==='pic'?'Bild: ein Emoji, z. B. 🦒':'Bild (optional): Emoji oder flag:de'}" class="grow" style="min-height:44px">
      <select data-qf="fx" style="min-height:44px;width:auto">${Object.entries(FX).map(([v,l])=>`<option value="${v}"${(q.fx||'')===v?' selected':''}>${l}</option>`).join('')}</select>
      <span class="thumb">${thumb(q.img)}</span></div>
    <div class="ans">${q.a.map((a,j)=>`<div class="a${j===q.c?' right':''}"><span class="m ${COL[j][0]}">${COL[j][1]}</span><input type="text" data-qf="a" data-j="${j}" value="${esc(a)}" maxlength="90" placeholder="Antwort ${LET[j]}${j>1?' (optional)':''}">
      <label class="radio"><input type="radio" name="c${k}" data-qf="c" data-j="${j}"${j===q.c?' checked':''}>richtig</label></div>`).join('')}</div>`;
  if(t==='vow')body=`<label style="margin-top:10px">Lösung (weitere erlaubte Schreibweisen in neue Zeilen)</label><textarea data-qf="sol" rows="2" maxlength="300">${esc((q.sol||[]).join('\n'))}</textarea>
    <div class="mute" style="margin-top:6px">So sehen es die Teams: <b class="patprev" style="letter-spacing:2px">${esc(pattern((q.sol||[''])[0]))}</b></div>`;
  if(t==='est')body=`<div class="row" style="margin-top:10px"><label class="radio" style="font-size:16px">Richtiger Wert <input data-qf="v" value="${esc(q.v)}" inputmode="decimal" style="width:160px;min-height:44px"></label>
    <label class="radio" style="font-size:16px">Einheit <input data-qf="u" value="${esc(q.u||'')}" maxlength="20" placeholder="z. B. m" style="width:140px;min-height:44px"></label></div>`;
  if(t==='map')body=`<div class="row" style="margin-top:10px"><label class="radio" style="font-size:16px">Breite <input data-qf="lat" value="${esc(q.lat)}" inputmode="decimal" style="width:130px;min-height:44px"></label>
    <label class="radio" style="font-size:16px">Länge <input data-qf="lon" value="${esc(q.lon)}" inputmode="decimal" style="width:130px;min-height:44px"></label><button class="s" data-act="qMapOpen">🗺️ Auf der Karte wählen</button></div><div class="qmap"></div>`;
  if(t==='who')body=`<label style="margin-top:10px">Hinweise, einer pro Zeile – vom schwersten zum leichtesten (2 bis 6)</label><textarea data-qf="hints" rows="4" maxlength="900" placeholder="Ich bin ein Säugetier.&#10;Ich lebe in Afrika oder Asien.&#10;Ich habe einen Rüssel.">${esc((q.hints||[]).join('\n'))}</textarea>
    <label style="margin-top:8px">Lösung (weitere erlaubte Schreibweisen in neue Zeilen)</label><textarea data-qf="sol" rows="2" maxlength="300">${esc((q.sol||[]).join('\n'))}</textarea>
    <div class="mute" style="margin-top:6px;font-size:15px">Die Hinweise erscheinen gleichmäßig verteilt über die Zeit. Antwort beim 1. Hinweis: 1000 Punkte, beim letzten: 300.</div>`;
  if(t==='ord')body=`<label style="margin-top:10px">Ereignisse in der richtigen Reihenfolge, eins pro Zeile: Jahr | Ereignis (3 bis 6)</label><textarea data-qf="items" rows="5" maxlength="900" placeholder="1450 | Buchdruck mit beweglichen Lettern&#10;1876 | Telefon&#10;1969 | Mondlandung">${esc((q.it||[]).map(x=>x.y+' | '+x.e).join('\n'))}</textarea>
    <div class="mute" style="margin-top:6px;font-size:15px">Die Teams sehen die Ereignisse gemischt, ohne Jahreszahlen. Alles richtig: 1000 bis 500 Punkte nach Tempo, sonst 100 je richtigem Platz.</div>`;
  return `<div class="qe" data-k="${k}"><div class="row"><b style="font-size:22px">${k+1}.</b>
  <select data-qf="t" style="min-height:40px;width:auto">${Object.entries(TYPES).map(([v,[i,l]])=>`<option value="${v}"${v===t?' selected':''}>${i} ${l}</option>`).join('')}</select>
  <input data-qf="cat" list="catList" value="${esc(q.cat||'')}" maxlength="40" placeholder="Rubrik" style="width:230px;min-height:40px">
  <span class="grow"></span>
  <label class="radio" style="font-size:15px">⏱ <select data-qf="s" style="min-height:40px;padding:4px 8px;width:auto">${TIMES.map(s=>`<option value="${s}"${s===q.s?' selected':''}>${s} s</option>`).join('')}</select></label>
  <button class="s" data-act="qMv" data-d="-1"${k?'':' disabled'} aria-label="Nach oben">↑</button><button class="s" data-act="qMv" data-d="1" aria-label="Nach unten">↓</button><button class="s" data-act="qDel" aria-label="Frage löschen">🗑</button></div>
  <label style="margin-top:10px">${lab}</label><textarea data-qf="q" rows="2" maxlength="240">${esc(q.q)}</textarea>${body}</div>`}
const thumb=img=>{img=String(img||'');if(!img)return '';if(img.startsWith('flag:'))return Z.FLAGS[img.slice(5)]||'?';return `<span style="font-size:34px">${esc(img)}</span>`};
function redrawCard(k){const old=app.querySelector(`.qe[data-k="${k}"]`);if(!old)return;old.outerHTML=qCard(E.d.qs[k],k)}
const onEdit=e=>{const el=e.target,f=el.dataset.qf;if(!f||!E||Z.T.where!=='edit')return;
  const card=el.closest('.qe');if(!card)return;const k=+card.dataset.k,q=E.d.qs[k];
  if(f==='t'){if(e.type!=='change')return;const nq=Object.assign(blankQ(el.value),{cat:q.cat,q:q.q});if(isMC(el.value)&&isMC(tOf(q)))Object.assign(nq,{a:q.a,c:q.c,img:q.img,fx:el.value==='pic'?(q.fx||'pix'):q.fx});E.d.qs[k]=nq;Z.saveItem(E);redrawCard(k);return}
  if(f==='q')q.q=el.value;else if(f==='cat')q.cat=el.value.trim();else if(f==='a')q.a[+el.dataset.j]=el.value;else if(f==='s')q.s=+el.value;
  else if(f==='img'){q.img=el.value.trim();card.querySelector('.thumb').innerHTML=thumb(q.img)}else if(f==='fx')q.fx=el.value;
  else if(f==='sol'){q.sol=el.value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);const p=card.querySelector('.patprev');if(p)p.textContent=pattern(q.sol[0]||'')}
  else if(f==='hints')q.hints=el.value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean).slice(0,6);
  else if(f==='items')q.it=el.value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean).slice(0,6).map(x=>{const m=x.match(/^([^|]*?)\s*\|\s*(.*)$/);return m?{y:m[1].trim().slice(0,24),e:m[2].trim().slice(0,80)}:{y:'',e:x.slice(0,80)}});
  else if(f==='v')q.v=num(el.value);else if(f==='u')q.u=el.value;
  else if(f==='lat'||f==='lon'){q[f]=num(el.value)}
  else if(f==='c'){q.c=+el.dataset.j;card.querySelectorAll('.a').forEach((a,j)=>a.classList.toggle('right',j===q.c))}
  Z.saveItem(E)};
app.addEventListener('input',onEdit);app.addEventListener('change',onEdit);
acts.qMapOpen=(d,b)=>{const card=b.closest('.qe'),k=+card.dataset.k,q=E.d.qs[k];const el=card.querySelector('.qmap');
  if(el.innerHTML){el.innerHTML='';return}
  Z.mapPicker(el,{height:'340px',pin:q.lat!==''&&q.lat!=null?[q.lat,q.lon]:null,onPick:(lat,lon)=>{q.lat=lat;q.lon=lon;card.querySelector('[data-qf=lat]').value=lat;card.querySelector('[data-qf=lon]').value=lon;Z.saveItem(E)}})};
acts.qAdd=()=>{if(E.d.qs.length>=MAXQ)return;const q=blankQ(),last=E.d.qs[E.d.qs.length-1];if(filt)q.cat=filt;else if(last&&last.cat)q.cat=last.cat;E.d.qs.push(q);Z.saveItem(E);editor(E);const l=app.querySelectorAll('.qe textarea');const t=l[l.length-1];if(t){t.scrollIntoView({block:'center'});t.focus()}};
acts.qMv=(d,b)=>{const k=+b.closest('.qe').dataset.k,n=k+(+d.d),qs=E.d.qs;if(n<0||n>=qs.length)return;[qs[k],qs[n]]=[qs[n],qs[k]];Z.saveItem(E);const y=scrollY;editor(E);scrollTo(0,y)};
acts.qDel=(d,b)=>{if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent='Löschen?';return}const k=+b.closest('.qe').dataset.k;E.d.qs.splice(k,1);Z.saveItem(E);const y=scrollY;editor(E);scrollTo(0,y)};
acts.qText=d=>{const it=d.id?Z.item(d.id):null;Z.T.where='text';Z.stop();
  Z.page(`<div class="top"><button class="s" data-act="${it?'edit':'cat'}" data-id="${it?it.id:''}" data-t="quiz">← Zurück</button><span class="pill">📋 Als Text</span></div>
  <details class="card" style="margin-bottom:12px"><summary style="cursor:pointer;font-weight:600">So sieht das Format aus</summary><div class="mute" style="margin-top:8px;line-height:1.6">
  <b>?</b> vor die Frage · <b>*</b> richtige Antwort · <b>-</b> falsche Antwort (2 bis 4) · <b>Rubrik: Mathematik</b> · <b>Zeit: 30</b><br>
  Bild: <b>Bild: 🦒</b> oder <b>Bild: flag:de</b>, dazu <b>Effekt: verpixelt</b> oder <b>Effekt: gezoomt</b><br>
  Konsonanten-Chaos: <b>~ Lösung</b> (weitere Schreibweisen in weitere ~-Zeilen)<br>
  Wer bin ich?: <b>&gt; Hinweis</b> (2 bis 6, vom schwersten zum leichtesten) und <b>~ Lösung</b><br>
  Zeitstrahl: <b>| 1969 | Mondlandung</b> (3 bis 6 Zeilen, in der richtigen Reihenfolge)<br>
  Schätzfrage: <b>= 330 m</b> (Wert und Einheit) · Ortung: <b>@ 48.858, 2.294</b> (Breite, Länge)<br>
  Eine Zeile mit <b>#</b> gibt dem Quiz einen Namen.</div></details>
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

/* ---------- Rubrikenwahl vor dem Start ----------
   Erscheint direkt oben auf der Quiz-Seite (Klick auf „Quiz“ in der Spielesammlung),
   darunter die Optionen (Fragensammlungen, Bearbeiten, Neu, Text einfügen).
   Aus dem Editor heraus („Rubriken wählen“) als eigene Seite. */
function catsHtml(it){const cs=cats(it.d);const last=Z.load('setup.'+it.id,null);
  const sel=new Set(last&&last.cats?last.cats.filter(c=>cs.includes(c)||c===''):cs.concat(['']));
  const cnt=c=>it.d.qs.filter(q=>(q.cat||'')===c).length;
  const icon=c=>{if(CAT_IC[c])return CAT_IC[c];const ts=new Set(it.d.qs.filter(q=>q.cat===c).map(tOf));return ts.size===1?TYPES[[...ts][0]][0]:'🔀'};
  const N=[5,10,15,20,30,40];
  return `<p class="mute">Rubriken antippen. Ausgewählte Rubriken werden gemischt.</p>
    <div class="hub small" id="cats">${cs.map(c=>`<button data-act="qCat" data-c="${esc(c)}" class="${sel.has(c)?'on':''}"><span class="ic">${icon(c)}</span>${esc(c)}<small>${cnt(c)} Fragen</small></button>`).join('')}
      ${it.d.qs.some(q=>!q.cat)?`<button data-act="qCat" data-c="" class="${sel.has('')?'on':''}"><span class="ic">❔</span>Ohne Rubrik<small>${cnt('')} Fragen</small></button>`:''}</div>
    <div class="row" style="margin-top:18px;gap:18px"><button class="s" data-act="qCatAll">Alle</button><button class="s" data-act="qCatNone">Keine</button><span class="grow"></span>
      <label class="radio" style="font-size:18px">Anzahl Fragen <select id="qN" style="min-height:48px;width:auto">${N.map(n=>`<option value="${n}"${n===((last&&last.n)||10)?' selected':''}>${n}</option>`).join('')}<option value="0"${last&&last.n===0?' selected':''}>alle</option></select></label>
      <label class="check"><input type="checkbox" id="qMix"${!last||last.mix?' checked':''}> mischen</label></div>
    <div id="qm"></div>
    <div class="row" style="margin-top:22px;justify-content:flex-end"><span class="mute grow" id="qSum"></span><button class="big gold" data-act="qGo" data-id="${it.id}">▶ Runde starten</button></div>`}
function catsInit(it){const sum=app.querySelector('#qSum');if(!sum)return;
  const upd=()=>{const on=[...app.querySelectorAll('#cats [data-act=qCat].on')].map(b=>b.dataset.c);const n=it.d.qs.filter(q=>on.includes(q.cat||'')).length,k=+app.querySelector('#qN').value;
    sum.textContent=`${Math.min(n,k||n)} von ${n} Fragen aus ${on.length} ${plural(on.length,'Rubrik','Rubriken')}`;
    Z.save('setup.'+it.id,{cats:on,n:k,mix:app.querySelector('#qMix').checked})};
  upd();app.querySelector('#qN').onchange=upd;app.querySelector('#qMix').onchange=upd;app._qUpd=upd}
/* Welche Fragensammlung oben ausgewählt ist: zuletzt gewählte, sonst die größte */
function selItem(its){const id=Z.load('quizSel',null);return its.find(i=>i.id===id)||its.slice().sort((a,b)=>(b.d.qs||[]).length-(a.d.qs||[]).length)[0]}
function catTop(its){const it=selItem(its);if(!it||!(it.d.qs||[]).length)return '';
  return `<div class="card" style="margin-bottom:26px">
    <div class="row" style="margin-bottom:6px"><h3 class="grow" style="margin:0">Runde zusammenstellen</h3>
      ${its.length>1?`<label class="radio" style="font-size:18px">Fragen aus <select id="qSel" style="min-height:48px;width:auto;max-width:320px">${its.map(i=>`<option value="${i.id}"${i.id===it.id?' selected':''}>${esc(i.name||'Ohne Namen')} (${(i.d.qs||[]).length})</option>`).join('')}</select></label>`:''}</div>
    ${catsHtml(it)}</div>
    <h3 style="margin:0 0 8px">Optionen · Fragensammlungen</h3>`}
function catInit(){const its=Z.items('quiz'),it=selItem(its);if(!it)return;catsInit(it);
  const s=app.querySelector('#qSel');if(s)s.onchange=()=>{Z.save('quizSel',s.value);Z.T.cat('quiz')}}
function setup(it){
  /* Aus der Liste auf der Quiz-Seite: diese Sammlung oben auswählen */
  if(Z.T.where==='cat:quiz'){Z.save('quizSel',it.id);Z.T.cat('quiz');return true}
  const cs=cats(it.d);if(cs.length<2&&it.d.qs.length<=25)return false;
  Z.stop();Z.T.where='setup';
  Z.page(`<div class="top"><button class="s" data-act="edit" data-id="${it.id}">← Bearbeiten</button><span class="pill">🏆 ${esc(it.name)}</span></div>
    <h2>Runde zusammenstellen</h2>${catsHtml(it)}`);
  catsInit(it);return true}
acts.qCat=(d,b)=>{b.classList.toggle('on');app._qUpd&&app._qUpd()};
acts.qCatAll=()=>{app.querySelectorAll('#cats [data-act=qCat]').forEach(b=>b.classList.add('on'));app._qUpd()};
acts.qCatNone=()=>{app.querySelectorAll('#cats [data-act=qCat]').forEach(b=>b.classList.remove('on'));app._qUpd()};
acts.qGo=d=>{const it=Z.item(d.id);const on=[...app.querySelectorAll('#cats [data-act=qCat].on')].map(b=>b.dataset.c);
  const n=+app.querySelector('#qN').value,mix=app.querySelector('#qMix').checked;Z.save('setup.'+it.id,{cats:on,n,mix});Z.save('quizSel',it.id);
  let qs=it.d.qs.filter(q=>on.includes(q.cat||''));if(!qs.length){Z.setMsg('#qm','Bitte mindestens eine Rubrik wählen.');return}
  if(mix)qs=Z.shuffle(qs);if(n)qs=qs.slice(0,n);Z.beginGame(it,{qs})};

/* ---------- Für das Spiel prüfen ---------- */
function prepare(d){const errs=[];const qs=(d.qs||[]).map((q,i)=>{const t=tOf(q),F='Frage '+(i+1)+(q.cat?' ('+q.cat+')':'')+': ',o={t,cat:q.cat||'',q:String(q.q||'').trim(),s:q.s||DEF_S[t]};
  if(!o.q&&t!=='vow')errs.push(F+'Der Fragetext fehlt.');
  if(isMC(t)){const a=[];let c=-1;(q.a||[]).forEach((x,j)=>{x=String(x).trim();if(!x)return;if(j===q.c)c=a.length;a.push(x)});
    if(a.length<2)errs.push(F+'mindestens 2 Antworten.');else if(c<0)errs.push(F+'Die richtige Antwort ist leer.');
    if(t==='pic'&&!q.img)errs.push(F+'Das Bild fehlt.');Object.assign(o,{a,c,img:String(q.img||''),fx:q.fx||''})}
  if(t==='vow'){const sol=(q.sol||[]).map(s=>String(s).trim()).filter(Boolean);if(!sol.length)errs.push(F+'Die Lösung fehlt.');o.sol=sol;o.pat=pattern(sol[0]||'')}
  if(t==='est'){if(typeof q.v!=='number'||!isFinite(q.v))errs.push(F+'Der richtige Wert fehlt.');o.v=q.v;o.u=String(q.u||'')}
  if(t==='map'){if(typeof q.lat!=='number'||typeof q.lon!=='number')errs.push(F+'Der Ort fehlt (Karte oder Breite/Länge).');o.lat=q.lat;o.lon=q.lon}
  if(t==='who'){const sol=(q.sol||[]).map(s=>String(s).trim()).filter(Boolean),hints=(q.hints||[]).map(h=>String(h).trim()).filter(Boolean).slice(0,6);
    if(!sol.length)errs.push(F+'Die Lösung fehlt.');if(hints.length<2)errs.push(F+'Bitte mindestens 2 Hinweise.');Object.assign(o,{sol,hints})}
  if(t==='ord'){const it=(q.it||[]).filter(x=>x&&String(x.e||'').trim()).slice(0,6).map(x=>({y:String(x.y||'').trim(),e:String(x.e).trim()}));
    if(it.length<3)errs.push(F+'Bitte mindestens 3 Ereignisse.');let mix=it.map((_,i)=>i);for(let k=0;k<10;k++){mix=Z.shuffle(mix);if(mix.some((v,i)=>v!==i))break}
    Object.assign(o,{it,mix})}
  return o});if(!qs.length)errs.push('Das Quiz hat noch keine Fragen.');return {errs,d:{qs}}}

/* ---------- Lehrer ---------- */
const qs=G=>G.d.qs;
let stopPic=()=>{};
function next(G){if(G.ph!=='lobby'&&G.n+1>=qs(G).length)return Z.finish();
  if(G.n>=0)Z.rememberRanks();else G.prev={};
  G.n++;G.ph='q';G.view='';G.t0=Date.now();G.ans=G.ans||{};G.ans[G.n]={};G.det=G.det||{};Z.saveG();Z.T.draw();Z.pushSafe(true)}
function onTeams(G,teams){if(G.ph!=='q')return false;G.ans=G.ans||{};
  Object.entries(teams).forEach(([id,x])=>{if(x.n===G.n&&x.at&&!(G.ans[G.n]&&G.ans[G.n][id])){(G.ans[G.n]=G.ans[G.n]||{})[id]={a:x.a,w:x.w,num:x.num,pos:x.pos,v:x.v,at:x.at.toMillis(),ms:typeof x.ms==='number'?x.ms:null};Z.saveG()}});
  const ids=Object.keys(teams);if(ids.length&&ids.every(id=>G.ans[G.n]&&G.ans[G.n][id])){reveal(G);return true}return false}
const okVow=(q,w)=>w!=null&&q.sol.some(s=>norm(s)===norm(w));
const diffOf=(q,a)=>{if(!a)return null;if(tOf(q)==='est')return typeof a.num==='number'?Math.abs(a.num-q.v):null;
  if(tOf(q)==='map')return Array.isArray(a.pos)?Z.dist(q.lat,q.lon,a.pos[0],a.pos[1]):null;return null};
async function reveal(G){if(G.ph!=='q')return;Z.clearTick();
  const q=qs(G)[G.n],got=G.ans[G.n]||{},teams=Z.teams(),t=tOf(q);
  if(!G.stMs){try{const s=await Z.F.getDoc(Z.rDoc(G.id));const st=s.data().st;G.stMs=st.toMillis();G.stSec=st.seconds;G.stNs=st.nanoseconds}catch(e){G.stMs=G.t0}}
  const det={};
  if(t==='est'||t==='map'){const arr=Object.keys(teams).map(id=>({id,d:diffOf(q,got[id])})).filter(x=>x.d!=null).sort((a,b)=>a.d-b.d);
    arr.forEach((x,i)=>{const rk=i&&arr[i-1].d===x.d?det[arr[i-1].id].rk:i+1;det[x.id]={d:x.d,rk,p:RANKPTS[rk-1]||RESTPTS}})}
  Object.keys(teams).forEach(id=>{const a=got[id];let p=0;
    const msOf=a=>{const srv=Math.max(0,a.at-G.stMs);
      /* Zeit ab Anzeige auf dem Team-iPad; Verzögerung der Übertragung zählt so nicht, höchstens SLACK wird abgezogen */
      return a.ms==null?srv:Math.min(srv,Math.max(a.ms,srv-SLACK))};
    if(t==='est'||t==='map')p=det[id]?det[id].p:0;
    else if(t==='ord'){if(a){const h=ordHits(q.mix,a.v);p=h===q.it.length?Math.round(1000-500*Math.min(1,msOf(a)/(q.s*1000))):h*100;det[id]={h}}}
    else if(t==='who'){if(a&&okVow(q,a.w)){const ms=msOf(a);p=whoPts(q,ms);det[id]={h:whoStep(q,ms)+1}}}
    else if(a&&(isMC(t)?a.a===q.c:okVow(q,a.w)))p=Math.round(1000-500*Math.min(1,msOf(a)/(q.s*1000)));
    G.last[id]=p;G.tot[id]=(G.tot[id]||0)+p});
  G.det[G.n]=det;G.ph='rev';G.view='';Z.saveG();Z.T.draw();Z.beep(220,660);Z.pushSafe(false)}
acts.qReveal=()=>reveal(Z.G());
const catPill=q=>`<span class="pill">${CAT_IC[q.cat]||TYPES[tOf(q)][0]} ${esc(q.cat||TYPES[tOf(q)][1])}</span>`;
function hintsHtml(hints,vis,big){return `<div class="hints${big?' big':''}">${hints.map((h,i)=>i<vis?`<div class="hint pop"><span class="hn">${i+1}</span>${esc(h)}</div>`:`<div class="hint off"><span class="hn">${i+1}</span>🔒 Hinweis ${i+1}</div>`).join('')}</div>`}
const ordCards=(items,cls)=>`<div class="ordc${cls?' '+cls:''}">${items.map(e=>`<div>${esc(e)}</div>`).join('')}</div>`;
const timeline=(it,marks)=>`<div class="tline">${it.map((x,i)=>`<div class="tl pop" style="animation-delay:${(0.25*i).toFixed(2)}s"><b>${esc(x.y)}</b><span>${esc(x.e)}</span>${marks?`<i style="color:${marks[i]?'var(--ok)':'var(--bad)'}">${marks[i]?'✓':'✗'}</i>`:''}</div>`).join('')}</div>`;
function questionBlock(q,G,rev){const t=tOf(q);
  if(t==='vow')return `<div class="q" style="margin-bottom:8px">${esc(q.q||'Begriff')}</div>${rev?fullHtml(q.sol[0]):patHtml(q.pat)}`;
  let h=`<div class="q">${esc(q.q)}</div>`;
  if(isMC(t)&&q.img)h+=`<div class="picbox" id="pic"></div>`;
  if(t==='est'&&q.u&&!rev)h+=`<div class="center mute" style="font-size:22px">Antwort in: <b>${esc(q.u)}</b></div>`;
  return h}
function tDraw(G){stopPic();stopPic=()=>{};const q=qs(G)[G.n],t=tOf(q),teams=Z.teams(),ids=Object.keys(teams);
  if(G.ph==='q'){const got=G.ans[G.n]||{},nGot=ids.filter(id=>got[id]).length;
    if(!app.querySelector('#tq')||+app.querySelector('#tq').dataset.n!==G.n){Z.page(`<div id="tq" data-n="${G.n}" style="display:flex;flex-direction:column;flex:1">
      <div class="top"><span class="pill">Frage ${G.n+1} / ${qs(G).length}</span>${catPill(q)}<div class="ring" id="ring"><b id="rs">${q.s}</b></div><span class="pill" id="cnt"></span></div>
      ${questionBlock(q,G,false)}
      ${isMC(t)?`<div class="tiles small"${q.img?' style="min-height:220px"':''}>${q.a.map((a,j)=>`<div class="tile ${COL[j][0]}"><span class="sym">${COL[j][1]} ${LET[j]}</span>${esc(a)}</div>`).join('')}</div>`:''}
      ${t==='map'?`<div class="mapstatic" id="mapq" style="margin-top:10px"></div>`:''}
      ${t==='est'?`<div class="center" style="font-size:24px;margin:10px 0">🤔 Schätzt und tippt eure Zahl ein. Der nächste Wert gewinnt!</div>`:''}
      ${t==='vow'?`<div class="center mute" style="font-size:20px;margin:10px 0">Nur die Konsonanten sind zu sehen. Tippt den ganzen Begriff ein!</div>`:''}
      ${t==='who'?`<div id="hints"></div><div class="center" style="font-size:22px;margin:8px 0">Jetzt raten bringt <b id="whoP" style="color:var(--gold)">1000</b> Punkte</div>`:''}
      ${t==='ord'?`${ordCards(q.mix.map(i=>q.it[i].e))}<div class="center" style="font-size:22px;margin:10px 0">⏳ Bringt die Ereignisse auf eurem iPad in die richtige Reihenfolge!</div>`:''}
      <div class="chips" id="chips" style="margin-top:18px"></div><div id="live"></div>
      <div class="row" style="margin-top:18px"><span class="grow mute">${t==='est'||t==='map'?'Nächster Tipp: 1000 · zweiter 700 · dritter 500 · sonst 300':t==='who'?'Je früher richtig, desto mehr Punkte: 1000 bis 300':t==='ord'?'Alles richtig: bis zu 1000 Punkte · sonst 100 je richtigem Platz':'Schnell sein lohnt sich: bis zu 1000 Punkte'}</span><button class="gold" data-act="qReveal">Jetzt auflösen</button></div></div>`,{foot:false});
      const pic=app.querySelector('#pic');if(pic)stopPic=Z.picture(pic,q.img,q.fx,()=>(Date.now()-G.t0)/(q.s*1000*0.75),G.n+1);
      const mq=app.querySelector('#mapq');if(mq)Z.mapView(mq,[]);
      let vis=-1;const hu=()=>{if(t!=='who')return;const st=Math.max(0,whoStep(q,Date.now()-G.t0));if(st!==vis){vis=st;app.querySelector('#hints').innerHTML=hintsHtml(q.hints,st+1,true);app.querySelector('#whoP').textContent=whoPts(q,Date.now()-G.t0)}};hu();
      Z.setTick(()=>{hu();const left=G.t0+q.s*1000-Date.now(),r=app.querySelector('#ring');if(!r)return Z.clearTick();
        r.style.setProperty('--p',Math.max(0,left/(q.s*1000)));app.querySelector('#rs').textContent=Math.max(0,Math.ceil(left/1000));
        if(left<-GRACE)reveal(G)})}
    app.querySelector('#cnt').textContent=`${nGot} von ${ids.length} ${plural(ids.length,'Team','Teams')} ${plural(nGot,'hat','haben')} geantwortet`;
    app.querySelector('#chips').innerHTML=ids.map(id=>`<span class="chip${got[id]?' done':''}">${Z.tName(id)}${got[id]?' ✓':''}</span>`).join('');return}
  /* Auflösung */
  const got=G.ans[G.n]||{},det=(G.det||{})[G.n]||{};let body='';
  if(isMC(t)){const cnt=q.a.map(()=>0);Object.values(got).forEach(a=>{if(cnt[a.a]!=null)cnt[a.a]++});
    body=`<div class="tiles small">${q.a.map((a,j)=>`<div class="tile ${COL[j][0]} ${j===q.c?'right pop':'dim'}"><span class="sym">${COL[j][1]} ${LET[j]}${j===q.c?' ✓ richtig':''}</span>${esc(a)}<span class="cnt">${cnt[j]} ${plural(cnt[j],'Team','Teams')}</span></div>`).join('')}</div>`}
  if(t==='who')body=`${hintsHtml(q.hints,q.hints.length)}<div class="anslist">${ids.map(id=>{const a=got[id],ok=a&&okVow(q,a.w),d=det[id];return `<div class="trow"><span class="nm">${Z.tName(id)}</span><span class="grow" style="font-size:22px">${a?esc(a.w):'<span class="mute">keine Antwort</span>'}</span><span class="mute">${ok&&d?'nach '+d.h+'. Hinweis':''}</span><b style="min-width:80px;text-align:right">${ok?'✓ +'+G.last[id]:'✗'}</b></div>`}).join('')}</div>`;
  if(t==='ord')body=`${timeline(q.it)}<div class="anslist">${ids.map(id=>{const a=got[id],h=a?ordHits(q.mix,a.v):0;return `<div class="trow"><span class="nm">${Z.tName(id)}</span><span class="grow" style="font-size:20px">${a?(h===q.it.length?'alles richtig 🎉':h+' von '+q.it.length+' richtig'):'<span class="mute">keine Antwort</span>'}</span><b style="min-width:80px;text-align:right">${G.last[id]?'+'+G.last[id]:''}</b></div>`}).join('')}</div>`;
  if(t==='vow')body=`<div class="anslist">${ids.map(id=>{const a=got[id],ok=a&&okVow(q,a.w);return `<div class="trow"><span class="nm">${Z.tName(id)}</span><span class="grow" style="font-size:22px">${a?esc(a.w):'<span class="mute">keine Antwort</span>'}</span><b>${ok?'✓ +'+G.last[id]:'✗'}</b></div>`}).join('')}</div>`;
  if(t==='est'||t==='map'){const rows=ids.map(id=>({id,a:got[id],x:det[id]})).sort((a,b)=>(a.x?a.x.d:1e15)-(b.x?b.x.d:1e15));
    body=`${t==='est'?`<div class="center" style="margin:6px 0 14px"><span class="mute">Richtig:</span> <b class="clock" style="font-size:64px">${fmtNum(q.v)} ${esc(q.u||'')}</b></div>`:'<div class="mapstatic" id="mapr" style="height:44vh"></div>'}
      <div class="anslist">${rows.map(r=>`<div class="trow"><span class="nm">${r.x?r.x.rk+'. ':''}${Z.tName(r.id)}</span><span class="grow" style="font-size:20px">${r.a?(t==='est'?fmtNum(r.a.num)+' '+esc(q.u||''):'📍'):'<span class="mute">keine Antwort</span>'}</span>
        <span class="mute">${r.x?(t==='est'?'Abstand '+fmtNum(Math.round(r.x.d*1000)/1000):Z.km(r.x.d)+' daneben'):''}</span><b style="min-width:70px;text-align:right">${r.x?'+'+r.x.p:''}</b></div>`).join('')}</div>`}
  if(t==='who')body=`<div class="center" style="margin:0 0 12px"><span class="mute">Lösung:</span> <b class="clock" style="font-size:clamp(40px,7vw,72px)">${esc(q.sol[0])}</b></div>`+body;
  Z.page(`<div class="top"><span class="pill">Frage ${G.n+1} / ${qs(G).length}</span>${catPill(q)}${isMC(t)?`<span class="pill">${Object.values(got).filter(a=>a.a===q.c).length} von ${ids.length} richtig</span>`:''}</div>
    ${t==='map'?`<div class="q">${esc(q.q)}</div>`:questionBlock(q,G,true)}${body}
    <div id="live"></div>
    <div class="row" style="margin-top:20px;justify-content:flex-end"><button class="big gold" data-act="showRank">Rangliste 🏆</button></div>`,{foot:false});
  const pic=app.querySelector('#pic');if(pic)stopPic=Z.picture(pic,q.img,q.fx,()=>1,G.n+1);
  const mr=app.querySelector('#mapr');if(mr)Z.mapView(mr,[{lat:q.lat,lon:q.lon,star:true}].concat(ids.filter(id=>got[id]&&Array.isArray(got[id].pos)).map(id=>({lat:got[id].pos[0],lon:got[id].pos[1],label:teams[id].e}))))}

/* ---------- Schüler ---------- */
function sDraw(R,St){const n=R.n,x=R.x||{},t=x.t||'mc';
  if(R.ph==='q'){const mine=St.ans[n];
    if(mine!=null){let shown='';
      if(isMC(t)){const j=mine;shown=`<div class="tile ${COL[j][0]} pop" style="min-height:160px;width:100%"><span class="sym">${COL[j][1]} ${LET[j]}</span>${esc(R.qa[j])}</div>`}
      else if(t==='vow')shown=`<div class="card pop" style="font-size:30px;font-weight:700">${esc(mine)}</div>`;
      else if(t==='est')shown=`<div class="card pop" style="font-size:40px;font-weight:700">${fmtNum(mine)} ${esc(x.u||'')}</div>`;
      else if(t==='map')shown=`<div class="card pop" style="font-size:24px">📍 Pin gesetzt</div>`;
      else if(t==='who')shown=`<div class="card pop" style="font-size:30px;font-weight:700">${esc(mine)}</div>`;
      else if(t==='ord')shown=`<div class="card pop stack" style="font-size:20px;text-align:left">${(Array.isArray(mine)?mine:[]).map((j,i)=>`<div>${i+1}. ${esc((x.it||[])[j])}</div>`).join('')}</div>`;
      Z.page(`${Z.myTop()}<div class="center stack" style="margin:auto;width:100%;max-width:520px;align-self:center">${shown}
        <h2>Antwort gesendet ✓</h2><p class="mute" id="late">Warte auf die Auflösung …</p></div><div id="live"></div>`);return}
    St.seen=St.seen||{};if(!St.seen[n]){St.seen[n]=Date.now();Z.saveSt()}
    const end=St.seen[n]+R.s*1000;let body='';
    if(isMC(t))body=`<div class="tiles">${R.qa.map((a,j)=>`<button class="tile ${COL[j][0]}" data-act="qAnswer" data-j="${j}"><span class="sym">${COL[j][1]} ${LET[j]}</span>${esc(a)}</button>`).join('')}</div>`;
    if(t==='vow')body=`<div class="stack" style="margin:auto 0"><div class="center mute" style="font-size:22px">${esc(R.qt||'')}</div>${patHtml(x.pat)}
      <div class="row"><input id="qIn" class="grow" maxlength="60" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ganzer Begriff" style="font-size:28px"><button class="gold" data-act="qSend" data-k="w">Senden ▶</button></div></div>`;
    if(t==='est')body=`<div class="stack" style="margin:auto 0;max-width:560px;align-self:center;width:100%"><div class="center" style="font-size:26px">Euer Schätzwert${x.u?' in <b>'+esc(x.u)+'</b>':''}</div>
      <input id="qIn" inputmode="decimal" autocomplete="off" placeholder="z. B. 1500" style="font-size:44px;text-align:center;font-weight:700"><button class="big gold" data-act="qSend" data-k="num">Senden ▶</button></div>`;
    if(t==='who')body=`<div class="stack" style="margin:auto 0;width:100%;max-width:820px;align-self:center"><div class="center" style="font-size:24px;font-weight:600">${esc(R.qt||'Wer bin ich?')}</div><div id="sHints"></div>
      <div class="center mute" id="sWhoP" style="font-size:18px"></div>
      <div class="row"><input id="qIn" class="grow" maxlength="60" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Eure Lösung" style="font-size:28px"><button class="gold" data-act="qSend" data-k="w">Senden ▶</button></div></div>`;
    if(t==='ord'){St.ord=St.ordN===n?(St.ord||[]):[];St.ordN=n;body=`<div class="stack" style="margin:auto 0;width:100%;max-width:760px;align-self:center"><div class="center" style="font-size:22px;font-weight:600">${esc(R.qt||'')}</div>
      <div class="mute center" style="font-size:17px">Tippt die Ereignisse in der richtigen Reihenfolge an – das früheste zuerst.</div><div id="ordBox"></div></div>`}
    if(t==='map')body=`<div class="stack" style="flex:1"><div class="center" style="font-size:20px">Tippt auf die Stelle. Mit zwei Fingern oder ＋ und − zoomen, mit einem Finger verschieben.</div><div id="qMap"></div>
      <button class="big gold" data-act="qSend" data-k="pos" id="qPosBtn" disabled>📍 Hier ist es!</button></div>`;
    Z.page(`<div style="display:flex;flex-direction:column;flex:1;padding-bottom:16px"><div class="top"><span class="pill">${esc(St.e)} ${esc(St.t)}</span><div class="ring" id="ring"><b id="rs">${R.s}</b></div><span class="pill">${n+1} / ${R.tot}</span></div>
      ${body}<div id="live"></div></div>`,{foot:false});
    if(t==='map'){St.pick=null;Z.mapPicker(app.querySelector('#qMap'),{height:'58vh',onPick:(lat,lon)=>{St.pick=[lat,lon];const b=app.querySelector('#qPosBtn');if(b)b.disabled=false}})}
    if(t==='ord')ordDraw(x.it||[],St);
    let vis=-1;const hs=x.h||[],hk=hs.length,whoQ={s:R.s,hints:hs};
    const hu=()=>{if(t!=='who'||!hk)return;const ms=Date.now()-St.seen[n],st=Math.max(0,whoStep(whoQ,ms));const el=app.querySelector('#sHints');if(!el)return;
      if(st!==vis){vis=st;el.innerHTML=hintsHtml(hs,st+1)}const pp=app.querySelector('#sWhoP');if(pp)pp.innerHTML=ms<R.s*1000?`Richtig geraten bringt jetzt bis zu <b style="color:var(--gold)">${whoPts(whoQ,ms)}</b> Punkte`:''};hu();
    const inp=app.querySelector('#qIn');if(inp){inp.onkeydown=e=>{if(e.key==='Enter')app.querySelector('[data-act=qSend]').click()};setTimeout(()=>inp.focus(),50)}
    const upd=()=>{hu();const left=end-Date.now(),r=app.querySelector('#ring');if(!r)return Z.clearTick();r.style.setProperty('--p',Math.max(0,left/(R.s*1000)));
      app.querySelector('#rs').textContent=Math.max(0,Math.ceil(left/1000));
      if(left<=0){Z.clearTick();r.classList.add('over');app.querySelectorAll('[data-act=qAnswer],[data-act=qSend],[data-act=qOrd],[data-act=qOrdReset]').forEach(b=>{b.disabled=true;b.classList.add('dim')});
        const l=app.querySelector('#live');if(l)l.innerHTML='<div class="msg err center">Zeit um!</div>'}};
    upd();Z.setTick(upd);return}
  if(R.ph==='rev'){const mine=St.ans[n],m=Z.myRank();let ok=false,res='',extra='';
    if(isMC(t)){ok=mine!=null&&mine===R.r;res=mine==null?'Keine Antwort':ok?'Richtig! 🎉':'Leider falsch';
      if(!ok)extra=`<div class="mute center">Richtig war:</div><div class="tile ${COL[R.r]?COL[R.r][0]:'c1'}" style="min-height:100px;width:100%"><span class="sym">${COL[R.r]?COL[R.r][1]+' '+LET[R.r]:''}</span>${esc(R.qa[R.r])}</div>`}
    if(t==='vow'){ok=m.last>0;res=mine==null?'Keine Antwort':ok?'Richtig! 🎉':'Leider falsch';extra=`<div class="mute center">Lösung:</div>${fullHtml(x.sol||'')}`}
    if(t==='who'){ok=m.last>0;res=mine==null?'Keine Antwort':ok?'Richtig! 🎉':'Leider falsch';extra=`<div class="center" style="font-size:26px"><span class="mute">Lösung:</span> <b>${esc(x.sol||'')}</b></div>`}
    if(t==='ord'){const it=x.ord||[],mix=x.mix||[],v=Array.isArray(mine)?mine:[];const h=ordHits(mix,v);ok=mine!=null&&h===it.length;
      res=mine==null?'Keine Antwort':ok?'Alles richtig! 🎉':h+' von '+it.length+' richtig';extra=timeline(it,mine!=null?it.map((_,pos)=>mix[v[pos]]===pos):null)}
    if(t==='est'||t==='map'){const d=(x.p||{})[St.tid];ok=m.last>0;res=mine==null?'Keine Antwort':m.last>=1000?'Am nächsten dran! 🎯':'Gut geschätzt!';
      extra=t==='est'?`<div class="center" style="font-size:24px">Richtig: <b>${fmtNum(x.v)} ${esc(x.u||'')}</b>${mine!=null?`<br><span class="mute">Euer Tipp: ${fmtNum(mine)}${d!=null?' · Abstand '+fmtNum(Math.round(d*1000)/1000):''}</span>`:''}</div>`
        :`<div class="center" style="font-size:24px">${d!=null?`Euer Pin lag <b>${Z.km(d)}</b> daneben.`:''}</div><div class="mapstatic" id="mapr" style="height:34vh"></div>`}
    Z.page(`${Z.myTop()}<div class="stack" style="margin:auto 0;width:100%;max-width:640px;align-self:center">
      <div class="result ${mine==null?'none':ok?'yes':'no'} pop"><b>${res}</b>${m.last?`<div style="font-size:30px;font-weight:700;margin-top:8px">+${fmt(m.last)} Punkte</div>`:''}</div>${extra}
      <div class="row" style="justify-content:center;gap:16px"><span class="pill" style="font-size:24px">Platz ${m.rank} von ${m.of}</span><span class="pill" style="font-size:24px">${fmt(m.pts)} Punkte</span></div></div><div id="live"></div>`);
    const mr=app.querySelector('#mapr');if(mr&&x.lat!=null)Z.mapView(mr,[{lat:x.lat,lon:x.lon,star:true}].concat(Array.isArray(mine)?[{lat:mine[0],lon:mine[1],label:St.e}]:[]))}}
async function send(val,extra){const R=Z.R(),St=Z.St(),n=R.n;if(St.ans[n]!=null)return;
  const ms=Math.max(0,Math.min(130000,Math.round(Date.now()-((St.seen&&St.seen[n])||Date.now()))));
  St.ans[n]=val;Z.saveSt();Z.S.draw();
  try{try{await Z.teamWrite(Object.assign({n,ms},extra))}
    catch(e){if(e&&e.code&&e.code.includes('permission')&&extra.a>=0){const o=Object.assign({n},extra);await Z.teamWrite(o)}else throw e}}// ältere Regeln ohne ms
  catch(e){const l=app.querySelector('#late');if(l){l.textContent=e&&e.code&&e.code.includes('permission')?'Zu spät: Diese Antwort zählt leider nicht.':Z.errText(e);l.style.color='var(--bad)'}}}
acts.qAnswer=d=>send(+d.j,{a:+d.j});
function ordDraw(items,St){const box=app.querySelector('#ordBox');if(!box)return;const ord=St.ord||[];
  box.innerHTML=`<div class="stack order">${items.map((e,j)=>{const p=ord.indexOf(j);return `<button data-act="qOrd" data-j="${j}" class="${p>=0?'on':''}"><span>${esc(e)}</span><span class="no">${p>=0?p+1:''}</span></button>`}).join('')}</div>
    <div class="row" style="margin-top:12px"><button class="s" data-act="qOrdReset">Neu sortieren</button><span class="grow"></span><button class="gold big" data-act="qSend" data-k="v"${ord.length===items.length?'':' disabled'}>Senden ▶</button></div>`}
acts.qOrd=d=>{const R=Z.R(),St=Z.St();if(!R||R.ph!=='q')return;St.ord=St.ord||[];const j=+d.j,p=St.ord.indexOf(j);if(p>=0)St.ord.splice(p);else St.ord.push(j);Z.saveSt();ordDraw((R.x||{}).it||[],St)};
acts.qOrdReset=()=>{const R=Z.R(),St=Z.St();if(!R)return;St.ord=[];Z.saveSt();ordDraw((R.x||{}).it||[],St)};
acts.qSend=d=>{const St=Z.St();
  if(d.k==='w'){const v=(app.querySelector('#qIn').value||'').trim().slice(0,60);if(!v)return;send(v,{w:v})}
  if(d.k==='num'){const v=num(app.querySelector('#qIn').value);if(v==null){app.querySelector('#qIn').focus();return}send(v,{num:v})}
  if(d.k==='pos'){if(!St.pick)return;send(St.pick,{pos:St.pick})}
  if(d.k==='v'){const R=Z.R(),v=(St.ord||[]).slice();if(!R||v.length!==((R.x||{}).it||[]).length)return;send(v,{v})}};

/* Neue Fragearten einmal in einen schon angelegten „Großen Fragenpool“ übernehmen */
Z.late('quiz','Fragenpool: Wer bin ich? und Zeitstrahl',items=>{const P=window.QUIZ_POOL;if(!P)return;
  items.filter(i=>i.type==='quiz'&&i.name===P.name).forEach(it=>{const have=new Set((it.d.qs||[]).map(q=>q.t+'|'+q.q));
    const add=P.d.qs.filter(q=>(q.t==='who'||q.t==='ord')&&!have.has(q.t+'|'+q.q));
    if(add.length){it.d.qs=(it.d.qs||[]).concat(JSON.parse(JSON.stringify(add)));Z.saveItem(it,true)}})});
/* Erweiterung Dez. 2026: je 20 weitere Fragen pro Rubrik in einen schon angelegten „Großen Fragenpool“ übernehmen */
Z.late('quiz','Fragenpool: 20 weitere Fragen je Rubrik',items=>{const P=window.QUIZ_POOL;if(!P)return;
  const key=q=>[q.t,q.q,q.img||'',(q.sol||[])[0]||''].join('|');
  items.filter(i=>i.type==='quiz'&&i.name===P.name).forEach(it=>{const have=new Set((it.d.qs||[]).map(key));
    const add=P.d.qs.filter(q=>!have.has(key(q)));
    if(add.length){it.d.qs=(it.d.qs||[]).concat(JSON.parse(JSON.stringify(add)));Z.saveItem(it,true)}})});
Z.register({type:'quiz',label:'Quiz',icon:'🏆',startLabel:'Rubriken wählen',endBtn:true,desc:'Multiple Choice, Bilderrätsel, Konsonanten-Chaos, Schätzen, Ortung, Wer bin ich?, Zeitstrahl',newName:'Neues Quiz',
  samples:[SAMPLE,window.QUIZ_POOL].filter(Boolean),blank:()=>({qs:[blankQ()]}),
  summary:d=>{const n=(d.qs||[]).length,c=cats(d).length;return n+' '+plural(n,'Frage','Fragen')+(c>1?' · '+c+' Rubriken':'')},
  extraCatButtons:()=>'<button data-act="qText" data-id="">📋 Quiz aus Text einfügen</button>',
  editor,setup,catTop,catInit,prepare:async d=>prepare(d),count:G=>G.d.qs.length,
  round:G=>{const q=qs(G)[G.n];const o={};if(!q||G.ph==='lobby')return o;const t=tOf(q);
    o.qt=q.q;o.s=q.s;o.qa=isMC(t)?q.a:[];o.x={t};
    if(t==='vow')o.x.pat=q.pat;if(t==='est')o.x.u=q.u;
    if(t==='who')o.x.h=q.hints;if(t==='ord')o.x.it=q.mix.map(i=>q.it[i].e);
    if(G.ph==='rev'||G.ph==='end'){if(isMC(t))o.r=q.c;if(t==='vow')o.x.sol=q.sol[0];if(t==='est')o.x.v=q.v;if(t==='map'){o.x.lat=q.lat;o.x.lon=q.lon}
      if(t==='who')o.x.sol=q.sol[0];if(t==='ord'){o.x.ord=q.it;o.x.mix=q.mix}
      if(t==='est'||t==='map'){const det=(G.det||{})[G.n]||{};o.x.p={};Object.keys(det).slice(0,40).forEach(id=>o.x.p[id]=Math.round(det[id].d*1000)/1000)}}
    return o},
  next,onTeams,tDraw,isLast:G=>G.n+1>=qs(G).length,progressText:G=>'nach Frage '+(G.n+1)+' von '+qs(G).length,nextLabel:'Nächste Frage ▶',backLabel:'← Auflösung',
  sDraw,busy:(R,St)=>St.ans[R.n]==null});
})();
