/* Fragenpool für das Quiz: 13 Rubriken mit je 40 Fragen (20 Grundfragen + 20 schwierigere aus der Erweiterung Dez. 2026).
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

/* ===== Erweiterung Dezember 2026: je 20 weitere, schwierigere Fragen pro Rubrik (Niveau 12–18 Jahre) ===== */
add('Allgemeinwissen',[
 ['Wie viele Chromosomen hat eine normale menschliche Körperzelle?',['23','44','46','48'],2],
 ['Welches Organ bildet das Hormon Insulin?',['Leber','Bauchspeicheldrüse','Niere','Milz'],1],
 ['Wer beschrieb 1687 das Gesetz der Schwerkraft?',['Galileo Galilei','Isaac Newton','Johannes Kepler','Nikolaus Kopernikus'],1],
 ['Wie heißt das vom Volk gewählte Parlament der Bundesrepublik Deutschland?',['Bundesrat','Bundestag','Bundesversammlung','Landtag'],1],
 ['Wer wählt in Deutschland den Bundeskanzler oder die Bundeskanzlerin?',['Das Volk direkt','Der Bundestag','Der Bundesrat','Der Bundespräsident'],1],
 ['Welches Element hat das chemische Zeichen „Fe“?',['Fluor','Eisen','Phosphor','Blei'],1],
 ['Welcher Komponist schrieb trotz Taubheit die Melodie der „Ode an die Freude“?',['Mozart','Beethoven','Bach','Haydn'],1],
 ['Aus welcher Sprache stammt das Wort „Demokratie“?',['Latein','Griechisch','Arabisch','Französisch'],1],
 ['In welchem Jahr endete der Zweite Weltkrieg in Europa?',['1944','1945','1946','1949'],1],
 ['Was gibt die Einheit „Hertz“ an?',['Stromstärke','Frequenz','Leistung','Druck'],1],
 ['Wie heißt die kleinste lebende Einheit aller Lebewesen?',['Atom','Zelle','Molekül','Organ'],1],
 ['Welcher Farbstoff macht Blätter grün?',['Chlorophyll','Hämoglobin','Melanin','Keratin'],0],
 ['Wer schrieb das Drama „Die Räuber“?',['Johann Wolfgang von Goethe','Friedrich Schiller','Gotthold Ephraim Lessing','Bertolt Brecht'],1],
 ['Wie viele Sitze hat der Bundestag seit der Wahl 2025?',['598','630','709','736'],1],
 ['Wie lange dauert eine Wahlperiode des Bundestags?',['3 Jahre','4 Jahre','5 Jahre','6 Jahre'],1],
 ['Welche Blutgefäße führen das Blut vom Herzen weg?',['Venen','Arterien','Kapillaren','Lymphgefäße'],1],
 ['Welcher Planet dreht sich entgegengesetzt zu den meisten anderen Planeten um sich selbst?',['Mars','Venus','Merkur','Jupiter'],1],
 ['Welche Organisation ernennt Stätten zum „Welterbe“?',['UNICEF','UNESCO','WHO','NATO'],1],
 ['Was ist die Hauptaufgabe der roten Blutkörperchen?',['Krankheitserreger abwehren','Sauerstoff transportieren','Wunden verschließen','Hormone bilden'],1],
 ['Welches Gericht prüft, ob Gesetze mit dem Grundgesetz vereinbar sind?',['Bundesgerichtshof','Bundesverfassungsgericht','Europäischer Gerichtshof','Amtsgericht'],1]]);

add('Gaming',[
 ['Welchen Endgegner besiegt man in Minecraft im „End“?',['Wither','Enderdrache','Warden','Ghast'],1],
 ['Welches Studio entwickelte „The Witcher 3“?',['Ubisoft','CD Projekt Red','Bethesda','Rockstar Games'],1],
 ['In welcher fiktiven Stadt spielt „GTA V“?',['Vice City','Liberty City','Los Santos','San Fierro'],2],
 ['Wie heißt die Spielwährung in „Fortnite“?',['V-Bucks','Robux','Coins','Juwelen'],0],
 ['Welches Pokémon hat die Nummer 1 im Pokédex?',['Pikachu','Bisasam','Mew','Glumanda'],1],
 ['Welches Spiel wurde bei den Game Awards 2023 „Spiel des Jahres“?',['Zelda: Tears of the Kingdom','Baldur’s Gate 3','Alan Wake 2','Marvel’s Spider-Man 2'],1],
 ['Wie heißt Links Pferd in „The Legend of Zelda“?',['Epona','Navi','Midna','Impa'],0],
 ['Wofür steht die Abkürzung „NPC“?',['New Player Character','Non-Player Character','Network Play Console','No Points Collected'],1],
 ['In welchem Spiel erkundet man die Unterwasserstadt „Rapture“?',['Subnautica','BioShock','Half-Life','Dead Space'],1],
 ['Wie heißt der Erfinder von Minecraft, bekannt als „Notch“?',['Markus Persson','Jens Bergensten','Gabe Newell','Hideo Kojima'],0],
 ['Welche Firma betreibt die Spieleplattform „Steam“?',['Epic Games','Valve','Electronic Arts','Activision'],1],
 ['Wofür steht „FPS“, wenn es um die Bildwiederholrate geht?',['Frames per Second','First Person Shooter','Fast Play Speed','Full Pixel Size'],0],
 ['Welchen dieser Pokémon-Typen gibt es NICHT?',['Fee','Drache','Licht','Geist'],2],
 ['Wer erfand „Super Mario“ und „The Legend of Zelda“?',['Hideo Kojima','Shigeru Miyamoto','Satoru Iwata','Hironobu Sakaguchi'],1],
 ['In welchem Spiel muss man den gegnerischen „Nexus“ zerstören?',['Dota 2','League of Legends','Overwatch','Valorant'],1],
 ['Welches ist das meistverkaufte Videospiel aller Zeiten?',['GTA V','Minecraft','Tetris','Wii Sports'],1],
 ['In welchem Jahr erschien das erste „Super Mario Bros.“?',['1981','1985','1990','1993'],1],
 ['Wie heißt der Held der „Half-Life“-Reihe?',['Gordon Freeman','Master Chief','Marcus Fenix','Nathan Drake'],0],
 ['In welchem Spiel bekommt man nach dem Ausscheiden im „Gulag“ eine zweite Chance?',['Fortnite','Call of Duty: Warzone','Apex Legends','PUBG'],1],
 ['In welcher Spielereihe fährt man auf der „Regenbogen-Boulevard“-Strecke?',['Mario Kart','F-Zero','Crash Team Racing','Sonic Racing'],0]]);

add('Social Media',[
 ['Was regelt die DSGVO?',['Den Schutz personenbezogener Daten','Die Geschwindigkeit des Internets','Den Jugendschutz im Fernsehen','Das Urheberrecht für Musik'],0],
 ['Was ist „Phishing“?',['Gefälschte Nachrichten, die an Passwörter oder Daten kommen wollen','Ein Angelspiel','Besonders schnelles Herunterladen','Ein Fotofilter'],0],
 ['Was ist ein „Deepfake“?',['Ein mit KI gefälschtes Video, Bild oder Tonstück','Ein sehr tiefer Bass','Ein gelöschtes Konto','Ein verstecktes Profil'],0],
 ['Was beschreibt eine „Filterblase“?',['Man sieht vor allem Inhalte, die zur eigenen Meinung passen','Ein Foto mit Weichzeichner','Einen Spamfilter im Postfach','Einen geschlossenen Gruppenchat'],0],
 ['Wofür steht „2FA“?',['Zwei-Faktor-Authentifizierung','Zwei Freunde anfragen','Zweite Foto-Ansicht','Zwei-Fenster-Ansicht'],0],
 ['Was bedeutet „Doxing“?',['Private Daten einer Person ohne Erlaubnis veröffentlichen','Dokumente einscannen','Ein Video schneiden','Freunde blockieren'],0],
 ['Was besagt das „Recht am eigenen Bild“?',['Fotos von Personen darf man meist nur mit Einwilligung posten','Jeder darf alle Fotos posten','Nur Profis dürfen fotografieren','Jedes Bild braucht ein Wasserzeichen'],0],
 ['Was versteht man unter „Cybergrooming“?',['Erwachsene erschleichen sich online gezielt das Vertrauen von Kindern','Ein Schmink-Tutorial','Das Aufräumen des eigenen Feeds','Einen Gaming-Trick'],0],
 ['Was ist ein „Social Bot“?',['Ein Konto, das automatisch von einem Programm gesteuert wird','Ein Moderator','Ein Werbevertrag','Ein gelöschter Beitrag'],0],
 ['Was ist ein „Shitstorm“?',['Eine Welle von Empörung und Kritik im Netz','Ein Unwetter-Video','Ein Angriff auf einen Server','Ein Tanz-Trend'],0],
 ['Was bedeutet die Kennzeichnung „Anzeige“ bei einem Influencer-Post?',['Der Beitrag ist bezahlt oder gesponsert','Der Beitrag ist besonders beliebt','Der Beitrag wurde gemeldet','Der Beitrag ist nur für Freunde'],0],
 ['Was bedeutet „FOMO“?',['Die Angst, etwas zu verpassen','Ein neuer Messenger','Ein Fotoformat','Ein Gaming-Clan'],0],
 ['Was ist eine „Echokammer“ im Netz?',['Ein Raum, in dem sich Gleichgesinnte nur gegenseitig bestätigen','Ein Tonstudio','Ein Filter für Sprachnachrichten','Ein Bluetooth-Lautsprecher'],0],
 ['Welche Plattform startete Meta 2023 als Konkurrenz zu X?',['Mastodon','Threads','Bluesky','BeReal'],1],
 ['Was speichert ein „Cookie“ beim Surfen?',['Informationen über deinen Besuch auf einer Webseite','Viren','Dein WLAN-Passwort','Werbeblocker-Listen'],0],
 ['Was ist „Catfishing“?',['Sich online mit einer falschen Identität ausgeben','Fische im Netz verkaufen','Ein Katzenvideo-Trend','Ein Angelspiel'],0],
 ['Was macht ein Passwort am sichersten?',['Länge und Zufälligkeit','Das eigene Geburtsdatum','Der Name des Haustiers','Eine einfache Folge wie „123456“'],0],
 ['Was bedeutet „Ghosting“?',['Den Kontakt plötzlich und ohne Erklärung abbrechen','Unsichtbar online sein','Einen Gruselfilter benutzen','Ein Konto löschen'],0],
 ['Was ist ein „Troll“ im Internet?',['Jemand, der absichtlich provoziert und Streit sucht','Ein Moderator','Eine Spielfigur','Ein Virenscanner'],0],
 ['Wie heißt das EU-Gesetz, das große Plattformen seit 2024 verpflichtet, gegen illegale Inhalte vorzugehen?',['Digital Services Act','Data Protection Act','Cyber Security Act','Internet Freedom Act'],0]]);

add('Mathematik',[
 ['Löse: 3x − 7 = 11',['x = 4','x = 5','x = 6','x = 7'],2,30],
 ['(−2)⁴ = ?',['−16','−8','8','16'],3],
 ['2⁻³ = ?',['−8','−6','1/8','1/6'],2],
 ['Welche Lösungen hat x² = 49?',['nur x = 7','x = 7 und x = −7','x = 24,5','keine'],1],
 ['Die Katheten eines rechtwinkligen Dreiecks sind 6 cm und 8 cm lang. Wie lang ist die Hypotenuse?',['10 cm','12 cm','14 cm','48 cm'],0,30],
 ['Ein Preis von 80 € steigt um 25 % und sinkt danach um 25 %. Wie hoch ist er jetzt?',['80 €','75 €','70 €','85 €'],1,30],
 ['Wie groß ist die Wahrscheinlichkeit, mit zwei Würfeln einen Sechserpasch zu werfen?',['1/6','1/12','1/36','1/18'],2,30],
 ['Was ist die Ableitung von f(x) = x³?',['3x²','x²','3x','x⁴/4'],0],
 ['Welche Steigung hat die Gerade y = −2x + 5?',['5','−2','2','−5'],1],
 ['log₁₀(1000) = ?',['2','3','10','100'],1],
 ['Welches Volumen hat ein Würfel mit 3 cm Kantenlänge?',['9 cm³','18 cm³','27 cm³','54 cm³'],2],
 ['Wie viele Diagonalen hat ein Sechseck?',['6','8','9','12'],2,30],
 ['Wie berechnet man den Flächeninhalt eines Kreises mit Radius r?',['2πr','πr²','πd','2r²'],1],
 ['(a + b)² = ?',['a² + b²','a² + 2ab + b²','2a + 2b','a² − 2ab + b²'],1],
 ['Auf wie viele Arten kann man 4 Personen nebeneinander aufstellen?',['4','12','16','24'],3,30],
 ['Welche Zahl ist KEINE Primzahl?',['29','31','51','53'],2],
 ['sin(30°) = ?',['0','0,5','√2/2','1'],1],
 ['0,2 · 0,3 = ?',['0,6','0,06','0,006','6'],1],
 ['1000 € werden 2 Jahre lang mit 10 % Zinseszins angelegt. Wie viel Geld ist es danach?',['1200 €','1210 €','1100 €','1221 €'],1,30],
 ['Wo liegt der Scheitelpunkt von f(x) = (x − 3)² + 2?',['(3 | 2)','(−3 | 2)','(3 | −2)','(2 | 3)'],0,30]]);

add('Geografie',[
 ['Wie heißt die Hauptstadt von Neuseeland?',['Auckland','Wellington','Christchurch','Queenstown'],1],
 ['Welches Land hat mit seinen Überseegebieten die meisten Zeitzonen?',['Russland','USA','Frankreich','China'],2],
 ['Welcher Staat liegt vollständig innerhalb Italiens?',['Monaco','San Marino','Andorra','Liechtenstein'],1],
 ['Welches ist die größte Insel der Erde (Australien zählt als Kontinent)?',['Borneo','Grönland','Madagaskar','Neuguinea'],1],
 ['Wie heißt die Hauptstadt von Brasilien?',['Rio de Janeiro','São Paulo','Brasília','Salvador'],2],
 ['Welcher Fluss fließt durch Hamburg?',['Weser','Elbe','Ems','Oder'],1],
 ['Welches ist der tiefste See der Erde?',['Kaspisches Meer','Baikalsee','Tanganjikasee','Oberer See'],1],
 ['In welchem Land liegt die Atacama-Wüste?',['Peru','Chile','Argentinien','Mexiko'],1],
 ['Welche Meerenge trennt Europa und Afrika?',['Bosporus','Straße von Gibraltar','Ärmelkanal','Straße von Messina'],1],
 ['Welches deutsche Bundesland ist flächenmäßig das größte?',['Niedersachsen','Bayern','Baden-Württemberg','Nordrhein-Westfalen'],1],
 ['Wie heißt die Hauptstadt von Nigeria?',['Lagos','Abuja','Accra','Kano'],1],
 ['Welche Linie teilt die Erde in Nord- und Südhalbkugel?',['Nullmeridian','Äquator','Wendekreis des Krebses','Nördlicher Polarkreis'],1],
 ['Durch welchen Londoner Stadtteil verläuft der Nullmeridian?',['Greenwich','Westminster','Camden','Chelsea'],0],
 ['Welches ist der längste Fluss Europas?',['Donau','Wolga','Rhein','Dnepr'],1],
 ['Welches dieser Länder hat keinen Zugang zum Meer?',['Portugal','Bolivien','Chile','Kroatien'],1],
 ['Wie heißt die Landeshauptstadt von Sachsen-Anhalt?',['Halle (Saale)','Magdeburg','Dessau','Erfurt'],1],
 ['Auf welchem Kontinent gibt es die meisten Staaten?',['Asien','Afrika','Europa','Südamerika'],1],
 ['Welches Gebirge gilt traditionell als Grenze zwischen Europa und Asien?',['Kaukasus','Ural','Karpaten','Himalaya'],1],
 ['Welche Stadt ist Sitz der Schweizer Regierung?',['Zürich','Bern','Genf','Basel'],1],
 ['In welchem Ozean liegen die Malediven?',['Pazifik','Indischer Ozean','Atlantik','Arktischer Ozean'],1]]);

[['ru',['Slowakei','Russland','Serbien','Slowenien'],1],['hu',['Italien','Ungarn','Bulgarien','Iran'],1],
 ['lu',['Niederlande','Luxemburg','Frankreich','Paraguay'],1],['ee',['Finnland','Estland','Lettland','Litauen'],1],
 ['lt',['Bolivien','Litauen','Ghana','Äthiopien'],1],['bg',['Ungarn','Bulgarien','Italien','Weißrussland'],1],
 ['ro',['Tschad','Rumänien','Moldau','Andorra'],1],['ci',['Irland','Elfenbeinküste','Indien','Niger'],1],
 ['lv',['Österreich','Lettland','Kanada','Peru'],1],['is',['Norwegen','Island','Färöer','Finnland'],1],
 ['cn',['Vietnam','China','Nordkorea','Kirgisistan'],1],['vn',['China','Vietnam','Marokko','Türkei'],1],
 ['gb',['Australien','Vereinigtes Königreich','Neuseeland','Island'],1],['us',['Liberia','USA','Malaysia','Chile'],1],
 ['ar',['Uruguay','Argentinien','Guatemala','Nicaragua'],1],['in',['Niger','Indien','Irland','Elfenbeinküste'],1],
 ['cl',['Panama','Chile','Kuba','Puerto Rico'],1],['th',['Costa Rica','Thailand','Nordkorea','Frankreich'],1],
 ['co',['Ecuador','Kolumbien','Venezuela','Rumänien'],1],['jm',['Südafrika','Jamaika','Brasilien','Tansania'],1]]
 .forEach(([f,a,c])=>P.push({t:'mc',cat:'Flaggen',q:'Zu welchem Land gehört diese Flagge?',a,c,s:15,img:'flag:'+f}));

add('Logos',[
 ['Welche Automarke hat ein rundes Logo mit blau-weißen Vierteln?',['Audi','BMW','Opel','Peugeot'],1,20],
 ['Welche Automarke hat einen waagerechten Blitz im Kreis?',['Opel','Škoda','Renault','Citroën'],0,20],
 ['Welche Automarke zeigt einen aufgerichteten Löwen?',['Peugeot','Renault','Ford','Fiat'],0,20],
 ['Welche Automarke hat eine Raute als Logo?',['Citroën','Renault','Mitsubishi','Seat'],1,20],
 ['Welche Automarke hat zwei übereinanderliegende Winkel als Logo?',['Citroën','Chevrolet','Peugeot','Mazda'],0,20],
 ['Welche Automarke hat drei rote Rauten, die zusammen ein Dreieck bilden?',['Mitsubishi','Toyota','Honda','Suzuki'],0,20],
 ['Welche Automarke zeigt im Wappen ein springendes Pferd und rot-schwarze Streifen?',['Ferrari','Porsche','Mercedes-Benz','Lamborghini'],1,20],
 ['Welches Unternehmen hat eine gelb-rote Muschel im Logo?',['Shell','BP','Aral','Esso'],0,20],
 ['Welches Unternehmen hat ein schwarzes Posthorn auf gelbem Grund im Logo?',['Deutsche Post','Hermes','UPS','GLS'],0,20],
 ['Welche Fluggesellschaft hat einen fliegenden Kranich im Logo?',['Lufthansa','Eurowings','Condor','Air France'],0,20],
 ['Für welches Betriebssystem ist der Pinguin „Tux“ das Maskottchen?',['Windows','Linux','Android','macOS'],1,20],
 ['Welches Betriebssystem hat einen grünen Roboter als Logo?',['iOS','Android','Linux','Windows'],1,20],
 ['Welcher Browser zeigt einen Fuchs, der sich um eine Weltkugel legt?',['Chrome','Firefox','Safari','Opera'],1,20],
 ['Welcher Browser hat einen Kompass als Symbol?',['Safari','Edge','Firefox','Opera'],0,20],
 ['Welche Plattform hat einen kleinen weißen Außerirdischen auf orangefarbenem Grund als Logo?',['Reddit','Discord','Twitch','Tumblr'],0,20],
 ['Welche Plattform hat eine lila Sprechblase mit zwei senkrechten Strichen als Logo?',['Discord','Twitch','Viber','Microsoft Teams'],1,20],
 ['Welche App hat ein Logo, das an ein lächelndes Controller-Gesicht auf Blau-Lila erinnert?',['Discord','Steam','Twitch','Skype'],0,20],
 ['Welche Uhrenmarke hat eine goldene Krone im Logo?',['Rolex','Omega','Swatch','Casio'],0,20],
 ['Bei welcher Sportmarke ist der geschwungene „Formstrip“ an der Schuhseite das Markenzeichen?',['Nike','Puma','Asics','New Balance'],1,20],
 ['Welche Getränkemarke zeigt zwei rote Stiere vor einer gelben Sonne?',['Monster','Red Bull','Rockstar','Burn'],1,20]]);

[['Redewendung','Jemandem einen Bären aufbinden'],['Redewendung','Etwas auf die lange Bank schieben'],['Redewendung','Mit jemandem ein Hühnchen rupfen'],
 ['Redewendung','Den Teufel an die Wand malen'],['Redewendung','Die Katze im Sack kaufen'],['Redewendung','Jemandem reinen Wein einschenken'],
 ['Redewendung','Sich ins eigene Fleisch schneiden'],['Sprichwort','Morgenstund hat Gold im Mund',['Morgenstunde hat Gold im Mund']],
 ['Sprichwort','Wer zuletzt lacht, lacht am besten'],['Biologie','Fotosynthese',['Photosynthese']],['Mathematik','Satz des Pythagoras'],
 ['Mathematik','Wahrscheinlichkeitsrechnung'],['Informatik','Verschlüsselung'],['Informatik','Algorithmus'],['Erdkunde','Kontinentaldrift'],
 ['Klima','Treibhauseffekt'],['Land','Elfenbeinküste'],['Hauptstadt','Kopenhagen'],['Film','Fluch der Karibik'],['Märchen','Rumpelstilzchen']]
 .forEach(([h,sol,alt])=>P.push({t:'vow',cat:'Konsonanten-Chaos',q:h,sol:[sol].concat(alt||[]),s:45}));

[['🦥',['Koala','Faultier','Lemur','Gürteltier'],1],['🦦',['Biber','Otter','Robbe','Bisamratte'],1],['🦘',['Känguru','Wombat','Erdmännchen','Springmaus'],0],
 ['🦚',['Fasan','Pfau','Truthahn','Paradiesvogel'],1],['🦭',['Seelöwe','Walross','Robbe','Seekuh'],2],['🦂',['Krebs','Skorpion','Tausendfüßer','Spinne'],1],
 ['🐡',['Kugelfisch','Seeigel','Barsch','Rochen'],0],['🦫',['Murmeltier','Biber','Otter','Nutria'],1],['🦬',['Yak','Bison','Gnu','Wasserbüffel'],1],
 ['🧭',['Uhr','Kompass','Barometer','Tachometer'],1],['🪗',['Dudelsack','Akkordeon','Mundharmonika','Orgel'],1],['🔬',['Teleskop','Mikroskop','Periskop','Lupe'],1],
 ['🧲',['Hufeisen','Magnet','Zange','Stimmgabel'],1],['⚓',['Anker','Haken','Dreizack','Kreuz'],0],['🪂',['Drachen','Fallschirm','Heißluftballon','Segeldrachen'],1],
 ['🛰️',['Raumstation','Satellit','Rakete','Teleskop'],1],['🗿',['Totempfahl','Moai-Statue der Osterinsel','Sphinx','Terrakotta-Krieger'],1],
 ['🧬',['Spirale','DNA-Doppelhelix','Wendeltreppe','Feder'],1],['🪐',['Jupiter','Saturn','Mond','Komet'],1],['🥑',['Mango','Avocado','Kiwi','Birne'],1]]
 .forEach(([e,a,c],i)=>P.push({t:'pic',cat:'Bilderrätsel',q:'Was ist auf dem Bild?',a,c,s:30,img:e,fx:i%2?'zoom':'pix'}));

[['Wie lang ist der Rhein?',1233,'km'],['Wie hoch ist der Kölner Dom?',157,'m'],
 ['Wie schnell breitet sich Schall in Luft bei 20 °C aus?',343,'m/s'],['Wie schnell ist das Licht im Vakuum?',299792,'km/s'],
 ['Wie viele Zeichen durfte ein Tweet ursprünglich höchstens haben?',140,'Zeichen'],['In welchem Jahr erschien der erste Harry-Potter-Band auf Englisch?',1997,''],
 ['Wie viele Staaten sind Mitglied der Vereinten Nationen?',193,'Staaten'],['Wie weit ist es Luftlinie von Berlin nach München?',504,'km'],
 ['Wie viele Kilokalorien hat eine Tafel Vollmilchschokolade (100 g) etwa?',535,'kcal'],['Wie hoch ist der Mount Everest?',8849,'m'],
 ['Wie lang ist die Donau?',2857,'km'],['Wie viele Menschen lebten 2024 auf der Erde?',8100,'Millionen'],
 ['Wie weit ist die Erde im Mittel von der Sonne entfernt?',150,'Millionen km'],['Wie heiß ist die Oberfläche der Sonne etwa?',5500,'°C'],
 ['Wie viele Byte hat ein Kibibyte (KiB)?',1024,'Byte'],['Wie tief ist der Bodensee an seiner tiefsten Stelle?',251,'m'],
 ['Wie lang ist das deutsche Autobahnnetz etwa?',13200,'km'],['In welchem Jahr ging Wikipedia online?',2001,''],
 ['Wie schwer ist ein ausgewachsener Afrikanischer Elefantenbulle etwa?',6000,'kg'],['Wie viele Einwohner hat Deutschland etwa (2024)?',84,'Millionen']]
 .forEach(([q,v,u])=>P.push({t:'est',cat:'Schätzfragen',q,v,u,s:30}));

[['Petra',30.3285,35.4444],['Angkor Wat',13.4125,103.867],['Stonehenge',51.1789,-1.8262],['Schloss Neuschwanstein',47.5576,10.7498],
 ['die Akropolis',37.9715,23.7257],['die Golden Gate Bridge',37.8199,-122.4783],['die Victoriafälle',-17.9243,25.8572],['Chichén Itzá',20.6843,-88.5678],
 ['die Osterinsel',-27.1127,-109.3497],['der Schiefe Turm von Pisa',43.723,10.3966],['die Sagrada Família',41.4036,2.1744],['der Kreml',55.752,37.6175],
 ['Reykjavík',64.1466,-21.9426],['die Hagia Sophia',41.0086,28.9802],['Timbuktu',16.7666,-3.0026],['der Aconcagua',-32.6532,-70.0109],
 ['Mount Rushmore',43.8791,-103.4591],['der Baikalsee',53.5587,108.165],['die Iguazú-Wasserfälle',-25.6953,-54.4367],['das Matterhorn',45.9763,7.6586]]
 .forEach(([p,lat,lon])=>P.push({t:'map',cat:'Ortung',q:'Wo liegt '+p+'?',lat,lon,s:45}));

[['Wer bin ich?',['Ich wurde 1867 in Warschau geboren.','Ich forschte in Paris.','Ich bekam als erster Mensch Nobelpreise in zwei verschiedenen Naturwissenschaften.','Ich entdeckte die Elemente Polonium und Radium.'],['Marie Curie','Curie','Marie Skłodowska-Curie','Marie Sklodowska Curie']],
 ['Wer bin ich?',['Ich wurde 1756 in Salzburg geboren.','Schon als Kind trat ich vor Königen auf.','Ich schrieb über 600 Werke und wurde nur 35 Jahre alt.','Zu meinen Opern gehört „Die Zauberflöte“.'],['Mozart','Wolfgang Amadeus Mozart']],
 ['Welches Land bin ich?',['Ich bestehe aus Tausenden Inseln.','Ich nutze drei verschiedene Schriftsysteme.','Bei mir fahren Hochgeschwindigkeitszüge namens Shinkansen.','Meine Hauptstadt ist Tokio.'],['Japan']],
 ['Welcher Planet bin ich?',['Ich habe über 90 bekannte Monde.','Ein Sturm auf mir ist größer als die Erde.','Ich bestehe vor allem aus Wasserstoff und Helium.','Ich bin der größte Planet des Sonnensystems.'],['Jupiter']],
 ['Welches Tier bin ich?',['Ich habe drei Herzen.','Mein Blut ist blau.','Ich kann Farbe und Muster meiner Haut blitzschnell ändern.','Ich habe acht Arme.'],['Oktopus','Krake','Octopus','Tintenfisch']],
 ['Welches Organ bin ich?',['Ich bin das größte innere Organ.','Ich kann mich teilweise selbst erneuern.','Ich baue Giftstoffe wie Alkohol ab.','Ich liege im rechten Oberbauch und bilde Galle.'],['Leber','Die Leber']],
 ['Wer bin ich?',['Ich war Mönch und Professor in Wittenberg.','1521 versteckte ich mich auf der Wartburg.','Ich übersetzte die Bibel ins Deutsche.','1517 veröffentlichte ich 95 Thesen.'],['Martin Luther','Luther']],
 ['Wer bin ich?',['Ich lebte im 15. Jahrhundert in Mainz.','Ich war von Beruf Goldschmied.','Meine Erfindung machte Bücher viel billiger.','Ich erfand den Buchdruck mit beweglichen Lettern.'],['Gutenberg','Johannes Gutenberg']],
 ['Welche Stadt bin ich?',['Ich wurde auf über 100 kleinen Inseln erbaut.','Ich liege in einer Lagune an der Adria.','Statt Autos fahren bei mir Boote.','Ich bin berühmt für Gondeln und Kanäle.'],['Venedig','Venezia']],
 ['Welches chemische Element bin ich?',['Ich bin die Grundlage allen bekannten Lebens.','Als Graphit stecke ich in Bleistiften.','In anderer Form bin ich der härteste natürliche Stoff.','Mein chemisches Zeichen ist C.'],['Kohlenstoff']],
 ['Wer bin ich?',['Ich wurde 1815 in London geboren.','Mein Vater war der Dichter Lord Byron.','Ich schrieb einen Algorithmus für eine mechanische Rechenmaschine.','Ich gelte als erste Programmiererin der Welt.'],['Ada Lovelace','Lovelace','Ada']],
 ['Was bin ich?',['Ich wurde 1994 in Japan erfunden, um Autoteile zu verfolgen.','Ich bin quadratisch.','Ich bestehe aus schwarzen und weißen Feldern.','Ihr scannt mich mit der Handykamera.'],['QR-Code','QR Code','QR']],
 ['Welches Tier bin ich?',['Ich bin ein Säugetier.','Ich schlafe kopfüber hängend.','Ich orientiere mich mit Ultraschall.','Ich bin das einzige Säugetier, das aktiv fliegen kann.'],['Fledermaus','Fledermäuse']],
 ['Welches Land bin ich?',['Ich liege auf zwei Kontinenten.','Durch mich führt ein Kanal zwischen zwei Meeren.','Der längste Fluss Afrikas fließt durch mich.','Bei mir stehen die Pyramiden von Gizeh.'],['Ägypten']],
 ['Welche Sportart bin ich?',['Bei mir zählt man 15, 30, 40.','Mein ältestes Turnier wird seit 1877 auf Rasen gespielt.','Es kann „Einstand“ stehen.','Man spielt mich mit Schläger und gelbem Filzball über ein Netz.'],['Tennis']],
 ['Welches Bauwerk bin ich?',['Ich wurde vor fast 2000 Jahren eingeweiht.','In mir fanden etwa 50 000 Menschen Platz.','In mir kämpften Gladiatoren.','Ich stehe in Rom.'],['Kolosseum','Colosseum']],
 ['Wer bin ich?',['Ich bin eine Romanfigur.','Als Kind schlief ich in einem Schrank unter der Treppe.','Beim Quidditch spiele ich als Sucher.','Ich habe eine blitzförmige Narbe auf der Stirn.'],['Harry Potter','Harry']],
 ['Was bin ich?',['Ich entstehe durch Teilchen von der Sonne.','Ich leuchte meist grün, manchmal rot.','Am häufigsten sieht man mich im hohen Norden, etwa in Norwegen oder Island.','Man nennt mich auch Aurora borealis.'],['Polarlicht','Nordlicht','Polarlichter','Nordlichter','Aurora']],
 ['Wer bin ich?',['Ich reiste fünf Jahre lang mit dem Schiff „Beagle“.','Auf den Galápagos-Inseln beobachtete ich Finken.','Mein berühmtestes Buch erschien 1859.','Ich begründete die Evolutionstheorie.'],['Darwin','Charles Darwin']],
 ['Welche Zahl bin ich?',['Ich habe unendlich viele Nachkommastellen ohne Muster.','Am 14. März feiert man meinen Tag.','Ich verbinde Umfang und Durchmesser eines Kreises.','Ich beginne mit 3,14.'],['Pi','π','Kreiszahl']]]
 .forEach(([q,hints,sol])=>P.push({t:'who',cat:'Wer bin ich?',q,hints,sol,s:60}));

[['Musikformate',[['1877','Edisons Phonograph'],['1963','Musikkassette'],['1979','Walkman'],['1998','Erster MP3-Player'],['2008','Spotify startet']]],
 ['Apple-Geräte',[['1984','Macintosh'],['2001','iPod'],['2007','iPhone'],['2010','iPad'],['2015','Apple Watch']]],
 ['Kalter Krieg',[['1948','Berlin-Blockade'],['1961','Bau der Berliner Mauer'],['1962','Kubakrise'],['1989','Fall der Berliner Mauer'],['1991','Auflösung der Sowjetunion']]],
 ['Französische Revolution und Napoleon',[['1789','Sturm auf die Bastille'],['1793','Hinrichtung von König Ludwig XVI.'],['1804','Napoleon krönt sich zum Kaiser'],['1812','Napoleons Russlandfeldzug'],['1815','Schlacht bei Waterloo']]],
 ['Medizin',[['1796','Erste Pockenimpfung durch Edward Jenner'],['1846','Erste Operation mit Äther-Narkose'],['1882','Robert Koch entdeckt den Tuberkulose-Erreger'],['1967','Erste Herztransplantation'],['2020','Erste mRNA-Impfstoffe gegen Corona']]],
 ['Weltraumteleskope und Sonden',[['1977','Start von Voyager 1'],['1990','Hubble-Weltraumteleskop'],['1997','Pathfinder landet auf dem Mars'],['2015','New Horizons fliegt an Pluto vorbei'],['2021','Start des James-Webb-Teleskops']]],
 ['Bundeskanzler: Wer trat zuerst sein Amt an?',[['1949','Konrad Adenauer'],['1969','Willy Brandt'],['1982','Helmut Kohl'],['2005','Angela Merkel'],['2021','Olaf Scholz']]],
 ['Europäische Einigung',[['1951','Montanunion'],['1957','Römische Verträge'],['1985','Schengener Abkommen'],['2002','Euro als Bargeld'],['2020','Austritt Großbritanniens']]],
 ['Nintendo-Konsolen',[['1983','Famicom (NES)'],['1989','Game Boy'],['1996','Nintendo 64'],['2006','Wii'],['2017','Switch']]],
 ['Maler: Wer wurde zuerst geboren?',[['1471','Albrecht Dürer'],['1606','Rembrandt'],['1853','Vincent van Gogh'],['1881','Pablo Picasso'],['1928','Andy Warhol']]],
 ['Schriftsteller: Wer wurde zuerst geboren?',[['1564','William Shakespeare'],['1749','Johann Wolfgang von Goethe'],['1797','Annette von Droste-Hülshoff'],['1883','Franz Kafka'],['1965','Joanne K. Rowling']]],
 ['Internetdienste',[['1996','ICQ'],['2003','Skype'],['2006','Twitter'],['2016','TikTok (in China als Douyin)'],['2022','ChatGPT']]],
 ['Gastgeber der Fußball-WM der Männer',[['1966','England'],['1998','Frankreich'],['2006','Deutschland'],['2014','Brasilien'],['2022','Katar']]],
 ['Physik und Chemie',[['1687','Newtons Gravitationsgesetz'],['1869','Periodensystem von Mendelejew'],['1898','Entdeckung von Polonium und Radium'],['1938','Entdeckung der Kernspaltung'],['2012','Nachweis des Higgs-Teilchens']]],
 ['Deutschland im 20. Jahrhundert',[['1914','Beginn des Ersten Weltkriegs'],['1923','Hyperinflation'],['1933','Hitler wird Reichskanzler'],['1939','Beginn des Zweiten Weltkriegs'],['1953','Volksaufstand in der DDR']]],
 ['Raumfahrt II',[['1965','Erster Weltraumspaziergang'],['1971','Erste Raumstation Saljut 1'],['1986','Challenger-Unglück'],['2012','Rover Curiosity landet auf dem Mars'],['2020','Erster bemannter Flug einer SpaceX-Kapsel']]],
 ['Verkehrsgeschichte',[['1912','Untergang der Titanic'],['1937','Absturz des Zeppelins Hindenburg'],['1969','Erstflug der Concorde'],['1994','Eröffnung des Eurotunnels'],['2020','Eröffnung des Flughafens BER']]],
 ['Mittelalter',[['476','Ende des Weströmischen Reichs'],['1066','Schlacht bei Hastings'],['1096','Erster Kreuzzug'],['1291','Rütlischwur der Eidgenossen'],['1453','Eroberung Konstantinopels']]],
 ['Filme und Serien',[['1937','Schneewittchen, erster Disney-Zeichentrick-Kinofilm'],['1977','Star Wars'],['1995','Toy Story'],['2001','Erster Harry-Potter-Film'],['2016','Stranger Things']]],
 ['Klima und Umwelt',[['1972','Erste UN-Umweltkonferenz in Stockholm'],['1986','Reaktorunglück von Tschernobyl'],['1997','Kyoto-Protokoll'],['2015','Pariser Klimaabkommen'],['2018','Erster Schulstreik von Greta Thunberg']]]]
 .forEach(([title,it])=>P.push({t:'ord',cat:'Zeitstrahl',q:title+': '+ZT,it:it.map(([y,e])=>({y,e})),s:45}));

/* Richtige Antwort auf A–D verteilen (fest, damit die Reihenfolge immer gleich ist) */
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
P.forEach(q=>{if(!q.a)return;const ok=q.a[q.c];for(let i=q.a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[q.a[i],q.a[j]]=[q.a[j],q.a[i]]}q.c=q.a.indexOf(ok)});

window.QUIZ_POOL={name:'Großer Fragenpool',d:{qs:P}};
})();
