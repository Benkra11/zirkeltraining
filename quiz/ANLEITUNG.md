# Spielesammlung (Quiz, Escape-Room, Stadt-Land-Fluss)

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

### 🏆 Quiz
Fragen mit 2 bis 4 Antworten. Richtig und sofort = 1000 Punkte, richtig kurz vor Schluss = 500, falsch = 0.
Die Zeit zählt ab dem Moment, in dem die Felder auf dem jeweiligen Team-iPad erscheinen.
Fragen lassen sich auch als Text einfügen: `?` vor die Frage, `*` vor die richtige, `-` vor falsche Antworten.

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
Rubriken wählen Sie unter **Bearbeiten**: Vorschläge antippen oder eigene Rubriken eintippen (2 bis 10). Zeit, Anzahl Runden und Buchstaben sind ebenfalls einstellbar. Für verschiedene Klassen einfach mit **Kopie anlegen** mehrere Varianten speichern. Ein Team kann „STOPP“ rufen, dann haben alle noch 10 Sekunden.
Danach sehen Sie alle Antworten in einer Tabelle. Antworten, die nicht mit dem Buchstaben beginnen, sind schon als ungültig markiert;
**Antippen** schaltet zwischen gültig und ungültig um. Wertung: 20 (nur ein Team hat etwas), 10 (eigene Antwort), 5 (doppelt), 0.

## Ablauf in der Stunde

1. Lehrer-iPad: Rubrik antippen, beim Spiel **▶ Starten**. Es erscheinen QR-Code und Runden-Code.
2. Team-iPads: QR-Code mit der Kamera scannen (oder Adresse öffnen, **Team-iPad**, Code eintippen), Teamname und Teamzeichen wählen. Bitte keine echten Namen.
3. Sind alle Teams zu sehen: **Los geht's**.

Eine neue Runde löscht die vorige aus Firebase. Lädt das Lehrer-iPad versehentlich neu, geht es über **Fortsetzen** weiter.

## Datenschutz

In einer Runde werden nur Teamname, Teamzeichen und die Spielzüge gespeichert (höchstens 3 Tage). Lesen kann eine Runde nur,
wer ihren Code kennt. Die gespeicherten Spiele enthalten nur Ihre Fragen und Rätsel.
