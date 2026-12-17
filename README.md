# Vokabeltrainer

Vokabeltrainer Deutsch–Englisch für Kinder (6–15 Jahre). Offlinefähige PWA,
ohne Anmeldung, ohne Server, ohne Tracking – alle Daten bleiben am Gerät.

**App:** https://rennhm.github.io/Vokabeltrainer/

## Funktionen

- Profile für mehrere Kinder (nur Vor- oder Spitzname, keine PIN), je Profil eigene Einheiten
- Übungseinheiten anlegen, bearbeiten, zusammenführen
- Teilen per WhatsApp & Co.: Nachricht mit Wortliste + Import-Link (Daten im Link-Fragment `#u=…`, deflate + base64url, kein Server), als Datei oder nur Fehlerwörter
- Importieren: Link antippen, Nachricht einfügen, Datei öffnen oder „Teilen an“ → Vokabeltrainer (installierte App, Web Share Target)
- Vokabeln abfotografieren: Texterkennung (Tesseract.js) läuft lokal im Browser, mit Korrekturvorschau – nur für Druckschrift
- Handschrift: Text mit Google Lens kopieren und einfügen (Listen-Erkennung auch für eine Vokabel pro Zeile)
- Modi: Lernen (Karteikarten), Schreiben, Multiple Choice, Test mit Sternen
- Richtung DE→EN, EN→DE oder gemischt
- Fehlerwörter zuerst und mehrfach (ohne Tagesintervalle – ideal vor Schularbeiten)
- Einstellbar: Anzahl Wörter, Tippfehler-Toleranz, Groß-/Kleinschreibung, Zeitlimit im Test, Antworten bei Multiple Choice
- Antwortprüfung: Alternativen mit „/“ oder „,“, „to“/„the“ optional, ae/oe/ue/ss statt Umlauten/ß
- Optionale Sprachausgabe (Web Speech API, standardmäßig aus)
- Datensicherung als JSON unter Info → Datensicherung

## Aufbau

| Datei | Zweck |
|---|---|
| `index.html` | gesamte App (HTML/CSS/Vanilla-JS, keine Frameworks) |
| `manifest.webmanifest` | PWA-Manifest |
| `sw.js` | Service Worker: Seite network-first (3,5 s Timeout), Rest cache-first, Cache `voc-<version>` |
| `icons/` | App-Icons |
| `ocr/` | Tesseract.js 7.0.0 (Worker, WASM-Core, Sprachdaten eng+deu) – lokal gehostet, siehe `ocr/README.md` |

Die Texterkennung (~8 MB je nach Gerät) wird erst beim ersten Scannen geladen
und danach in einem eigenen Cache (`voc-ocr-…`) offline gehalten. Unter
Einstellungen → „Texterkennung offline“ kann sie vorab geladen werden.

## Sicherheit & Datenschutz

- Ausgabe von Nutzerdaten nur per `textContent`/DOM-APIs, kein `innerHTML`, kein `eval`
- Content-Security-Policy: nur eigene Herkunft, keine externen Verbindungen
- JSON-Importe werden strikt validiert (Typen, Längen, Anzahl, Steuerzeichen)
- Keine externen Fonts/CDNs, keine Cookies, kein Tracking

## Lizenz

Keine Lizenz – alle Rechte vorbehalten. Die Dateien in `ocr/` stehen unter Apache-2.0 (siehe `ocr/README.md`).

## Versionen

| Version | Datum | Änderungen |
|---|---|---|
| 1.2.0 | 2026-12-17 | Handschrift über Google Lens (Anleitung + Einfügen im Scan-Bildschirm), robustere Listen-Erkennung (eine Vokabel pro Zeile, Spalten nacheinander/abwechselnd), Überschrift als Name |
| 1.1.1 | 2026-12-17 | Zuverlässigere Updates der installierten App (SW ohne HTTP-Cache, Update-Prüfung beim Öffnen, automatisches Neuladen) |
| 1.1.0 | 2026-12-17 | Teilen/Import per WhatsApp (Nachricht + Link, Datei, nur Fehlerwörter), Import-Vorschau, Share Target, Rechtschreibprüfung im Editor |
| 1.0.0 | 2026-12-15 | Erste Version: Profile, Einheiten, Scannen (OCR lokal), vier Übungsmodi, Fehler-zuerst-Prinzip, Teilen, Datensicherung |

Bei jeder neuen Version: `VERSION` + `NEWS` in `index.html`, `CACHE` in `sw.js` und diese Tabelle aktualisieren.
