/* IT-Spiel Cybermobbing-Escape (Modul 1.4): Pixel-Schulhaus mit vier Stationen und einer Code-Tür. */
(()=>{
const {esc}=Z,C=window.Cyber;
const SAMPLES=[{name:'Escape-Game: Cybermobbing',d:{mins:30,lv:C.LEVELS.map(l=>Object.assign({},l))}}];
SAMPLES.forEach(s=>Z.late('cyber',s.name));
Z.register(Z.levelGame({type:'cyber',ord:3,label:'Cybermobbing-Escape',icon:'🔒',newName:'Neues Cybermobbing-Escape',
  desc:'Mit der Spielfigur durchs Pixel-Schulhaus: Stationen lösen, Türen öffnen, Code knacken',
  intro:'Zuerst lesen die Teams Janas Chatnachrichten. Dann laufen sie durch vier Räume, lösen an jeder Station Aufgaben zu Cybermobbing (Begriff, Rollen, richtig handeln, Hilfe holen) und knacken mit den gesammelten Buchstaben die Ausgangstür. Falsche Antwort = 5 Sekunden Pause.',
  teacherLine:'Falsche Antwort = 5 Sekunden Pause.',lockMs:5000,
  samples:SAMPLES,LEVELS:C.LEVELS,
  editHelp:`Jedes Level ist eine feste Station mit festen Aufgaben (nach AB 07 Cybermobbing).
    Die Stationen müssen in dieser Reihenfolge kommen: Klassenzimmer, Pausenhalle, Computerraum, Büro, Ausgangstür – sonst stimmen Türen und Code nicht.
    Titel und Aufgabentext können Sie ändern. Für eine kürzere Runde können Sie die letzten Stationen weglassen.`,
  blankLevel:()=>({ti:'',tx:'',k:'a'}),
  cardBody:l=>`<label class="radio" style="font-size:16px;margin-top:10px">Station <select data-lf="k" style="min-height:44px;width:auto">${C.ORDER.map((k,i)=>`<option value="${i}"${k===C.kOf(l)?' selected':''}>${esc(C.STATION_NAMES[k])}</option>`).join('')}</select></label>`,
  check:l=>C.check(l),
  clean:l=>({ti:String(l.ti||'Station').slice(0,60),tx:String(l.tx||'').slice(0,300),k:C.kOf(l)}),
  preview:l=>C.preview(l),
  mount:(el,l,o)=>C.mount(el,l,o)}));
})();
