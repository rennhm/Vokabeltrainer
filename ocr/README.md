# Texterkennung (OCR) – lokal gehostete Dateien

Die Texterkennung läuft vollständig im Browser. Es werden keine Bilder übertragen.
Alle Dateien stammen unverändert aus den offiziellen npm-Paketen:

| Datei(en) | Paket | Version | Lizenz |
|---|---|---|---|
| `tesseract.min.js`, `worker.min.js` | [tesseract.js](https://github.com/naptha/tesseract.js) | 7.0.0 | Apache-2.0 (`LICENSE-tesseract.js.md`) |
| `core/*-lstm.wasm.js` | [tesseract.js-core](https://github.com/naptha/tesseract.js-core) | 7.0.0 | Apache-2.0 (`LICENSE-tesseract.js-core.txt`) |
| `lang/eng.traineddata.gz` | @tesseract.js-data/eng (4.0.0_best_int) | 1.0.0 | Apache-2.0 (tessdata) |
| `lang/deu.traineddata.gz` | @tesseract.js-data/deu (4.0.0_best_int) | 1.0.0 | Apache-2.0 (tessdata) |

Die in den Bibliotheken enthaltenen CDN-Standardpfade werden nicht genutzt:
`workerPath`, `corePath` und `langPath` zeigen auf diesen Ordner, die
Content-Security-Policy der App erlaubt nur Verbindungen zur eigenen Herkunft.
