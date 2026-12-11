# Odd Clocks

**Tür 12** im App-Adventskalender [24times26](https://github.com/24times26/mng-overview) · 12. Dezember 2026 · Art

https://24times26.github.io/12-odd-clocks/

## V2 – Vier Zeitobjekte

- [x] **Chronometer:** analoges rundes 24-Stunden-Zifferblatt, Minuten-/Sekundenzeiger, lokale Uhrzeit und Datum, Dezimalstunden sowie Dezimalzeit (10 Stunden pro Tag, 100 Minuten/Stunde, 100 Sekunden/Minute).
- [x] **Tempus:** drei animierte Sanduhren für Tag, Stunde und Minute mit Restzeit. Der Tag verwendet die tatsächliche Länge des lokalen Kalendertags, auch bei Sommerzeit. Ist eine Sanduhr leer, wird sie animiert gedreht und läuft von vorn.
- [x] **Solarium:** astronomische Näherung des aktuellen Sonnenstands aus UTC, Breiten-/Längengrad. Sonne, Stabspitze und Schattenspitze liegen auf einer Geraden; Schatten eines polwärts geneigten Stabs, wahre Sonnenzeit, Azimut und Sonnenhöhe; in Äquatornähe ein senkrechter Stab. In der Nacht zeigt der grüne Strahl in Schattenrichtung, ausdrücklich kein realer Schatten; die Nachtstunden (18 bis 6 Uhr) liegen auf der Schattenseite, die 24 oben (Süden).
- [x] Das Zifferblatt ist fest am Gerät: 12:00 (Süden; auf der Südhalbkugel Norden) liegt immer oben, die Stundenmarken liegen auf der Sonnenseite. Schatten und Strahl zeigen in ihre echte Richtung. Der äussere Kompassring dreht sich mit dem Gerät (Norden bleibt real Norden); die Equator-Richtung wird grün, sobald sie oben liegt. Stundenzahlen und «Wahre Sonnenzeit» sind nur lesbar, wenn das Gerät ausgerichtet ist (Kompass ±8° oder manuell bestätigt mit «Ausgerichtet»).
- [x] Hemisphärenabhängige Ausrichtung: Oberkante zur Äquatorseite, Polstab zum jeweiligen geografischen Pol. Optionaler Gerätekompass (ungefähre Richtung; iOS-Magnetkompass kann von geografisch Nord abweichen).
- [x] GPS auf Wunsch, manuelle Koordinaten, klar bezeichneter Beispielstandort Zürich, lokale Speicherung. Keine externe Standort- oder Astronomie-API.
- [x] **Dezimal:** 4. Uhr mit rundem 10-Stunden-Zifferblatt (1 Tag = 10 Std. × 100 Min. × 100 Sek., 1 Sek. = 0,864 s) und Dezimalkalender: Jahr ab 21.12. (Wintersonnenwende), 10 Monate × 4 Wochen × 9 Tage = 360 Tage plus 5 bzw. 6 Jahresend-Tage. Die Jahreslänge folgt dem realen Kalender.
- [x] Wischen, Tabs, Tastatur, ausblendbare Bedienung, Vollbild und Wake Lock (browserabhängig).

Die neue Gestaltung ersetzt auf Wunsch die ursprüngliche Mundart-Wortuhr, Farbuhr und Sandbalken-Sanduhr aus PROMPT.md. Danach kam auf Wunsch die Dezimaluhr als vierte Uhr dazu.

## Tests

`node test.mjs`: Mitternacht/Dezimalzeit, Dezimalkalender (Jahresstart, Jahresend-Tage, Schaltjahr), Sommer/Winter, Nord-/Südhalbkugel, Schattenrichtung und Konsistenz wahrer solarer Stundenlinien, Polgrenzen. Chromium-Mobiltest: Navigation, GPS (simuliert), Südhalbkugel, Persistenz, Nachtmodus und Quiet-Modus. Physische Gerätekompass-, Wake-Lock- und Vollbildabnahme auf iPhone/Android noch offen.

Eine einzelne `index.html`, kein Build, keine externen Bibliotheken, kein eigener Server.

## Log

- Original: Vibe Code (mistral-large-4-0), PROMPT.md
- V2: ChatGPT, 1 Entwicklungssession; von Hand korrigiert: nein; bester Prompt: drei Designer-Uhren mit hemisphärenabhängiger Sonnenuhr.
