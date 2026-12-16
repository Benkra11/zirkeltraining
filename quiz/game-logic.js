/* IT-Spiel Logikgatter: Schalter so stellen, dass die Lampe leuchtet – oder das fehlende Gatter finden. */
(()=>{
const {esc}=Z,L=window.Logic;
const SAMPLES=[
  {name:'Logikgatter: Grundfunktionen',d:{mins:15,lv:L.LEVELS.slice(0,7)}},
  {name:'Logikgatter: NAND, NOR, Antivalenz, Äquivalenz',d:{mins:20,lv:L.LEVELS.slice(5)}}];
SAMPLES.forEach(s=>Z.late('logic',s.name));
Z.register(Z.levelGame({type:'logic',ord:2,label:'Logikgatter',icon:'💡',newName:'Neue Schaltungen',
  desc:'Schalter so setzen, dass die Lampe leuchtet – oder das fehlende Gatter finden',
  intro:'Zwei Arten von Leveln: Schalter richtig stellen (die Lampe zeigt erst beim Prüfen, ob es stimmt) und Gatter-Detektiv (welches Gatter passt zur Wahrheitstabelle?). Falsch geprüft = 5 Sekunden Pause.',
  teacherLine:'Falsch geprüft = 5 Sekunden Pause.',lockMs:5000,
  samples:SAMPLES,LEVELS:L.LEVELS,
  editHelp:`Eine Zeile pro Gatter, Schalter und Lampen werden benannt:<br>
    <b>Schalter: A B C</b><br><b>X = A UND B</b><br><b>Y = NICHT C</b><br><b>L = X ODER Y</b><br><b>Lampen: L an</b> (mehrere: <b>Lampen: S aus, Ü an</b>)<br>
    Gatter: UND, ODER, NICHT, NAND, NOR, XOR (Antivalenz), XNOR (Äquivalenz). Ein Gatter hat 2 bis 4 Eingänge, NICHT genau einen.<br>
    <b>Gatter-Detektiv:</b> Ein ? vor dem Gatter versteckt es, z. B. <b>L = A ?XOR B</b>. Die Teams sehen dann die Wahrheitstabelle und suchen das passende Gatter.`,
  blankLevel:()=>({ti:'',tx:'',c:'Schalter: A B\nL = A UND B\nLampen: L an'}),
  cardBody:l=>`<label style="margin-top:10px">Schaltung</label><textarea data-lf="c" rows="6" spellcheck="false" autocapitalize="off" style="font-family:ui-monospace,Menlo,monospace;font-size:19px">${esc(l.c)}</textarea>`,
  check:l=>L.check(l),
  clean:l=>({ti:String(l.ti||'Level').slice(0,60),tx:String(l.tx||'').slice(0,300),c:String(l.c||'').slice(0,800)}),
  preview:l=>L.preview(l.c),
  mount:(el,l,o)=>L.mount(el,l,o)}));
})();
