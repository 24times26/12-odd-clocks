Baue die Web-App «Odd Clocks» als eine einzige, vollständige `index.html` (HTML, CSS und JavaScript in einer Datei).

Idee: Ungewöhnliche Uhren, darunter eine Wortuhr auf Schweizerdeutsch.

Muss (MVP):
- 3 Uhren: Mundart-Wortuhr («es isch viertel ab drü»), Farbuhr (Zeit → Farbe), Sanduhr-Strichuhr
- Wischen wechselt die Uhr
- Vollbild + Wake Lock

Fertig ist die App, wenn: Drei Uhren laufen korrekt, die Wortuhr spricht Mundart.

Rahmen:
- Mobile-first, funktioniert auf iPhone (Safari) und Android (Chrome), grosse Touch-Flächen
- Oberfläche auf Deutsch (Schweizer Schreibweise, «ss» statt «ß»)
- Kein Build-Schritt, kein eigener Server, kein Login; Bibliotheken nur per CDN, nur wenn nötig
- Daten nur lokal (localStorage oder URL-Parameter)
- Klare Fehlermeldung, wenn eine Berechtigung oder API fehlt

Nicht bauen (kommt später): Weitere Uhren (Binär, Mondphase); Dialekt-Varianten (Bärndütsch, Züritüütsch, Baseldytsch); Bildschirmschoner-Modus; Einzelne Uhr als Link teilen.

Gib nur den kompletten Inhalt der `index.html` aus.
