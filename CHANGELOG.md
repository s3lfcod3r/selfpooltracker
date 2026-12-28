# 📰 Changelog

Newest version first. Source: Git tags of this repo.
Neueste Version zuerst. Quelle: Git-Tags dieses Repos.

---
## 1.3.4 · Dezember 2026
- 🇬🇧 **Repository cleanup:**
  - Normalized `index.html` and the Android app copy to LF line endings without changing the content.
  - Updated the version information.
- 🇩🇪 **Repository-Pflege:**
  - `index.html` und die App-Kopie auf LF-Zeilenenden umgestellt, ohne den Inhalt zu ändern.
  - Versionsangaben aktualisiert.

## 1.3.3 · Dezember 2026
- 🇬🇧 **Repository housekeeping:**
  - Added `.gitattributes` to keep LF line endings for text files and leave binary files unchanged.
  - Updated the version information in the README and Android project.
- 🇩🇪 **Repository-Pflege:**
  - `.gitattributes` ergänzt, damit Textdateien einheitlich mit LF-Zeilenenden bleiben und Binärdateien unverändert bleiben.
  - Versionsangaben in der README und im Android-Projekt aktualisiert.

## 1.3.2 · Dezember 2026
- 🇬🇧 **Security & robustness fixes:**
  - 🛡️ **WebView hardened** (Android): only the bundled `index.html` stays in the WebView, all other navigations open in the system browser; `allowContentAccess=false`, Safe Browsing enabled.
  - 🔐 **App backup disabled** (`allowBackup=false`) — the app has its own JSON backup; Android's backup is no longer needed.
  - 🧼 **Second defense line against HTML injection:** measurement values are escaped (`esc()`) before being written into the table.
- 🇩🇪 **Sicherheits- & Robustheits-Fixes:**
  - 🛡️ **WebView gehärtet** (Android): nur das gebündelte `index.html` bleibt in der WebView, alle anderen Navigationen öffnen im System-Browser; `allowContentAccess=false`, Safe Browsing aktiv.
  - 🔐 **App-Backup deaktiviert** (`allowBackup=false`) — die App hat ihr eigenes JSON-Backup; das Android-Backup ist nicht nötig.
  - 🧼 **Zweite Verteidigungslinie gegen HTML-Injection:** Messwerte werden vor dem Schreiben in die Tabelle geesct (`esc()`).

## 1.3.0 · August 2026
- 🇬🇧 **Audit sweep: 10 fixes** — data integrity, robustness, accessibility and performance.
  - 🐛 **Data integrity:** empty measurement fields no longer reappear as „0 = CRITICAL" (with fake dosing advice) after reload — empty values now stay empty. Also fixes CSV export showing wrong statuses for those entries.
  - 🛡️ **Robust saving:** `localStorage` writes wrapped in try/catch (private mode/quota no longer break input); file saves only run manually now — no more write races or „Saved" toast spam on every keystroke; the „Saved" toast only appears on real success.
  - 🔒 **Import protection:** only SelfPoolTracker backups are accepted (`_app` marker); legacy files need pool + measurements and an explicit confirm — foreign JSON files can no longer silently overwrite your data. Linked data files now carry the same `_app`/`_v` header.
  - 📴 **Offline PWA:** a service worker caches the whole app shell (network-first for the page, cache-first for fonts/icons) — the app works without internet, as promised.
  - ⚡ **Performance:** all 7 fonts converted to WOFF2 — download volume cut from 873 KB to 269 KB (−69%), with TTF fallback for old browsers.
  - ♿ **Accessibility:** WCAG-AA contrast for labels/small text (2.9:1 → 5.7:1), `<h1>` + `<main>` landmark, all 19 form labels wired to their inputs, proper tab ARIA (tablist/tab/tabpanel with live `aria-selected`), toast & validation errors announced via `aria-live`, touch targets ≥ 44 px, `prefers-reduced-motion` respected.
  - 🧹 **Housekeeping:** IndexedDB connection reused instead of leaking one per call; CSV export with no data shows a localized toast instead of a hard-coded English `alert`.
- 🇩🇪 **Audit-Durchlauf: 10 Fixes** — Datenintegrität, Robustheit, Barrierefreiheit und Performance.
  - 🐛 **Datenintegrität:** Leere Messfelder tauchen nach dem Neuladen nicht mehr als „0 = KRITISCH" (mit erfundenen Dosier-Empfehlungen) auf — leer bleibt leer. Behebt auch falsche Statuswerte im CSV-Export für diese Einträge.
  - 🛡️ **Robustes Speichern:** `localStorage`-Writes in try/catch (Private Mode/Quota brechen die Eingabe nicht mehr); Datei-Writes laufen nur noch manuell — keine Schreib-Konflikte und kein „Gespeichert"-Toast-Spam pro Tastenschlag; der Toast erscheint nur bei echtem Erfolg.
  - 🔒 **Import-Schutz:** Nur SelfPoolTracker-Backups werden akzeptiert (`_app`-Marker); Legacy-Dateien brauchen Pool + Messwerte und eine ausdrückliche Bestätigung — fremde JSON-Dateien können Daten nicht mehr still überschreiben. Verknüpfte Datendateien erhalten denselben `_app`/`_v`-Header.
  - 📴 **Offline-PWA:** Ein Service Worker cacht die komplette App-Shell (Seite network-first, Fonts/Icons cache-first) — die App läuft ohne Internet, wie versprochen.
  - ⚡ **Performance:** Alle 7 Fonts als WOFF2 konvertiert — Ladevolumen von 873 KB auf 269 KB gesenkt (−69 %), mit TTF-Fallback für alte Browser.
  - ♿ **Barrierefreiheit:** WCAG-AA-Kontrast für Labels/Kleinschrift (2,9:1 → 5,7:1), `<h1>` + `<main>`-Landmark, alle 19 Formular-Labels mit dem richtigen Feld verbunden, korrekte Tab-ARIA (tablist/tab/tabpanel mit live gepflegtem `aria-selected`), Toast & Eingabefehler werden per `aria-live` angesagt, Touch-Targets ≥ 44 px, `prefers-reduced-motion` wird respektiert.
  - 🧹 **Aufräumen:** IndexedDB-Connection wird wiederverwendet statt pro Aufruf eine zu öffnen; CSV-Export ohne Daten zeigt lokalisiertes Toast statt hartkodiertem englischem `alert`.

## 1.2.0 · July 2026
- 🇬🇧 New **circulation calculator**: enter the pump flow rate (m³/h) → time for one turnover, recommended runtime (2× a day), temperature rule (temp ÷ 2) and minimum pump rate (2× in 8 h) with traffic-light status.
- 🇩🇪 Neuer **Umwälz-Rechner**: Pumpenleistung (m³/h) eingeben → Zeit für eine Umwälzung, empfohlene Laufzeit (2× am Tag), Temperatur-Regel (Temp ÷ 2) und Mindest-Pumpenleistung (2× in 8 h) mit Ampel.

## 1.1.0 · June 2026
- 🇬🇧 **12 European languages** (de, en, fr, es, it, nl, pl, pt, sv, da, cs, el) with a language dropdown instead of the DE/EN toggle; browser language is detected on first start.
- 🇩🇪 **12 europäische Sprachen** (de, en, fr, es, it, nl, pl, pt, sv, da, cs, el) mit Sprach-Dropdown statt DE/EN-Umschalter; die Browsersprache wird beim ersten Start erkannt.

## 1.0.5 · June 2026
- 🇬🇧 German umlauts fixed in texts (ue/oe/ae/ss → ä/ö/ü/ß); **favicon set**, web manifest and link-preview tags (transparent Self shield); **LICENSE** (MIT) added, import rendering hardened.
- 🇩🇪 Deutsche Umlaute in den Texten korrigiert (ue/oe/ae/ss → ä/ö/ü/ß); **Favicon-Set**, Web-Manifest und Link-Vorschau (transparentes Self-Schild); **LICENSE** (MIT) ergänzt, Darstellung beim Import abgesichert.

## 1.0.4 · June 2026
- 🇬🇧 **Backup & import** as a JSON file (works across devices); offline note hidden on the hosted site; Android app: choose the save location and file chooser in the WebView.
- 🇩🇪 **Backup & Import** als JSON-Datei (geräteübergreifend); Offline-Hinweis auf der gehosteten Seite ausgeblendet; Android-App: Speicherort wählbar und Dateiauswahl im WebView.

## 1.0.3 · June 2026
- 🇬🇧 Mobile fix: measurement cards no longer 860 px wide; long recommendations wrap instead of overflowing.
- 🇩🇪 Mobil-Fix: Messwert-Karten nicht mehr 860 px breit; lange Empfehlungen brechen um statt überzulaufen.

## 1.0.2 · June 2026
- 🇬🇧 Tables fit on mobile (measurements as cards), **Orbitron** wordmark, footer links to GitHub and website.
- 🇩🇪 Tabellen passen aufs Handy (Messwerte als Karten), **Orbitron**-Wortmarke, Footer-Links zu GitHub und Website.

## 1.0.1 · June 2026
- 🇬🇧 Fixes: empty translation `hint_rect` showed the raw key, mobile header overflow, file bar hidden on Android, volume no longer wraps.
- 🇩🇪 Korrekturen: leere Übersetzung `hint_rect` zeigte den Rohschlüssel, Kopfzeile auf dem Handy lief über, Dateileiste auf Android ausgeblendet, Volumen bricht nicht mehr um.

## 1.0.0 · June 2026
- 🇬🇧 First release; **Android-WebView friendly** (file bar hidden without File System Access API, CSV export via native bridge).
- 🇩🇪 Erste Version; **Android-WebView-tauglich** (Dateileiste ohne File System Access API ausgeblendet, CSV-Export über native Bridge).