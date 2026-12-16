/* Fragenpool für das Quiz: 7 Rubriken mit je 20 Fragen und je 20 Fragen der Sonderarten.
   Format einer Frage siehe game-quiz.js (t: mc | pic | vow | est | map | who | ord). */
(()=>{
const mc=(cat,q,a,c,s)=>({t:'mc',cat,q,a,c,s:s||20});
const P=[];
const add=(cat,list)=>list.forEach(x=>P.push(mc(cat,x[0],x[1],x[2],x[3])));

add('Allgemeinwissen',[
 ['Wie viele Bundesländer hat Deutschland?',['14','15','16','17'],2],
 ['Welches ist das größte Organ des Menschen?',['Leber','Haut','Lunge','Gehirn'],1],
 ['Wie viele Tage hat ein Schaltjahr?',['364','365','366','367'],2],
 ['Wer malte die „Mona Lisa“?',['Michelangelo','Leonardo da Vinci','Raffael','Pablo Picasso'],1],
 ['Welches Gas nehmen Pflanzen für die Fotosynthese auf?',['Sauerstoff','Kohlenstoffdioxid','Stickstoff','Helium'],1],
 ['Wie viele Kontinente werden in Deutschland meist gezählt?',['5','6','7','8'],2],
 ['Welches ist das größte heute lebende Tier?',['Afrikanischer Elefant','Blauwal','Pottwal','Walhai'],1],
 ['Wie viele Saiten hat eine normale Gitarre?',['4','5','6','8'],2],
 ['In welchem Jahr fiel die Berliner Mauer?',['1987','1989','1990','1991'],1],
 ['Welche Farbe entsteht, wenn man Blau und Gelb mischt?',['Grün','Lila','Orange','Braun'],0],
 ['Wie viele Minuten hat ein Tag?',['1240','1440','1600','2400'],1],
 ['Welcher Planet ist der Sonne am nächsten?',['Venus','Merkur','Mars','Erde'],1],
 ['Wer schrieb „Faust“?',['Friedrich Schiller','Johann Wolfgang von Goethe','Gotthold Ephraim Lessing','Heinrich Heine'],1],
 ['Wie viele Spieler einer Fußballmannschaft stehen auf dem Feld?',['9','10','11','12'],2],
 ['Was misst ein Thermometer?',['Luftdruck','Temperatur','Windstärke','Luftfeuchtigkeit'],1],
 ['Welches chemische Zeichen hat Gold?',['Ag','Au','Go','Gd'],1],
 ['Welcher Fluss fließt durch Köln?',['Elbe','Rhein','Main','Donau'],1],
 ['Wie viele Beine hat eine Spinne?',['6','8','10','12'],1],
 ['Was ist das Gegenteil von „Ebbe“?',['Welle','Flut','Strömung','Brandung'],1],
 ['Wie viele Zähne hat ein Erwachsener normalerweise mit Weisheitszähnen?',['28','30','32','36'],2]]);

add('Gaming',[
 ['In welchem Spiel baut man mit Blöcken und trifft nachts auf Creeper?',['Fortnite','Minecraft','Roblox','Terraria'],1],
 ['Wie heißt der Klempner mit der roten Mütze von Nintendo?',['Luigi','Mario','Wario','Toad'],1],
 ['Welche Farbe hat Sonic, der Igel?',['Rot','Grün','Blau','Gelb'],2],
 ['Wie heißt die Prinzessin, die Mario immer wieder rettet?',['Zelda','Peach','Daisy','Rosalina'],1],
 ['Welches Pokémon ist gelb und hat einen blitzförmigen Schwanz?',['Evoli','Pikachu','Glumanda','Schiggy'],1],
 ['In welchem Spiel springen die Spieler aus einem „Battle-Bus“?',['PUBG','Apex Legends','Fortnite','Call of Duty'],2],
 ['Welche Firma stellt die PlayStation her?',['Microsoft','Nintendo','Sony','Sega'],2],
 ['Welche Firma stellt die Xbox her?',['Sony','Microsoft','Apple','Nintendo'],1],
 ['Wie heißt der Held in „The Legend of Zelda“?',['Zelda','Link','Ganon','Epona'],1],
 ['In welchem Spiel sucht die Crew auf einem Raumschiff den „Impostor“?',['Among Us','Fall Guys','Roblox','Minecraft'],0],
 ['Was braucht man in Minecraft, um ein Netherportal zu bauen?',['Diamant','Obsidian','Gold','Smaragd'],1],
 ['Wie heißt die Fußballspiel-Reihe von EA, die früher „FIFA“ hieß?',['eFootball','EA Sports FC','Football Manager','Rocket League'],1],
 ['In welchem Spiel spielt man Fußball mit Autos?',['Rocket League','Mario Kart','Gran Turismo','Need for Speed'],0],
 ['Wie heißt der grüne Dinosaurier, auf dem Mario reitet?',['Bowser','Yoshi','Koopa','Donkey Kong'],1],
 ['Aus welchem Land stammt das Spiel „Tetris“ ursprünglich?',['Japan','USA','Sowjetunion','Deutschland'],2],
 ['Welche Spielfigur frisst Punkte in einem Labyrinth und flieht vor Geistern?',['Pac-Man','Kirby','Donkey Kong','Mega Man'],0],
 ['Wie heißt Marios großer Gegenspieler?',['Wario','Bowser','Ganondorf','Dr. Eggman'],1],
 ['Welche Nintendo-Konsole kann man unterwegs und am Fernseher spielen (seit 2017)?',['Wii U','Switch','3DS','GameCube'],1],
 ['In welchem Spiel bezahlt man mit „Robux“?',['Fortnite','Roblox','Minecraft','Brawl Stars'],1],
 ['Welches Spiel stammt NICHT von Nintendo?',['Mario Kart','Animal Crossing','Halo','Splatoon'],2]]);

add('Social Media',[
 ['Welche App ist für kurze Tanz- und Musikvideos bekannt und stammt aus China?',['Snapchat','TikTok','Pinterest','Twitch'],1],
 ['Zu welchem Konzern gehören Instagram und WhatsApp?',['Google','Meta','Microsoft','Apple'],1],
 ['Wie hieß die Plattform „X“ früher?',['Tumblr','Twitter','Vine','Threads'],1],
 ['Zu welchem Unternehmen gehört YouTube?',['Meta','Google','Amazon','Microsoft'],1],
 ['Auf welcher Plattform laufen vor allem Live-Streams von Games?',['Twitch','Pinterest','Reddit','LinkedIn'],0],
 ['Bei welcher App verschwinden „Snaps“ nach dem Ansehen?',['Snapchat','Instagram','BeReal','Telegram'],0],
 ['Wofür steht die Abkürzung „DM“?',['Direct Message','Digital Media','Daily Meme','Data Mode'],0],
 ['Was ist ein Hashtag?',['Ein Benutzername','Ein Schlagwort mit #','Ein Werbebanner','Ein Passwort'],1],
 ['Was ist ein Influencer?',['Eine Person mit großer Reichweite, die andere beeinflusst','Ein Hacker','Ein Computervirus','Ein Programmierer'],0],
 ['Wie nennt man absichtlich falsche Nachrichten im Internet?',['Fake News','Spam','Cookies','Memes'],0],
 ['Was solltest du im Internet NICHT öffentlich teilen?',['Deine Lieblingsfarbe','Deine Wohnadresse','Dein Lieblingsessen','Deinen Lieblingssport'],1],
 ['Was ist Cybermobbing?',['Andere im Netz beleidigen oder bloßstellen','Ein Computervirus','Online-Shopping','Ein Handyspiel'],0],
 ['Ab welchem Alter darf man in Deutschland in der Regel ohne Zustimmung der Eltern in die Datennutzung sozialer Netzwerke einwilligen?',['12','14','16','18'],2],
 ['Was ist ein Meme?',['Ein witziges Bild oder Video, das sich verbreitet','Ein Virus','Ein Passwort','Eine Werbeanzeige'],0],
 ['Welche Plattform ist vor allem für berufliche Kontakte gedacht?',['LinkedIn','Snapchat','TikTok','Twitch'],0],
 ['Was bedeutet oft ein Haken neben einem Profilnamen?',['Verifiziertes Konto','Gelöschtes Konto','Privates Konto','Neues Konto'],0],
 ['Welcher Chat-Dienst mit Servern und Kanälen ist besonders bei Gamern beliebt?',['Discord','Pinterest','Threads','LinkedIn'],0],
 ['Was bedeutet „Clickbait“?',['Eine reißerische Überschrift, die zum Klicken verleitet','Schnelles Internet','Ein Gaming-Begriff','Eine Computermaus'],0],
 ['Was macht der Algorithmus einer Social-Media-App?',['Er entscheidet, welche Inhalte du siehst','Er filtert Fotos','Er schreibt Nachrichten','Er speichert Passwörter'],0],
 ['Ein Fremder fragt dich online nach Fotos. Was tust du?',['Nicht antworten und einer Vertrauensperson Bescheid sagen','Ein Foto schicken','Die Adresse schicken','Freunde fragen, ob sie Fotos schicken'],0]]);

add('Mathematik',[
 ['7 · 8 = ?',['54','56','64','48'],1,15],
 ['144 : 12 = ?',['11','12','13','14'],1,15],
 ['Wie viel sind 25 % von 80?',['15','20','25','40'],1],
 ['Wie viel Grad hat ein rechter Winkel?',['45°','90°','180°','360°'],1,15],
 ['Wie groß ist die Winkelsumme im Dreieck?',['90°','180°','270°','360°'],1],
 ['√81 = ?',['7','8','9','11'],2,15],
 ['2³ = ?',['6','8','9','16'],1,15],
 ['Wie viele Ecken hat ein Sechseck?',['5','6','7','8'],1,15],
 ['Welche Zahl ist eine Primzahl?',['9','15','17','21'],2],
 ['Welchen Umfang hat ein Quadrat mit 5 cm Seitenlänge?',['10 cm','15 cm','20 cm','25 cm'],2],
 ['Welchen Flächeninhalt hat ein Rechteck mit 4 cm und 6 cm Seitenlänge?',['10 cm²','20 cm²','24 cm²','26 cm²'],2],
 ['Welcher Bruch ist gleich 0,5?',['1/5','1/2','1/4','2/3'],1,15],
 ['Wie viele Zentimeter sind 1,5 m?',['15','105','150','1500'],2,15],
 ['−3 + 7 = ?',['−10','−4','4','10'],2,15],
 ['Wie viele Minuten sind 2,5 Stunden?',['90','125','150','250'],2],
 ['Welche Zahl folgt: 1, 4, 9, 16, …?',['20','24','25','32'],2],
 ['Wie viel ist 3/4 von 100?',['25','34','70','75'],3],
 ['Wie heißt das Ergebnis einer Multiplikation?',['Summe','Differenz','Produkt','Quotient'],2],
 ['Wie viele Kanten hat ein Würfel?',['6','8','12','24'],2],
 ['Wie viel sind 15 % von 200?',['15','20','30','35'],2]]);

add('Geografie',[
 ['Wie heißt die Hauptstadt von Australien?',['Sydney','Canberra','Melbourne','Perth'],1],
 ['Welcher Fluss gilt meist als der längste der Erde?',['Amazonas','Nil','Jangtse','Mississippi'],1],
 ['Wie heißt der höchste Berg der Erde?',['K2','Mount Everest','Kilimandscharo','Mont Blanc'],1],
 ['Welcher Ozean ist der größte?',['Atlantik','Indischer Ozean','Pazifik','Arktischer Ozean'],2],
 ['Wie heißt der höchste Berg Deutschlands?',['Brocken','Zugspitze','Watzmann','Feldberg'],1],
 ['In welchem Land liegt Machu Picchu?',['Mexiko','Peru','Chile','Bolivien'],1],
 ['Wie heißt die Hauptstadt von Kanada?',['Toronto','Ottawa','Vancouver','Montreal'],1],
 ['Welches Land hat seit 2023 die meisten Einwohner?',['China','Indien','USA','Indonesien'],1],
 ['Welches ist das flächenmäßig größte Land der Erde?',['Kanada','China','Russland','USA'],2],
 ['Durch welche Stadt fließt die Themse?',['Paris','London','Dublin','Edinburgh'],1],
 ['Welcher Kontinent ist der kleinste?',['Europa','Australien','Antarktika','Südamerika'],1],
 ['Wie heißt die Hauptstadt der Türkei?',['Istanbul','Ankara','Izmir','Antalya'],1],
 ['Wie heißt die größte Wüste Afrikas?',['Kalahari','Sahara','Namib','Gobi'],1],
 ['An wie viele Länder grenzt Deutschland?',['7','8','9','10'],2],
 ['Welches Meer liegt neben der Ostsee im Norden Deutschlands?',['Mittelmeer','Nordsee','Schwarzes Meer','Adria'],1],
 ['Wie heißt die Hauptstadt von Spanien?',['Barcelona','Madrid','Sevilla','Valencia'],1],
 ['In welchem Gebirge liegt der Mont Blanc?',['Pyrenäen','Alpen','Karpaten','Apennin'],1],
 ['Welcher Fluss fließt durch Wien, Budapest und Belgrad?',['Rhein','Donau','Elbe','Moldau'],1],
 ['Auf welchem Kontinent liegt Ägypten?',['Asien','Afrika','Europa','Südamerika'],1],
 ['Welches ist die größte Stadt Deutschlands?',['Hamburg','Berlin','München','Köln'],1]]);

[['de',['Belgien','Deutschland','Spanien','Österreich'],1],['fr',['Niederlande','Frankreich','Italien','Russland'],1],
 ['it',['Irland','Italien','Mexiko','Frankreich'],1],['jp',['China','Japan','Südkorea','Bangladesch'],1],
 ['at',['Österreich','Lettland','Polen','Dänemark'],0],['ch',['Dänemark','Schweiz','Schweden','Österreich'],1],
 ['pl',['Indonesien','Polen','Monaco','Österreich'],1],['nl',['Luxemburg','Niederlande','Frankreich','Russland'],1],
 ['be',['Deutschland','Belgien','Rumänien','Irland'],1],['ie',['Italien','Irland','Elfenbeinküste','Indien'],1],
 ['se',['Schweden','Finnland','Norwegen','Dänemark'],0],['fi',['Island','Finnland','Schweden','Griechenland'],1],
 ['dk',['Schweiz','Dänemark','Norwegen','England'],1],['no',['Norwegen','Island','Dänemark','Finnland'],0],
 ['ua',['Schweden','Ukraine','Rumänien','Kolumbien'],1],['es',['Portugal','Spanien','Kolumbien','Belgien'],1],
 ['gr',['Griechenland','Israel','Uruguay','Finnland'],0],['tr',['Tunesien','Türkei','Marokko','Pakistan'],1],
 ['cz',['Slowakei','Tschechien','Polen','Slowenien'],1],['br',['Portugal','Brasilien','Argentinien','Kolumbien'],1]]
 .forEach(([f,a,c])=>P.push({t:'mc',cat:'Flaggen',q:'Zu welchem Land gehört diese Flagge?',a,c,s:15,img:'flag:'+f}));

add('Logos',[
 ['Welche Marke hat einen angebissenen Apfel im Logo?',['Samsung','Apple','Microsoft','Huawei'],1,15],
 ['Welche Sportmarke hat einen geschwungenen Haken („Swoosh“) als Logo?',['Adidas','Puma','Nike','Reebok'],2,15],
 ['Welche Marke ist für drei Streifen bekannt?',['Nike','Adidas','Puma','Fila'],1,15],
 ['Welche Sportmarke hat eine springende Raubkatze im Logo?',['Puma','Adidas','Nike','Kappa'],0,15],
 ['Welches Restaurant hat ein großes gelbes „M“ als Logo?',['Burger King','McDonald’s','Subway','KFC'],1,15],
 ['Welche Automarke hat vier ineinander verschlungene Ringe?',['BMW','Audi','Mercedes-Benz','Opel'],1,15],
 ['Welche Automarke hat einen dreizackigen Stern im Kreis?',['Mercedes-Benz','Audi','Volkswagen','Porsche'],0,15],
 ['Welche Automarke hat ein „V“ über einem „W“ im Kreis?',['Volvo','Volkswagen','Vauxhall','Opel'],1,15],
 ['Welche Automarke hat ein aufbäumendes schwarzes Pferd auf gelbem Grund?',['Ferrari','Lamborghini','Maserati','Bugatti'],0,15],
 ['Welche Automarke hat einen Stier im Logo?',['Ferrari','Lamborghini','Porsche','Seat'],1,15],
 ['Welche Firma hat ein Logo aus vier farbigen Quadraten?',['Apple','Microsoft','Google','IBM'],1,15],
 ['Welche Plattform hatte früher einen blauen Vogel als Logo?',['Facebook','Twitter','Telegram','Skype'],1,15],
 ['Welche App hat ein weißes Gespenst auf gelbem Grund?',['Snapchat','TikTok','WhatsApp','BeReal'],0,15],
 ['Welche App zeigt einen weißen Telefonhörer in einer grünen Sprechblase?',['Signal','WhatsApp','Telegram','Viber'],1,15],
 ['Welches Café-Logo zeigt eine grüne Meerjungfrau?',['Starbucks','Subway','Costa Coffee','Tchibo'],0,15],
 ['Welches Logo zeigt einen roten Play-Knopf?',['Netflix','YouTube','Spotify','Twitch'],1,15],
 ['Welcher Musikdienst hat einen grünen Kreis mit drei schwarzen Bögen?',['Spotify','Shazam','Deezer','SoundCloud'],0,15],
 ['Welcher Dienst hat ein rotes „N“ als App-Symbol?',['Nintendo','Netflix','Nokia','Nike'],1,15],
 ['Bei welcher Firma führt ein Pfeil wie ein Lächeln von „a“ nach „z“?',['eBay','Amazon','Zalando','Otto'],1,15],
 ['Welche App zeigt einen weißen Papierflieger auf blauem Grund?',['Telegram','Messenger','Skype','Signal'],0,15]]);

[['Sportart','Fußball'],['Sportart','Basketball'],['Essen','Schokolade'],['Natur','Regenbogen'],['Feier','Geburtstag'],
 ['Person','Weihnachtsmann'],['Ort','Schwimmbad'],['Schule','Taschenrechner'],['Schule','Hausaufgaben'],['Schule','Klassenarbeit'],
 ['Fahrzeug','Fahrrad'],['Bauwerk','Eiffelturm'],['Redewendung','Tomaten auf den Augen haben'],['Redewendung','Den Nagel auf den Kopf treffen'],
 ['Redewendung','Ins Fettnäpfchen treten'],['Redewendung','Die Daumen drücken'],['Redewendung','Schwein gehabt'],
 ['Redewendung','Hals- und Beinbruch',['Hals und Beinbruch']],['Redewendung','Alles in Butter'],['Redewendung','Auf Wolke sieben schweben',['Auf Wolke 7 schweben']]]
 .forEach(([h,sol,alt])=>P.push({t:'vow',cat:'Konsonanten-Chaos',q:h,sol:[sol].concat(alt||[]),s:45}));

[['🦒',['Zebra','Giraffe','Kamel','Pferd'],1],['🐘',['Nashorn','Nilpferd','Elefant','Tapir'],2],['🦩',['Storch','Flamingo','Pelikan','Papagei'],1],
 ['🐙',['Qualle','Oktopus','Seestern','Hummer'],1],['🦔',['Igel','Maulwurf','Biber','Stachelschwein'],0],['🐧',['Pinguin','Papageitaucher','Möwe','Ente'],0],
 ['🦓',['Pferd','Zebra','Esel','Okapi'],1],['🍍',['Mango','Ananas','Kokosnuss','Papaya'],1],['🥨',['Croissant','Brezel','Donut','Bagel'],1],
 ['🍉',['Kiwi','Wassermelone','Gurke','Apfel'],1],['🌵',['Kaktus','Palme','Aloe vera','Tanne'],0],['🚲',['Roller','Fahrrad','Motorrad','Skateboard'],1],
 ['🚁',['Flugzeug','Drohne','Hubschrauber','Rakete'],2],['⚽',['Volleyball','Fußball','Handball','Basketball'],1],['🏀',['Basketball','Volleyball','Tennisball','Handball'],0],
 ['🎸',['Geige','Gitarre','Cello','Harfe'],1],['⏰',['Wecker','Kompass','Waage','Telefon'],0],['🔭',['Mikroskop','Teleskop','Kamera','Fernglas'],1],
 ['🗽',['Eiffelturm','Freiheitsstatue','Christusstatue','Big Ben'],1],['🌋',['Berg','Vulkan','Gletscher','Wüste'],1]]
 .forEach(([e,a,c],i)=>P.push({t:'pic',cat:'Bilderrätsel',q:'Was ist auf dem Bild?',a,c,s:30,img:e,fx:i%2?'zoom':'pix'}));

[['Wie hoch ist der Eiffelturm mit Antennen?',330,'m'],['Wie viele Knochen hat ein erwachsener Mensch?',206,'Knochen'],
 ['Wie lang ist die Chinesische Mauer mit allen Abschnitten?',21196,'km'],['Wie viele Tasten hat ein normales Klavier?',88,'Tasten'],
 ['Wie hoch ist die Zugspitze?',2962,'m'],['Wie viele Länder gehören zur Europäischen Union (Stand 2024)?',27,'Länder'],
 ['In welchem Jahr betraten die ersten Menschen den Mond?',1969,''],['Wie lang ist ein Marathon in Metern?',42195,'m'],
 ['Wie oft schlägt das Herz eines Erwachsenen in Ruhe etwa pro Minute?',70,'Schläge'],['Wie weit ist der Mond im Durchschnitt von der Erde entfernt?',384400,'km'],
 ['Wie viele Stufen führen im Eiffelturm bis zur Spitze?',1665,'Stufen'],['Wie lang ist ein Fußballfeld bei einer WM?',105,'m'],
 ['Wie lang ist der Äquator?',40075,'km'],['Wie tief ist der Marianengraben an seiner tiefsten Stelle?',10994,'m'],
 ['Wie viele Sekunden hat ein Tag?',86400,'Sekunden'],['Wie hoch ist der Burj Khalifa in Dubai?',828,'m'],
 ['Wie viele Felder hat ein Schachbrett?',64,'Felder'],['Wie hoch hängt ein Basketballkorb?',305,'cm'],
 ['Wie viele Liter Blut hat ein Erwachsener etwa?',5,'Liter'],['In welchem Jahr fand die erste Fußball-WM statt?',1930,'']]
 .forEach(([q,v,u])=>P.push({t:'est',cat:'Schätzfragen',q,v,u,s:30}));

[['der Eiffelturm',48.8584,2.2945],['die Freiheitsstatue',40.6892,-74.0445],['der Mount Everest',27.9881,86.925],['der Kilimandscharo',-3.0674,37.3556],
 ['das Opernhaus von Sydney',-33.8568,151.2153],['die Chinesische Mauer bei Peking',40.3588,116.0201],['die Pyramiden von Gizeh',29.9792,31.1342],
 ['Machu Picchu',-13.1631,-72.545],['das Kolosseum',41.8902,12.4922],['die Christusstatue in Rio de Janeiro',-22.9519,-43.2105],
 ['das Taj Mahal',27.1751,78.0421],['der Big Ben',51.5007,-0.1246],['die Zugspitze',47.4211,10.9853],['das Brandenburger Tor',52.5163,13.3777],
 ['der Grand Canyon',36.1069,-112.1129],['die Niagarafälle',43.0962,-79.0377],['der Uluru (Ayers Rock)',-25.3444,131.0369],
 ['der Mont Blanc',45.8326,6.8652],['der Tafelberg in Kapstadt',-33.9628,18.4098],['der Fuji',35.3606,138.7274]]
 .forEach(([p,lat,lon])=>P.push({t:'map',cat:'Ortung',q:'Wo liegt '+p+'?',lat,lon,s:45}));

/* Wer bin ich? – Hinweise vom schwersten zum leichtesten */
[['Welches Tier bin ich?',['Ich bin ein Säugetier.','Ich lebe in Afrika oder Asien.','Ich bin das größte Landtier der Erde.','Ich habe einen Rüssel.'],['Elefant']],
 ['Welches Bauwerk bin ich?',['Ich wurde 1889 für eine Weltausstellung gebaut.','Ich bin aus Eisen und über 300 m hoch.','Eigentlich sollte ich nach 20 Jahren wieder abgerissen werden.','Ich stehe in Paris.'],['Eiffelturm','Der Eiffelturm']],
 ['Wer bin ich?',['Ich war Physiker.','Ich wurde 1879 in Ulm geboren.','1921 bekam ich den Nobelpreis.','Meine berühmteste Formel ist E = mc².'],['Albert Einstein','Einstein']],
 ['Welcher Planet bin ich?',['Ich habe zwei kleine Monde.','Auf mir steht der höchste Vulkan des Sonnensystems.','Mehrere Roboterfahrzeuge erkunden mich.','Man nennt mich den Roten Planeten.'],['Mars']],
 ['Welches Obst bin ich?',['Ich wachse in den Tropen.','Ich enthalte viel Kalium.','Ich wachse in Büscheln an einer Staude.','Ich bin krumm und meistens gelb.'],['Banane','Bananen']],
 ['Welcher Gegenstand bin ich?',['Ich passe in die Hosentasche.','Ich habe meistens mehrere Kameras.','Ich muss regelmäßig an die Steckdose.','Mit mir telefoniert man und surft im Internet.'],['Smartphone','Handy','Mobiltelefon']],
 ['Welches Tier bin ich?',['Ich bin ein Vogel.','Ich kann nicht fliegen.','Ich bin ein hervorragender Schwimmer.','Die meisten von uns leben auf der Südhalbkugel, zum Beispiel in der Antarktis.'],['Pinguin','Kaiserpinguin']],
 ['Welches Land bin ich?',['Ich liege in Europa.','Meine Hauptstadt ist über 2500 Jahre alt.','Pizza und Pasta kommen von mir.','Auf der Landkarte sehe ich aus wie ein Stiefel.'],['Italien']],
 ['Wer bin ich?',['Ich war ein Dichter.','Ich lebte lange in Weimar.','Ich schrieb das Gedicht „Erlkönig“.','Mein bekanntestes Werk heißt „Faust“.'],['Goethe','Johann Wolfgang von Goethe','Johann Wolfgang Goethe']],
 ['Welches Organ bin ich?',['Ich bin ungefähr so groß wie eine Faust.','Ich arbeite ein Leben lang ohne Pause.','Ich bestehe aus vier Kammern.','Ich pumpe das Blut durch den Körper.'],['Herz','Das Herz']],
 ['Welches Videospiel bin ich?',['Ich bin eines der meistverkauften Spiele aller Zeiten.','In mir kann man überleben oder kreativ bauen.','Nachts kommen Zombies und Creeper.','Alles in mir besteht aus Blöcken.'],['Minecraft']],
 ['Welche Stadt bin ich?',['Ich bin die größte Stadt meines Landes.','Ich war fast 30 Jahre lang durch eine Mauer geteilt.','Hier steht das Brandenburger Tor.','Ich bin die Hauptstadt Deutschlands.'],['Berlin']],
 ['Welches chemische Element bin ich?',['Mein Zeichen ist ein einzelner Buchstabe.','Ich bin farblos und geruchlos.','Pflanzen geben mich bei der Fotosynthese ab.','Ohne mich könntet ihr nicht atmen.'],['Sauerstoff']],
 ['Welches Musikinstrument bin ich?',['In mir schlagen kleine Hämmer auf Saiten.','Ich habe 88 Tasten.','Meine Tasten sind schwarz und weiß.','Man spielt mich mit zwei Händen, oft im Sitzen.'],['Klavier','Piano','Flügel']],
 ['Welche Sportart bin ich?',['Ich wurde 1891 in den USA erfunden.','Bei mir gibt es Würfe für 1, 2 oder 3 Punkte.','Fünf Spieler pro Team stehen auf dem Feld.','Der Ball muss in einen Korb in 3,05 m Höhe.'],['Basketball']],
 ['Welches Tier bin ich?',['Ich bin ein Reptil.','Ich kann meine Augen unabhängig voneinander bewegen.','Ich fange Insekten mit meiner langen Zunge.','Ich kann meine Farbe wechseln.'],['Chamäleon','Chamaeleon']],
 ['Welcher Fluss bin ich?',['Ich entspringe in der Schweiz.','Ich bilde einen Teil der Grenze zwischen Deutschland und Frankreich.','Ich fließe durch Köln und Düsseldorf.','An meinem Ufer steht der Loreley-Felsen.'],['Rhein','Der Rhein']],
 ['Was bin ich?',['Ich bin ein Eingabegerät.','Ich wurde in den 1960er-Jahren erfunden.','Ich habe meist zwei Tasten und ein Rad.','Ich heiße so wie ein kleines Tier.'],['Maus','Computermaus','Computer-Maus']],
 ['Wer bin ich?',['Ich lebte vor über 500 Jahren in Italien.','Ich war Maler, Erfinder und Forscher.','Ich zeichnete Pläne für Flugmaschinen.','Ich malte die „Mona Lisa“.'],['Leonardo da Vinci','Leonardo','da Vinci']],
 ['Was bin ich?',['Ich bin ein Naturschauspiel.','Ich entstehe, wenn Sonnenlicht in Wassertropfen gebrochen wird.','Ihr seht mich nur, wenn die Sonne hinter euch steht.','Ich bin ein bunter Bogen am Himmel.'],['Regenbogen','Ein Regenbogen']]]
 .forEach(([q,hints,sol])=>P.push({t:'who',cat:'Wer bin ich?',q,hints,sol,s:60}));

/* Zeitstrahl – Ereignisse in richtiger Reihenfolge (Jahr | Ereignis) */
const ZT='Bringt die Ereignisse in die richtige Reihenfolge – das früheste zuerst.';
[['Erfindungen: Was kam zuerst?',[['um 1450','Buchdruck mit beweglichen Lettern'],['1608','Fernrohr'],['1769','Dampfmaschine von James Watt'],['1876','Telefon'],['1960','Laser']]],
 ['Raumfahrt',[['1957','Sputnik 1, erster Satellit'],['1961','Juri Gagarin, erster Mensch im All'],['1969','Erste Mondlandung'],['1981','Erster Flug eines Space Shuttles'],['1998','Erstes Modul der ISS im All']]],
 ['Deutsche Geschichte',[['1871','Gründung des Deutschen Kaiserreichs'],['1919','Weimarer Republik'],['1949','Gründung der Bundesrepublik Deutschland'],['1961','Bau der Berliner Mauer'],['1990','Deutsche Wiedervereinigung']]],
 ['Antike',[['um 2560 v. Chr.','Bau der Cheops-Pyramide'],['776 v. Chr.','Erste überlieferte Olympische Spiele'],['753 v. Chr.','Gründung Roms (Sage)'],['44 v. Chr.','Ermordung von Julius Cäsar'],['79 n. Chr.','Vesuv verschüttet Pompeji']]],
 ['Entdecker',[['1492','Kolumbus erreicht Amerika'],['1498','Vasco da Gama findet den Seeweg nach Indien'],['1519','Magellans Weltumsegelung beginnt'],['1770','James Cook erreicht Australien'],['1911','Amundsen erreicht den Südpol']]],
 ['Computer und Internet',[['1941','Konrad Zuses Rechner Z3'],['1971','Erster Mikroprozessor'],['1991','Erste Webseite im World Wide Web'],['1998','Gründung von Google'],['2007','Erstes iPhone']]],
 ['Gaming',[['1972','Pong'],['1989','Game Boy'],['1994','Erste PlayStation'],['2011','Minecraft (Vollversion)'],['2017','Fortnite']]],
 ['Social Media',[['2004','Facebook'],['2005','YouTube'],['2009','WhatsApp'],['2010','Instagram'],['2011','Snapchat']]],
 ['Erfolge der deutschen Fußball-Nationalmannschaft der Männer',[['1954','Weltmeister in Bern'],['1974','Weltmeister im eigenen Land'],['1990','Weltmeister in Rom'],['1996','Europameister in England'],['2014','Weltmeister in Rio de Janeiro']]],
 ['Wissenschaft',[['1895','Röntgen entdeckt die X-Strahlen'],['1905','Einsteins Relativitätstheorie'],['1928','Entdeckung des Penicillins'],['1953','Struktur der DNA entschlüsselt'],['1996','Klonschaf Dolly']]],
 ['Musik',[['1685','Geburt von Johann Sebastian Bach'],['1756','Geburt von Wolfgang Amadeus Mozart'],['1770','Geburt von Ludwig van Beethoven'],['1887','Grammophon und Schallplatte'],['1962','Erste Single der Beatles']]],
 ['Verkehr',[['1835','Erste deutsche Eisenbahn Nürnberg–Fürth'],['1886','Erstes Auto von Carl Benz'],['1903','Erster Motorflug der Brüder Wright'],['1932','Erste Autobahn Köln–Bonn'],['1991','ICE im Linienverkehr']]],
 ['Erdgeschichte',[['vor 4,6 Mrd. Jahren','Die Erde entsteht'],['vor ca. 3,5 Mrd. Jahren','Erste Lebewesen'],['vor ca. 230 Mio. Jahren','Erste Dinosaurier'],['vor 66 Mio. Jahren','Aussterben der Dinosaurier'],['vor ca. 300 000 Jahren','Erste Menschen unserer Art']]],
 ['Mittelalter und frühe Neuzeit',[['800','Karl der Große wird Kaiser'],['1215','Magna Carta in England'],['1347','Die Pest erreicht Europa'],['1517','Luthers 95 Thesen'],['1618','Beginn des Dreißigjährigen Kriegs']]],
 ['Weltgeschichte',[['1776','Unabhängigkeitserklärung der USA'],['1789','Sturm auf die Bastille'],['1918','Ende des Ersten Weltkriegs'],['1945','Ende des Zweiten Weltkriegs'],['1992','Vertrag von Maastricht (EU)']]],
 ['Erfindungen im Alltag',[['1817','Laufmaschine von Karl Drais'],['1879','Glühbirne von Edison'],['1923','Erste Radiosendung in Deutschland'],['1967','Farbfernsehen in Deutschland'],['1982','Musik-CD']]],
 ['Berühmte Bauwerke',[['1248','Baubeginn des Kölner Doms'],['1886','Freiheitsstatue'],['1889','Eiffelturm'],['1931','Empire State Building'],['2010','Burj Khalifa']]],
 ['Olympische Sommerspiele',[['1896','Athen: erste Spiele der Neuzeit'],['1936','Berlin'],['1972','München'],['2008','Peking'],['2024','Paris']]],
 ['Berühmte Forscher: Wer wurde zuerst geboren?',[['1452','Leonardo da Vinci'],['1564','Galileo Galilei'],['1643','Isaac Newton'],['1879','Albert Einstein'],['1942','Stephen Hawking']]],
 ['Nachrichten übermitteln',[['1840','Erste Briefmarke'],['1844','Erstes Telegramm per Morsecode'],['1971','Erste E-Mail'],['1973','Erstes Handy-Telefonat'],['1992','Erste SMS']]]]
 .forEach(([title,it])=>P.push({t:'ord',cat:'Zeitstrahl',q:title+': '+ZT,it:it.map(([y,e])=>({y,e})),s:45}));

/* Richtige Antwort auf A–D verteilen (fest, damit die Reihenfolge immer gleich ist) */
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
P.forEach(q=>{if(!q.a)return;const ok=q.a[q.c];for(let i=q.a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[q.a[i],q.a[j]]=[q.a[j],q.a[i]]}q.c=q.a.indexOf(ok)});

window.QUIZ_POOL={name:'Großer Fragenpool',d:{qs:P}};
})();
