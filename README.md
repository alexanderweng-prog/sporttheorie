# Sporttheorie – Lernapp mit Maskottchen

Lernapp für die Sporttheorie (7. Klasse). Aufgebaut nach dem gleichen Prinzip wie die MuI-Lernapp mit Globi
(Repo «Klasse-Wartmann»), mit eigenen Inhalten, eigenem Maskottchen («Trainer Weng») und Spielen mit Sport-Thema.

Inhalt: 20 Kapitel aus der bisherigen Sporttheorie (Aufwärmen, Herz und Puls, Muskeln, motorische Fähigkeiten,
Ernährung, Erste Hilfe, Dehnen, Skelett, Verletzt dabei, Schlaf, Volleyball, Fussball, Basketball, Leichtathletik,
Trainingsplanung, Ausdauer, Krafttraining, Unihockey, Gesundheit, Olympia). 142 Lernkarten, 315 Übungsfragen,
7 Sortieraufgaben, ein Probetest mit 26 Fragen (44 Punkte, 30 Minuten). Die Videos und Links der alten Version
erscheinen am Ende jedes Kapitels.

## Starten

`index.html` doppelklicken, die App läuft im Browser. Es braucht weder Internet noch Installation
(ausser für die verlinkten Videos).

Funktionen:
- **Theorie lernen**: Lernkarten pro Kapitel. Die App merkt sich, welche Karten gelernt sind. Auf der letzten Karte und nach dem Kapitel stehen die Videos und Links.
- **Üben**: Fragen pro Kapitel oder gemischt, mit sofortiger Rückmeldung.
- **Probetest**: mit Timer, Selbstbewertung der offenen Fragen und Note.
- **Lernen & Spielen**: Jede richtige Antwort lädt Energie. Ist sie voll (Standard: 3 richtige Antworten), gibt es eine Spielrunde.
  Falsch beantwortete Fragen kommen kurz danach nochmals. Offene Fragen sind ausgeschlossen.
  - 🚀 **Ball-Flug** (Geschicklichkeit): gedrückt halten = steigen, Bälle sammeln, Keimen ausweichen
  - ⭐ **Fairplay-Fänger** (Geschicklichkeit): Sterne fangen, roten Karten ausweichen; Maus/Finger oder ← →
  - 🦠 **Keim-Jagd** (Reaktion): Keime auf den Feldern antippen, Bälle nicht
  - 🗂️ **Sortier-Rennen** (Lernspiel): Begriffe in die richtige Kiste sortieren (z. B. «Welche Sportart?», «PEACE oder LOVE?»)
  - 🏗️ **Sportstadt** (ruhig, ohne Zeitdruck): jede richtige Antwort = 1 Münze, damit Sportanlagen bauen
  - 🥅 **Tor-Verteidigung** (Strategie): Angreifer laufen über die Bahn zu deinem Tor. Jede richtige Antwort bringt 2 Münzen für Verteidiger
    (🛡️ Verteidiger, 🎯 Weitwerfer, ⚡ Ballmaschine, 📣 Schiedsrichter bremst). Ab Welle 2 kommen Sprinter, ab Welle 3 Kraftpakete,
    alle 5 Wellen ein Star-Stürmer. Rekord = abgewehrte Wellen pro Stufe.

Jedes Spiel hat eine eigene Figur, die in der Spielauswahl, in den Sprechblasen während des Spiels und
(bei Ball-Flug, Fairplay-Fänger und Tor-Verteidigung) im Spielfeld erscheint: Flügi (fliegender Volleyball),
Pfiffi (Schiedsrichterin), Sani (Sanitäter), Goali (Torhüter), Sorti (Sporttasche), Bruno (Platzwart).
Die Bilder liegen in `bilder/spiel-*.svg`. Eigene Figuren: im Material unter `spiel.figuren`, z. B.
`"figuren": { "flug": { "name": "Flügi", "bild": "bilder/spiel-flug.svg" } }`.

Der Lernfortschritt wird nur im Browser des jeweiligen Geräts gespeichert.

### Aktuell und Repetition

Kapitel sind nach Themen aufgebaut, nicht nach Terminen. Jedes Kapitel gehört zu einem von zwei Bereichen:
- **aktuell** (Standard): Stoff bis zur nächsten Prüfung. Erscheint als Kachel auf der Startseite.
- **repetition**: Stoff früherer Prüfungen. Erscheint im aufklappbaren Bereich «🔁 Repetition». Die Schüler/innen wählen
  pro Kapitel, ob es in «Gemischt üben» und «Lernen & Spielen» mitkommt (Standard: nicht gewählt). Theorie und Üben pro Kapitel gehen immer.

Im Material: `"bereich": "repetition"` beim Kapitel. Der Workflow setzt ihn nach einer Prüfung automatisch (Planungs-App: Prüfung abschliessen).
Sortieraufgaben mit `"kapitel": "<id>"` folgen der Wahl ihres Kapitels, ohne `kapitel` sind sie immer dabei.
Der Fortschritt hängt an Fach und Stufe. Neue Kapitel löschen ihn nicht mehr; ein alter Stand wird beim ersten Öffnen übernommen.

## Herkunft der Inhalte

Die Inhalte wurden automatisch aus der alten Version (Ordner `src/`, siehe Git-Verlauf) umgewandelt:
Merkpunkte → Lernkarten, Multiple Choice → Auswahl, Richtig/Falsch → Mehrfachauswahl, Zuordnen und Memory → Zuordnen,
Reihenfolge → Zuordnen mit Nummern, Kreuzworträtsel → «Welcher Begriff passt?», Lückentexte → Auswahl
(Zahlenlücken mit Ablenkern) oder offene Frage. Die Buchstabensalate wurden weggelassen.

## Inhalte ändern: nur über Planungs-App und Workflow

Die App selbst hat keinen Editor, keinen KI-Import und kein «Material laden» mehr. Inhalte ändern sich nur so:
1. In der Planungs-App (Lektion → Veröffentlichen → Lern-App) ein Paket erstellen und freigeben,
   oder in einer Claude-Code-Sitzung mit dem Repo «Workflow» (Skills `/workflow-feedback`, `/workflow-pruefung`).
2. `/workflow-app-sync` bzw. `werkzeuge/lektion.mjs` im Repo «Workflow» prüft das Paket und schreibt es in `inhalt/thema.js`.
3. Push auf `main`, die Online-Version aktualisiert sich.

Früher im Browser gespeichertes eigenes Material wird beim nächsten Öffnen entfernt; es gilt nur noch `inhalt/thema.js`.

## Lehrerbereich mit Passwort

Das Passwort ist dasselbe wie in der MuI-Lernapp (Prüfwert übernommen).

Der Bereich «Lehrperson» (Fortschritt löschen) ist mit einem Passwort geschützt.
Gespeichert wird nur ein Prüfwert (gesalzen, 20 000-mal SHA-256), nicht das Passwort selbst.
Nach dem Entsperren bleibt der Bereich offen, bis der Browser-Tab geschlossen oder «Sperren» geklickt wird.

Passwort ändern: über den Workflow (neuer Prüfwert in `inhalt/thema.js` unter `lehrperson`).

Grenzen: Die App läuft ganz im Browser. Wer sich mit Webentwicklung auskennt, kann einen solchen Schutz umgehen.
Er hält Schülerinnen und Schüler aus dem Lehrerbereich fern, ist aber kein Hochsicherheitsschutz.
Änderungen im Lehrerbereich betreffen ohnehin nur den eigenen Browser, nie die veröffentlichte Version.

## Online-Version und neues Material verteilen

Die veröffentlichte Version wird automatisch aus dem Branch `main` erstellt (GitHub Pages):
https://alexanderweng-prog.github.io/sporttheorie/
Neues Material kommt nur über Planungs-App und Workflow (siehe oben) in den Branch `main`, Ordner `inhalt`
über «Add file → Upload files» hochladen und bestätigen. Nach ein bis zwei Minuten ist die Seite aktualisiert,
die Schülerinnen und Schüler laden die Seite neu.

## Material austauschen

Alle Inhalte stehen in **`inhalt/thema.js`**. Die übrigen Dateien bleiben unverändert.

### Direkt in der Datei (nur über den Workflow)

`inhalt/thema.js` wird nur vom Workflow geschrieben (`werkzeuge/lektion.mjs` im Repo «Workflow»), nicht von Hand.

### Aufbau

```
titel, fach, stufe
maskottchen: name, bild, begruessung, lob[], trost[]
begleiter:  name, bild, zeigen          (optional; Hund neben dem Maskottchen, ohne Bild wird ein gezeichneter Hund verwendet)
spiel:      fragenProRunde, sekunden, spiele[]   (optional; Standard 3, 30, alle Spiele)
sortieren[]: { titel, kapitel (optional), kategorien: [{ name, begriffe: [...] }] }   (optional; 2 bis 4 Kisten, mind. 4 Begriffe)
kapitel[]:  id, titel, icon, bereich (aktuell|repetition, optional), karten[]: { titel, text, merksatz }, links[]: { titel, url, quelle, art } (optional)
uebungen[]: { kapitel: <id>, typ, frage, ... , erklaerung }
probetest:  titel, minuten, hinweis, notenschluessel[], fragen[]
```

Fragetypen:

| typ | Felder | Bewertung |
|---|---|---|
| `auswahl` | `optionen[]`, `richtig` (Index, ab 0) | automatisch |
| `mehrfach` | `optionen[]`, `richtig[]` (Liste von Indizes) | automatisch, alle richtig nötig |
| `zuordnen` | `paare[]: { links, rechts }` | automatisch, Teilpunkte |
| `offen` | `musterloesung`, `punkte` | Selbstbewertung nach Ansicht der Lösung |

Optional bei jeder Frage: `punkte`, `abschnitt` (Überschrift im Probetest) und `kontext`
(Text oder Tabelle `{ "kopf": [...], "zeilen": [[...], ...] }`).

Fehlt der `notenschluessel`, rechnet die App mit Note = 1 + 5 × Punkte ÷ Maximum, gerundet auf Viertelnoten.

Wichtig: Nach `window.LERNINHALT =` muss gültiges JSON stehen, also doppelte Anführungszeichen und kein Komma nach
dem letzten Eintrag einer Liste.

## Maskottchen-Bild

Lege ein Bild als `bilder/maskottchen.png` ab, idealerweise quadratisch mit transparentem Hintergrund.
Ein anderer Dateiname geht auch, dann `maskottchen.bild` in `inhalt/thema.js` anpassen.
Ohne Bild zeigt die App eine neutrale Platzhalter-Figur.

Das Maskottchen ist eine Comic-Zeichnung der Lehrperson (freigestellt, 512 × 512 px). Ein anderes Bild kommt über den Workflow (`maskottchen.bild` in `inhalt/thema.js`).
