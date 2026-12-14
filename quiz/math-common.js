/* Mathe-Spiele – gemeinsame Bausteine: Zufall mit Startwert, Aufgaben-Generatoren,
   Zahlen lesen, Ziffernblock, Funktionsterme lesen und Graphen zeichnen. */
(()=>{
const {esc}=Z;
const M=Z.M={};

/* ---------- Zufall mit Startwert: alle Team-iPads bekommen dieselben Aufgaben ---------- */
M.rng=seed=>{let h=1779033703^String(seed).length;for(const c of String(seed)){h=Math.imul(h^c.charCodeAt(0),3432918353);h=h<<13|h>>>19}
  let a=h>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
M.int=(r,a,b)=>a+Math.floor(r()*(b-a+1));
M.pick=(r,arr)=>arr[Math.floor(r()*arr.length)];
M.shuffle=(r,a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- Zahlen ---------- */
const fmtN=n=>{if(!isFinite(n))return '?';const s=(Math.round(n*1e6)/1e6).toLocaleString('de-DE',{maximumFractionDigits:6});return s.replace(/^-/,'−')};
M.fmt=fmtN;
/* Eingabe lesen: "3,5", "-2", "−2", "3/4", "1.000" */
M.num=v=>{let s=String(v??'').trim().replace(/\s/g,'').replace(/[−–]/g,'-');if(!s)return null;
  let m=s.match(/^(-?\d+(?:[.,]\d+)?)\/(-?\d+(?:[.,]\d+)?)$/);
  if(m){const a=parseFloat(m[1].replace(',','.')),b=parseFloat(m[2].replace(',','.'));return b?a/b:null}
  s=s.replace(/\.(?=\d{3}(\D|$))/g,'').replace(',','.');if(!/^-?\d*\.?\d+$/.test(s))return null;const n=parseFloat(s);return isFinite(n)?n:null};
M.same=(a,b)=>a!=null&&b!=null&&Math.abs(a-b)<1e-6*Math.max(1,Math.abs(b));
/* Antwort prüfen: Zahl gegen Zahl, sonst Text gegen Text */
M.check=(given,want)=>{const a=M.num(given),b=M.num(want);if(b!=null)return M.same(a,b);return Z.norm(given)!==''&&Z.norm(given)===Z.norm(want)};

/* ---------- Aufgaben-Generatoren ---------- */
const I=M.int;
const L=[
 ['pm100','➕ Plus und Minus bis 100',r=>{const a=I(r,11,89),b=I(r,2,99-a);return r()<.5?[`${a} + ${b}`,a+b]:[`${a+b} − ${b}`,a]}],
 ['mul','✖️ Kleines Einmaleins',r=>{const a=I(r,2,10),b=I(r,2,10);return [`${a} · ${b}`,a*b]}],
 ['div','➗ Geteilt (Einmaleins)',r=>{const a=I(r,2,10),b=I(r,2,10);return [`${a*b} : ${a}`,b]}],
 ['pm1000','🔢 Plus und Minus bis 1000',r=>{const a=I(r,101,899),b=I(r,11,999-a);return r()<.5?[`${a} + ${b}`,a+b]:[`${a+b} − ${b}`,a]}],
 ['mul2','💪 Großes Einmaleins',r=>{const a=I(r,11,20),b=I(r,2,9);return r()<.7?[`${a} · ${b}`,a*b]:[`${a*b} : ${b}`,a]}],
 ['ord','🧭 Punkt vor Strich',r=>{const a=I(r,2,20),b=I(r,2,9),c=I(r,2,9);return r()<.5?[`${a} + ${b} · ${c}`,a+b*c]:[`${b*c+a} − ${b} · ${c}`,a]}],
 ['neg','🌡️ Negative Zahlen',r=>{const a=I(r,-15,15),b=I(r,-15,15),k=I(r,0,2),p=x=>x<0?`(−${-x})`:String(x),f=x=>x<0?`−${-x}`:String(x);
   return k===0?[`${f(a)} + ${p(b)}`,a+b]:k===1?[`${f(a)} − ${p(b)}`,a-b]:[`${f(I(r,-9,9)||-3)} · ${p(I(r,-9,9)||4)}`,null]}],
 ['frac','🍕 Brüche',r=>{const k=I(r,0,2);
   if(k===0){const d=M.pick(r,[2,3,4,5,10]),z=I(r,1,d-1),w=d*I(r,2,12);return [`${z}/${d} von ${w}`,z*w/d]}
   if(k===1){const d=M.pick(r,[2,3,4,5,6]),z=I(r,1,d-1),f=I(r,2,5);return [`${z*f}/${d*f} = ▢/${d}`,z]}
   const d=M.pick(r,[4,5,6,8,10,12]),a=I(r,1,d-2),b=I(r,1,d-1-a);return [`${a}/${d} + ${b}/${d} = ▢/${d}`,a+b]}],
 ['dec','🔸 Dezimalzahlen',r=>{const k=I(r,0,2);
   if(k===0){const a=I(r,1,40)/10,b=I(r,1,40)/10;return [`${fmtN(a)} + ${fmtN(b)}`,a+b]}
   if(k===1){const a=I(r,1,9)/10,b=I(r,2,9);return [`${fmtN(a)} · ${b}`,a*b]}
   const a=I(r,2,9),b=M.pick(r,[10,100]);return [`${a} : ${b}`,a/b]}],
 ['pct','💯 Prozent',r=>{const p=M.pick(r,[10,20,25,50,75,5,1]),base=p===75||p===25?4*I(r,2,30):p===5||p===1?100*I(r,1,9):10*I(r,2,40);return [`${p} % von ${base}`,p*base/100]}],
 ['sq','🟦 Quadratzahlen und Wurzeln',r=>{const a=I(r,2,20);return r()<.5?[`${a}²`,a*a]:[`√${a*a}`,a]}],
 ['pot','⚡ Potenzen',r=>{const [b,e]=M.pick(r,[[2,I(r,3,8)],[3,I(r,2,4)],[10,I(r,2,6)],[5,I(r,2,3)],[4,I(r,2,3)]]);return [`${b}${'⁰¹²³⁴⁵⁶⁷⁸⁹'.split('').reduce((s,c,i)=>s.replace(String(i),c),String(e))}`,Math.pow(b,e)]}],
 ['eq','🧩 Gleichungen (x gesucht)',r=>{const x=I(r,-6,12),a=I(r,2,9),b=I(r,-20,20),s=b<0?` − ${-b}`:` + ${b}`;return [`${a}x${b?s:''} = ${fmtN(a*x+b).replace('−','−')}`,x]}],
];
/* Negative Zahlen beim Malnehmen: Ergebnis ausrechnen */
M.LEVELS=L.map(([id,label,f])=>({id,label,gen:r=>{let [q,a]=f(r);if(a==null){const m=q.match(/^(−?\d+) · \(?(−?\d+)\)?$/);const v=s=>+s.replace('−','-');a=v(m[1])*v(m[2])}return {q,a}}}));
M.LV={};M.LEVELS.forEach(l=>M.LV[l.id]=l);
/* Aufgabe Nummer i aus den gewählten Bereichen, für alle gleich */
M.task=(levels,seed,i)=>{const r=M.rng(seed+'|'+i);const ok=(levels||[]).filter(l=>M.LV[l]);const l=M.LV[ok.length?M.pick(r,ok):'mul'];return l.gen(r)};
M.levelPicker=(sel,attr)=>`<div class="chips">${M.LEVELS.map(l=>`<button class="chip${sel.includes(l.id)?' done':''}" ${attr}="${l.id}" style="min-height:44px">${esc(l.label)}</button>`).join('')}</div>`;
/* Eigene Aufgaben: "7 · 8 = 56" (eine pro Zeile, Ergebnis nach dem letzten =) */
M.parseTasks=txt=>{const out=[],errs=[];String(txt||'').split(/\r?\n/).forEach((l,i)=>{l=l.trim();if(!l)return;const k=l.lastIndexOf('=');
  if(k<1){errs.push('Zeile '+(i+1)+': Das Ergebnis fehlt (nach „=“).');return}const q=l.slice(0,k).trim(),a=l.slice(k+1).trim();
  if(!q||!a){errs.push('Zeile '+(i+1)+': Aufgabe oder Ergebnis fehlt.');return}out.push({q:q.slice(0,120),a:a.slice(0,30)})});return {tasks:out,errs}};
M.tasksText=tasks=>(tasks||[]).map(t=>t.q+' = '+t.a).join('\n');

/* ---------- Ziffernblock für Team-iPads ---------- */
M.pad=(id,opts={})=>`<div class="mpad" id="${id}">${['7','8','9','4','5','6','1','2','3',opts.neg===false?'':'−','0',opts.dec===false?'':','].map(k=>k?`<button data-act="mKey" data-k="${k}">${k}</button>`:'<span></span>').join('')}
  <button data-act="mKey" data-k="del" class="red" aria-label="Löschen">⌫</button><button data-act="mKey" data-k="ok" class="go mok">${opts.ok||'OK ✓'}</button></div>`;
let padTarget=null,padOk=null;
M.bindPad=(display,onOk)=>{padTarget=display;padOk=onOk};
M.padVal=()=>padTarget?padTarget.textContent.replace(/^\?$/,''):'';
M.padSet=v=>{if(padTarget){padTarget.textContent=v||'?';padTarget.classList.toggle('empty',!v)}};
const key=k=>{if(!padTarget||!document.body.contains(padTarget))return;let v=M.padVal();
  if(k==='ok'){if(padOk)padOk(v);return}
  if(k==='del')v=v.slice(0,-1);else if(k==='−'){v=v.startsWith('−')?v.slice(1):'−'+v}else if(k===','){if(!v.includes(','))v=(v.replace('−','')?v:v+'0')+','}else if(v.length<10)v=(v==='0'?'':v==='−0'?'−':v)+k;
  M.padSet(v)};
Z.acts.mKey=d=>key(d.k);
document.addEventListener('keydown',e=>{if(!padTarget||!document.body.contains(padTarget)||e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA')return;
  const k=e.key;if(/^\d$/.test(k))key(k);else if(k==='-')key('−');else if(k===','||k==='.')key(',');else if(k==='Backspace')key('del');else if(k==='Enter')key('ok');else return;e.preventDefault()});

/* ---------- Funktionsterme ---------- */
/* Erlaubt: Zahlen, x, + − · / ^ ² ³, Klammern, sqrt/√, abs, sin, cos. Ohne eval. */
M.parse=src=>{let s=String(src||'').trim().replace(/^[fgh]\s*\(\s*x\s*\)\s*=|^y\s*=/i,'').replace(/[−–]/g,'-').replace(/[·×]/g,'*').replace(/²/g,'^2').replace(/³/g,'^3').replace(/√/g,'sqrt').replace(/,/g,'.').replace(/\s+/g,'').toLowerCase();
  if(!s)return null;const T=[];let i=0;
  while(i<s.length){const c=s[i];let m;
    if((m=s.slice(i).match(/^\d*\.?\d+/))){T.push({t:'n',v:parseFloat(m[0])});i+=m[0].length;continue}
    if((m=s.slice(i).match(/^(sqrt|abs|sin|cos)/))){T.push({t:'f',v:m[0]});i+=m[0].length;continue}
    if(c==='x'){T.push({t:'x'});i++;continue}
    if('+-*/^()'.includes(c)){T.push({t:c});i++;continue}
    return null}
  /* Malpunkt ergänzen: 2x, 3(x+1), (x+1)(x-1), x(…), 2sqrt(x) */
  const T2=[];T.forEach((tk,k)=>{const p=T2[T2.length-1];if(p&&(p.t==='n'||p.t==='x'||p.t===')')&&(tk.t==='n'||tk.t==='x'||tk.t==='('||tk.t==='f'))T2.push({t:'*'});T2.push(tk)});
  let k=0;const peek=()=>T2[k],eat=t=>{if(T2[k]&&T2[k].t===t){k++;return true}return false};
  const F={sqrt:Math.sqrt,abs:Math.abs,sin:Math.sin,cos:Math.cos};
  function expr(){let a=term();while(peek()&&(peek().t==='+'||peek().t==='-')){const op=T2[k++].t,b=term(),l=a;a=op==='+'?x=>l(x)+b(x):x=>l(x)-b(x)}return a}
  function term(){let a=unary();while(peek()&&(peek().t==='*'||peek().t==='/')){const op=T2[k++].t,b=unary(),l=a;a=op==='*'?x=>l(x)*b(x):x=>l(x)/b(x)}return a}
  function unary(){if(eat('-')){const a=unary();return x=>-a(x)}if(eat('+'))return unary();return pow()}
  function pow(){const a=atom();if(eat('^')){const b=unary();return x=>Math.pow(a(x),b(x))}return a}
  function atom(){const tk=T2[k++];if(!tk)throw 0;if(tk.t==='n')return()=>tk.v;if(tk.t==='x')return x=>x;
    if(tk.t==='('){const a=expr();if(!eat(')'))throw 0;return a}
    if(tk.t==='f'){const f=F[tk.v];if(eat('(')){const a=expr();if(!eat(')'))throw 0;return x=>f(a(x))}const a=atom();return x=>f(a(x))}
    throw 0}
  try{const f=expr();if(k!==T2.length)return null;f(1.234);return f}catch(e){return null}};
/* Schön anzeigen: 2*x^2-3 → 2x² − 3 */
M.pretty=src=>{let s=String(src||'').trim().replace(/^[fgh]\s*\(\s*x\s*\)\s*=|^y\s*=/i,'').trim();
  const sup={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
  s=s.replace(/\^\(?(\d)\)?/g,(m,d)=>sup[d]).replace(/(\d)\s*\*\s*(?=[x(√s])/g,'$1').replace(/\*/g,' · ').replace(/sqrt/g,'√').replace(/\./g,',')
    .replace(/\s*([+\-−])\s*/g,(m,o,off)=>off===0?(o==='-'?'−':o):' '+(o==='-'?'−':o)+' ').replace(/\(\s*−\s*/g,'(−').replace(/\s+/g,' ').trim();
  return s};
M.fx=(src,name)=>(name||'f')+'(x) = '+M.pretty(src);

/* ---------- Koordinatensystem ---------- */
const PCOL=['#ffcf33','#2ec4b6','#ff4d6d','#7b61ff','#5dffa0'];
/* opts: {r: Bereich ±r, fns:[{f,src,col}], pts:[{x,y,col,label,star}], click:true, axisLab:true} */
M.plot=(el,opts)=>{const R=opts.r||6,W=600,u=W/(2*R),X=x=>(x+R)*u,Y=y=>(R-y)*u;let g='';
  const step=R>8?2:1;
  for(let v=-R;v<=R;v+=1)g+=`<line x1="${X(v)}" y1="0" x2="${X(v)}" y2="${W}" class="gl${v%step?' sm':''}"/><line x1="0" y1="${Y(v)}" x2="${W}" y2="${Y(v)}" class="gl${v%step?' sm':''}"/>`;
  g+=`<line x1="0" y1="${Y(0)}" x2="${W}" y2="${Y(0)}" class="ax"/><line x1="${X(0)}" y1="0" x2="${X(0)}" y2="${W}" class="ax"/>`;
  g+=`<path d="M${W-12} ${Y(0)-7}L${W} ${Y(0)}L${W-12} ${Y(0)+7}M${X(0)-7} 12L${X(0)} 0L${X(0)+7} 12" class="ax" fill="none"/>`;
  if(opts.axisLab!==false){for(let v=-R+step;v<R;v+=step){if(!v)continue;g+=`<text x="${X(v)}" y="${Y(0)+22}" class="tl">${fmtN(v)}</text><text x="${X(0)-8}" y="${Y(v)+7}" class="tl" text-anchor="end">${fmtN(v)}</text>`}
    g+=`<text x="${W-8}" y="${Y(0)-12}" class="tl b" text-anchor="end">x</text><text x="${X(0)+12}" y="20" class="tl b" text-anchor="start">y</text>`}
  (opts.fns||[]).forEach((F,i)=>{const f=F.f||M.parse(F.src);if(!f)return;let d='',pen=false;const N=600;
    for(let k=0;k<=N;k++){const x=-R+2*R*k/N,y=f(x);if(!isFinite(y)||Math.abs(y)>R*3){pen=false;continue}
      const py=Math.max(-R*3,Math.min(R*3,y));d+=(pen?'L':'M')+X(x).toFixed(1)+' '+Y(py).toFixed(1);pen=true}
    g+=`<path d="${d}" fill="none" stroke="${F.col||PCOL[i%PCOL.length]}" stroke-width="${opts.thin?6:5}" stroke-linecap="round" stroke-linejoin="round"/>`});
  (opts.pts||[]).forEach(p=>{g+=p.star?`<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="14" fill="none" stroke="#5dffa0" stroke-width="5"/><circle cx="${X(p.x)}" cy="${Y(p.y)}" r="6" fill="#5dffa0"/>`
    :`<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="${p.label?16:10}" fill="${p.col||'#ff4d6d'}" stroke="#fff" stroke-width="3"/>${p.label?`<text x="${X(p.x)}" y="${Y(p.y)+7}" text-anchor="middle" style="font-size:18px">${esc(p.label)}</text>`:''}`});
  el.innerHTML=`<svg viewBox="0 0 ${W} ${W}" class="plot${opts.click?' click':''}" role="img" aria-label="Koordinatensystem">${g}</svg>`;
  if(opts.click){const svg=el.querySelector('svg');const sn=opts.snap||1;
    svg.addEventListener('click',e=>{const b=svg.getBoundingClientRect();const x=((e.clientX-b.left)/b.width)*2*R-R,y=R-((e.clientY-b.top)/b.height)*2*R;
      const px=Math.round(x/sn)*sn,py=Math.round(y/sn)*sn;opts.click(Math.max(-R,Math.min(R,px)),Math.max(-R,Math.min(R,py)))})}};
M.pt=(x,y)=>`(${fmtN(x)} | ${fmtN(y)})`;
})();
