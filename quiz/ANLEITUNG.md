# Live-Quiz

Teams beantworten auf den Schul-iPads Fragen, das Lehrer-iPad zeigt die Frage, die Auflösung und eine Rangliste mit Siegertreppchen.
Je schneller eine richtige Antwort kommt, desto mehr Punkte: 1000 bei sofortiger Antwort, 500 kurz vor Ablauf der Zeit, falsch oder keine Antwort 0.
Die Zeit zählt ab dem Moment, in dem die Felder auf dem jeweiligen Team-iPad erscheinen. Ein iPad, das die Frage etwas später bekommt, hat also keinen Nachteil.

**Adresse:** https://benkra11.github.io/zirkeltraining/quiz/

## Einmalig: Firebase-Regeln aktualisieren

Das Quiz nutzt dasselbe Firebase-Projekt wie das Zirkeltraining. Es braucht nur die erweiterten Regeln:

1. **console.firebase.google.com** → Projekt **zirkeltraining** → **Firestore Database** → Reiter **Regeln**.
2. Alles löschen, den kompletten Inhalt von [`firestore.rules`](../firestore.rules) einfügen, **Veröffentlichen**.
   (Die Regeln für das Zirkeltraining stehen weiterhin darin.)
3. Optional, falls Sie TTL schon eingerichtet haben: eine dritte Richtlinie für die Sammlungsgruppe `quiz`, Feld `exp`.
   (`teams` ist schon abgedeckt.)

## Fragen anlegen (Lehrer-iPad)

1. Die Adresse öffnen, **Lehrer-iPad** wählen. Am besten über **Teilen → Zum Home-Bildschirm** als App ablegen.
2. **+ Neuer Katalog** oder einen Katalog **Bearbeiten**: Frage eintippen, 2 bis 4 Antworten, bei der richtigen **richtig** antippen, Zeit wählen (10 bis 90 Sekunden).
3. Schneller geht es mit **📋 Als Text**. Das Format:

   ```
   # Mathe 7b

   ? Was ist 7 · 8?
   - 54
   * 56
   - 64
   Zeit: 15

   ? Welche Zahl ist eine Primzahl?
   - 9
   * 7
   ```

   `?` vor die Frage, `*` vor die richtige Antwort, `-` vor falsche Antworten. So lassen sich Fragen auch am PC schreiben
   (oder von Claude erstellen lassen) und auf dem iPad einfügen.

Die Kataloge liegen nur auf diesem iPad. Zum Sichern: **Als Text → In die Zwischenablage** und z. B. in eine Notiz einfügen.

## Ablauf in der Stunde

1. Lehrer-iPad: beim Katalog **▶ Runde starten**. Es erscheinen QR-Code und Runden-Code.
2. Team-iPads: mit der Kamera den QR-Code scannen (oder die Adresse öffnen, **Team-iPad**, Code eintippen),
   Teamname und Teamzeichen wählen. Bitte keine echten Namen.
3. Sind alle Teams zu sehen: **Los geht's**. Die Frage erscheint auf allen iPads, die Teams tippen ein Farbfeld an.
4. Sobald alle geantwortet haben oder die Zeit um ist, wird automatisch aufgelöst (vorher geht es mit **Jetzt auflösen**).
   Die Teams sehen auf ihrem iPad, ob sie richtig lagen, ihre Punkte und ihren Platz.
5. **Rangliste 🏆** zeigt das Treppchen, dann **Nächste Frage**. Nach der letzten Frage kommt das Endergebnis.

Eine neue Runde löscht die vorige Runde aus Firebase. Lädt das Lehrer-iPad versehentlich neu, geht es über **Fortsetzen** weiter.

## Datenschutz

Gespeichert werden in Firebase nur Teamname, Teamzeichen und die gewählte Antwort, und nur solange die Runde läuft
(höchstens 3 Tage). Lesen kann eine Runde nur, wer ihren Code kennt. Die Punkte rechnet das Lehrer-iPad aus,
die Antwortzeit kommt von der Serverzeit, damit niemand an der iPad-Uhr drehen kann.
