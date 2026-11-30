# 🕰️ Odd Clocks

**Tür 12** im App-Adventskalender [24times26](https://github.com/24times26/mng-overview) · Samstag, 12. Dezember 2026 · Art

> Ungewöhnliche Uhren, darunter eine Wortuhr auf Schweizerdeutsch.

## MVP / PoC

- [x] 3 Uhren: Mundart-Wortuhr («es isch viertel ab drü»), Farbuhr (Zeit → Farbe), Sanduhr-Strichuhr
- [x] Wischen wechselt die Uhr
- [x] Vollbild + Wake Lock

**Fertig, wenn** Drei Uhren laufen korrekt, die Wortuhr spricht Mundart.

## Optionale Ziel-Funktionen

- [ ] Weitere Uhren (Binär, Mondphase)
- [ ] Dialekt-Varianten (Bärndütsch, Züritüütsch, Baseldytsch)
- [ ] Bildschirmschoner-Modus
- [ ] Einzelne Uhr als Link teilen

## Rahmen

- Eine einzelne `index.html`, kein Build-Schritt, läuft im Handy-Browser
- Daten nur lokal (localStorage oder URL), kein Login, kein eigener Server
- Max. 2h aktives Prompting · geschätzt 1.5h
- Technik: web · Risiko: 5 Uhren = 5 Mini-Projekte → auf 3 kürzen
- Ähnlichster bekannter Titel: 40% QlockTwo (Wortuhr)

## Bauen

Den Inhalt von [`PROMPT.md`](PROMPT.md) in Claude, ChatGPT oder ein anderes Modell geben und das Ergebnis als `index.html` speichern.

## Log

- Modell(e): Vibe Code (mistral-large-4-0), umgesetzt auf Basis von PROMPT.md
- Aktive Prompting-Zeit: 1 Session
- Von Hand korrigiert: nein
- Bester Prompt: PROMPT.md unverändert
- Link: https://24times26.github.io/12-odd-clocks/
