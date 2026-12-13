# Zirkeltraining

Web-App für Zirkeltraining im Sportunterricht: Team-iPads tragen Werte pro Station ein und senden sie an das Haupt-iPad.

- **Einrichtung und Bedienung:** siehe [ANLEITUNG.md](ANLEITUNG.md)
- `index.html` – die App
- `quiz/` – **Spielesammlung** (Quiz mit Rubriken, Bilderrätsel, Konsonanten-Chaos, Schätz- und Ortungsfragen; Escape-Room; Stadt-Land-Fluss) mit Team-Rangliste ([Anleitung](quiz/ANLEITUNG.md)), Adresse https://benkra11.github.io/zirkeltraining/quiz/
- `firebase-config.js` – hier kommt die Firebase-Konfiguration hinein
- `firestore.rules` – Sicherheitsregeln für Firestore (Zirkeltraining und Quiz)
- `lib/` – QR-Code-Erzeugung ([qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator), MIT) und QR-Scanner ([jsQR](https://github.com/cozmo/jsQR), Apache-2.0)
- `quiz/worldmap.js` – Weltkarte aus [Natural Earth](https://www.naturalearthdata.com/) (gemeinfrei)
