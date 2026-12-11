# Odd Clocks

**Tür 12** im App-Adventskalender [24times26](https://github.com/24times26/mng-overview) · 12. Dezember 2026 · Art

https://24times26.github.io/12-odd-clocks/

## V2 – Drei Zeitobjekte

- [x] **Chronometer:** analoges rundes 24-Stunden-Zifferblatt, Minuten-/Sekundenzeiger, lokale Uhrzeit und Datum, Dezimalstunden sowie Dezimalzeit (10 Stunden pro Tag, 100 Minuten/Stunde, 100 Sekunden/Minute).
- [x] **Tempus:** drei animierte Sanduhren für Tag, Stunde und Minute mit Restzeit. Der Tag verwendet die tatsächliche Länge des lokalen Kalendertags, auch bei Sommerzeit.
- [x] **Solarium:** astronomische Näherung des aktuellen Sonnenstands aus UTC, Breiten-/Längengrad. Schatten eines polwärts geneigten Stabs, wahre Sonnenzeit, Azimut und Sonnenhöhe; in Äquatornähe ein senkrechter Stab. In der Nacht grüner Richtungsstrahl zur Sonne unter dem Horizont, ausdrücklich kein realer Schatten.
- [x] Hemisphärenabhängige Ausrichtung: Oberkante zur Äquatorseite, Polstab zum jeweiligen geografischen Pol. Optionaler Gerätekompass (ungefähre Richtung; iOS-Magnetkompass kann von geografisch Nord abweichen).
- [x] GPS auf Wunsch, manuelle Koordinaten, klar bezeichneter Beispielstandort Zürich, lokale Speicherung. Keine externe Standort- oder Astronomie-API.
- [x] Wischen, Tabs, Tastatur, ausblendbare Bedienung, Vollbild und Wake Lock (browserabhängig).

Die neue Gestaltung ersetzt auf Wunsch die ursprüngliche Mundart-Wortuhr, Farbuhr und Sandbalken-Sanduhr aus PROMPT.md. Keine zusätzlichen Uhrentypen.

## Tests

`node test.mjs`: Mitternacht/Dezimalzeit, Sommer/Winter, Nord-/Südhalbkugel, Schattenrichtung und Konsistenz wahrer solarer Stundenlinien, Polgrenzen. Chromium-Mobiltest: Navigation, GPS (simuliert), Südhalbkugel, Persistenz, Nachtmodus und Quiet-Modus. Physische Gerätekompass-, Wake-Lock- und Vollbildabnahme auf iPhone/Android noch offen.

Eine einzelne `index.html`, kein Build, keine externen Bibliotheken, kein eigener Server.

## Log

- Original: Vibe Code (mistral-large-4-0), PROMPT.md
- V2: ChatGPT, 1 Entwicklungssession; von Hand korrigiert: nein; bester Prompt: drei Designer-Uhren mit hemisphärenabhängiger Sonnenuhr.
