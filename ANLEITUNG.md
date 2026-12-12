# Zirkeltraining-App einrichten

Die App läuft im Browser der iPads. Sie wird kostenlos über **GitHub Pages** bereitgestellt.
Die Live-Übertragung zum Haupt-iPad läuft über **Firebase** (kostenloser Spark-Tarif).
Ohne Firebase funktioniert die App trotzdem: dann werden die Ergebnisse per QR-Code übertragen.

Zeitbedarf: etwa 15 Minuten, einmalig.

---

## Teil A: App veröffentlichen (GitHub Pages)

1. Öffnen Sie das Repository **github.com/Benkra11/zirkeltraining**.
2. **Settings → General**, ganz unten bei „Danger Zone“: **Change visibility → Make public**.
   (GitHub Pages ist im kostenlosen GitHub-Konto nur für öffentliche Repositories verfügbar.
   Im Code stehen keine Schülerdaten.)
3. **Settings → Pages**: Bei „Source“ **Deploy from a branch** wählen, Branch **main**, Ordner **/ (root)**, **Save**.
4. Nach 1–2 Minuten ist die App erreichbar unter
   **https://benkra11.github.io/zirkeltraining/**

Ab hier funktioniert die App schon, mit Übertragung per QR-Code.

## Teil B: Live-Übertragung (Firebase)

1. Auf **console.firebase.google.com** mit Ihrem Google-Konto anmelden.
2. **Projekt erstellen**, Name z. B. `zirkeltraining`. Google Analytics können Sie **ausschalten**.
3. Links im Menü **Firestore Database** (unter „Build“/„Erstellen“) → **Datenbank erstellen**.
   - Edition: **Standard**
   - Standort: **europe-west3 (Frankfurt)**. Der Standort lässt sich später nicht ändern.
   - Modus: **Produktionsmodus**
4. In Firestore den Reiter **Regeln** öffnen. Alles löschen, den Inhalt der Datei
   [`firestore.rules`](firestore.rules) aus diesem Repository einfügen und **Veröffentlichen** klicken.
   Diese Regeln sorgen dafür, dass nur Geräte mit dem Runden-Code eine Runde sehen und
   dass nur Team-Name und Werte gespeichert werden können.
5. Links oben auf das Zahnrad → **Projekteinstellungen**. Unten bei „Meine Apps“ auf das
   Web-Symbol **`</>`** klicken, Spitzname z. B. `zirkel-web`, **Firebase Hosting nicht ankreuzen**,
   **App registrieren**.
6. Firebase zeigt jetzt einen Block `const firebaseConfig = { apiKey: "...", ... };`.
   Kopieren Sie nur den Teil in den geschweiften Klammern `{ ... }`.
7. Auf GitHub die Datei [`firebase-config.js`](firebase-config.js) öffnen, auf den **Stift** (Bearbeiten) klicken
   und die Zeile `window.FIREBASE_CONFIG = null;` ersetzen durch

   ```js
   window.FIREBASE_CONFIG = { apiKey: "...", authDomain: "...", projectId: "...", storageBucket: "...", messagingSenderId: "...", appId: "..." };
   ```

   Dann **Commit changes**. Nach 1–2 Minuten ist die Live-Übertragung aktiv.
   (Der `apiKey` ist kein Geheimnis. Er darf öffentlich sein, geschützt wird über die Regeln aus Schritt 4.)

**Prüfen:** Auf dem Haupt-iPad eine Runde starten und „Ergebnisse“ öffnen. Dort steht dann ein grünes **„Live verbunden“**.

### Alte Runden löschen

- Die App löscht die vorherige Runde automatisch, sobald Sie am Haupt-iPad eine neue Runde starten.
- Zusätzlich (optional): Jede Runde trägt ein Ablaufdatum (3 Tage). Wenn Sie in der
  Google Cloud Console unter **Firestore → Time-to-live (TTL)** zwei Richtlinien anlegen, löscht Google
  vergessene Runden selbst:
  - Sammlungsgruppe `rounds`, Zeitstempelfeld `exp`
  - Sammlungsgruppe `teams`, Zeitstempelfeld `exp`

### Optional: Schlüssel auf Ihre Seite beschränken

Google Cloud Console → **APIs & Dienste → Anmeldedaten** → den „Browser key“ öffnen →
**Websites** → `https://benkra11.github.io/*` eintragen → Speichern.

---

## Auf den iPads

1. In **Safari** `https://benkra11.github.io/zirkeltraining/` öffnen.
2. **Teilen → Zum Home-Bildschirm**. Dann startet die App wie eine normale App.
3. Beim ersten Öffnen wählen: **Haupt-iPad** (Lehrkraft) oder **Team-iPad** (Schüler).
   Das Gerät merkt sich die Wahl. Umstellen geht unten über „Gerät umstellen“.

## Ablauf in der Stunde

1. Haupt-iPad: **Stationen einrichten** → Anzahl, Namen, Bewertungsart → **Neue Runde starten**.
   Bewertungsarten:
   - **Zahl eintippen** (mit Einheit und „mehr/weniger ist besser“)
   - **Klicker**: nach jeder Wiederholung einmal aufs Display tippen
   - **Stoppuhr**: schnellste Zeit gewinnt (z. B. Pendellauf)
   - **Halten auf Zeit**: Finger auf das Display legen, die Zeit läuft nur, solange er liegen bleibt. Längste Zeit gewinnt (z. B. Unterarmstütz)
   - **Treffer / Versuche**: Knöpfe „Treffer“ und „Daneben“, Ergebnis z. B. 7/10
   - **Wurf-Treffer**: nach jedem Wurf 0 (verfehlt), 1, 2 oder 3 Punkte antippen, die Summe zählt
   - **Normal / Schwer**: Team wählt, welche Variante geschafft wurde (Schwer vor Normal vor Nicht geschafft)
   - **Timer** (oben in den Einstellungen, Standard 30 s, abschaltbar): startet an jeder Station mit der ersten Eingabe.
     Danach ist die Station gesperrt, ein Ton zeigt das Ende an. Gilt nicht für Stoppuhr und Halten auf Zeit.
2. Es erscheint ein QR-Code und ein Code wie **`KPRMTX-6`**. Die Teams scannen den QR-Code mit der
   normalen iPad-Kamera (dann öffnet sich die App in Safari direkt in der Runde) oder tippen den Code ein.
   Danach vergeben sie ihren Team-Namen.
3. Die Teams tragen an jeder Station ihren Wert ein.
4. Mit Live-Verbindung wird jeder Wert automatisch übertragen, sobald er eingetippt ist. Die Tabelle am
   Haupt-iPad füllt sich also schon während des Zirkels. Unter dem Eingabefeld steht „✓ Übertragen“.
5. Am Ende: **An Haupt-iPad senden** (zur Sicherheit, die Werte sind dann schon da).
   Ohne Internet: am Haupt-iPad **Team-Code fotografieren** und den QR-Code vom Team-iPad aufnehmen.
6. Punkte nach Platzierung: An jeder Station bekommt das beste Team so viele Punkte, wie Teams mitmachen,
   das zweitbeste einen weniger usw. Gleichstand = gleiche Punkte, kein Wert = 0 Punkte.
   Die Spalte **Punkte** zählt alles zusammen und bestimmt den Platz. Gelb = Bestwert der Station.
   **Tabelle kopieren** fügt alles in Excel/Numbers ein.

## Datenschutz

Gespeichert werden nur der frei gewählte Team-Name und die Werte, keine Namen von Schülern
und keine Geräte-Kennungen. Firebase ist ein Dienst von Google, die Daten liegen in Frankfurt.
Bitte klären Sie mit Ihrer Schule, ob der Einsatz so in Ordnung ist. Tipp: Teams sollten
Fantasienamen statt echter Namen verwenden.
