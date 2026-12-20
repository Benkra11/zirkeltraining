/* Bilder und Karten für das Quiz: selbst gezeichnete Flaggen (SVG), Emoji-Bilder mit Effekten, Weltkarte */
(()=>{
const Z=window.Z;
/* ---------- Flaggen (vereinfacht, ohne Wappen) ---------- */
const h3=(a,b,c,w=300,h=200)=>`<svg viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h/3+1}" fill="${a}"/><rect y="${h/3}" width="${w}" height="${h/3+1}" fill="${b}"/><rect y="${2*h/3}" width="${w}" height="${h/3}" fill="${c}"/></svg>`;
const v3=(a,b,c)=>`<svg viewBox="0 0 300 200"><rect width="101" height="200" fill="${a}"/><rect x="100" width="101" height="200" fill="${b}"/><rect x="200" width="100" height="200" fill="${c}"/></svg>`;
const h2=(a,b)=>`<svg viewBox="0 0 300 200"><rect width="300" height="101" fill="${a}"/><rect y="100" width="300" height="100" fill="${b}"/></svg>`;
const nordic=(w,h,bg,cr,vx,vw,hy,hw,inner)=>`<svg viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${bg}"/><rect x="${vx}" width="${vw}" height="${h}" fill="${cr}"/><rect y="${hy}" width="${w}" height="${hw}" fill="${cr}"/>${inner||''}</svg>`;
const star=(cx,cy,r,rot)=>{let p=[];for(let i=0;i<10;i++){const a=rot+i*Math.PI/5,rr=i%2?r*0.382:r;p.push((cx+rr*Math.cos(a)).toFixed(1)+','+(cy+rr*Math.sin(a)).toFixed(1))}return p.join(' ')};
const FLAGS={
  de:h3('#000','#DD0000','#FFCE00'),fr:v3('#0055A4','#fff','#EF4135'),it:v3('#009246','#fff','#CE2B37'),
  jp:'<svg viewBox="0 0 300 200"><rect width="300" height="200" fill="#fff"/><circle cx="150" cy="100" r="60" fill="#BC002D"/></svg>',
  at:h3('#C8102E','#fff','#C8102E'),
  ch:'<svg viewBox="0 0 200 200"><rect width="200" height="200" fill="#DA291C"/><rect x="80" y="35" width="40" height="130" fill="#fff"/><rect x="35" y="80" width="130" height="40" fill="#fff"/></svg>',
  pl:h2('#fff','#DC143C'),nl:h3('#AE1C28','#fff','#21468B'),be:v3('#000','#FDDA24','#EF3340'),ie:v3('#169B62','#fff','#FF883E'),
  se:nordic(320,200,'#006AA7','#FECC00',100,40,80,40),fi:nordic(360,220,'#fff','#002F6C',100,60,80,60),
  dk:nordic(370,280,'#C8102E','#fff',120,40,120,40),
  no:nordic(440,320,'#BA0C2F','#fff',120,80,120,80,'<rect x="140" width="40" height="320" fill="#00205B"/><rect y="140" width="440" height="40" fill="#00205B"/>'),
  ua:h2('#0057B7','#FFD700'),
  es:'<svg viewBox="0 0 300 200"><rect width="300" height="200" fill="#AA151B"/><rect y="50" width="300" height="100" fill="#F1BF00"/></svg>',
  gr:(()=>{let s='<svg viewBox="0 0 270 180">';for(let i=0;i<9;i++)s+=`<rect y="${i*20}" width="270" height="20" fill="${i%2?'#fff':'#0D5EAF'}"/>`;
    return s+'<rect width="100" height="100" fill="#0D5EAF"/><rect x="40" width="20" height="100" fill="#fff"/><rect y="40" width="100" height="20" fill="#fff"/></svg>'})(),
  tr:`<svg viewBox="0 0 300 200"><rect width="300" height="200" fill="#E30A17"/><circle cx="105" cy="100" r="50" fill="#fff"/><circle cx="117.5" cy="100" r="40" fill="#E30A17"/><polygon points="${star(170,100,25,Math.PI)}" fill="#fff"/></svg>`,
  cz:'<svg viewBox="0 0 300 200"><rect width="300" height="100" fill="#fff"/><rect y="100" width="300" height="100" fill="#D7141A"/><polygon points="0,0 150,100 0,200" fill="#11457E"/></svg>',
  br:'<svg viewBox="0 0 300 210"><rect width="300" height="210" fill="#009C3B"/><polygon points="150,22 278,105 150,188 22,105" fill="#FFDF00"/><circle cx="150" cy="105" r="52" fill="#002776"/><path d="M100 95 Q150 80 200 112" stroke="#fff" stroke-width="9" fill="none"/></svg>'};
/* Erweiterung Dez. 2026 */
const up=-Math.PI/2;
Object.assign(FLAGS,{
  ru:h3('#fff','#0039A6','#D52B1E'),hu:h3('#CE2939','#fff','#477050'),lu:h3('#EA141D','#fff','#51ADDA'),ee:h3('#0072CE','#000','#fff'),
  lt:h3('#FDB913','#006A44','#C1272D'),bg:h3('#fff','#00966E','#D62612'),ro:v3('#002B7F','#FCD116','#CE1126'),ci:v3('#F77F00','#fff','#009E60'),
  lv:'<svg viewBox="0 0 300 150"><rect width="300" height="150" fill="#9E3039"/><rect y="60" width="300" height="30" fill="#fff"/></svg>',
  is:nordic(500,360,'#02529C','#fff',140,80,140,80,'<rect x="160" width="40" height="360" fill="#DC1E35"/><rect y="160" width="500" height="40" fill="#DC1E35"/>'),
  cn:`<svg viewBox="0 0 300 200"><rect width="300" height="200" fill="#EE1C25"/>${[[50,50,30],[100,20,10],[120,40,10],[120,70,10],[100,90,10]].map(([x,y,r])=>`<polygon points="${star(x,y,r,up)}" fill="#FFFF00"/>`).join('')}</svg>`,
  vn:`<svg viewBox="0 0 300 200"><rect width="300" height="200" fill="#DA251D"/><polygon points="${star(150,104,62,up)}" fill="#FFFF00"/></svg>`,
  gb:'<svg viewBox="0 0 60 30"><rect width="60" height="30" fill="#012169"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" stroke-width="2"/><path d="M30,0 V30 M0,15 H60" stroke="#fff" stroke-width="10"/><path d="M30,0 V30 M0,15 H60" stroke="#C8102E" stroke-width="6"/></svg>',
  us:(()=>{const h=100/13;let s='<svg viewBox="0 0 190 100"><rect width="190" height="100" fill="#fff"/>';
    for(let i=0;i<13;i+=2)s+=`<rect y="${(i*h).toFixed(2)}" width="190" height="${h.toFixed(2)}" fill="#B22234"/>`;
    s+=`<rect width="76" height="${(7*h).toFixed(2)}" fill="#3C3B6E"/>`;const dy=7*h/10,dx=76/12;
    for(let k=0;k<9;k++){const n=k%2?5:6;for(let j=0;j<n;j++)s+=`<polygon points="${star((k%2?2*j+2:2*j+1)*dx,(k+1)*dy,2.4,up)}" fill="#fff"/>`}
    return s+'</svg>'})(),
  ar:h3('#74ACDF','#fff','#74ACDF').replace('</svg>','<circle cx="150" cy="100" r="17" fill="#F6B40E"/></svg>'),
  in:h3('#FF9933','#fff','#138808').replace('</svg>','<circle cx="150" cy="100" r="26" fill="none" stroke="#000080" stroke-width="4"/><circle cx="150" cy="100" r="5" fill="#000080"/></svg>'),
  cl:`<svg viewBox="0 0 300 200"><rect width="300" height="200" fill="#D52B1E"/><rect width="300" height="100" fill="#fff"/><rect width="100" height="100" fill="#0039A6"/><polygon points="${star(50,52,26,up)}" fill="#fff"/></svg>`,
  th:'<svg viewBox="0 0 300 200"><rect width="300" height="200" fill="#A51931"/><rect y="33.3" width="300" height="133.4" fill="#F4F5F8"/><rect y="66.7" width="300" height="66.6" fill="#2D2A4A"/></svg>',
  co:'<svg viewBox="0 0 300 200"><rect width="300" height="200" fill="#CE1126"/><rect width="300" height="150" fill="#003893"/><rect width="300" height="100" fill="#FCD116"/></svg>',
  jm:'<svg viewBox="0 0 300 150"><rect width="300" height="150" fill="#009B3A"/><polygon points="0,0 150,75 0,150" fill="#000"/><polygon points="300,0 150,75 300,150" fill="#000"/><path d="M0,0 L300,150 M300,0 L0,150" stroke="#FED100" stroke-width="20"/></svg>'});
Z.FLAGS=FLAGS;
Z.flagNames={de:'Deutschland',fr:'Frankreich',it:'Italien',jp:'Japan',at:'Österreich',ch:'Schweiz',pl:'Polen',nl:'Niederlande',be:'Belgien',ie:'Irland',se:'Schweden',fi:'Finnland',dk:'Dänemark',no:'Norwegen',ua:'Ukraine',es:'Spanien',gr:'Griechenland',tr:'Türkei',cz:'Tschechien',br:'Brasilien',ru:'Russland',hu:'Ungarn',lu:'Luxemburg',ee:'Estland',lt:'Litauen',bg:'Bulgarien',ro:'Rumänien',ci:'Elfenbeinküste',lv:'Lettland',is:'Island',cn:'China',vn:'Vietnam',gb:'Vereinigtes Königreich',us:'USA',ar:'Argentinien',in:'Indien',cl:'Chile',th:'Thailand',co:'Kolumbien',jm:'Jamaika'};

/* ---------- Bild mit Effekt (verpixelt / hineingezoomt) ---------- */
/* img: "flag:de" oder ein Emoji. fx: '', 'pix', 'zoom'. Fortschritt 0…1 über prog() */
Z.picture=(el,img,fx,prog,seed)=>{
  img=String(img||'');if(!img){el.innerHTML='';return ()=>{}}
  const isFlag=img.startsWith('flag:'),svg=isFlag?FLAGS[img.slice(5)]:'';
  if(isFlag&&!svg){el.innerHTML='<div class="mute">Unbekannte Flagge</div>';return ()=>{}}
  if(!fx&&isFlag){el.innerHTML=`<div class="flagbox">${svg}</div>`;return ()=>{}}
  const W=600,H=isFlag?400:600;
  el.innerHTML=`<canvas width="${W}" height="${H}" class="piccv"></canvas>`;
  const cv=el.querySelector('canvas'),ctx=cv.getContext('2d');
  const src=document.createElement('canvas');src.width=W;src.height=H;const sx=src.getContext('2d');
  let ready=false,stop=false,raf=0;
  if(isFlag){const im=new Image();im.onload=()=>{sx.drawImage(im,0,0,W,H);ready=true};
    const vb=svg.match(/viewBox="0 0 (\d+) (\d+)"/);im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.replace('<svg ',`<svg xmlns="http://www.w3.org/2000/svg" width="${vb[1]}" height="${vb[2]}" preserveAspectRatio="none" `))}
  else{sx.font='460px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';sx.textAlign='center';sx.textBaseline='middle';sx.fillText(img,W/2,H/2+30);ready=true}
  const r=n=>{const x=Math.sin((seed||1)*9301+n*49297)*233280;return x-Math.floor(x)};
  const fx0=.35+.3*r(1),fy0=.35+.3*r(2);
  const small=document.createElement('canvas'),smx=small.getContext('2d');
  const draw=()=>{if(stop)return;raf=requestAnimationFrame(draw);if(!ready)return;
    const p=Math.max(0,Math.min(1,prog())),k=(1-p)*(1-p);ctx.clearRect(0,0,W,H);
    if(fx==='pix'){const b=Math.max(1,Math.round(60*k));if(b<=1){ctx.imageSmoothingEnabled=true;ctx.drawImage(src,0,0);return}
      const sw=Math.ceil(W/b),sh=Math.ceil(H/b);small.width=sw;small.height=sh;smx.drawImage(src,0,0,sw,sh);ctx.imageSmoothingEnabled=false;ctx.drawImage(small,0,0,sw,sh,0,0,W,H)}
    else if(fx==='zoom'){const z=1+7*k,cw=W/z,ch=H/z;const x=Math.max(0,Math.min(W-cw,fx0*W-cw/2)),y=Math.max(0,Math.min(H-ch,fy0*H-ch/2));ctx.imageSmoothingEnabled=true;ctx.drawImage(src,x,y,cw,ch,0,0,W,H)}
    else ctx.drawImage(src,0,0)};
  draw();return ()=>{stop=true;cancelAnimationFrame(raf)}};

/* ---------- Weltkarte ---------- */
const WD=()=>window.WORLD;
const ll2xy=(lat,lon)=>{const w=WD();return [(lon+180)*w.S,(w.TOP-lat)*w.S]};
const xy2ll=(x,y)=>{const w=WD();return [Math.round((w.TOP-y/w.S)*1000)/1000,Math.round((x/w.S-180)*1000)/1000]};
Z.dist=(a,b,c,d)=>{const R=6371,t=Math.PI/180,dl=(c-a)*t,dn=(d-b)*t;const h=Math.sin(dl/2)**2+Math.cos(a*t)*Math.cos(c*t)*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.min(1,Math.sqrt(h)))};
Z.km=d=>d<10?(Math.round(d*10)/10).toLocaleString('de-DE')+' km':Math.round(d).toLocaleString('de-DE')+' km';
const base=()=>{const w=WD();return `<rect x="-2000" y="-2000" width="${w.W+4000}" height="${w.H+4000}" fill="#173a6b"/><path d="${w.d}" fill="#4f9d6b" stroke="#24563c" stroke-width="1" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>`};
function fitBox(el,vb){const cw=el.clientWidth||800,ch=el.clientHeight||400,a=ch/cw;const w=WD();
  let {x,y,w:vw}=vb;let vh=vw*a;const cx=x+vb.w/2,cy=y+(vb.h||vh)/2;x=cx-vw/2;y=cy-vh/2;
  return {x,y,w:vw,h:vh}}
/* Pins: [{lat,lon,label,star}] – statische Karte, auf alle Pins gezoomt */
Z.mapView=(el,pins)=>{const w=WD();if(!w){el.textContent='Karte nicht geladen';return}
  let xs=pins.map(p=>ll2xy(p.lat,p.lon));let minx=Math.min(...xs.map(p=>p[0])),maxx=Math.max(...xs.map(p=>p[0])),miny=Math.min(...xs.map(p=>p[1])),maxy=Math.max(...xs.map(p=>p[1]));
  if(!xs.length){minx=0;maxx=w.W;miny=0;maxy=w.H}
  const cw=el.clientWidth||900,ch=el.clientHeight||450,a=ch/cw;
  let vw=Math.max(w.W/10,(maxx-minx)*1.4,(maxy-miny)*1.6/a);vw=Math.min(vw,w.W);const vh=vw*a;
  const r=vw/70;
  const vb={x:(minx+maxx)/2-vw/2,y:(miny+maxy)/2-vh/2-r*1.5,w:vw,h:vh};// etwas Platz oben für die Team-Emojis
  el.innerHTML=`<svg viewBox="${vb.x} ${vb.y} ${vb.w} ${vb.h}" class="mapsvg">${base()}${pins.map((p,i)=>{const [x,y]=xs[i];
    return p.star?`<polygon points="${star(x,y,r*1.6,-Math.PI/2)}" fill="#ffcf33" stroke="#000" stroke-width="${r/6}"/>`
      :`<circle cx="${x}" cy="${y}" r="${r}" fill="${p.color||'#ff4d6d'}" stroke="#fff" stroke-width="${r/4}"/><text x="${x}" y="${y-r*1.5}" font-size="${r*1.8}" text-anchor="middle">${Z.esc(p.label||'')}</text>`}).join('')}</svg>`};
/* Interaktive Karte: tippen = Pin setzen, ziehen = verschieben, +/− = zoomen */
Z.mapPicker=(el,{pin,onPick,height})=>{const w=WD();if(!w){el.textContent='Karte nicht geladen';return}
  el.innerHTML=`<div class="mapbox" style="height:${height||'60vh'}"><svg class="mapsvg" style="touch-action:none">${base()}<g class="pinG"></g></svg>
    <div class="mapbtns"><button type="button" data-z="2" aria-label="Hineinzoomen">＋</button><button type="button" data-z="0.5" aria-label="Herauszoomen">−</button></div></div>`;
  const box=el.querySelector('.mapbox'),svg=box.querySelector('svg'),g=svg.querySelector('.pinG');
  let p=pin?ll2xy(pin[0],pin[1]):null;
  const a=()=>(box.clientHeight||400)/(box.clientWidth||800);
  let vb={x:0,y:0,w:w.W,h:w.W*a()};vb.y=(w.H-vb.h)/2;
  const clamp=()=>{vb.w=Math.max(w.W/24,Math.min(w.W*1.2,vb.w));vb.h=vb.w*a();
    vb.x=Math.max(-vb.w*0.2,Math.min(w.W-vb.w*0.8,vb.x));vb.y=Math.max(-vb.h*0.5,Math.min(w.H-vb.h*0.5,vb.y))};
  const apply=()=>{clamp();svg.setAttribute('viewBox',`${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
    const r=vb.w/90;g.innerHTML=p?`<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="#ff4d6d" stroke="#fff" stroke-width="${r/3}"/><circle cx="${p[0]}" cy="${p[1]}" r="${r/4}" fill="#fff"/>`:''};
  apply();
  const toSvg=e=>{const pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;return pt.matrixTransform(svg.getScreenCTM().inverse())};
  /* Ein Finger: tippen = Pin, ziehen = verschieben. Zwei Finger: auseinander/zusammen = zoomen (Pinch) */
  let st=null,pz=null,multi=false;const P=new Map();
  const two=()=>{const [a1,b1]=[...P.values()];return {d:Math.hypot(a1.x-b1.x,a1.y-b1.y)||1,x:(a1.x+b1.x)/2,y:(a1.y+b1.y)/2}};
  const startPinch=()=>{const t=two(),r=svg.getBoundingClientRect(),s=vb.w/(r.width||1);pz={d:t.d,w:vb.w,ax:vb.x+(t.x-r.left)*s,ay:vb.y+(t.y-r.top)*s}};
  svg.addEventListener('pointerdown',e=>{P.set(e.pointerId,{x:e.clientX,y:e.clientY});try{svg.setPointerCapture(e.pointerId)}catch(_){}
    if(P.size===1){multi=false;pz=null;st={x:e.clientX,y:e.clientY,vx:vb.x,vy:vb.y,pan:false}}
    else if(P.size===2){multi=true;st=null;startPinch()}});
  svg.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(P.size>=2&&pz){const t=two(),r=svg.getBoundingClientRect();vb.w=pz.w*pz.d/t.d;vb.h=vb.w*a();clamp();const s=vb.w/(r.width||1);
      vb.x=pz.ax-(t.x-r.left)*s;vb.y=pz.ay-(t.y-r.top)*s;apply();return}
    if(!st)return;const dx=e.clientX-st.x,dy=e.clientY-st.y;if(!st.pan&&Math.hypot(dx,dy)>8)st.pan=true;
    if(st.pan){const s=vb.w/(svg.clientWidth||1);vb.x=st.vx-dx*s;vb.y=st.vy-dy*s;apply()}});
  const lift=(e,cancel)=>{if(!P.has(e.pointerId))return;P.delete(e.pointerId);
    if(P.size===0){if(!cancel&&st&&!st.pan&&!multi){const q=toSvg(e);p=[q.x,q.y];apply();const ll=xy2ll(q.x,q.y);if(onPick)onPick(Math.max(-90,Math.min(90,ll[0])),((ll[1]+540)%360)-180)}st=null;pz=null;multi=false}
    else if(P.size===1){pz=null;const [o]=[...P.values()];st={x:o.x,y:o.y,vx:vb.x,vy:vb.y,pan:true}}// nach dem Pinch mit einem Finger weiterschieben, ohne Pin
    else startPinch()};
  svg.addEventListener('pointerup',e=>lift(e,false));
  svg.addEventListener('pointercancel',e=>lift(e,true));
  ['gesturestart','gesturechange'].forEach(n=>box.addEventListener(n,e=>e.preventDefault()));// Safari: nicht die ganze Seite zoomen
  const zoom=(f,cx,cy)=>{if(cx==null){if(p&&f>1){cx=p[0];cy=p[1]}else{cx=vb.x+vb.w/2;cy=vb.y+vb.h/2}}
    const nw=vb.w/f;vb.x=cx-(cx-vb.x)*nw/vb.w;vb.y=cy-(cy-vb.y)*(nw/vb.w);if(f>1&&p&&cx===p[0]){vb.x=cx-nw/2;vb.y=cy-nw*a()/2}vb.w=nw;apply()};
  box.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>zoom(+b.dataset.z));
  svg.addEventListener('wheel',e=>{e.preventDefault();const q=toSvg(e);zoom(e.deltaY<0?1.25:0.8,q.x,q.y)},{passive:false});
  return {set:(lat,lon)=>{p=ll2xy(lat,lon);apply()}}};
})();
