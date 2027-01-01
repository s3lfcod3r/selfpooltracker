# AGENTS.md — selfpooltracker

Kurze Orientierung für KI-Assistenten. **Diese Datei zuerst lesen, nicht die große README.**
Zum Finden: `rg -n "BEGRIFF"`. Große Dateien nur zeilenweise lesen (`sed -n`).

## Was ist das?
Pool-Wasserwerte festhalten (pH, Chlor, Redox, Temperatur) mit Ampel, Dosierung und Umwälz-Rechner. Webseite und Android-App, ohne Server und ohne Anmeldung.

## Aufbau
- `index.html`: die ganze App (Oberfläche, Rechnen, Texte). Kein Bau-Schritt.
- `sw.js`: Offline-Speicher. `legal.js`: Impressum und Datenschutz. `CNAME` ist die Domain und muss bleiben.
- `_android-src/`: App-Hülle (nur lokal). Sie enthält eine **Kopie** von `index.html` unter `app/src/main/assets/`.

## Ablauf bei jeder Änderung
1. Stand holen (`git fetch`, `git status -sb`). „behind“ heißt: erst nachholen, dann ändern.
2. Kleinste nötige Änderung, danach die Tests unten.
3. Neue Versionsnummer, überall gleich: Badge in `README.md`, bei App-Änderung `build.gradle.kts`. Oben in `CHANGELOG.md` eine Zeile 🇬🇧 und eine 🇩🇪.
4. Hochladen nur, wenn der Besitzer es ausdrücklich sagt. Der Push auf `main` veröffentlicht die Webseite sofort.

## Testen
- Lokal ansehen: `python -m http.server` im Ordner, dann im Browser Messung anlegen, ändern, löschen, Backup speichern und wieder laden.
- Rechenwerte mit zwei von Hand nachgerechneten Beispielen prüfen. Falsche Dosierung ist der schlimmste Fehler.

## Regeln und Fallen
- **`index.html` und die Kopie in der App müssen gleich sein.** Nach jeder Änderung kopieren und vergleichen (`cmp`).
- Alle Daten liegen nur beim Nutzer (Datei oder Browser). Alte gespeicherte Stände und alte Backups müssen weiter lesbar bleiben.
- Werden andere Dateien als `index.html` geändert, in `sw.js` den Namen bei `CACHE` hochzählen, sonst sehen Nutzer den alten Stand.
- LF-Zeilenenden behalten.

## Android-App
- Quellcode nur lokal in `_android-src/`. Nie auf GitHub, auch nicht mit `git add -f`. Dorthin kommt nur die fertige APK als Release.
- Bauen, prüfen, bedienen und testen mit den APK-Werkzeugen (`apk_bauen`, `apk_pruefen`, `apk_ansehen`, `apk_testen`), nie mit einem eigenen Gradle-Container.
- `enableV1Signing = true` in `app/build.gradle.kts` muss bleiben, sonst lässt sich die App auf alten Geräten nicht installieren.
- Neue App-Version: `versionCode` +1 und `versionName` neu. Signatur-Schlüssel nie ändern.
