# Spielesammlung (Quiz, Escape-Room, Stadt-Land-Fluss, Mathe-Spiele, IT-Spiele)

Teams spielen auf den Schul-iPads, das Lehrer-iPad zeigt Code, Spielverlauf und die Rangliste mit Siegertreppchen.

**Adresse:** https://benkra11.github.io/zirkeltraining/quiz/

## Einmalig nach jedem Update der Regeln: Firebase-Regeln veröffentlichen

1. **console.firebase.google.com** → Projekt **zirkeltraining** → **Firestore Database** → Reiter **Regeln**.
2. Alles löschen, den kompletten Inhalt von [`firestore.rules`](../firestore.rules) einfügen, **Veröffentlichen**.
   (Die Regeln für das Zirkeltraining stehen weiterhin darin.)
3. Optional (TTL): Richtlinie für die Sammlungsgruppe `quiz`, Feld `exp`.

## Lehrer-Kennwort

Beim ersten Öffnen als **Lehrer-iPad** legen Sie ein Kennwort fest (mindestens 6 Zeichen). Ihre Spiele werden damit
in Ihrem Firebase-Projekt gespeichert. Mit demselben Kennwort sehen und bearbeiten Sie sie auf jedem Gerät, auch am PC.
Wer das Kennwort nicht kennt, findet die Spiele nicht. **Kennwort gut merken**: Es lässt sich nicht zurücksetzen.
Quizfragen aus der früheren Version werden beim ersten Anmelden übernommen.

## Rubriken

Bei **Escape-Room** und **IT-Spiele** wählen Sie nach dem Antippen zuerst **Live-Modus** (mit Runden-Code und Teams) oder **Einzel-Modus** (jeder spielt für sich). Danach erscheinen die passenden Spiele. Im Einzel-Modus zeigt jedes Spiel nach dem Antippen einen **QR-Code**: Die Schüler scannen ihn und spielen einzeln auf ihrem Tablet. Mit „🔗 Link kopieren“ geben Sie die Adresse weiter, mit „▶ Auf diesem Gerät öffnen“ startet das Spiel direkt bei Ihnen. Alle anderen Rubriken laufen immer im Live-Modus.

### 🏆 Quiz
Jede Frage hat eine **Rubrik** (z. B. Gaming) und eine **Frageart**. Vor dem Start wählen Sie die Rubriken aus, die Anzahl der Fragen und ob gemischt wird. So lassen sich alle Fragearten in einer Runde mischen.

| Frageart | Was die Teams tun | Punkte |
|---|---|---|
| 🔤 Multiple Choice | eines von 2–4 Farbfeldern antippen (optional mit Flagge oder Emoji-Bild) | richtig und sofort 1000, kurz vor Schluss 500 |
| 🖼️ Bilderrätsel | Bild wird langsam scharf (verpixelt) oder herausgezoomt, Antwort per Farbfeld | wie oben |
| 🔡 Konsonanten-Chaos | nur die Konsonanten sind zu sehen, die Vokale fehlen, ganzen Begriff eintippen; bei der Auflösung erscheinen die Vokale gelb in ihren Lücken | richtig: 1000 bis 500 nach Tempo |
| 📏 Schätzfrage | Zahl eintippen | nächster Wert 1000, zweiter 700, dritter 500, sonst 300 |
| 📍 Ortung | Pin auf die Weltkarte setzen | wie Schätzfrage, nach Entfernung in km |
| 🕵️ Wer bin ich? | Hinweise werden nach und nach aufgedeckt (am Beamer und auf den Team-iPads), Lösung eintippen | je früher richtig, desto mehr: beim 1. Hinweis 1000, beim letzten 300 |
| ⏳ Zeitstrahl | Ereignisse (ohne Jahreszahlen) in die richtige Reihenfolge tippen, bei der Auflösung erscheint der Zeitstrahl | alles richtig 1000 bis 500 nach Tempo, sonst 100 je richtigem Platz |

Die Zeit zählt ab dem Moment, in dem die Frage auf dem jeweiligen Team-iPad erscheint.
Die Sammlung **„Großer Fragenpool“** enthält 520 Fragen: je 40 zu Allgemeinwissen, Gaming, Social Media, Mathematik, Geografie, Flaggen, Logos, Konsonanten-Chaos, Bilderrätsel, Schätzfragen, Ortung, Wer bin ich? und Zeitstrahl. Die zweiten 20 je Rubrik sind schwieriger (Niveau 12–18 Jahre). Ein schon vorhandener Fragenpool bekommt neue Rubriken und Fragen beim nächsten Anmelden automatisch dazu. Flaggen sind vereinfacht selbst gezeichnet; Logos werden nur beschrieben, nicht gezeigt (Markenrecht).

**Als Text einfügen** (Knopf „Als Text“ im Editor), Fragen durch Leerzeilen trennen:

```
? Wie hoch ist die Zugspitze?
Rubrik: Schätzfragen
Typ: Schätzfrage
= 2962 m

? Sportart
Typ: Konsonanten-Chaos
~ Fußball

? Wo liegt der Eiffelturm?
Typ: Ortung
@ 48.8584, 2.2945

? Welches Tier bin ich?
Typ: Wer bin ich?
> Ich bin ein Säugetier.
> Ich lebe in Afrika oder Asien.
> Ich habe einen Rüssel.
~ Elefant

? Ordnet die Erfindungen – die älteste zuerst
| um 1450 | Buchdruck
| 1876 | Telefon
| 1969 | Mondlandung

? Zu welchem Land gehört diese Flagge?
Rubrik: Flaggen
Bild: flag:fr
- Italien
* Frankreich
Zeit: 15
```

`*` = richtige, `-` = falsche Antwort. `~` = Lösung (weitere `~`-Zeilen = auch richtig). `>` = Hinweis bei „Wer bin ich?“ (2 bis 6, vom schwersten zum leichtesten). `| Jahr | Ereignis` = Eintrag im Zeitstrahl (3 bis 6, in der richtigen Reihenfolge). `Bild:` ein Emoji oder `flag:` mit Ländercode (de fr it jp at ch pl nl be ie se fi dk no ua es gr tr cz br). `Effekt: verpixelt` oder `Effekt: hineingezoomt` für Bilderrätsel. Ortskoordinaten finden Sie z. B. in Wikipedia, oder Sie tippen im Editor auf „Auf der Karte wählen“.

### 🔐 Escape-Room
Die Teams lösen Rätsel nacheinander; jede richtige Lösung öffnet das nächste Schloss. Rätselarten:

| Art | Was die Teams tun | Was Sie als Lösung eintragen |
|---|---|---|
| Lösungswort | Wort eintippen | erlaubte Lösungen, eine pro Zeile (Groß-/Kleinschreibung egal) |
| Zahlenschloss | Ziffern an Rädchen einstellen | den Zahlencode |
| Auswahl | eine Antwort antippen | Antworten, eine pro Zeile, die richtige mit `*` davor |
| Reihenfolge | Begriffe in der richtigen Reihenfolge antippen | die Begriffe in richtiger Reihenfolge (werden gemischt angezeigt) |

Falsche Antwort: 5 Sekunden Pause. Ein Tipp kostet 1 Minute. Sieger: meiste gelöste Rätsel, dann kürzeste Zeit.
Auf dem Lehrer-iPad sehen Sie live, bei welchem Rätsel jedes Team ist.
Beispiel: **„Der verschlossene Geräteraum“** (6 Rätsel, 15 Minuten).

### 🏙️ Stadt-Land-Fluss
Rubriken wählen Sie unter **Bearbeiten**: Vorschläge antippen oder eigene Rubriken eintippen (2 bis 10). Zeit, Anzahl Runden und Buchstaben sind ebenfalls einstellbar. Für verschiedene Klassen einfach mit **Kopie anlegen** mehrere Varianten speichern. Vor jedem Buchstaben läuft auf allen iPads ein Countdown 3-2-1, erst dann erscheint der Buchstabe. Sobald ein Team alle Rubriken (mit dem richtigen Anfangsbuchstaben) ausgefüllt hat oder „STOPP“ ruft, blinkt auf allen iPads „Achtung, noch 10 s!“ mit Signalton.
Danach sehen Sie alle Antworten in einer Tabelle. Antworten, die nicht mit dem Buchstaben beginnen oder nur aus einem einzelnen Buchstaben bestehen, sind schon als ungültig gestrichen;
**Antippen** schaltet zwischen gültig und ungültig um. Wertung: 20 (nur ein Team hat etwas), 10 (eigene Antwort), 5 (doppelt), 0.

### 🧮 Mathe-Spiele
Die Kachel **Mathe-Spiele** auf der Startseite enthält sechs Spielarten. Zu jeder gibt es fertige Beispiele.
Zahlen tippen die Teams über einen großen Ziffernblock ein (mit Minus und Komma).

| Spiel | Ablauf | Punkte |
|---|---|---|
| ⚡ Kopfrechen-Sprint | Alle Teams rechnen gleichzeitig dieselben Aufgaben, z. B. 60 Sekunden. Am Lehrer-iPad läuft ein Balkenrennen. Aufgabenbereiche wählbar (Einmaleins bis Gleichungen, Prozent, Potenzen …). | 1 Punkt je richtige Aufgabe |
| 🎱 Mathe-Bingo | Vorne erscheint eine Aufgabe, jedes Team hat eine eigene Karte mit Ergebnissen und tippt das Ergebnis an. Vor jeder Aufgabe läuft ein Countdown 3-2-1, dann tickt die Zeit der Aufgabe (je nach Schwierigkeit: leicht 5 s, mittel 8 s, schwer 12 s, knifflig 20 s; auch doppelte, feste oder keine Zeit einstellbar). Ist sie um, geht es automatisch weiter. Falsch getippt = 4 Sekunden Pause. Am Lehrer-iPad sieht man alle Karten im Kleinen. | Bingo-Reihenfolge, dann Treffer |
| 📊 Live-Statistik | Teams würfeln (echt oder virtuell), geben Messwerte ein oder zählen Kategorien. Das Säulendiagramm wächst live. Danach berechnen alle Mittelwert, Median, Modalwert oder Spannweite. | genau richtig 1000, knapp daneben 500 |
| 📈 Graphen-Treffer | Graph → passende Gleichung wählen, Gleichung → passenden Graphen wählen, oder einen Punkt antippen (Nullstelle, Scheitelpunkt …). | richtig: 1000 bis 500 nach Tempo |
| 🔢 Mathe-Escape-Room | Wie der Escape-Room, mit Matherätseln. Beispiele für Klasse 5/6 und 7/8. | wie Escape-Room |
| ⚔️ Mathe-Duell | K.-o.-Turnier: Teams werden ausgelost, je zwei bekommen dieselbe Aufgabe. Die schnellste richtige Antwort holt den Punkt, wer zuerst 3 Punkte hat (einstellbar), kommt weiter. Ungerade Teamzahl: Freilos. | Turnierrunde, dann Punkte |

**Eigene Aufgaben** (Bingo, Duell), eine pro Zeile, Ergebnis nach dem letzten `=`:

```
7 · 8 = 56
25 % von 80 = 20
3x = 27 → x = 9
```

Beim Bingo muss jedes Ergebnis anders sein (der Editor warnt). Die Schwierigkeit schätzt die App aus der Aufgabe: kleines Einmaleins = leicht, großes Einmaleins, Klammern oder negative Zahlen = mittel, Brüche, Prozent, Gleichungen = schwer. Der Editor zeigt, wie viele Aufgaben in welche Stufe fallen. Mit „Aufgaben erzeugen“ füllt der Editor die Liste automatisch.
Funktionen bei Graphen-Treffer schreiben Sie wie im Heft: `2x - 1`, `-0.5x + 3`, `x^2 - 4`, `(x-2)^2 + 1`. Die Vorschau zeigt den Graphen sofort.

### 💻 IT-Spiele
Die Kachel **IT-Spiele** enthält mehrere Spielarten. Alle Teams spielen dieselben Level nacheinander, das Lehrer-iPad zeigt live, wer bei welchem Level ist. Sieger: die meisten geschafften Level, dann die kürzeste Zeit.

| Spiel | Ablauf |
|---|---|
| 🤖 Robo-Parcours | Mit den Bausteinen ⬆ Vor, ↺ Links, ↻ Rechts und 🔁 Wiederhole … ⤶ Ende ein Programm zusammenstecken und den Roboter ins Ziel 🏁 fahren, unterwegs alle Sterne ⭐ einsammeln. In manchen Leveln sind die Bausteine begrenzt, dann braucht man Wiederholungen. Fehlversuche kosten nur Zeit. |
| 💡 Logikgatter | Schalter so stellen, dass die Lampen wie verlangt an oder aus sind (die Lampe zeigt es erst beim Prüfen), oder als **Gatter-Detektiv** das fehlende Gatter zur Wahrheitstabelle finden. Symbole nach DIN EN 60617: UND, ODER, NICHT, NAND, NOR, XOR (Antivalenz), XNOR (Äquivalenz). Falsch geprüft = 5 Sekunden Pause. |
| 🖥️ Escape aus dem Serverraum | Escape-Game zu Modul 1.4 Informationsaustausch (Einheiten 01–03). Fünf Räume: 📡 Funkraum (Kommunikationsmodell: Sender, Kanal, Empfänger, Code), 💾 Datenlager (Einheiten für Datenmengen), 💡 Schaltraum (Dualzahl → Dezimalzahl an Leuchtdioden), 🔐 Tresor (Dezimalzahl → Dualzahl mit Kippschaltern), ⌨️ Terminal (ASCII-Code). Jeder Raum gibt ein Code-Fragment (4-stellige Dualzahl), am Ende öffnen die umgerechneten Ziffern die Ausgangstür. Zahlen, Situationen und Passwörter werden für jedes Team neu ausgelost. Tipp = +1 Minute. |

**Serverraum am Beamer:** Neben der Uhr sehen Sie für jedes Team einen Balken pro Raum, Tipps und Fehlversuche, rechts „Wo steckt die Klasse?“ (wie viele Teams in welchem Raum sind und wie viele Fehlversuche es dort gab). Mit „📱 QR-Code zeigen“ können Nachzügler jederzeit einsteigen. Im Editor stellen Sie die Zeit ein (Standard 45 Minuten) und können einzelne Räume weglassen; die Ausgangstür kommt immer zum Schluss.

Beispiele: „Robo-Parcours: Einstieg“, „Robo-Parcours: Profis“, „Logikgatter: Grundfunktionen“, „Logikgatter: NAND, NOR, Antivalenz, Äquivalenz“, „Escape aus dem Serverraum“.
Im Editor können Sie fertige Level einfügen oder eigene schreiben; die Vorschau zeigt sofort, ob das Level lösbar ist.

**Robo-Parcours**, Spielfeld als Text (höchstens 12 × 10): `#` Wand, `.` Weg, `Z` Ziel, `*` Stern, `> < ^ v` Roboter mit Blickrichtung.

```
#######
#>.*..#
####.##
#Z..*.#
#######
```

**Logikgatter**, eine Zeile pro Gatter. Ein `?` vor dem Gatter macht daraus ein Gatter-Detektiv-Level:

```
Schalter: A B C
X = A UND B
Y = NICHT C
L = X ODER Y
Lampen: L aus
```

**Escape-Game Cybermobbing (Einzel-Modus):** In der Rubrik „Escape-Room“ steht unter „Einzel-Modus“ das fertige Einzelspiel `quiz/einzeln/cybermobbing.html` (IT Modul 1.4). Nach dem Antippen erscheint der QR-Code für die Schüler; „▶ Auf diesem Gerät öffnen“ startet es direkt, ohne Runden-Code und Teams; oben links führt „← Spielesammlung“ zurück. Weitere Einzelspiele kommen in die Liste `solo` in `game-esc.js`.

**Escape aus der Gruselvilla (Einzel-Modus):** `quiz/einzeln/gruselvilla.html`, ebenfalls unter „Einzel-Modus“. Pixel-Abenteuer zu Ausgrenzung, Mobbing und Cybermobbing in sechs Kapiteln (Monsterschule → Weg zur Villa → Party → Eskalation → eingesperrt in der Bibliothek → Hilfe bei Eltern und Lehrerin). Die Schüler wählen Werwolf (Spieler) oder Vampirin (Spielerin) und einen Namen. Rätsel: Spint-Geschicklichkeitsspiel, Zahlenschloss am Friedhofstor, Sortieren „grenzt aus / hilft“, Screenshots als Beweise sichern, Bücher-Regenbogen, Spiegelschrift, Buchstabenschloss, Bericht für die Lehrerin. Kein Zeitlimit, jedes Rätsel hat einen Tipp. Der Spielstand wird zu Beginn jedes Kapitels auf dem Gerät gespeichert. Am Ende: Abzeichen, Merksätze, Hilfe-Adressen (Nummer gegen Kummer 116 111, juuuport.de) und Gesprächsimpulse für die Klasse. Direkt zu einem Kapitel springen: `gruselvilla.html?kapitel=weg` (bzw. `party`, `bib`, `zuhause`, `lehrer`).

**⌨️ Typing Games (Einzel-Modus):** `quiz/einzeln/typing-games.html` (IT Modul 1.1 und 1.3, Zehnfingersystem). Adresse für Schüler zum Üben: https://benkra11.github.io/zirkeltraining/quiz/einzeln/typing-games.html. Es braucht eine echte Tastatur (PC oder iPad mit Tastatur). Fünf Lernstände: Grundreihe, obere Reihe, untere Reihe, Großschreibung, Ziffern und Zeichen.

| Spiel | Ablauf |
|---|---|
| Tasten-Regen | Fallende Buchstaben tippen, fünf Leben, jede Welle wird schneller. |
| Finger-Rhythmus | Acht Bahnen für acht Finger, Tasten im Takt der Musik treffen. Drei eigene Stücke (Leicht: Sonnentakt, Mittel: Nachtflug, Schwer: Pausenhof-Funk), im Browser erzeugt, ohne fremde Musikrechte. Serien erhöhen den Faktor und machen die Musik voller. |
| Tipp-Rennen | Cup aus drei Rennen (10/8/6/5 Punkte). Fehler bremsen, 12 richtige Anschläge in Folge = 1 Münze. Items (Enter): Turbo, Schutzschild, Ölfleck, Nebel, Buchstabensalat. In der Garage (nur im Tipp-Rennen: auf der Startseite, zwischen den Rennen und live nach der Zieleinfahrt) kaufen Münzen Lack, Karosserie, Felgen, Spoiler, Aufkleber, Auspuffflammen und Unterbodenlicht (nur Optik). |
| Tauziehen | Jeder richtige Anschlag zieht, fehlerfreie Wörter besonders stark. Gegner ist der Computer. |
| Turmbau | Jedes Wort ist ein Stockwerk. Fehler lassen den Turm wackeln, bei zu vielen stürzen bis zu drei Stockwerke ab. |
| Buchstabenwurm | Wörter fliegen auf den Wurm zu. Tippt man eines an, kriecht er in dessen Richtung und frisst es; dazwischen kriecht er frei umher (Pfeiltasten lenken). Bei Begegnungen kann jeder das Wort des anderen klauen und das eigene verteidigen, die Reihenfolge ist frei. Der Schnellere bekommt oder behält die Buchstaben. |

Nach jedem Spiel gibt es Anschläge pro Minute, Fehlerquote und die häufigsten Fehlertasten mit dem zuständigen Finger. Münzen, Tuning und Rekorde liegen nur im Browser des Geräts; mit dem Garagen-Code nehmen Schüler ihre Garage auf ein anderes Gerät mit.

**⌨️ Typing Games live:** Spielart in den IT-Spielen mit Runden-Code, ein Gerät pro Schüler. Im Editor wählen Sie Spiel, Lernstand, Schwierigkeit, Zeit und Runden (Rennen: Streckenlänge, immer drei Rennen). Der Beamer zeigt Rennstrecke, Türme, Würmer, Seil oder Punktebalken. **Das Lehrer-Gerät muss während der Runde offen und sichtbar bleiben**, weil es Spielstände, Items und Begegnungen verteilt. Tauziehen: Rot und Blau werden automatisch eingeteilt, gewertet wird die durchschnittliche Zugkraft, der Sieg zählt 100 Punkte extra. Wurm: etwa alle 20 Sekunden neue Paarungen, nicht in den letzten 22 Sekunden. Vor dem ersten Einsatz die neuen `firestore.rules` veröffentlichen (Spielart `tipp`). Technik: `game-type.js`.

**Mondbasis LUNA-5008 (Einzel-Modus):** In der Kategorie „IT-Spiele“ steht unter „Einzel-Modus“ das Escape-Game `quiz/einzeln/mondbasis.html` (IT Modul 2.1.1, DIN-5008-Regeln). Die Schüler öffnen es per QR-Code; „← Spielesammlung“ führt zurück. Weitere Einzelspiele für die IT-Spiele kommen in die Liste `solo` von `Z.GROUPS.it` in `it-common.js`.

**Mondbasis LUNA-5008 live mit Teams:** In den IT-Spielen gibt es die Mondbasis zusätzlich als Spielart mit Runden-Code. Die Team-iPads spielen das Pixel-Spiel (eingebettet aus `einzeln/mondbasis.html?live=1`), der Beamer zeigt wie beim Serverraum, in welchem Modul jedes Team steckt, Fehlversuche je Raum und „Wo steckt die Klasse?“. Im Editor stellen Sie die Zeit ein (Standard 40 Minuten). Sieger: die meisten gelösten Stationen (5 + Raketenstart), dann die kürzeste Zeit. Lädt ein iPad neu, geht das Team an derselben Stelle weiter. Sauerstoff: Verbrauch `O2_WALK`/`O2_BUSY` oben in `mondbasis.html`; ist er leer, startet die Notpumpe (3 Treffer im grünen Bereich = +40 %, zählt als Fehlversuch). Versteckte Behälter: im Rover (+40 %) und an der Flagge (+30 %). Vor dem ersten Einsatz die neuen `firestore.rules` veröffentlichen (Spielart `luna`).

**Zombie-Alarm in der Mensa (Einzel-Modus):** `quiz/einzeln/zombiemensa.html` (IT Modul 2.3.1, Datenbanksysteme I), in den IT-Spielen unter „Einzel-Modus“. Pixel-Escape-Game wie die Mondbasis, ca. 15–25 Minuten: Der Mensa-Pudding hat die Lehrkräfte zu Zombies gemacht. Vier Räume mit je einem Rätsel: 🗂️ Sekretariat (Frau Huber: Tabelle, Datensatz, Datenfeld, Abfrage, Formular, Bericht zuordnen; Dateneingabe/Datennutzung sortieren; DBMS), 🍳 Küche (Koch Bruno: atomare Datenfelder, Datentypen, Primärschlüssel), 🧟 Speisesaal (Terminal VORRATS-DB: Abfragen mit < >, Platzhalter `*`, UND, ODER, Sortierung; hier schlurfen Zombies herum), 🧪 Chemielabor (Dr. Petri: Serienbrief über die Datenbankschnittstelle, Seriendruckfelder, Abfrage als Datenquelle, Bericht). Versteckte Ausrüstung: Generalschlüssel, Tablett-Schild, Laborschlüssel. Die vier Buchstaben ergeben die geheime Zutat für den Gegenmittel-Mixer (SALZ). Energie: Verbrauch `E_WALK`/`E_BUSY`, Zombie-Treffer `ZHIT` oben in `zombiemensa.html`; ist sie leer, wird ein Zombie mit Knoblauch vertrieben (3 Treffer = +40 %, zählt als Fehlversuch). Versteckte Snacks: Blumentopf im Sekretariat (+30 %), Apfelkiste in der Küche (+30 %), Getränkeautomat (+40 %).

**Zombie-Alarm live mit Teams:** Spielart in den IT-Spielen mit Runden-Code (Standard 20 Minuten), Ablauf und Beamer-Ansicht wie bei der Mondbasis: Balken je Raum, Fehlversuche, „Wo steckt die Klasse?“. Sieger: die meisten gelösten Rätsel (4 + Gegenmittel), dann die kürzeste Zeit. Vor dem ersten Einsatz die neuen `firestore.rules` veröffentlichen (Spielart `zomb`).

**Feierabend im Briefwerk und Escape aus dem BYTEWERK (Einzel-Modus):** `quiz/einzeln/briefwerk-din5008.html` (DIN 5008: Anschriftfeld, Briefaufbau, Informationsblock, Fehlersuche, Leerzeilen; Ausgangscode 94273) und `quiz/einzeln/bytewerk-dualzahlen.html` (Dualzahlen: Stellenwerte, dual ↔ dezimal, Restverfahren, binäre Addition, Fragen zu Bit und Byte; die Zahlen und der Code werden bei jedem Spiel neu ausgelost). Beide stehen in den IT-Spielen unter „Einzel-Modus“, laufen auch als einzelne Datei (z. B. aus OneDrive) und speichern den Spielstand auf dem Gerät. Jede Station hat Tipps, die mitgezählt werden; kein Zeitlimit.

**Tempel der Datenkrake (Einzel-Modus):** `quiz/einzeln/datenkrake.html` (IT Modul 1.9, Digitale Medien), in den IT-Spielen unter „Einzel-Modus“. Labyrinth-Escape-Game für ca. zwei Schulstunden: sechs dunkle Labyrinth-Kammern, die nur die Fackel ausleuchtet. In jeder Kammer eine Steintafel und ein Altar mit Aufgaben, ein Schlüssel in einer der Truhen, Lampenöl und Tentakel, die die Spielfigur verfolgen. Kammern: 🛠️ Halle der Werkzeuge (Cloud, Kollaborationsplattform, E-Learning, KI; Vor- und Nachteile), 👣 Kammer der Spuren (Cookie-Banner-Spiel mit Tricks, Datenspuren, Browser-Fingerprinting), 🎭 Kammer der Masken (Motive der Dienstleister, App-Berechtigungen schalten, datensparsame Anmeldung), 🐍 Kammer der Schlangen (Phishing-Mail, Fake-Shop, Desinformation, Dark Patterns), 💬 Kammer der Stimmen (Chat moderieren, Belästigung, Privatsphäre-Einstellungen, Netiquette), 🐙 Herz der Krake (Tricks gegen Mediensucht, Bildschirmzeit, Ressourcen und Nachhaltigkeit). Danach Endkampf: 8 Tentakel durch Wahr/Falsch-Aussagen kappen, dann Tresor-Code SCHUTZ. Die Labyrinthe sind fest ausgelost (für alle gleich). Der Spielstand wird auf dem Gerät gespeichert („Weiterspielen“ nach der Pause). Direkt in eine Kammer springen: `datenkrake.html?kammer=4`. Fackel: `F_WALK`/`F_BUSY`/`F_HIT` oben in der Datei; ist sie aus, wird sie mit einem Geschicklichkeitsspiel neu entzündet (zählt als Fehlversuch).

**Tempel der Datenkrake live mit Teams:** Spielart in den IT-Spielen mit Runden-Code (Standard 80 Minuten, bis 90 Minuten), Beamer-Ansicht wie bei der Mondbasis mit Balken je Kammer, Fehlversuchen und „Wo steckt die Klasse?“. Sieger: die meisten geschafften Kammern, dann die kürzeste Zeit. Vor dem ersten Einsatz die neuen `firestore.rules` veröffentlichen (Spielart `krake`, Rundenzeit jetzt bis 90 Minuten erlaubt).

**Grand Hotel Subnetz (Einzel-Modus):** `quiz/einzeln/spukhotel.html` (IT Modul 2.5.1, Datennetze I), in den IT-Spielen unter „Einzel-Modus“. Escape-Game im Spukhotel, gedacht für etwa eine Schulstunde. Fünf Stockwerke mit je zwei Aufgaben und einem versteckten Teil: 🔌 Keller (Netzwerkgeräte, Übertragungsmedien, Topologien, Hotel verkabeln, Übertragungsdauer), 🔑 Lobby (MAC und IP, gültige Adressen, DHCP-Ablauf, DHCP-Server spielen), 🛏️ Zimmerflur (sechs Geister ins richtige Subnetz bringen, Fehlersuche bei IP und Gateway, gleiches Netz ja/nein), 📚 Bibliothek (Webadresse zerlegen, DNS-Ablauf, Namensgeister befragen), 🕸️ Dachboden (Schichten und Protokolle, Routing-Tabellen). Die fünf Buchstaben ergeben den Code der Turmtür (PAKET), danach folgt ein Duell mit acht Behauptungen (sechs müssen stimmen). Verstecke, Zahlen und Reihenfolgen wechseln bei jedem Spiel; der Spielstand bleibt auf dem Gerät („Weiterspielen“). Kerze: Verbrauch `E_WALK`/`E_BUSY`, Poltergeist `GHIT`, Fehler `EHIT` in `spukhotel.html`; ist sie aus, wird sie mit einem Geschicklichkeitsspiel wieder angezündet (+45 %, zählt als Fehlversuch).

**Grand Hotel Subnetz live mit Teams:** Spielart in den IT-Spielen mit Runden-Code (Standard 40 Minuten), auf iPads und PCs. Der Beamer zeigt das Hotel im Querschnitt mit den Teams in ihrem Stockwerk, dazu Rangliste, Fehlversuche und „Wo steckt die Klasse?“. Sieger: die meisten gelösten Aufgaben (10 + Turmtür), dann die kürzeste Zeit. Lädt ein Gerät neu, geht das Team mit seinem Stand weiter. Vor dem ersten Einsatz die neuen `firestore.rules` veröffentlichen (Spielart `hotel`). Technik: `game-hotel.js`.

**Einzeln ohne Teams:** `quiz/einzeln/robo-parcours.html` und `quiz/einzeln/logikgatter.html` sind einzelne Dateien ohne Firebase, z. B. für die Tafel oder zum Üben am Schüler-iPad (Fortschritt wird auf dem Gerät gespeichert, beim Logikgatter gibt es zusätzlich „🔌 Strom zeigen“). Neu bauen nach Änderungen an den Leveln: `node quiz/einzeln/build.js`.

## Ablauf in der Stunde

1. Lehrer-iPad: Rubrik antippen, beim Spiel **▶ Starten**. Es erscheinen QR-Code und Runden-Code.
2. Team-iPads: QR-Code mit der Kamera scannen (oder Adresse öffnen, **Team-iPad**, Code eintippen), Teamname und Teamzeichen wählen. Bitte keine echten Namen.
3. Sind alle Teams zu sehen: **Los geht's**.

Eine neue Runde löscht die vorige aus Firebase. Lädt das Lehrer-iPad versehentlich neu, geht es über **Fortsetzen** weiter.

## Vollbild auf dem Lehrer-iPad

Unten rechts gibt es auf dem Lehrer-iPad den Knopf **⛶ Vollbild**. Damit verschwinden Adressleiste und Tabs, gut für den Beamer.
Nochmal tippen (**✕ Vollbild**) beendet das Vollbild.

Am zuverlässigsten auf dem iPad: die Spielesammlung als eigenes Symbol ablegen. In Safari auf **Teilen** tippen,
**„Zum Home-Bildschirm“** wählen, **Hinzufügen**. Über dieses Symbol startet die Spielesammlung immer ohne Adressleiste
(dann wird der Vollbild-Knopf nicht gebraucht und ausgeblendet).

## Datenschutz

In einer Runde werden nur Teamname, Teamzeichen und die Spielzüge gespeichert (höchstens 3 Tage). Lesen kann eine Runde nur,
wer ihren Code kennt. Die gespeicherten Spiele enthalten nur Ihre Fragen und Rätsel.
