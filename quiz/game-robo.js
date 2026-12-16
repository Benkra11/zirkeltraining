/* IT-Spiel Robo-Parcours: Befehle zusammenstecken und den Roboter durchs Labyrinth ins Ziel steuern. */
(()=>{
const {esc}=Z,R=window.Robo;
const SAMPLES=[
  {name:'Robo-Parcours: Einstieg',d:{mins:15,lv:R.LEVELS.slice(0,6)}},
  {name:'Robo-Parcours: Profis',d:{mins:20,lv:R.LEVELS.slice(3)}}];
SAMPLES.forEach(s=>Z.late('robo',s.name));
Z.register(Z.levelGame({type:'robo',ord:1,label:'Robo-Parcours',icon:'🤖',newName:'Neuer Parcours',
  desc:'Befehle zusammenstecken und den Roboter durchs Labyrinth ins Ziel steuern',
  intro:'Die Teams programmieren mit Vor, Links, Rechts und Wiederhole einen Roboter. Wer schafft die meisten Level am schnellsten?',
  teacherLine:'Fehlversuche kosten nichts, nur Zeit.',
  samples:SAMPLES,LEVELS:R.LEVELS,
  editHelp:`Das Spielfeld ist ein Raster aus Zeichen, eine Zeile pro Reihe (höchstens 12 breit und 10 hoch):<br>
    <b>#</b> Wand · <b>.</b> Weg · <b>Z</b> Ziel · <b>*</b> Stern (alle einsammeln) · <b>&gt; &lt; ^ v</b> Roboter mit Blickrichtung (rechts, links, oben, unten)<br>
    „Höchstens … Bausteine“ zwingt die Teams, 🔁 Wiederhole zu benutzen. Die Vorschau zeigt sofort, ob das Level lösbar ist.`,
  blankLevel:()=>({ti:'',tx:'',max:0,map:'#######\n#>...Z#\n#######'}),
  cardBody:l=>`<div class="row" style="margin-top:10px;align-items:flex-start"><div class="grow"><label>Spielfeld</label>
    <textarea data-lf="map" rows="7" spellcheck="false" autocapitalize="off" style="font-family:ui-monospace,Menlo,monospace;font-size:22px;line-height:1.15;letter-spacing:4px">${esc(l.map)}</textarea></div>
    <label class="radio" style="font-size:16px;margin-top:24px">Höchstens <select data-lf="max" style="min-height:44px;width:auto"><option value="0"${!l.max?' selected':''}>beliebig</option>${[2,3,4,5,6,7,8,9,10,11,12,14,16,20].map(n=>`<option value="${n}"${n===+l.max?' selected':''}>${n}</option>`).join('')}</select> Bausteine</label></div>`,
  check:l=>R.check(l),
  clean:l=>({ti:String(l.ti||'Level').slice(0,60),tx:String(l.tx||'').slice(0,300),map:String(l.map||'').slice(0,200),max:+l.max||0}),
  preview:l=>R.preview(l.map,360),
  mount:(el,l,o)=>R.mount(el,l,o)}));
})();
