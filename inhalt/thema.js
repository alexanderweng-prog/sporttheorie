/*
  LERNINHALT – diese Datei kannst du jederzeit austauschen.

  Regeln:
  - Alles nach "window.LERNINHALT =" muss gültiges JSON sein
    (doppelte Anführungszeichen, keine Kommas am Ende einer Liste).
  - Du kannst den Teil zwischen den geschweiften Klammern auch als
    eigene .json-Datei speichern und in der App unter
    «Lehrperson → Material laden» importieren.
  - Fragetypen: "auswahl", "mehrfach", "zuordnen", "offen"
    (Details in der README.md)
  - Optional pro Kapitel: "links": [{ "titel", "url", "quelle", "art" }]
*/
window.LERNINHALT = {
  "titel": "Sporttheorie",
  "fach": "Sport",
  "stufe": "7. Klasse",
  "maskottchen": {
    "name": "Trainer Weng",
    "bild": "bilder/maskottchen.png",
    "begruessung": "Hoi! Ich bin Trainer Weng. Ich mache dich fit für die Sporttheorie. Lies die Lernkarten, übe die Fragen und mach den Probetest. Zwischendurch gibt es eine Spielrunde.",
    "lob": [
      "Treffer!",
      "Genau so!",
      "Stark, das sitzt!",
      "Volltreffer, weiter so!",
      "Sauber gelöst!"
    ],
    "trost": [
      "Knapp daneben. Lies die Erklärung nochmals.",
      "Kein Problem, aus Fehlern lernt man.",
      "Nicht aufgeben, das nächste Mal klappt es."
    ]
  },
  "lehrperson": {
    "salz": "d6b8465009e30f2a05cc6827",
    "pruefwert": "17a50590713a4473b8f59d1f106b395be6ec23c5fb85274d2ec23f1d9e5129db"
  },
  "begleiter": {
    "name": "",
    "bild": "",
    "zeigen": false
  },
  "spiel": {
    "fragenProRunde": 3,
    "sekunden": 30,
    "spiele": [
      "flug",
      "faenger",
      "jagd",
      "turm",
      "sortieren",
      "stadt"
    ]
  },
  "sortieren": [
    {
      "titel": "Welche motorische Fähigkeit?",
      "kategorien": [
        {
          "name": "Kraft",
          "begriffe": [
            "Liegestütz",
            "Kugelstossen",
            "Kniebeuge",
            "Einen Widerstand überwinden"
          ]
        },
        {
          "name": "Ausdauer",
          "begriffe": [
            "20 Minuten laufen",
            "Cooper-Test",
            "Lange durchhalten"
          ]
        },
        {
          "name": "Schnelligkeit",
          "begriffe": [
            "Sprint",
            "Schnell auf den Startschuss reagieren",
            "60-m-Lauf"
          ]
        },
        {
          "name": "Koordination",
          "begriffe": [
            "Jonglieren",
            "Balancieren",
            "Gleichgewicht halten"
          ]
        }
      ]
    },
    {
      "titel": "Welche RAMP-Phase?",
      "kategorien": [
        {
          "name": "Raise",
          "begriffe": [
            "Locker traben",
            "Seilspringen",
            "Fangspiel"
          ]
        },
        {
          "name": "Activate",
          "begriffe": [
            "Kniebeugen",
            "Ausfallschritte",
            "Rumpfübung"
          ]
        },
        {
          "name": "Mobilise",
          "begriffe": [
            "Hüftkreisen",
            "Armkreisen"
          ]
        },
        {
          "name": "Potentiate",
          "begriffe": [
            "Steigerungsläufe",
            "Kurze Sprünge",
            "Aufschläge"
          ]
        }
      ]
    },
    {
      "titel": "Woher kommt die Energie?",
      "kategorien": [
        {
          "name": "Kohlenhydrate",
          "begriffe": [
            "Brot",
            "Pasta",
            "Reis",
            "Kartoffeln"
          ]
        },
        {
          "name": "Eiweiss",
          "begriffe": [
            "Tofu",
            "Eier",
            "Fisch",
            "Hülsenfrüchte"
          ]
        },
        {
          "name": "Fett",
          "begriffe": [
            "Nüsse",
            "Öl",
            "Butter"
          ]
        }
      ]
    },
    {
      "titel": "PEACE oder LOVE?",
      "kategorien": [
        {
          "name": "PEACE (erste 1 bis 3 Tage)",
          "begriffe": [
            "Schonen, nicht belasten",
            "Hochlagern",
            "Leichter Druck mit Verband",
            "Informieren und selbst mitwirken"
          ]
        },
        {
          "name": "LOVE (danach)",
          "begriffe": [
            "Wieder belasten, soweit schmerzfrei",
            "Zuversichtlich bleiben",
            "Ausdauerbewegung ohne Schmerzen",
            "Gezielte Übungen für Kraft und Gleichgewicht"
          ]
        }
      ]
    },
    {
      "titel": "Aerob oder anaerob?",
      "kategorien": [
        {
          "name": "Aerob",
          "begriffe": [
            "30 Minuten lockerer Dauerlauf",
            "Beim Laufen noch sprechen können",
            "Lange, ruhige Belastung",
            "Velotour im Plaudertempo"
          ]
        },
        {
          "name": "Anaerob",
          "begriffe": [
            "100-m-Sprint",
            "Kurz und sehr intensiv",
            "Schlusssprint mit voller Kraft",
            "Nicht mehr sprechen können"
          ]
        }
      ]
    },
    {
      "titel": "Welche Sportart?",
      "kategorien": [
        {
          "name": "Volleyball",
          "begriffe": [
            "Pritschen",
            "Baggern",
            "Libero",
            "Rotation nach Aufschlagwechsel"
          ]
        },
        {
          "name": "Fussball",
          "begriffe": [
            "Abseits",
            "Elfmeter",
            "Eckstoss",
            "Einwurf"
          ]
        },
        {
          "name": "Basketball",
          "begriffe": [
            "Dreipunktelinie",
            "24 Sekunden Angriffszeit",
            "Schrittfehler",
            "Korb auf 3.05 m"
          ]
        },
        {
          "name": "Unihockey",
          "begriffe": [
            "Ball nur bis Kniehöhe",
            "Schlagschuss",
            "Stock nicht über Hüfthöhe"
          ]
        }
      ]
    },
    {
      "titel": "Kugelgelenk oder Scharniergelenk?",
      "kategorien": [
        {
          "name": "Kugelgelenk",
          "begriffe": [
            "Schulter",
            "Hüfte",
            "Bewegung in alle Richtungen"
          ]
        },
        {
          "name": "Scharniergelenk",
          "begriffe": [
            "Ellbogen",
            "Knie",
            "Nur beugen und strecken"
          ]
        }
      ]
    }
  ],
  "kapitel": [
    {
      "id": "a1",
      "titel": "Aufwärmen",
      "icon": "🔥",
      "karten": [
        {
          "titel": "Worum geht es?",
          "text": "Vor jeder Sportstunde wärmst du dich auf. Moderne Aufwärmprogramme sind aktiv, dynamisch und folgen einem klaren Aufbau."
        },
        {
          "titel": "Wann und wie lange?",
          "text": "Aufwärmen dauert etwa 10 bis 15 Minuten und findet direkt vor der Belastung statt. Es soll spielerisch sein und Spass machen."
        },
        {
          "titel": "Was bewirkt Aufwärmen?",
          "text": "Wirkung: Puls, Atmung und Muskeltemperatur steigen, die Durchblutung nimmt zu, die Muskeln reagieren schneller. Das Verletzungsrisiko sinkt, die Leistung steigt."
        },
        {
          "titel": "Das RAMP-Modell",
          "text": "Aufbau nach dem RAMP-Modell: R = Raise (Puls und Temperatur erhöhen, z. B. Traben, Seilspringen, Spiel), A = Activate (wichtige Muskeln aktivieren, z. B. Kniebeugen, Ausfallschritte, Rumpf), M = Mobilise (Gelenke dynamisch durch den ganzen Bewegungsraum bewegen, z. B. Hüft- und Armkreisen), P = Potentiate (auf schnelle, kräftige Bewegungen vorbereiten, z. B. Steigerungsläufe, kurze Sprünge, Aufschläge)."
        },
        {
          "titel": "Aufwärmen ist aktiv",
          "text": "Aufwärmen ist aktiv. Heisse Dusche oder Massage ersetzen es nicht."
        },
        {
          "titel": "Dehnen vor dem Sport?",
          "text": "Langes statisches Dehnen (Position halten) direkt vor dem Sport schützt nicht besser vor Verletzungen und kann Kraft und Schnelligkeit kurz leicht senken. Besser: dynamisch bewegen. Statisch dehnt man eher am Ende der Stunde."
        }
      ],
      "links": [
        {
          "titel": "Richtig aufwärmen: RAMP-Prinzip erklärt",
          "url": "https://briks-studio.de/insights/richtig-aufwaermen-verletzungspraevention",
          "quelle": "briks-studio.de",
          "art": "Lesen"
        },
        {
          "titel": "Warm-up Protocol (RAMP), englisch",
          "url": "https://www.youtube.com/watch?v=ruF_lwYClxg",
          "quelle": "YouTube",
          "art": "Video"
        }
      ]
    },
    {
      "id": "a2",
      "titel": "Herz, Kreislauf und Puls",
      "icon": "❤️",
      "karten": [
        {
          "titel": "Worum geht es?",
          "text": "Dein Herz arbeitet ohne Pause. Beim Sport siehst du, wie es sich anpasst: Du kannst es am Puls messen."
        },
        {
          "titel": "Das Herz",
          "text": "Das Herz ist ein Hohlmuskel, etwa so gross wie deine Faust. Es hat zwei Vorhöfe und zwei Kammern."
        },
        {
          "titel": "Aufgaben des Blutes",
          "text": "Das Blut bringt Sauerstoff und Nährstoffe zu den Muskeln und transportiert Abfallstoffe ab."
        },
        {
          "titel": "Zwei Kreisläufe",
          "text": "Lungenkreislauf: Das Blut nimmt in der Lunge Sauerstoff auf. Körperkreislauf: Das Blut versorgt Organe und Muskeln."
        },
        {
          "titel": "Der Puls",
          "text": "Puls = Anzahl Herzschläge pro Minute. Der Ruhepuls liegt bei Jugendlichen meist bei 60 bis 80."
        },
        {
          "titel": "Puls messen",
          "text": "Messen: Zeige- und Mittelfinger an Handgelenk (Daumenseite) oder Hals, 15 Sekunden zählen und mal 4 rechnen."
        },
        {
          "titel": "Maximalpuls schätzen",
          "text": "Maximalpuls schätzen: Tanaka-Formel 208 minus 0,7 mal Alter. Die ältere Faustregel 220 minus Alter ist ungenauer. Jede Formel ist nur ein Richtwert, bei einzelnen Personen weicht der Wert um etwa 10 Schläge ab."
        }
      ],
      "links": [
        {
          "titel": "Herz-Kreislauf-System beim Aufwärmen",
          "url": "http://www.sportunterricht.de/aufwaermen/herzleist1.html",
          "quelle": "sportunterricht.de",
          "art": "Lesen"
        },
        {
          "titel": "fit4future: Herz-Kreislauf-System, Ruhepuls und Belastungspuls",
          "url": "https://www.fit-4-future.ch/files/fit4future/files/loesungsblaetter-5-6-klasse_de.pdf",
          "quelle": "fit4future (CH)",
          "art": "PDF"
        },
        {
          "titel": "Experiment: Wie reagieren Atmung und Herzschlag auf Anstrengung?",
          "url": "https://www.science.lu/de/menschlicher-koerper-atmung-und-herzschlag/wie-reagiert-der-mensch-auf-koerperliche-anstrengung",
          "quelle": "science.lu",
          "art": "Interaktiv"
        },
        {
          "titel": "Wie reagiert dein Herz auf Sport?",
          "url": "https://www.youtube.com/watch?v=B2ZS9th9ZiY",
          "quelle": "YouTube",
          "art": "Video"
        }
      ]
    },
    {
      "id": "a3",
      "titel": "Muskeln",
      "icon": "💪",
      "karten": [
        {
          "titel": "Worum geht es?",
          "text": "Ohne Muskeln keine Bewegung. Hier lernst du, wie sie arbeiten und warum sie immer im Team funktionieren."
        },
        {
          "titel": "Muskeln ziehen nur",
          "text": "Muskeln können sich nur verkürzen (ziehen). Sie können nicht stossen."
        },
        {
          "titel": "Gegenspieler",
          "text": "Darum arbeiten sie als Gegenspieler: Beuger und Strecker."
        },
        {
          "titel": "Bizeps und Trizeps",
          "text": "Der Bizeps beugt den Ellbogen, der Trizeps streckt ihn."
        },
        {
          "titel": "Sehnen und Bänder",
          "text": "Sehnen verbinden Muskeln mit Knochen. Bänder verbinden Knochen mit Knochen."
        },
        {
          "titel": "Dynamisch und statisch",
          "text": "Dynamische Arbeit: Es gibt Bewegung (Kniebeuge). Statische Arbeit: Die Position wird gehalten (Plank)."
        }
      ],
      "links": [
        {
          "titel": "Muskelkontraktion: Aufbau und Ablauf (anspruchsvoll, ab Sek II)",
          "url": "https://studyflix.de/biologie/muskelkontraktion-2806",
          "quelle": "Studyflix",
          "art": "Video"
        }
      ]
    },
    {
      "id": "a4",
      "titel": "Die fünf motorischen Fähigkeiten",
      "icon": "🎯",
      "karten": [
        {
          "titel": "Worum geht es?",
          "text": "Jede Sportart verlangt etwas anderes von dir. Fünf Fähigkeiten helfen dir, das zu beschreiben."
        },
        {
          "titel": "Kraft",
          "text": "Kraft: einen Widerstand überwinden (Liegestütz, Kugelstossen)."
        },
        {
          "titel": "Ausdauer",
          "text": "Ausdauer: lange durchhalten, ohne stark zu ermüden (20 Minuten Laufen)."
        },
        {
          "titel": "Schnelligkeit",
          "text": "Schnelligkeit: schnell reagieren und sich schnell bewegen (Sprint)."
        },
        {
          "titel": "Beweglichkeit",
          "text": "Beweglichkeit: grosse Gelenkbewegungen ausführen (Spagat)."
        },
        {
          "titel": "Koordination",
          "text": "Koordination: Bewegungen genau und flüssig abstimmen, Gleichgewicht halten (Jonglieren, Balancieren)."
        }
      ],
      "links": [
        {
          "titel": "Konditionelle Fähigkeiten: Erklärvideo",
          "url": "https://www.youtube.com/watch?v=TztQAlB50mw",
          "quelle": "Hessischer Bildungsserver / YouTube",
          "art": "Video"
        },
        {
          "titel": "Kraft, Ausdauer, Beweglichkeit, Koordination im Überblick",
          "url": "https://www.youtube.com/watch?v=IrvBfbU_ZII",
          "quelle": "YouTube",
          "art": "Video"
        }
      ]
    },
    {
      "id": "a5",
      "titel": "Ernährung und Trinken",
      "icon": "🍎",
      "karten": [
        {
          "titel": "Worum geht es?",
          "text": "Was du isst und trinkst, ist dein Treibstoff. Gerade beim Sport macht das einen Unterschied."
        },
        {
          "titel": "Die Lebensmittelpyramide",
          "text": "Die Schweizer Ernährungsempfehlungen wurden 2024 überarbeitet. Die Basis der Pyramide sind 1 bis 2 Liter ungezuckerte Getränke pro Tag, am besten Wasser."
        },
        {
          "titel": "Früchte und Gemüse",
          "text": "Täglich 5 Portionen Früchte und Gemüse, davon 3 Gemüse und 2 Früchte. Eine Portion entspricht etwa einer Handvoll (120 Gramm)."
        },
        {
          "titel": "Die weiteren Stufen",
          "text": "Darüber folgen Getreideprodukte und Kartoffeln (Vollkorn bevorzugen), Milchprodukte und Proteinquellen wie Hülsenfrüchte, Tofu, Eier, Fisch und Fleisch (pflanzliche Quellen bevorzugen), dann Nüsse und Öle. Süssgetränke, Süsses und salzige Snacks nur in kleinen Mengen."
        },
        {
          "titel": "Kohlenhydrate",
          "text": "Kohlenhydrate (Brot, Pasta, Reis) sind der wichtigste Treibstoff."
        },
        {
          "titel": "Eiweiss und Fett",
          "text": "Eiweiss baut Muskeln und Gewebe auf. Fette sind Energiespeicher."
        },
        {
          "titel": "Trinken beim Sport",
          "text": "Beim Sport trinkt man Wasser oder ungesüssten Tee. Energydrinks gehören zu den Extras ganz oben in der Pyramide und sind für Jugendliche ungeeignet."
        },
        {
          "titel": "Nach der Belastung",
          "text": "Nach der Belastung helfen Kohlenhydrate und etwas Eiweiss bei der Erholung."
        }
      ],
      "links": [
        {
          "titel": "Das Spiel der Lebensmittelpyramide",
          "url": "https://www.feel-ok.ch/de_CH/jugendliche/themen/ernaehrung/start/spiel-lebensmittelpyramide/spiel-lebensmittelpyramide.cfm",
          "quelle": "feel-ok.ch",
          "art": "Interaktiv"
        },
        {
          "titel": "Lebensmittelpyramide für Jugendliche",
          "url": "https://www.sge-ssn.ch/ich-und-du/essen-und-trinken/von-jung-bis-alt/jugend/",
          "quelle": "SGE",
          "art": "Lesen"
        },
        {
          "titel": "Ernährungspyramide erklärt",
          "url": "https://www.sofatutor.ch/biologie/videos/ernaehrungspyramide-einteilung-von-lebensmitteln-2",
          "quelle": "sofatutor",
          "art": "Video"
        }
      ]
    },
    {
      "id": "a6",
      "titel": "Verletzungen und Erste Hilfe",
      "icon": "🩹",
      "karten": [
        {
          "titel": "Worum geht es?",
          "text": "Verletzungen passieren. Entscheidend ist, dass du weisst, was zu tun ist. Der Ratschlag hat sich in den letzten Jahren geändert."
        },
        {
          "titel": "Häufige Sportverletzungen",
          "text": "Häufige Sportverletzungen: Verstauchung (Bänder am Gelenk), Zerrung (Muskel), Prellung, Schürfwunde."
        },
        {
          "titel": "PECH ist veraltet",
          "text": "Früher galt die PECH-Regel (Pause, Eis, Compression, Hochlagern). Sie gilt heute als veraltet, weil zu lange Ruhe die Heilung verlangsamen kann."
        },
        {
          "titel": "PEACE: die ersten Tage",
          "text": "Heute: PEACE für die ersten 1 bis 3 Tage. P = Protect (schonen, nicht belasten), E = Elevate (hochlagern), A = Avoid anti-inflammatories (keine entzündungshemmenden Mittel ohne Absprache mit Arzt oder Ärztin), C = Compress (leichter Druck mit Verband), E = Educate (informieren und selbst aktiv an der Heilung mitwirken)."
        },
        {
          "titel": "LOVE: danach",
          "text": "Danach LOVE: L = Load (wieder belasten, soweit es schmerzfrei geht), O = Optimism (zuversichtlich bleiben), V = Vascularisation (Ausdauerbewegung ohne Schmerzen, die den Blutfluss anregt), E = Exercise (gezielte Übungen für Beweglichkeit, Kraft und Gleichgewicht)."
        },
        {
          "titel": "Notrufnummern",
          "text": "Notrufe in der Schweiz: 144 Sanität, 117 Polizei, 118 Feuerwehr, 1414 Rega, 112 europäischer Notruf."
        },
        {
          "titel": "Wann zum Arzt?",
          "text": "Zum Arzt geht man bei starken Schmerzen, deutlicher Schwellung, Fehlstellung oder wenn man nicht mehr auftreten kann. Bei jeder Verletzung zuerst die Lehrperson informieren."
        }
      ],
      "links": [
        {
          "titel": "Nach einer Sportverletzung: PEACE & LOVE statt PECH",
          "url": "https://outofseven.de/ratgeber/sportverletzung-schonen-oder-bewegen/",
          "quelle": "outofseven.de",
          "art": "Lesen"
        },
        {
          "titel": "PECH-Regel überholt: PEACE & LOVE",
          "url": "https://www.apotheken-umschau.de/gesund-bleiben/sport-und-bewegung/pech-regel-ueberholt-peace-and-love-neuer-standard-bei-sportverletzungen-1519689.html",
          "quelle": "Apotheken Umschau",
          "art": "Lesen"
        },
        {
          "titel": "Wie behandelst du eine Verletzung? PECH und PEACE & LOVE",
          "url": "https://www.youtube.com/watch?v=w_O-vtdB-EI",
          "quelle": "YouTube",
          "art": "Video"
        }
      ]
    },
    {
      "id": "a7",
      "titel": "Dehnen und Cool-down",
      "icon": "🧘",
      "karten": [
        {
          "titel": "Worum geht es?",
          "text": "Nach dem Sport fährt der Körper wieder herunter. Gut gemacht, bleibst du beweglich und erholst dich besser."
        },
        {
          "titel": "Cool-down",
          "text": "Cool-down: locker auslaufen oder -gehen, bis sich der Puls beruhigt, danach dehnen."
        },
        {
          "titel": "Statisch dehnen",
          "text": "Statisches Dehnen: Position 15 bis 30 Sekunden halten, ruhig atmen, nicht wippen."
        },
        {
          "titel": "Wie stark dehnen?",
          "text": "Es soll ziehen, aber nicht weh tun."
        },
        {
          "titel": "Dynamisch oder statisch?",
          "text": "Dynamisches Dehnen (Bewegung) passt zum Aufwärmen. Langes statisches Dehnen direkt vor Sprint, Sprung oder Wurf kann die Leistung kurz senken und gehört eher ans Ende der Stunde."
        },
        {
          "titel": "Beweglichkeit trainieren",
          "text": "Beweglichkeit verbessert sich nur durch regelmässiges Training."
        },
        {
          "titel": "Was Dehnen nicht kann",
          "text": "Dehnen nach dem Sport ist keine Pflicht und verhindert keinen Muskelkater."
        }
      ],
      "links": [
        {
          "titel": "Dehnen im Schulsport: Fragen und Antworten",
          "url": "https://wimasu.de/dehnen-im-schulsport-fragen-und-antworten/",
          "quelle": "wimasu.de",
          "art": "Lesen"
        },
        {
          "titel": "Stretching richtig einsetzen: statisch und dynamisch",
          "url": "https://www.womenshealth.de/fitness/fitnesstraining/stretching-dehnen/",
          "quelle": "Women's Health",
          "art": "Lesen"
        }
      ]
    },
    {
      "id": "a8",
      "titel": "Skelett und Gelenke",
      "icon": "🦴",
      "karten": [
        {
          "titel": "Worum geht es?",
          "text": "Dein Skelett trägt dich durch jede Sportstunde. Gelenke machen Bewegung erst möglich."
        },
        {
          "titel": "Das Skelett",
          "text": "Erwachsene haben 206 Knochen. Das Skelett stützt den Körper, schützt Organe und bietet den Muskeln Ansatzstellen."
        },
        {
          "titel": "Die Wirbelsäule",
          "text": "Wirbelsäule: 7 Halswirbel, 12 Brustwirbel, 5 Lendenwirbel, dazu Kreuz- und Steissbein."
        },
        {
          "titel": "Die Doppel-S-Form",
          "text": "Ihre Doppel-S-Form wirkt wie eine Feder und dämpft Stösse."
        },
        {
          "titel": "Gelenkarten",
          "text": "Kugelgelenk (Schulter, Hüfte): Bewegung in alle Richtungen. Scharniergelenk (Ellbogen, Knie): nur beugen und strecken."
        },
        {
          "titel": "Knorpel und Gelenkschmiere",
          "text": "Gelenkknorpel und Gelenkschmiere wirken wie Stossdämpfer."
        }
      ],
      "links": [
        {
          "titel": "Gelenktypen einfach erklärt",
          "url": "https://studyflix.de/biologie/gelenktypen-3510/video",
          "quelle": "Studyflix",
          "art": "Video"
        },
        {
          "titel": "Das menschliche Skelett: interaktive Tafeln",
          "url": "https://lernen.schule.de/das-menschliche-skelett/",
          "quelle": "lernen.schule.de",
          "art": "Interaktiv"
        }
      ]
    },
    {
      "id": "a9",
      "titel": "Verletzt, aber dabei",
      "icon": "🤕",
      "karten": [
        {
          "titel": "Worum geht es?",
          "text": "Auch mit Verletzung bist du Teil der Sportstunde. Und du kannst einen guten Wiedereinstieg planen."
        },
        {
          "titel": "Verletzt im Sportunterricht",
          "text": "Verletzte können viel lernen, indem sie beobachten, analysieren und Rollen übernehmen (Schiedsrichter, Zeitnehmer, Statistiker, Coach)."
        },
        {
          "titel": "Wiedereinstieg",
          "text": "Wiedereinstieg: erst nach Freigabe durch Arzt oder Ärztin und wenn die Schmerzen weg sind."
        },
        {
          "titel": "Schrittweise steigern",
          "text": "Danach steigert man die Belastung schrittweise: mobilisieren, Kraft aufbauen, sportartspezifisch üben, dann wieder Spiel."
        },
        {
          "titel": "Schmerz als Signal",
          "text": "Schmerz ist ein Stoppsignal."
        },
        {
          "titel": "Gesunde Körperteile trainieren",
          "text": "Training für gesunde Körperteile ist oft möglich, aber nur in Absprache mit Arzt und Lehrperson."
        }
      ],
      "links": [
        {
          "titel": "Der Rollstuhl-Schiri: Wie man trotz Einschränkung beim Sport dabei ist",
          "url": "https://www.fussball.de/newsdetail/schiri-reinel-wir-koennen-alles-schaffen/-/article-id/10067844",
          "quelle": "fussball.de",
          "art": "Lesen"
        }
      ]
    },
    {
      "id": "a10",
      "titel": "Schlaf und Erholung",
      "icon": "😴",
      "karten": [
        {
          "titel": "Worum geht es?",
          "text": "Fortschritt entsteht nicht nur im Training, sondern auch in der Pause danach."
        },
        {
          "titel": "Wie viel Schlaf?",
          "text": "Jugendliche brauchen etwa 8 bis 10 Stunden Schlaf."
        },
        {
          "titel": "Was im Schlaf passiert",
          "text": "Im Schlaf erholt sich der Körper und Muskeln werden repariert. Auch Gelerntes wird gefestigt."
        },
        {
          "titel": "Reiz und Anpassung",
          "text": "Training setzt einen Reiz. Die Anpassung (stärker, fitter) passiert in der Erholung."
        },
        {
          "titel": "Zu wenig Erholung",
          "text": "Zu wenig Erholung führt zu Müdigkeit, schlechter Leistung und höherem Verletzungsrisiko."
        },
        {
          "titel": "Gute Gewohnheiten",
          "text": "Gute Gewohnheiten: feste Schlafzeiten und Bildschirme eine Stunde vor dem Schlafen weglegen."
        }
      ],
      "links": [
        {
          "titel": "Was passiert im Schlaf?",
          "url": "https://www.stiftung-gesundheitswissen.de/mediathek/videos/insomnie/was-passiert-im-schlaf",
          "quelle": "Stiftung Gesundheitswissen",
          "art": "Video"
        },
        {
          "titel": "Schlaf: So funktioniert die innere Uhr",
          "url": "https://schule.zdf.de/video/plus-schule-schlaf-100",
          "quelle": "ZDF Schule",
          "art": "Video"
        },
        {
          "titel": "Gesunder Schlaf: Unterrichtsmaterial",
          "url": "https://pausenlos-gesund.de/materialien/gesunder-schlaf",
          "quelle": "pausenlos-gesund.de",
          "art": "Lesen"
        }
      ]
    },
    {
      "id": "b1",
      "titel": "Volleyball",
      "icon": "🏐",
      "karten": [
        {
          "titel": "Worum geht es?",
          "text": "Volleyball verbindet Technik, Teamarbeit und schnelle Entscheide. Hier lernst du Regeln, Technik und die Spielidee."
        },
        {
          "titel": "Die Spielidee",
          "text": "Zwei Teams mit je 6 Spielerinnen und Spielern, getrennt durch ein Netz. Ziel: Den Ball im gegnerischen Feld zum Boden bringen."
        },
        {
          "titel": "Feld und Netz",
          "text": "Feld 18 × 9 Meter. Netzhöhe bei Erwachsenen: 2.24 m (Frauen) und 2.43 m (Männer). Im Nachwuchs sind die Netze tiefer, z. B. 2.15 m (Mädchen U15) und 2.24 m (Knaben U15)."
        },
        {
          "titel": "Drei Berührungen",
          "text": "Ein Team darf den Ball höchstens 3-mal berühren. Dieselbe Person darf nicht zweimal hintereinander spielen (Block ausgenommen)."
        },
        {
          "titel": "Zählweise",
          "text": "Rally-Point: Jeder Ballwechsel gibt einen Punkt. Ein Satz geht bis 25 Punkte mit 2 Punkten Vorsprung, ein Entscheidungssatz bis 15."
        },
        {
          "titel": "Aufschlag und Rotation",
          "text": "Aufschlag hinter der Grundlinie. Gewinnt das Team, das nicht aufgeschlagen hat, rotiert es eine Position weiter."
        },
        {
          "titel": "Technik",
          "text": "Technik: Pritschen (obere Technik mit den Fingern, Zuspiel), Baggern (untere Technik mit den Unterarmen, Annahme), Angriff (Schmettern), Block am Netz."
        },
        {
          "titel": "Positionen",
          "text": "Positionen: Zuspieler, Angreifer (Aussen, Mitte, Diagonal) und Libero (Abwehrspezialist)."
        }
      ],
      "links": [
        {
          "titel": "Volleyballregeln im Video erklärt",
          "url": "https://select.bildung.hessen.de/sport/ballsportarten/volleyball/index.html",
          "quelle": "Hessischer Bildungsserver",
          "art": "Video"
        },
        {
          "titel": "Volleyball Regeln einfach erklärt",
          "url": "https://www.volleyballfreak.de/volleyball-lexikon/volleyball-spielregeln-einfach-erklaert",
          "quelle": "volleyballfreak.de",
          "art": "Lesen"
        },
        {
          "titel": "Bagger und Pritschen: Grundtechniken",
          "url": "https://www.beach-volleyball.de/dein-sport/tipps-fuer-einsteiger/von-den-grundtechniken-zum-beach-volleyball-spielen",
          "quelle": "beach-volleyball.de",
          "art": "Video"
        }
      ]
    },
    {
      "id": "b2",
      "titel": "Fussball",
      "icon": "⚽",
      "karten": [
        {
          "titel": "Worum geht es?",
          "text": "Fussball ist der meistgespielte Mannschaftssport der Welt. Regeln und Taktik helfen dir, das Spiel besser zu lesen."
        },
        {
          "titel": "Mannschaft und Spielzeit",
          "text": "11 gegen 11 (mit Torhüter). Spielzeit im Erwachsenenfussball: 2 × 45 Minuten. In der Schule wird oft mit kleineren Teams und kürzer gespielt."
        },
        {
          "titel": "Der Torhüter",
          "text": "Nur der Torhüter darf im eigenen Strafraum den Ball mit den Händen spielen."
        },
        {
          "titel": "Abseits",
          "text": "Abseits: Ein Angreifer steht im Abseits, wenn er beim Zuspiel näher an der gegnerischen Torlinie ist als der Ball und der zweitletzte Gegner. Kein Abseits bei Einwurf, Abstoss, Eckstoss und in der eigenen Hälfte."
        },
        {
          "titel": "Elfmeter",
          "text": "Foul im Strafraum: Strafstoss (Elfmeter) aus 11 Metern."
        },
        {
          "titel": "Karten",
          "text": "Gelbe Karte = Verwarnung. Rote Karte = Platzverweis. Zwei Gelbe ergeben Rot."
        },
        {
          "titel": "Standardsituationen",
          "text": "Standards: Anstoss, Einwurf, Eckstoss, Freistoss, Abstoss."
        },
        {
          "titel": "Positionen und Formation",
          "text": "Positionen: Torhüter, Abwehr, Mittelfeld, Sturm. Eine Formation wie 4-4-2 nennt die Anzahl in jeder Reihe."
        }
      ],
      "links": [
        {
          "titel": "Teresa erklärt: Was ist Abseits?",
          "url": "https://www.logo.de/abseits-erklaert-100.html",
          "quelle": "logo! (ZDF)",
          "art": "Video"
        },
        {
          "titel": "Abseits im Fussball einfach erklärt",
          "url": "https://www.bundesliga.com/de/faq/wie-sehen-die-fussball-regeln-aus/abseits-im-fussball-einfach-erklaert-23048",
          "quelle": "bundesliga.com",
          "art": "Lesen"
        },
        {
          "titel": "Die Abseitsregel",
          "url": "https://www.youtube.com/watch?v=AT5xGdYxJOk",
          "quelle": "YouTube",
          "art": "Video"
        }
      ]
    },
    {
      "id": "b3",
      "titel": "Basketball",
      "icon": "🏀",
      "karten": [
        {
          "titel": "Worum geht es?",
          "text": "Schnell, wendig und präzise: Basketball verlangt Technik und Spielverständnis."
        },
        {
          "titel": "Mannschaft, Korb, Spielzeit",
          "text": "5 gegen 5. Der Korb hängt auf 3.05 Metern. Spielzeit (FIBA): 4 × 10 Minuten."
        },
        {
          "titel": "Punkte",
          "text": "Punkte: Freiwurf 1, normaler Wurf 2, Wurf hinter der Dreipunktelinie 3."
        },
        {
          "titel": "Dribbeln",
          "text": "Mit dem Ball darf man nicht laufen. Man muss dribbeln (prellen). Hält man den Ball, darf man nicht erneut dribbeln (Doppeldribbling)."
        },
        {
          "titel": "Schrittfehler",
          "text": "Ohne Dribbling sind nur 2 Schritte erlaubt. Mehr Schritte sind ein Schrittfehler (Travelling)."
        },
        {
          "titel": "Angriffszeit",
          "text": "Angriffszeit: 24 Sekunden. Danach muss das Team geworfen haben."
        },
        {
          "titel": "Fouls",
          "text": "Foul = unerlaubter Körperkontakt. Nach 5 persönlichen Fouls scheidet ein Spieler aus."
        },
        {
          "titel": "Verteidigung",
          "text": "Verteidigung: Mann-Mann (jeder deckt einen Gegner) oder Zone (jeder deckt einen Raum)."
        }
      ],
      "links": [
        {
          "titel": "Basketball-Regeln in 60 Sekunden",
          "url": "https://www.youtube.com/watch?v=gI4QyD5LDy0",
          "quelle": "YouTube",
          "art": "Video"
        },
        {
          "titel": "Basketball in der Schule: Regeln und Spiele",
          "url": "https://www.kuebler-sport.de/blog/basketball-in-der-schule-regeln-und-spiele-fuer-den-unterricht/",
          "quelle": "Kübler Sport",
          "art": "Lesen"
        }
      ]
    },
    {
      "id": "b4",
      "titel": "Leichtathletik",
      "icon": "🏃",
      "karten": [
        {
          "titel": "Worum geht es?",
          "text": "Laufen, Springen, Werfen: Die Leichtathletik ist die Grundlage fast aller Sportarten."
        },
        {
          "titel": "Die Grundformen",
          "text": "Drei Grundformen: Laufen, Springen, Werfen und Stossen."
        },
        {
          "titel": "Sprint",
          "text": "Sprint (60 m, 100 m): Tiefstart, kräftiger Abdruck, hohe Schrittfrequenz."
        },
        {
          "titel": "Weitsprung",
          "text": "Weitsprung: Anlauf, Absprung vor dem Balken, Flug, Landung in der Sandgrube. Gemessen wird vom Balken bis zum nächsten Abdruck im Sand."
        },
        {
          "titel": "Hochsprung",
          "text": "Hochsprung: Der Flop führt rückwärts über die Latte."
        },
        {
          "titel": "Kugelstossen",
          "text": "Kugelstossen: Die Kugel wird gestossen, nicht geworfen. Sie liegt am Hals."
        },
        {
          "titel": "Cooper-Test",
          "text": "Ausdauer: Beim Cooper-Test läuft man 12 Minuten, so weit wie möglich."
        },
        {
          "titel": "Staffel",
          "text": "Staffel: Der Stab wird in der Wechselzone übergeben."
        }
      ],
      "links": [
        {
          "titel": "Hochsprung: Flop (Lehrvideo)",
          "url": "https://diler.tube/w/4A3NtMmSVUMg8WnaPQ7dXQ",
          "quelle": "DiLerTube",
          "art": "Video"
        },
        {
          "titel": "Hangsprungtechnik im Weitsprung (Lehrvideo)",
          "url": "https://hubbs.schule/mediathek/leichtathletik-hangsprungtechnik-im-weitsprung",
          "quelle": "hubbs.schule",
          "art": "Video"
        },
        {
          "titel": "Leichtathletik in der Schule: Reihenbilder und Videos",
          "url": "https://www.sportunterricht.ch/Theorie/leichtathletik.php",
          "quelle": "sportunterricht.ch",
          "art": "Lesen"
        }
      ]
    },
    {
      "id": "b5",
      "titel": "Trainingsplanung und Prinzipien",
      "icon": "📈",
      "karten": [
        {
          "titel": "Worum geht es?",
          "text": "Wer besser werden will, trainiert nicht einfach drauflos. Mit Prinzipien und einem Plan geht es gezielter."
        },
        {
          "titel": "Superkompensation",
          "text": "Superkompensation (vereinfachtes Modell): Belastung → Ermüdung → Erholung → Leistung ist danach höher als vorher. Einen exakten Zeitpunkt für die nächste Belastung gibt es nicht. Wichtiger sind Regelmässigkeit und genug Erholung."
        },
        {
          "titel": "Trainingsprinzipien",
          "text": "Prinzipien: Regelmässigkeit, Progression (schrittweise steigern), Individualität, Abwechslung, Erholung."
        },
        {
          "titel": "Belastungsnormative",
          "text": "Belastungsnormative: Intensität (wie hart), Umfang (wie viel), Dauer, Dichte (Pausen), Häufigkeit."
        },
        {
          "titel": "SMART-Ziele",
          "text": "SMART-Ziele: spezifisch, messbar, attraktiv, realistisch, terminiert."
        },
        {
          "titel": "So planst du ein Training",
          "text": "Ablauf: Ziel festlegen → Ausgangswert testen → Plan erstellen → trainieren → erneut testen."
        }
      ],
      "links": [
        {
          "titel": "Trainingsplanung und SMART-Ziele",
          "url": "https://tool.jugendundsport.ch/modules/63d2944dbf8a9d09d10f7ff2?lang=de",
          "quelle": "Jugend+Sport",
          "art": "Lesen"
        },
        {
          "titel": "Sportliche Ziele setzen mit der SMART-Formel",
          "url": "https://www.stiftung-gesundheitswissen.de/mediathek/videos/bewegung-gesuender-leben-mit-sport-und-bewegung/sportliche-ziele-setzen-und",
          "quelle": "Stiftung Gesundheitswissen",
          "art": "Video"
        }
      ]
    },
    {
      "id": "b6",
      "titel": "Ausdauertraining",
      "icon": "🚴",
      "karten": [
        {
          "titel": "Worum geht es?",
          "text": "Ausdauer hält dich im Spiel und beschleunigt die Erholung. Hier lernst du, wie du sie trainierst und misst."
        },
        {
          "titel": "Aerob und anaerob",
          "text": "Aerob = mit Sauerstoff (lange, ruhig). Anaerob = ohne genug Sauerstoff (kurz, intensiv)."
        },
        {
          "titel": "Der Talk-Test",
          "text": "Talk-Test: Kannst du beim Laufen noch sprechen, bist du im aeroben Bereich."
        },
        {
          "titel": "Grundlagenausdauer",
          "text": "Grundlagenausdauer: etwa 60 bis 75 % des Maximalpulses. Der Maximalpuls lässt sich mit der Tanaka-Formel (208 minus 0,7 mal Alter) schätzen, ist aber nur ein Richtwert."
        },
        {
          "titel": "Trainingsmethoden",
          "text": "Dauermethode: lange, gleichmässig. Intervallmethode: Belastung und Pause im Wechsel. Fahrtspiel: Tempo wechselt frei."
        },
        {
          "titel": "Was Ausdauertraining bewirkt",
          "text": "Wirkungen: Das Herz wird kräftiger, der Ruhepuls sinkt, man erholt sich schneller."
        },
        {
          "titel": "Ausdauer messen",
          "text": "Messen: Cooper-Test, 1000-Meter-Lauf, Pulskontrolle."
        }
      ],
      "links": [
        {
          "titel": "Ausdauer im Schulsport: Hintergrund und Methoden",
          "url": "https://www.schulsportplaner.ch/fileadmin/sportplan/9/1Hintergrund_Ausdauer_K.pdf",
          "quelle": "schulsportplaner.ch",
          "art": "PDF"
        },
        {
          "titel": "mobilesport: Ausdauer, Methoden und Übungen",
          "url": "https://www.mobilesport.ch/assets/lbwp-cdn/mobilesport/files/2013/09/praxis_2007_30_d.pdf",
          "quelle": "mobilesport.ch",
          "art": "PDF"
        }
      ]
    },
    {
      "id": "b7",
      "titel": "Krafttraining für Jugendliche",
      "icon": "🏋️",
      "karten": [
        {
          "titel": "Worum geht es?",
          "text": "Kraft verbessert Haltung, Sprungkraft und schützt vor Verletzungen. Wichtig ist, richtig zu starten."
        },
        {
          "titel": "Kraftarten",
          "text": "Kraftarten: Maximalkraft, Schnellkraft, Kraftausdauer."
        },
        {
          "titel": "Mit dem eigenen Körpergewicht",
          "text": "Jugendliche trainieren mit dem eigenen Körpergewicht: Liegestütz, Kniebeuge, Plank, Ausfallschritt, Rudern."
        },
        {
          "titel": "Technik vor Gewicht",
          "text": "Technik vor Gewicht: sauber ausführen, Rücken gerade, ruhig atmen und nicht pressen."
        },
        {
          "titel": "Ist Krafttraining schädlich?",
          "text": "Krafttraining schadet den Wachstumsfugen nicht, wenn es angeleitet wird und die Technik stimmt. Das Risiko liegt bei zu schweren Gewichten und schlechter Technik. In der Schule gilt: Körpergewicht oder leichte Lasten, keine Maximalversuche."
        },
        {
          "titel": "Wie oft?",
          "text": "2 bis 3 Mal pro Woche, dazwischen mindestens einen Pausentag."
        },
        {
          "titel": "Der Rumpf",
          "text": "Der Rumpf stabilisiert den ganzen Körper und gehört in jedes Programm."
        },
        {
          "titel": "Muskelkater",
          "text": "Muskelkater entsteht bei ungewohnter Belastung. Er ist kein Mass für ein gutes Training."
        }
      ],
      "links": [
        {
          "titel": "Kraft: Technik kommt vor Gewichten",
          "url": "https://www.mobilesport.ch/aktuell/kraft-technik-vor-gewichte/",
          "quelle": "mobilesport.ch",
          "art": "Lesen"
        },
        {
          "titel": "Kniebeuge: Ausführung",
          "url": "https://www.mobilesport.ch/aktuell/krafttraining-bein-und-gesassmuskulatur-2-2/",
          "quelle": "mobilesport.ch",
          "art": "Lesen"
        },
        {
          "titel": "Krafttraining mit Jugendlichen: die Kniebeuge",
          "url": "https://www.sart.ch/blog/2023/09/26/krafttraining-mit-kindern-und-jugendlichen-die-kniebeuge",
          "quelle": "SART",
          "art": "Lesen"
        }
      ]
    },
    {
      "id": "b8",
      "titel": "Unihockey",
      "icon": "🏑",
      "karten": [
        {
          "titel": "Worum geht es?",
          "text": "Unihockey ist in der Schweiz sehr beliebt und eignet sich für jede Halle."
        },
        {
          "titel": "Spielfeld und Mannschaft",
          "text": "Grossfeld: 5 Feldspieler und ein Torhüter pro Team, Spielfeld 40 × 20 Meter. Spielzeit bei Erwachsenen 3 × 20 Minuten. In der Schule wird oft auf dem Kleinfeld mit 3 Feldspielern gespielt."
        },
        {
          "titel": "Ball und Stock",
          "text": "Der Ball darf nur bis Kniehöhe gespielt werden. Ausholen und Ausschwingen über Hüfthöhe sind verboten."
        },
        {
          "titel": "Keine Hände",
          "text": "Feldspieler dürfen den Ball nicht mit der Hand spielen."
        },
        {
          "titel": "Körpereinsatz",
          "text": "Im Kampf um den Ball darf der Körper kontrolliert eingesetzt werden. Stossen, Checken und das Anheben oder Herunterdrücken des gegnerischen Stocks sind verboten. Ein Foul führt zu einem Freischlag oder zu einer 2-Minuten-Strafe."
        },
        {
          "titel": "Technik",
          "text": "Technik: Passen, Annehmen, Schuss (Handgelenkschuss, Schlagschuss), Ballführung."
        },
        {
          "titel": "Taktik",
          "text": "Taktik: Freilaufen, Abstand halten, schnelle Pässe, Überzahl schaffen."
        }
      ],
      "links": [
        {
          "titel": "Unihockey: Fairplay von Kopf bis Fuss (mit Videoclips)",
          "url": "https://www.mobilesport.ch/unihockey/spielregeln-fairplay-im-unihockey/",
          "quelle": "mobilesport.ch",
          "art": "Video"
        },
        {
          "titel": "Unihockey: Spielregeln für die Schule",
          "url": "https://www.swissunihockey.ch/files/4616/3050/0484/SUH-Schulregeln-148x210mm-DE-2021-extended-RZ-web.pdf",
          "quelle": "Swiss Unihockey",
          "art": "PDF"
        },
        {
          "titel": "Floorball/Unihockey Regeln einfach erklärt",
          "url": "https://www.youtube.com/watch?v=Lfh9ZC7nW-E",
          "quelle": "YouTube",
          "art": "Video"
        }
      ]
    },
    {
      "id": "b9",
      "titel": "Gesundheit und Bewegung",
      "icon": "🌿",
      "karten": [
        {
          "titel": "Worum geht es?",
          "text": "Bewegung ist mehr als Sportunterricht. Sie beeinflusst Körper, Kopf und Alltag."
        },
        {
          "titel": "Bewegungsempfehlung",
          "text": "Schweizer Bewegungsempfehlung für Kinder und Jugendliche (hepa.ch, BASPO, BAG): im Durchschnitt über die Woche verteilt mindestens 60 Minuten Bewegung pro Tag, mit mittlerer bis hoher Intensität. Bei mittlerer Intensität kommst du leicht ins Schwitzen, kannst aber noch sprechen."
        },
        {
          "titel": "Muskeln und Knochen kräftigen",
          "text": "Etwa 3 Mal pro Woche sollen Aktivitäten dabei sein, die Muskeln und Knochen kräftigen, zum Beispiel Springen, Klettern oder Kraftübungen."
        },
        {
          "titel": "Langes Sitzen",
          "text": "Langes Sitzen vermeiden: alle 30 bis 60 Minuten kurz aufstehen und bewegen."
        },
        {
          "titel": "Bildschirmzeit",
          "text": "Bildschirmzeit begrenzen, besonders am Abend."
        },
        {
          "titel": "Was Bewegung bewirkt",
          "text": "Bewegung stärkt Herz-Kreislauf, Knochen, Muskeln, Psyche, Konzentration und Schlaf."
        },
        {
          "titel": "Alltagsbewegung",
          "text": "Alltagsbewegung zählt: Treppe, Velo, zu Fuss zur Schule."
        },
        {
          "titel": "Alles hängt zusammen",
          "text": "Bewegung, Ernährung und Schlaf hängen zusammen."
        }
      ],
      "links": [
        {
          "titel": "Bewegungsempfehlungen für Kinder und Jugendliche",
          "url": "https://www.hepa.admin.ch/de/kinder-und-jugendliche",
          "quelle": "hepa.ch",
          "art": "Lesen"
        },
        {
          "titel": "Booklet Bewegungsempfehlungen Kinder und Jugendliche",
          "url": "https://www.hepa.admin.ch/dam/de/sd-web/m247FCDDQUBb/booklet-bewegungsempfehlungen-kinder-jugendliche_DE.pdf",
          "quelle": "hepa.ch",
          "art": "PDF"
        }
      ]
    },
    {
      "id": "b10",
      "titel": "Olympische Spiele und Sport in der Schweiz",
      "icon": "🏅",
      "karten": [
        {
          "titel": "Worum geht es?",
          "text": "Olympia ist das grösste Sportfest der Welt. Auch in der Schweiz gibt es viele Organisationen, die Sport fördern."
        },
        {
          "titel": "Die antiken Spiele",
          "text": "Antike Spiele: in Olympia (Griechenland), zu Ehren des Zeus. Als frühester belegter Zeitpunkt gilt 776 v. Chr."
        },
        {
          "titel": "Die modernen Spiele",
          "text": "Moderne Spiele: seit 1896 in Athen, Gründer: Pierre de Coubertin. Sie finden alle 4 Jahre statt."
        },
        {
          "titel": "Sommer und Winter",
          "text": "Sommerspiele und Winterspiele (Winter seit 1924 in Chamonix)."
        },
        {
          "titel": "Die fünf Ringe",
          "text": "Die fünf Ringe stehen für die fünf Kontinente."
        },
        {
          "titel": "Das IOC",
          "text": "Das Internationale Olympische Komitee (IOC) hat seinen Sitz in Lausanne."
        },
        {
          "titel": "Olympische Werte",
          "text": "Olympische Werte: Respekt, Freundschaft, Streben nach Leistung."
        },
        {
          "titel": "Paralympics",
          "text": "Paralympics sind die Spiele für Athletinnen und Athleten mit Beeinträchtigung."
        },
        {
          "titel": "Sport in der Schweiz",
          "text": "In der Schweiz: Swiss Olympic ist der Dachverband, Jugend+Sport (J+S) fördert den Sport von Kindern und Jugendlichen."
        }
      ],
      "links": [
        {
          "titel": "logo! erklärt: Die Geschichte der Olympischen Spiele",
          "url": "https://www.logo.de/geschichte-olympische-spiele-einfach-erklaert-100.html",
          "quelle": "logo! (ZDF)",
          "art": "Video"
        },
        {
          "titel": "Die Geschichte der Olympischen Spiele einfach erklärt (5 Min.)",
          "url": "https://www.mundo.schule/details/BY-00027232",
          "quelle": "mundo.schule",
          "art": "Video"
        },
        {
          "titel": "Olympische Werte und Olympische Bewegung",
          "url": "https://www.swissolympicteam.ch/de/ueber-uns/olympische-bewegung",
          "quelle": "Swiss Olympic",
          "art": "Lesen"
        },
        {
          "titel": "Set Olympische Sommerspiele",
          "url": "https://www.olympics.com/museum/de/lernen/fur-lehrerinnen-und-lehrer/set-olympische-sommerspiele",
          "quelle": "Olympic Museum",
          "art": "Lesen"
        }
      ]
    }
  ],
  "uebungen": [
    {
      "kapitel": "a1",
      "typ": "auswahl",
      "frage": "Warum wärmen wir uns auf?",
      "optionen": [
        "Damit die Lehrperson Zeit hat, die Anwesenheit zu notieren.",
        "Der Körper wird auf die Belastung vorbereitet, das Verletzungsrisiko sinkt und die Leistung steigt.",
        "Damit wir müde werden.",
        "Damit die Muskeln grösser werden."
      ],
      "richtig": 1
    },
    {
      "kapitel": "a1",
      "typ": "mehrfach",
      "frage": "Welche Aussagen sind richtig? Wähle alle richtigen aus.",
      "optionen": [
        "Eine heisse Dusche ersetzt das aktive Aufwärmen.",
        "Beim Aufwärmen steigt der Puls.",
        "Langes Dehnen im Stand ist die beste Vorbereitung auf Sport.",
        "Aufwärmen dauert nur etwa eine Minute.",
        "Beim Aufwärmen bewegt man sich aktiv und dynamisch."
      ],
      "richtig": [
        1,
        4
      ]
    },
    {
      "kapitel": "a1",
      "typ": "zuordnen",
      "frage": "Ordne jede Übung der RAMP-Phase zu.",
      "paare": [
        {
          "links": "Locker traben oder Seilspringen",
          "rechts": "Raise: Puls und Temperatur erhöhen"
        },
        {
          "links": "Kniebeugen und Ausfallschritte",
          "rechts": "Activate: Wichtige Muskeln aktivieren"
        },
        {
          "links": "Hüft- und Armkreisen",
          "rechts": "Mobilise: Gelenke beweglich machen"
        },
        {
          "links": "Steigerungsläufe und kurze Sprünge",
          "rechts": "Potentiate: Auf schnelle, kräftige Bewegungen vorbereiten"
        }
      ]
    },
    {
      "kapitel": "a1",
      "typ": "offen",
      "frage": "Ergänze das RAMP-Modell. Raise, Activate, Mobilise und ….",
      "musterloesung": "Raise, Activate, Mobilise und Potentiate.",
      "punkte": 1
    },
    {
      "kapitel": "a1",
      "typ": "offen",
      "frage": "Schreibe ein Mini-Aufwärmprogramm nach RAMP für deine Lieblingssportart: je eine Übung für R, A, M und P, mit einem Satz zum Zweck.",
      "musterloesung": "Beispiel Volleyball: R: 3 Minuten Traben und Seilspringen (Puls erhöhen). A: Kniebeugen und Unterarmstütz (Beine und Rumpf aktivieren). M: Schulter- und Hüftkreisen (Gelenke beweglich machen). P: 2 Steigerungsläufe und ein paar Aufschläge (auf schnelle Bewegungen vorbereiten).",
      "punkte": 2
    },
    {
      "kapitel": "a1",
      "typ": "zuordnen",
      "frage": "Bringe die vier Phasen des RAMP-Modells in die richtige Reihenfolge. Ordne jedem Schritt seine Nummer zu.",
      "paare": [
        {
          "links": "Raise: Puls und Temperatur erhöhen",
          "rechts": "1."
        },
        {
          "links": "Activate: Muskeln aktivieren",
          "rechts": "2."
        },
        {
          "links": "Mobilise: Gelenke beweglich machen",
          "rechts": "3."
        },
        {
          "links": "Potentiate: auf schnelle, kräftige Bewegungen vorbereiten",
          "rechts": "4."
        }
      ]
    },
    {
      "kapitel": "a1",
      "typ": "zuordnen",
      "frage": "Was gehört zusammen? Ordne zu.",
      "paare": [
        {
          "links": "Raise",
          "rechts": "Puls und Temperatur erhöhen"
        },
        {
          "links": "Activate",
          "rechts": "Muskeln aktivieren"
        },
        {
          "links": "Mobilise",
          "rechts": "Gelenke dynamisch bewegen"
        },
        {
          "links": "Potentiate",
          "rechts": "Auf schnelle Bewegungen vorbereiten"
        },
        {
          "links": "Aufwärmdauer",
          "rechts": "10 bis 15 Minuten"
        }
      ]
    },
    {
      "kapitel": "a1",
      "typ": "auswahl",
      "frage": "Welche Aussage über das Aufwärmen ist FALSCH?",
      "optionen": [
        "Das Verletzungsrisiko sinkt.",
        "Langes Dehnen im Stand ist direkt vor dem Sport die beste Vorbereitung.",
        "Puls und Muskeltemperatur steigen.",
        "Das Aufwärmen soll aktiv und dynamisch sein."
      ],
      "richtig": 1
    },
    {
      "kapitel": "a1",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Wird beim Aufwärmen höher: Herzschläge pro Minute",
      "optionen": [
        "Puls",
        "Muskel",
        "Gelenk",
        "Dynamisch"
      ],
      "richtig": 0
    },
    {
      "kapitel": "a1",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? So bewegst du dich beim Aufwärmen: mit Bewegung statt Position halten",
      "optionen": [
        "RAMP",
        "Dynamisch",
        "Gelenk",
        "Puls"
      ],
      "richtig": 1
    },
    {
      "kapitel": "a1",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Modell mit den Phasen R, A, M und P",
      "optionen": [
        "Traben",
        "Muskel",
        "Dynamisch",
        "RAMP"
      ],
      "richtig": 3
    },
    {
      "kapitel": "a1",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Wird in der Phase Mobilise beweglich gemacht",
      "optionen": [
        "Muskel",
        "Dynamisch",
        "Gelenk",
        "RAMP"
      ],
      "richtig": 2
    },
    {
      "kapitel": "a1",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Wird in der Phase Activate aktiviert",
      "optionen": [
        "RAMP",
        "Puls",
        "Muskel",
        "Gelenk"
      ],
      "richtig": 2
    },
    {
      "kapitel": "a1",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Lockeres Laufen, passt zur Phase Raise",
      "optionen": [
        "RAMP",
        "Puls",
        "Gelenk",
        "Traben"
      ],
      "richtig": 3
    },
    {
      "kapitel": "a2",
      "typ": "auswahl",
      "frage": "Was misst der Puls?",
      "optionen": [
        "Die Menge Blut im Körper.",
        "Den Sauerstoff in der Lunge.",
        "Wie schnell du rennen kannst.",
        "Die Anzahl Herzschläge pro Minute."
      ],
      "richtig": 3
    },
    {
      "kapitel": "a2",
      "typ": "auswahl",
      "frage": "Du zählst in 15 Sekunden 20 Herzschläge. Rechne um. Dein Puls beträgt ___ Schläge pro Minute.",
      "optionen": [
        "90",
        "60",
        "80",
        "100"
      ],
      "richtig": 2
    },
    {
      "kapitel": "a2",
      "typ": "auswahl",
      "frage": "Schätze den Maximalpuls einer 13-Jährigen mit der Tanaka-Formel (208 minus 0,7 mal Alter). Runde auf eine ganze Zahl. 208 − 0,7 × 13 = ___",
      "optionen": [
        "199",
        "204",
        "179",
        "189"
      ],
      "richtig": 0
    },
    {
      "kapitel": "a2",
      "typ": "mehrfach",
      "frage": "Welche Aussagen sind richtig? Wähle alle richtigen aus.",
      "optionen": [
        "Regelmässiges Ausdauertraining senkt meist den Ruhepuls.",
        "Beim Sport steigt der Puls.",
        "Das Herz hat drei Kammern.",
        "Das Blut transportiert Sauerstoff zu den Muskeln."
      ],
      "richtig": [
        0,
        1,
        3
      ]
    },
    {
      "kapitel": "a2",
      "typ": "offen",
      "frage": "Warum schlägt dein Herz beim Rennen schneller? Erkläre in 2 bis 3 Sätzen.",
      "musterloesung": "Beim Rennen brauchen die Muskeln mehr Sauerstoff und Nährstoffe. Das Herz pumpt schneller und mehr Blut durch den Körper, damit diese Stoffe rascher bei den Muskeln ankommen und Abfallstoffe abtransportiert werden.",
      "punkte": 2
    },
    {
      "kapitel": "a2",
      "typ": "zuordnen",
      "frage": "Was gehört zusammen? Ordne zu.",
      "paare": [
        {
          "links": "Puls",
          "rechts": "Herzschläge pro Minute"
        },
        {
          "links": "Lungenkreislauf",
          "rechts": "Blut nimmt Sauerstoff auf"
        },
        {
          "links": "Körperkreislauf",
          "rechts": "Versorgt Organe und Muskeln"
        },
        {
          "links": "Ruhepuls Jugendliche",
          "rechts": "Meist 60 bis 80"
        },
        {
          "links": "Herz",
          "rechts": "Hohlmuskel, etwa so gross wie die Faust"
        }
      ]
    },
    {
      "kapitel": "a2",
      "typ": "auswahl",
      "frage": "Messen: 15 Sekunden zählen und mal 4 rechnen. Du zählst in 15 Sekunden 18 Schläge. Das ergibt ___ Schläge pro Minute.",
      "optionen": [
        "62",
        "52",
        "77",
        "72"
      ],
      "richtig": 3
    },
    {
      "kapitel": "a2",
      "typ": "auswahl",
      "frage": "Welche Aussage über das Herz stimmt?",
      "optionen": [
        "Es pumpt Luft durch den Körper.",
        "Es ist ein Knochen mit drei Kammern.",
        "Es ist ein Hohlmuskel mit zwei Vorhöfen und zwei Kammern.",
        "Beim Sport schlägt es langsamer."
      ],
      "richtig": 2
    },
    {
      "kapitel": "a2",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Herzschläge pro Minute",
      "optionen": [
        "Lunge",
        "Herz",
        "Handgelenk",
        "Puls"
      ],
      "richtig": 3
    },
    {
      "kapitel": "a2",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Hohlmuskel, etwa so gross wie deine Faust",
      "optionen": [
        "Handgelenk",
        "Lunge",
        "Blut",
        "Herz"
      ],
      "richtig": 3
    },
    {
      "kapitel": "a2",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Transportiert Sauerstoff zu den Muskeln",
      "optionen": [
        "Handgelenk",
        "Blut",
        "Kammer",
        "Herz"
      ],
      "richtig": 1
    },
    {
      "kapitel": "a2",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Hier nimmt das Blut Sauerstoff auf",
      "optionen": [
        "Lunge",
        "Handgelenk",
        "Herz",
        "Blut"
      ],
      "richtig": 0
    },
    {
      "kapitel": "a2",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Davon hat das Herz zwei",
      "optionen": [
        "Herz",
        "Handgelenk",
        "Kammer",
        "Blut"
      ],
      "richtig": 2
    },
    {
      "kapitel": "a2",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Hier misst du den Puls auf der Daumenseite",
      "optionen": [
        "Kammer",
        "Blut",
        "Handgelenk",
        "Herz"
      ],
      "richtig": 2
    },
    {
      "kapitel": "a3",
      "typ": "auswahl",
      "frage": "Wie bewegt ein Muskel einen Knochen?",
      "optionen": [
        "Er wird länger und drückt.",
        "Er bewegt sich nicht, nur die Sehne arbeitet.",
        "Er verkürzt sich und zieht.",
        "Er stösst den Knochen weg."
      ],
      "richtig": 2
    },
    {
      "kapitel": "a3",
      "typ": "zuordnen",
      "frage": "Ordne zu.",
      "paare": [
        {
          "links": "Bizeps",
          "rechts": "Beugt den Ellbogen"
        },
        {
          "links": "Trizeps",
          "rechts": "Streckt den Ellbogen"
        },
        {
          "links": "Sehne",
          "rechts": "Verbindet Muskel und Knochen"
        },
        {
          "links": "Band",
          "rechts": "Verbindet Knochen mit Knochen"
        }
      ]
    },
    {
      "kapitel": "a3",
      "typ": "mehrfach",
      "frage": "Welche Aussagen sind richtig? Wähle alle richtigen aus.",
      "optionen": [
        "Der Bizeps ist der Gegenspieler des Trizeps.",
        "Bei einer Plank arbeiten die Muskeln statisch.",
        "Sehnen verbinden zwei Knochen miteinander.",
        "Muskeln können aktiv stossen."
      ],
      "richtig": [
        0,
        1
      ]
    },
    {
      "kapitel": "a3",
      "typ": "offen",
      "frage": "Ergänze. Muskeln können nur ziehen. Darum arbeitet jeder Muskel mit einem … zusammen.",
      "musterloesung": "Muskeln können nur ziehen. Darum arbeitet jeder Muskel mit einem Gegenspieler zusammen.",
      "punkte": 1
    },
    {
      "kapitel": "a3",
      "typ": "offen",
      "frage": "Nenne drei Muskelgruppen und je eine Übung, die sie trainiert.",
      "musterloesung": "Bauchmuskeln: Plank oder Sit-up. Oberschenkelvorderseite (Quadrizeps): Kniebeuge. Brust und Trizeps: Liegestütz.",
      "punkte": 2
    },
    {
      "kapitel": "a3",
      "typ": "zuordnen",
      "frage": "Was gehört zusammen? Ordne zu.",
      "paare": [
        {
          "links": "Bizeps",
          "rechts": "Beugt den Ellbogen"
        },
        {
          "links": "Trizeps",
          "rechts": "Streckt den Ellbogen"
        },
        {
          "links": "Sehne",
          "rechts": "Verbindet Muskel und Knochen"
        },
        {
          "links": "Band",
          "rechts": "Verbindet Knochen mit Knochen"
        },
        {
          "links": "Plank",
          "rechts": "Statische Muskelarbeit"
        },
        {
          "links": "Kniebeuge",
          "rechts": "Dynamische Muskelarbeit"
        }
      ]
    },
    {
      "kapitel": "a3",
      "typ": "auswahl",
      "frage": "Wer bin ich? Ich verkürze mich, wenn du den Ellbogen beugst, und bin der Gegenspieler des Trizeps.",
      "optionen": [
        "Die Sehne",
        "Das Band",
        "Der Bizeps",
        "Der Trizeps"
      ],
      "richtig": 2
    },
    {
      "kapitel": "a3",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Beugt den Ellbogen",
      "optionen": [
        "Beuger",
        "Trizeps",
        "Plank",
        "Bizeps"
      ],
      "richtig": 3
    },
    {
      "kapitel": "a3",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Streckt den Ellbogen",
      "optionen": [
        "Beuger",
        "Bizeps",
        "Trizeps",
        "Band"
      ],
      "richtig": 2
    },
    {
      "kapitel": "a3",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Verbindet Muskel und Knochen",
      "optionen": [
        "Sehne",
        "Band",
        "Beuger",
        "Plank"
      ],
      "richtig": 0
    },
    {
      "kapitel": "a3",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Verbindet Knochen mit Knochen",
      "optionen": [
        "Sehne",
        "Beuger",
        "Bizeps",
        "Band"
      ],
      "richtig": 3
    },
    {
      "kapitel": "a3",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Übung mit statischer Muskelarbeit",
      "optionen": [
        "Band",
        "Bizeps",
        "Plank",
        "Beuger"
      ],
      "richtig": 2
    },
    {
      "kapitel": "a3",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Gegenspieler des Streckers",
      "optionen": [
        "Beuger",
        "Trizeps",
        "Bizeps",
        "Sehne"
      ],
      "richtig": 0
    },
    {
      "kapitel": "a4",
      "typ": "zuordnen",
      "frage": "Welche Fähigkeit steht im Vordergrund?",
      "paare": [
        {
          "links": "Marathon",
          "rechts": "Ausdauer"
        },
        {
          "links": "100-Meter-Sprint",
          "rechts": "Schnelligkeit"
        },
        {
          "links": "Kugelstossen",
          "rechts": "Kraft"
        },
        {
          "links": "Spagat",
          "rechts": "Beweglichkeit"
        },
        {
          "links": "Jonglieren",
          "rechts": "Koordination"
        }
      ]
    },
    {
      "kapitel": "a4",
      "typ": "auswahl",
      "frage": "Welche Fähigkeit ist beim Balancieren auf der Langbank besonders wichtig?",
      "optionen": [
        "Schnelligkeit",
        "Maximalkraft",
        "Ausdauer",
        "Koordination (Gleichgewicht)"
      ],
      "richtig": 3
    },
    {
      "kapitel": "a4",
      "typ": "mehrfach",
      "frage": "Welche Aussagen sind richtig? Wähle alle richtigen aus.",
      "optionen": [
        "Kraft kann man nicht trainieren.",
        "Beweglichkeit wird durch regelmässiges Dehnen verbessert.",
        "Ein Sprint trainiert vor allem die Schnelligkeit.",
        "Ausdauer bedeutet, lange durchzuhalten."
      ],
      "richtig": [
        1,
        2,
        3
      ]
    },
    {
      "kapitel": "a4",
      "typ": "offen",
      "frage": "Ergänze. Kraft, Ausdauer, Schnelligkeit, Beweglichkeit und … sind die fünf Fähigkeiten.",
      "musterloesung": "Kraft, Ausdauer, Schnelligkeit, Beweglichkeit und Koordination sind die fünf Fähigkeiten.",
      "punkte": 1
    },
    {
      "kapitel": "a4",
      "typ": "offen",
      "frage": "Wähle eine Sportart. Welche zwei Fähigkeiten sind dort am wichtigsten? Begründe.",
      "musterloesung": "Beispiel Volleyball: Schnelligkeit (schnell zum Ball reagieren) und Kraft (Sprungkraft für Angriff und Block). Auch die Koordination ist wichtig, weil der Ball genau getroffen werden muss.",
      "punkte": 2
    },
    {
      "kapitel": "a4",
      "typ": "zuordnen",
      "frage": "Was gehört zusammen? Ordne zu.",
      "paare": [
        {
          "links": "Kraft",
          "rechts": "Liegestütz"
        },
        {
          "links": "Ausdauer",
          "rechts": "20 Minuten Laufen"
        },
        {
          "links": "Schnelligkeit",
          "rechts": "Sprint"
        },
        {
          "links": "Beweglichkeit",
          "rechts": "Spagat"
        },
        {
          "links": "Koordination",
          "rechts": "Jonglieren"
        }
      ]
    },
    {
      "kapitel": "a4",
      "typ": "auswahl",
      "frage": "Welche Fähigkeit trainierst du hauptsächlich, wenn du 20 Minuten locker joggst?",
      "optionen": [
        "Schnelligkeit",
        "Maximalkraft",
        "Ausdauer",
        "Beweglichkeit"
      ],
      "richtig": 2
    },
    {
      "kapitel": "a4",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Einen Widerstand überwinden",
      "optionen": [
        "Sprint",
        "Jonglieren",
        "Kraft",
        "Ausdauer"
      ],
      "richtig": 2
    },
    {
      "kapitel": "a4",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Lange durchhalten, ohne stark zu ermüden",
      "optionen": [
        "Jonglieren",
        "Spagat",
        "Ausdauer",
        "Sprint"
      ],
      "richtig": 2
    },
    {
      "kapitel": "a4",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Trainiert vor allem die Schnelligkeit",
      "optionen": [
        "Sprint",
        "Koordination",
        "Kraft",
        "Spagat"
      ],
      "richtig": 0
    },
    {
      "kapitel": "a4",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Zeigt grosse Beweglichkeit",
      "optionen": [
        "Kraft",
        "Spagat",
        "Jonglieren",
        "Ausdauer"
      ],
      "richtig": 1
    },
    {
      "kapitel": "a4",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Übung für die Koordination",
      "optionen": [
        "Jonglieren",
        "Kraft",
        "Koordination",
        "Spagat"
      ],
      "richtig": 0
    },
    {
      "kapitel": "a4",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Bewegungen genau und flüssig abstimmen",
      "optionen": [
        "Sprint",
        "Spagat",
        "Koordination",
        "Jonglieren"
      ],
      "richtig": 2
    },
    {
      "kapitel": "a5",
      "typ": "auswahl",
      "frage": "Was ist das beste Getränk beim Sport?",
      "optionen": [
        "Wasser oder ungesüsster Tee",
        "Grosse Mengen Süssgetränk",
        "Cola",
        "Energydrink"
      ],
      "richtig": 0
    },
    {
      "kapitel": "a5",
      "typ": "zuordnen",
      "frage": "Ordne zu.",
      "paare": [
        {
          "links": "Kohlenhydrate",
          "rechts": "Wichtigster Energielieferant"
        },
        {
          "links": "Eiweiss",
          "rechts": "Baustoff für Muskeln"
        },
        {
          "links": "Fette",
          "rechts": "Energiespeicher"
        },
        {
          "links": "Wasser",
          "rechts": "Transport und Kühlung im Körper"
        }
      ]
    },
    {
      "kapitel": "a5",
      "typ": "mehrfach",
      "frage": "Welche Aussagen sind richtig? Wähle alle richtigen aus.",
      "optionen": [
        "Man sollte täglich 1 bis 2 Liter trinken.",
        "Energydrinks sind für Jugendliche ein guter Durstlöscher.",
        "Empfohlen sind 5 Portionen Gemüse und Früchte pro Tag.",
        "Süssigkeiten bilden die Basis der Lebensmittelpyramide."
      ],
      "richtig": [
        0,
        2
      ]
    },
    {
      "kapitel": "a5",
      "typ": "offen",
      "frage": "Ergänze. Der wichtigste Treibstoff für die Muskeln sind die ….",
      "musterloesung": "Der wichtigste Treibstoff für die Muskeln sind die Kohlenhydrate.",
      "punkte": 1
    },
    {
      "kapitel": "a5",
      "typ": "offen",
      "frage": "Du hast um 17 Uhr Training. Was isst und trinkst du am Mittag und kurz vorher? Begründe kurz.",
      "musterloesung": "Mittags eine Mahlzeit mit Kohlenhydraten (z. B. Pasta oder Reis) mit Gemüse und etwas Eiweiss. Vor dem Training einen kleinen Snack (Banane, Brot) und Wasser. Grund: Die Muskeln brauchen Energie, aber ein voller Magen stört beim Bewegen.",
      "punkte": 2
    },
    {
      "kapitel": "a5",
      "typ": "zuordnen",
      "frage": "Was gehört zusammen? Ordne zu.",
      "paare": [
        {
          "links": "Kohlenhydrate",
          "rechts": "Wichtigster Treibstoff"
        },
        {
          "links": "Eiweiss",
          "rechts": "Baut Muskeln auf"
        },
        {
          "links": "Fette",
          "rechts": "Energiespeicher"
        },
        {
          "links": "Wasser",
          "rechts": "Bestes Getränk beim Sport"
        },
        {
          "links": "Gemüse und Früchte",
          "rechts": "5 Portionen pro Tag"
        }
      ]
    },
    {
      "kapitel": "a5",
      "typ": "zuordnen",
      "frage": "Bringe einen Trainingstag mit Training am späten Nachmittag in eine sinnvolle Reihenfolge. Ordne jedem Schritt seine Nummer zu.",
      "paare": [
        {
          "links": "Mittagessen mit Kohlenhydraten, Gemüse und etwas Eiweiss",
          "rechts": "1."
        },
        {
          "links": "Kleiner Snack, zum Beispiel Banane oder Brot",
          "rechts": "2."
        },
        {
          "links": "Training mit Wasser oder ungesüsstem Tee",
          "rechts": "3."
        },
        {
          "links": "Nach dem Training Kohlenhydrate und etwas Eiweiss",
          "rechts": "4."
        }
      ]
    },
    {
      "kapitel": "a5",
      "typ": "mehrfach",
      "frage": "Welche Aussagen sind richtig? Wähle alle richtigen aus.",
      "optionen": [
        "Energydrinks sind für Jugendliche geeignet.",
        "Nach dem Training helfen Kohlenhydrate und etwas Eiweiss bei der Erholung.",
        "Eiweiss ist der wichtigste Treibstoff für die Muskeln.",
        "Eine Portion Gemüse entspricht etwa einer Handvoll.",
        "Wasser ist beim Sport das beste Getränk."
      ],
      "richtig": [
        1,
        3,
        4
      ]
    },
    {
      "kapitel": "a5",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Bestes Getränk beim Sport",
      "optionen": [
        "Wasser",
        "Eiweiss",
        "Gemüse",
        "Pasta"
      ],
      "richtig": 0
    },
    {
      "kapitel": "a5",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Baustoff für Muskeln und Gewebe",
      "optionen": [
        "Eiweiss",
        "Fett",
        "Wasser",
        "Pasta"
      ],
      "richtig": 0
    },
    {
      "kapitel": "a5",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Liefert viele Kohlenhydrate",
      "optionen": [
        "Fett",
        "Kohlenhydrate",
        "Wasser",
        "Pasta"
      ],
      "richtig": 3
    },
    {
      "kapitel": "a5",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Davon sollst du täglich 3 Portionen essen",
      "optionen": [
        "Gemüse",
        "Eiweiss",
        "Pasta",
        "Fett"
      ],
      "richtig": 0
    },
    {
      "kapitel": "a5",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Dient dem Körper als Energiespeicher",
      "optionen": [
        "Eiweiss",
        "Gemüse",
        "Pasta",
        "Fett"
      ],
      "richtig": 3
    },
    {
      "kapitel": "a5",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Wichtigster Treibstoff für die Muskeln",
      "optionen": [
        "Gemüse",
        "Pasta",
        "Kohlenhydrate",
        "Wasser"
      ],
      "richtig": 2
    },
    {
      "kapitel": "a6",
      "typ": "zuordnen",
      "frage": "Ordne die PEACE-Buchstaben zu.",
      "paare": [
        {
          "links": "P = Protect",
          "rechts": "Verletzte Stelle in den ersten Tagen schonen"
        },
        {
          "links": "E = Elevate",
          "rechts": "Hochlagern"
        },
        {
          "links": "C = Compress",
          "rechts": "Leichter Druck mit einem Verband"
        },
        {
          "links": "E = Educate",
          "rechts": "Informieren und aktiv an der Heilung mitwirken"
        }
      ]
    },
    {
      "kapitel": "a6",
      "typ": "zuordnen",
      "frage": "Welche Nummer wählst du?",
      "paare": [
        {
          "links": "144",
          "rechts": "Sanität / Ambulanz"
        },
        {
          "links": "117",
          "rechts": "Polizei"
        },
        {
          "links": "118",
          "rechts": "Feuerwehr"
        },
        {
          "links": "1414",
          "rechts": "Rega (Luftrettung)"
        }
      ]
    },
    {
      "kapitel": "a6",
      "typ": "auswahl",
      "frage": "Dein Kollege knickt um, der Knöchel schwillt an. Was machst du zuerst?",
      "optionen": [
        "Den Fuss kräftig massieren.",
        "Weiterspielen, es geht schon vorbei.",
        "Die Belastung stoppen, die Lehrperson holen und den Fuss hochlagern.",
        "Heiss duschen."
      ],
      "richtig": 2
    },
    {
      "kapitel": "a6",
      "typ": "mehrfach",
      "frage": "Welche Aussagen sind richtig? Wähle alle richtigen aus.",
      "optionen": [
        "Eine verstauchte Stelle sollte man mehrere Wochen gar nicht bewegen.",
        "Die PECH-Regel gilt heute als veraltet.",
        "Nach den ersten Tagen beginnt man wieder mit Bewegung, die nicht wehtut (LOVE).",
        "Die Sanität erreicht man in der Schweiz unter 144.",
        "Bei starken Schmerzen und Schwellung geht man zum Arzt."
      ],
      "richtig": [
        1,
        2,
        3,
        4
      ]
    },
    {
      "kapitel": "a6",
      "typ": "offen",
      "frage": "Was ist der Unterschied zwischen einer Zerrung und einer Verstauchung?",
      "musterloesung": "Bei einer Zerrung ist ein Muskel überdehnt oder leicht eingerissen. Bei einer Verstauchung sind die Bänder eines Gelenks überdehnt oder angerissen (z. B. beim Umknicken).",
      "punkte": 2
    },
    {
      "kapitel": "a6",
      "typ": "zuordnen",
      "frage": "Was gehört zusammen? Ordne zu.",
      "paare": [
        {
          "links": "PEACE",
          "rechts": "Die ersten 1 bis 3 Tage"
        },
        {
          "links": "LOVE",
          "rechts": "Danach: Belastung wieder aufbauen"
        },
        {
          "links": "144",
          "rechts": "Sanität"
        },
        {
          "links": "117",
          "rechts": "Polizei"
        },
        {
          "links": "118",
          "rechts": "Feuerwehr"
        },
        {
          "links": "1414",
          "rechts": "Rega"
        }
      ]
    },
    {
      "kapitel": "a6",
      "typ": "offen",
      "frage": "Notrufnummern in der Schweiz. Die Sanität erreichst du unter …, die Rega unter ….",
      "musterloesung": "Die Sanität erreichst du unter 144, die Rega unter 1414.",
      "punkte": 1
    },
    {
      "kapitel": "a6",
      "typ": "mehrfach",
      "frage": "Welche Aussagen sind richtig? Wähle alle richtigen aus.",
      "optionen": [
        "PEACE gilt für die ersten 1 bis 3 Tage nach der Verletzung.",
        "112 ist der europäische Notruf.",
        "LOVE beginnt damit, die Stelle wieder schrittweise zu belasten.",
        "Wer nicht mehr auftreten kann, geht zum Arzt.",
        "Die Rega erreicht man unter 117."
      ],
      "richtig": [
        0,
        1,
        2,
        3
      ]
    },
    {
      "kapitel": "a6",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Regel für die ersten Tage nach der Verletzung",
      "optionen": [
        "Verstauchung",
        "LOVE",
        "PEACE",
        "Verband"
      ],
      "richtig": 2
    },
    {
      "kapitel": "a6",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Regel für die Zeit danach",
      "optionen": [
        "Rega",
        "Verstauchung",
        "Verband",
        "LOVE"
      ],
      "richtig": 3
    },
    {
      "kapitel": "a6",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Bänder am Gelenk sind überdehnt",
      "optionen": [
        "Verstauchung",
        "LOVE",
        "PEACE",
        "Verband"
      ],
      "richtig": 0
    },
    {
      "kapitel": "a6",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Muskel ist überdehnt",
      "optionen": [
        "Zerrung",
        "LOVE",
        "Verband",
        "Verstauchung"
      ],
      "richtig": 0
    },
    {
      "kapitel": "a6",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Luftrettung mit der Nummer 1414",
      "optionen": [
        "Rega",
        "Zerrung",
        "Verstauchung",
        "PEACE"
      ],
      "richtig": 0
    },
    {
      "kapitel": "a6",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Damit übst du leichten Druck aus (Compress)",
      "optionen": [
        "PEACE",
        "Zerrung",
        "LOVE",
        "Verband"
      ],
      "richtig": 3
    },
    {
      "kapitel": "a7",
      "typ": "auswahl",
      "frage": "Wie lange hältst du eine Dehnposition?",
      "optionen": [
        "Man wippt kurz hin und her.",
        "1 bis 2 Sekunden",
        "15 bis 30 Sekunden",
        "10 Minuten"
      ],
      "richtig": 2
    },
    {
      "kapitel": "a7",
      "typ": "mehrfach",
      "frage": "Welche Aussagen sind richtig? Wähle alle richtigen aus.",
      "optionen": [
        "Beim Dehnen darf es richtig wehtun.",
        "Langes statisches Dehnen direkt vor einem Sprint verbessert die Leistung.",
        "Dehnen nach dem Sport verhindert Muskelkater.",
        "Wippen beim Dehnen ist besonders wirksam.",
        "Ein Cool-down hilft dem Körper herunterzufahren.",
        "Statisches Dehnen passt gut ans Ende der Stunde."
      ],
      "richtig": [
        4,
        5
      ]
    },
    {
      "kapitel": "a7",
      "typ": "zuordnen",
      "frage": "Welche Dehnübung gehört zu welchem Muskel?",
      "paare": [
        {
          "links": "Oberschenkelvorderseite",
          "rechts": "Im Stand Fuss zum Gesäss ziehen"
        },
        {
          "links": "Wade",
          "rechts": "Ausfallschritt, hintere Ferse bleibt am Boden"
        },
        {
          "links": "Oberschenkelrückseite",
          "rechts": "Bein vorne gestreckt, Oberkörper nach vorne neigen"
        },
        {
          "links": "Schulter",
          "rechts": "Arm quer vor der Brust zur Seite ziehen"
        }
      ]
    },
    {
      "kapitel": "a7",
      "typ": "offen",
      "frage": "Ergänze. Das Gegenstück zum Aufwärmen heisst auf Englisch …-down.",
      "musterloesung": "Das Gegenstück zum Aufwärmen heisst auf Englisch Cool-down.",
      "punkte": 1
    },
    {
      "kapitel": "a7",
      "typ": "offen",
      "frage": "Beschreibe eine Dehnübung für die Wade: Position, Dauer, worauf du achtest.",
      "musterloesung": "Ausfallschritt: Das hintere Bein ist gestreckt, die Ferse bleibt am Boden, das vordere Knie ist gebeugt. 20 bis 30 Sekunden halten, ruhig atmen, nicht wippen, dann Seite wechseln.",
      "punkte": 2
    },
    {
      "kapitel": "a7",
      "typ": "zuordnen",
      "frage": "Was gehört zusammen? Ordne zu.",
      "paare": [
        {
          "links": "Fuss zum Gesäss ziehen",
          "rechts": "Oberschenkelvorderseite"
        },
        {
          "links": "Ausfallschritt, Ferse am Boden",
          "rechts": "Wade"
        },
        {
          "links": "Oberkörper nach vorne neigen",
          "rechts": "Oberschenkelrückseite"
        },
        {
          "links": "Arm quer vor der Brust",
          "rechts": "Schulter"
        },
        {
          "links": "15 bis 30 Sekunden",
          "rechts": "Dauer einer Dehnposition"
        }
      ]
    },
    {
      "kapitel": "a7",
      "typ": "zuordnen",
      "frage": "Bringe die Sportstunde in eine sinnvolle Reihenfolge. Ordne jedem Schritt seine Nummer zu.",
      "paare": [
        {
          "links": "Aufwärmen mit dynamischen Bewegungen",
          "rechts": "1."
        },
        {
          "links": "Hauptteil, zum Beispiel Sprint, Sprung oder Wurf",
          "rechts": "2."
        },
        {
          "links": "Locker auslaufen oder gehen (Cool-down)",
          "rechts": "3."
        },
        {
          "links": "Statisch dehnen",
          "rechts": "4."
        }
      ]
    },
    {
      "kapitel": "a7",
      "typ": "auswahl",
      "frage": "Wann passt statisches Dehnen am besten?",
      "optionen": [
        "Mitten im Spiel",
        "Nie, es ist immer schädlich",
        "Am Ende der Stunde nach dem Cool-down",
        "Direkt vor einem Sprint"
      ],
      "richtig": 2
    },
    {
      "kapitel": "a8",
      "typ": "auswahl",
      "frage": "Welcher Gelenktyp ist es? Schulter",
      "optionen": [
        "Kugelgelenk",
        "Scharniergelenk"
      ],
      "richtig": 0
    },
    {
      "kapitel": "a8",
      "typ": "auswahl",
      "frage": "Welcher Gelenktyp ist es? Knie",
      "optionen": [
        "Scharniergelenk",
        "Kugelgelenk"
      ],
      "richtig": 0
    },
    {
      "kapitel": "a8",
      "typ": "auswahl",
      "frage": "Welcher Gelenktyp ist es? Hüfte",
      "optionen": [
        "Scharniergelenk",
        "Kugelgelenk"
      ],
      "richtig": 1
    },
    {
      "kapitel": "a8",
      "typ": "auswahl",
      "frage": "Welcher Gelenktyp ist es? Ellbogen",
      "optionen": [
        "Kugelgelenk",
        "Scharniergelenk"
      ],
      "richtig": 1
    },
    {
      "kapitel": "a8",
      "typ": "auswahl",
      "frage": "Ergänze. Die Wirbelsäule hat 7 Halswirbel, 12 Brustwirbel und ___ Lendenwirbel.",
      "optionen": [
        "10",
        "8",
        "4",
        "5"
      ],
      "richtig": 3
    },
    {
      "kapitel": "a8",
      "typ": "auswahl",
      "frage": "Wozu dient das Skelett NICHT?",
      "optionen": [
        "Zum Stützen des Körpers",
        "Zum Schutz von Herz und Lunge",
        "Zum Verdauen der Nahrung",
        "Als Ansatzstelle für Muskeln"
      ],
      "richtig": 2
    },
    {
      "kapitel": "a8",
      "typ": "mehrfach",
      "frage": "Welche Aussagen sind richtig? Wähle alle richtigen aus.",
      "optionen": [
        "Schwere Dinge hebt man mit geradem Rücken aus den Knien.",
        "Gelenkknorpel wirkt wie ein Stossdämpfer.",
        "Erwachsene haben 206 Knochen.",
        "Das Kniegelenk ist ein Kugelgelenk."
      ],
      "richtig": [
        0,
        1,
        2
      ]
    },
    {
      "kapitel": "a8",
      "typ": "offen",
      "frage": "Wie hebst du eine schwere Sporttasche rückenschonend vom Boden auf? Beschreibe in 2 bis 3 Sätzen.",
      "musterloesung": "Ich gehe nahe an die Tasche, beuge die Knie und halte den Rücken gerade. Dann greife ich die Tasche fest und stehe aus den Beinen auf. Die Tasche trage ich nahe am Körper.",
      "punkte": 2
    },
    {
      "kapitel": "a8",
      "typ": "zuordnen",
      "frage": "Was gehört zusammen? Ordne zu.",
      "paare": [
        {
          "links": "Schulter",
          "rechts": "Kugelgelenk"
        },
        {
          "links": "Knie",
          "rechts": "Scharniergelenk"
        },
        {
          "links": "Halswirbel",
          "rechts": "7"
        },
        {
          "links": "Brustwirbel",
          "rechts": "12"
        },
        {
          "links": "Lendenwirbel",
          "rechts": "5"
        },
        {
          "links": "Knochen Erwachsene",
          "rechts": "206"
        }
      ]
    },
    {
      "kapitel": "a8",
      "typ": "auswahl",
      "frage": "Welche Form hat die Wirbelsäule von der Seite und wozu dient sie?",
      "optionen": [
        "C-Form, damit man schneller läuft.",
        "Doppel-S-Form: Sie wirkt wie eine Feder und dämpft Stösse.",
        "Gerade, damit sie möglichst stabil ist.",
        "Kreisförmig, damit man sich drehen kann."
      ],
      "richtig": 1
    },
    {
      "kapitel": "a8",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Stützt den Körper und schützt Organe",
      "optionen": [
        "Kugelgelenk",
        "Knorpel",
        "Lendenwirbel",
        "Skelett"
      ],
      "richtig": 3
    },
    {
      "kapitel": "a8",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Davon haben Erwachsene 206",
      "optionen": [
        "Kugelgelenk",
        "Lendenwirbel",
        "Knorpel",
        "Knochen"
      ],
      "richtig": 3
    },
    {
      "kapitel": "a8",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Wirkt im Gelenk wie ein Stossdämpfer",
      "optionen": [
        "Knorpel",
        "Skelett",
        "Knochen",
        "Lendenwirbel"
      ],
      "richtig": 0
    },
    {
      "kapitel": "a8",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Gelenktyp von Schulter und Hüfte",
      "optionen": [
        "Gelenk",
        "Knorpel",
        "Kugelgelenk",
        "Knochen"
      ],
      "richtig": 2
    },
    {
      "kapitel": "a8",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Davon hat die Wirbelsäule fünf",
      "optionen": [
        "Lendenwirbel",
        "Knorpel",
        "Knochen",
        "Gelenk"
      ],
      "richtig": 0
    },
    {
      "kapitel": "a8",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Hier treffen zwei Knochen aufeinander",
      "optionen": [
        "Gelenk",
        "Knochen",
        "Knorpel",
        "Kugelgelenk"
      ],
      "richtig": 0
    },
    {
      "kapitel": "a9",
      "typ": "auswahl",
      "frage": "Wann steigst du nach einer Verletzung wieder voll ein?",
      "optionen": [
        "Sobald es nur noch ein bisschen wehtut.",
        "Sobald die Klasse ein Spiel macht.",
        "Wenn der Arzt oder die Ärztin es erlaubt und du schmerzfrei bist, mit schrittweiser Steigerung.",
        "Nach genau einer Woche, bei jeder Verletzung."
      ],
      "richtig": 2
    },
    {
      "kapitel": "a9",
      "typ": "mehrfach",
      "frage": "Welche Aussagen sind richtig? Wähle alle richtigen aus.",
      "optionen": [
        "Nach der Verletzung startet man am besten sofort mit vollem Tempo.",
        "Verletzte können als Schiedsrichter oder Zeitnehmer mithelfen.",
        "Die Belastung wird schrittweise gesteigert.",
        "Schmerz ist ein Stoppsignal."
      ],
      "richtig": [
        1,
        2,
        3
      ]
    },
    {
      "kapitel": "a9",
      "typ": "zuordnen",
      "frage": "Welche Rolle hat welche Aufgabe?",
      "paare": [
        {
          "links": "Schiedsrichter",
          "rechts": "Regeln überwachen und Entscheide treffen"
        },
        {
          "links": "Zeitnehmer",
          "rechts": "Spielzeit stoppen"
        },
        {
          "links": "Statistiker",
          "rechts": "Punkte und Aktionen notieren"
        },
        {
          "links": "Coach",
          "rechts": "Tipps und Rückmeldungen geben"
        }
      ]
    },
    {
      "kapitel": "a9",
      "typ": "offen",
      "frage": "Ergänze. Schmerz ist ein …-Signal.",
      "musterloesung": "Schmerz ist ein Stopp-Signal.",
      "punkte": 1
    },
    {
      "kapitel": "a9",
      "typ": "offen",
      "frage": "Beobachte die aktuelle Sportstunde (oder erinnere dich an die letzte). Notiere 3 Beobachtungen zu Technik, Taktik oder Fairplay.",
      "musterloesung": "Beispiel: 1. Bei Pässen schauen viele nicht, wo der Mitspieler steht. 2. Das Team verteidigt gut, wenn alle Abstand halten. 3. Ein Spieler hat dem Gegner nach einem Foul aufgeholfen (Fairplay).",
      "punkte": 2
    },
    {
      "kapitel": "a9",
      "typ": "zuordnen",
      "frage": "Bringe den Wiedereinstieg nach einer Verletzung in die richtige Reihenfolge. Ordne jedem Schritt seine Nummer zu.",
      "paare": [
        {
          "links": "Freigabe durch Arzt oder Ärztin, schmerzfrei",
          "rechts": "1."
        },
        {
          "links": "Mobilisieren",
          "rechts": "2."
        },
        {
          "links": "Kraft aufbauen",
          "rechts": "3."
        },
        {
          "links": "Sportartspezifisch üben",
          "rechts": "4."
        },
        {
          "links": "Wieder Spiel",
          "rechts": "5."
        }
      ]
    },
    {
      "kapitel": "a9",
      "typ": "zuordnen",
      "frage": "Was gehört zusammen? Ordne zu.",
      "paare": [
        {
          "links": "Schiedsrichter",
          "rechts": "Regeln überwachen"
        },
        {
          "links": "Zeitnehmer",
          "rechts": "Spielzeit stoppen"
        },
        {
          "links": "Statistiker",
          "rechts": "Punkte notieren"
        },
        {
          "links": "Coach",
          "rechts": "Tipps geben"
        },
        {
          "links": "Schmerz",
          "rechts": "Stoppsignal"
        }
      ]
    },
    {
      "kapitel": "a9",
      "typ": "mehrfach",
      "frage": "Welche Aussagen sind richtig? Wähle alle richtigen aus.",
      "optionen": [
        "Training für gesunde Körperteile ist oft möglich, aber nur nach Absprache mit Arzt und Lehrperson.",
        "Bei Schmerzen macht man trotzdem weiter.",
        "Verletzte können durch Beobachten viel lernen.",
        "Man steigt wieder ein, sobald man das Gefühl hat, es geht schon."
      ],
      "richtig": [
        0,
        2
      ]
    },
    {
      "kapitel": "a9",
      "typ": "offen",
      "frage": "Wähle eine Rolle: Schiedsrichter, Zeitnehmer, Statistiker oder Coach. Was musst du dafür wissen und beachten?",
      "musterloesung": "Beispiel Zeitnehmer: Ich muss die Spielzeit genau stoppen, bei Unterbrechungen die Uhr anhalten und das Ende klar ansagen. Dafür muss ich die Regeln der Sportart kennen.",
      "punkte": 2
    },
    {
      "kapitel": "a10",
      "typ": "auswahl",
      "frage": "Wann werden die Muskeln stärker?",
      "optionen": [
        "Nur beim Essen",
        "Nur während des Trainings",
        "Wenn man nie Pause macht",
        "In der Erholung nach dem Training"
      ],
      "richtig": 3
    },
    {
      "kapitel": "a10",
      "typ": "auswahl",
      "frage": "Ergänze. Jugendliche brauchen etwa 8 bis ___ Stunden Schlaf.",
      "optionen": [
        "13",
        "10",
        "20",
        "9"
      ],
      "richtig": 1
    },
    {
      "kapitel": "a10",
      "typ": "mehrfach",
      "frage": "Welche Aussagen sind richtig? Wähle alle richtigen aus.",
      "optionen": [
        "Zu wenig Schlaf erhöht das Verletzungsrisiko.",
        "Erholung gehört zum Training dazu.",
        "Man trainiert am besten jeden Tag ohne Pause so hart wie möglich.",
        "Das Handy bis kurz vor dem Einschlafen verbessert den Schlaf."
      ],
      "richtig": [
        0,
        1
      ]
    },
    {
      "kapitel": "a10",
      "typ": "zuordnen",
      "frage": "Ordne zu.",
      "paare": [
        {
          "links": "Training",
          "rechts": "Setzt einen Reiz"
        },
        {
          "links": "Erholung",
          "rechts": "Der Körper repariert sich und wird stärker"
        },
        {
          "links": "Übertraining",
          "rechts": "Zu viel Belastung bei zu wenig Pause"
        },
        {
          "links": "Schlaf",
          "rechts": "Wichtigste Form der Erholung"
        }
      ]
    },
    {
      "kapitel": "a10",
      "typ": "offen",
      "frage": "Plane eine Woche: An welchen Tagen bewegst du dich, wann machst du bewusst Pause? Schreibe kurz.",
      "musterloesung": "Beispiel: Montag Volleyballtraining, Dienstag Pause, Mittwoch Joggen 20 Minuten, Donnerstag Pause, Freitag Training, Wochenende Spaziergang und viel Schlaf. Nach harten Tagen plane ich eine Pause ein.",
      "punkte": 2
    },
    {
      "kapitel": "a10",
      "typ": "zuordnen",
      "frage": "Was gehört zusammen? Ordne zu.",
      "paare": [
        {
          "links": "Schlaf",
          "rechts": "8 bis 10 Stunden"
        },
        {
          "links": "Training",
          "rechts": "Setzt einen Reiz"
        },
        {
          "links": "Erholung",
          "rechts": "Hier passiert die Anpassung"
        },
        {
          "links": "Übertraining",
          "rechts": "Zu viel Belastung bei zu wenig Pause"
        },
        {
          "links": "Bildschirm",
          "rechts": "Eine Stunde vor dem Schlafen weglegen"
        }
      ]
    },
    {
      "kapitel": "a10",
      "typ": "zuordnen",
      "frage": "Bringe den Ablauf von Training und Anpassung in die richtige Reihenfolge. Ordne jedem Schritt seine Nummer zu.",
      "paare": [
        {
          "links": "Training setzt einen Reiz",
          "rechts": "1."
        },
        {
          "links": "Der Körper ermüdet",
          "rechts": "2."
        },
        {
          "links": "Erholung und Schlaf",
          "rechts": "3."
        },
        {
          "links": "Der Körper ist danach leistungsfähiger",
          "rechts": "4."
        }
      ]
    },
    {
      "kapitel": "a10",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Wichtigste Form der Erholung",
      "optionen": [
        "Schlaf",
        "Reiz",
        "Erholung",
        "Muskel"
      ],
      "richtig": 0
    },
    {
      "kapitel": "a10",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Wird durch das Training gesetzt",
      "optionen": [
        "Reiz",
        "Training",
        "Schlaf",
        "Muskel"
      ],
      "richtig": 0
    },
    {
      "kapitel": "a10",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Hier passiert die Anpassung",
      "optionen": [
        "Reiz",
        "Training",
        "Erholung",
        "Pause"
      ],
      "richtig": 2
    },
    {
      "kapitel": "a10",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Gehört zum Training dazu",
      "optionen": [
        "Pause",
        "Reiz",
        "Muskel",
        "Schlaf"
      ],
      "richtig": 0
    },
    {
      "kapitel": "a10",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Wird im Schlaf repariert",
      "optionen": [
        "Training",
        "Erholung",
        "Pause",
        "Muskel"
      ],
      "richtig": 3
    },
    {
      "kapitel": "a10",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Setzt den Reiz, die Anpassung kommt danach",
      "optionen": [
        "Training",
        "Pause",
        "Reiz",
        "Schlaf"
      ],
      "richtig": 0
    },
    {
      "kapitel": "b1",
      "typ": "auswahl",
      "frage": "Wie viele Spieler hat ein Volleyballteam auf dem Feld?",
      "optionen": [
        "6",
        "7",
        "5",
        "11"
      ],
      "richtig": 0
    },
    {
      "kapitel": "b1",
      "typ": "auswahl",
      "frage": "Ergänze. Ein Team darf den Ball höchstens ___ Mal berühren, bevor er über das Netz muss.",
      "optionen": [
        "2",
        "6",
        "5",
        "3"
      ],
      "richtig": 3
    },
    {
      "kapitel": "b1",
      "typ": "zuordnen",
      "frage": "Ordne zu.",
      "paare": [
        {
          "links": "Pritschen",
          "rechts": "Obere Technik mit den Fingern"
        },
        {
          "links": "Baggern",
          "rechts": "Untere Technik mit den Unterarmen"
        },
        {
          "links": "Aufschlag",
          "rechts": "Spielbeginn hinter der Grundlinie"
        },
        {
          "links": "Block",
          "rechts": "Abwehr direkt am Netz"
        }
      ]
    },
    {
      "kapitel": "b1",
      "typ": "mehrfach",
      "frage": "Welche Aussagen sind richtig? Wähle alle richtigen aus.",
      "optionen": [
        "Der Libero ist ein Spezialist für Annahme und Abwehr.",
        "Derselbe Spieler darf den Ball zweimal hintereinander spielen.",
        "Ein Satz geht normalerweise bis 25 Punkte.",
        "Beim Rally-Point gibt es einen Punkt für jeden Ballwechsel."
      ],
      "richtig": [
        0,
        2,
        3
      ]
    },
    {
      "kapitel": "b1",
      "typ": "auswahl",
      "frage": "Welche Technik verwendest du für die Annahme eines harten Aufschlags?",
      "optionen": [
        "Baggern",
        "Schmettern",
        "Pritschen",
        "Blocken"
      ],
      "richtig": 0
    },
    {
      "kapitel": "b1",
      "typ": "auswahl",
      "frage": "Ergänze. Der Entscheidungssatz geht bis ___ Punkte (mit 2 Punkten Vorsprung).",
      "optionen": [
        "15",
        "30",
        "16",
        "17"
      ],
      "richtig": 0
    },
    {
      "kapitel": "b1",
      "typ": "auswahl",
      "frage": "Wann rotiert ein Team?",
      "optionen": [
        "Nur nach jedem Satz.",
        "Nach jedem Punkt.",
        "Nie.",
        "Wenn es das Aufschlagrecht vom Gegner zurückgewinnt."
      ],
      "richtig": 3
    },
    {
      "kapitel": "b1",
      "typ": "offen",
      "frage": "Beobachte ca. 10 Minuten ein Spiel (live oder Video). Wie viele Berührungen hat ein Team pro Ballwechsel? Wer spielt zu? Welche Fehler siehst du?",
      "musterloesung": "Meistens drei Berührungen: Annahme (Bagger), Zuspiel (Pritschen), Angriff. Der Zuspieler (oft die Spielerin in der Mitte vorne) spielt zu. Typische Fehler: Aufschlag ins Netz, Ball fällt zwischen zwei Spielern, Doppelberührung, schlechte Annahme.",
      "punkte": 2
    },
    {
      "kapitel": "b1",
      "typ": "offen",
      "frage": "Erkläre einer Person, die Volleyball nicht kennt, die Spielidee in 4 bis 5 Sätzen.",
      "musterloesung": "Zwei Teams spielen über ein Netz. Jedes Team versucht, den Ball im gegnerischen Feld auf den Boden zu bringen. Dafür darf man den Ball dreimal berühren: annehmen, zuspielen, angreifen. Fällt der Ball im eigenen Feld, bekommt der Gegner einen Punkt. Gewonnen hat, wer die meisten Sätze gewinnt.",
      "punkte": 2
    },
    {
      "kapitel": "b1",
      "typ": "zuordnen",
      "frage": "Was gehört zusammen? Ordne zu.",
      "paare": [
        {
          "links": "Pritschen",
          "rechts": "Obere Technik mit den Fingern"
        },
        {
          "links": "Baggern",
          "rechts": "Untere Technik mit den Unterarmen"
        },
        {
          "links": "Libero",
          "rechts": "Abwehrspezialist"
        },
        {
          "links": "Rally-Point",
          "rechts": "Jeder Ballwechsel gibt einen Punkt"
        },
        {
          "links": "Satz",
          "rechts": "Bis 25 Punkte, 2 Punkte Vorsprung"
        },
        {
          "links": "Entscheidungssatz",
          "rechts": "Bis 15 Punkte"
        }
      ]
    },
    {
      "kapitel": "b1",
      "typ": "zuordnen",
      "frage": "Bringe die drei Ballkontakte eines Angriffs in die typische Reihenfolge. Ordne jedem Schritt seine Nummer zu.",
      "paare": [
        {
          "links": "Annahme (Baggern)",
          "rechts": "1."
        },
        {
          "links": "Zuspiel (Pritschen)",
          "rechts": "2."
        },
        {
          "links": "Angriff (Schmettern)",
          "rechts": "3."
        }
      ]
    },
    {
      "kapitel": "b1",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Obere Technik mit den Fingern",
      "optionen": [
        "Baggern",
        "Pritschen",
        "Aufschlag",
        "Libero"
      ],
      "richtig": 1
    },
    {
      "kapitel": "b1",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Untere Technik mit den Unterarmen",
      "optionen": [
        "Baggern",
        "Block",
        "Aufschlag",
        "Zuspieler"
      ],
      "richtig": 0
    },
    {
      "kapitel": "b1",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Abwehr direkt am Netz",
      "optionen": [
        "Aufschlag",
        "Zuspieler",
        "Baggern",
        "Block"
      ],
      "richtig": 3
    },
    {
      "kapitel": "b1",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Abwehrspezialist",
      "optionen": [
        "Zuspieler",
        "Baggern",
        "Libero",
        "Pritschen"
      ],
      "richtig": 2
    },
    {
      "kapitel": "b1",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Eröffnet den Ballwechsel",
      "optionen": [
        "Block",
        "Aufschlag",
        "Pritschen",
        "Libero"
      ],
      "richtig": 1
    },
    {
      "kapitel": "b1",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Verteilt den Ball an die Angreifer",
      "optionen": [
        "Pritschen",
        "Baggern",
        "Zuspieler",
        "Block"
      ],
      "richtig": 2
    },
    {
      "kapitel": "b1",
      "typ": "mehrfach",
      "frage": "Welche Aussagen sind richtig? Wähle alle richtigen aus.",
      "optionen": [
        "Ein Team darf den Ball höchstens dreimal berühren.",
        "Beim Rally-Point gibt nur das aufschlagende Team Punkte.",
        "Ein Volleyballfeld ist 18 × 9 Meter gross.",
        "Die Netzhöhe ist in allen Altersstufen gleich."
      ],
      "richtig": [
        0,
        2
      ]
    },
    {
      "kapitel": "b2",
      "typ": "auswahl",
      "frage": "Wie lange dauert ein Fussballspiel im Erwachsenenfussball?",
      "optionen": [
        "3 × 20 Minuten",
        "2 × 45 Minuten",
        "1 × 60 Minuten",
        "4 × 10 Minuten"
      ],
      "richtig": 1
    },
    {
      "kapitel": "b2",
      "typ": "zuordnen",
      "frage": "Ordne zu.",
      "paare": [
        {
          "links": "Gelbe Karte",
          "rechts": "Verwarnung"
        },
        {
          "links": "Rote Karte",
          "rechts": "Platzverweis"
        },
        {
          "links": "Elfmeter",
          "rechts": "Strafstoss nach Foul im Strafraum"
        },
        {
          "links": "Einwurf",
          "rechts": "Ball ging über die Seitenlinie"
        }
      ]
    },
    {
      "kapitel": "b2",
      "typ": "mehrfach",
      "frage": "Welche Aussagen sind richtig? Wähle alle richtigen aus.",
      "optionen": [
        "Zwei gelbe Karten ergeben eine rote Karte.",
        "Bei einem Einwurf kann man im Abseits stehen.",
        "Ein Fussballteam hat im Standardspiel 7 Spieler.",
        "Der Torhüter darf den Ball im Strafraum mit den Händen spielen."
      ],
      "richtig": [
        0,
        3
      ]
    },
    {
      "kapitel": "b2",
      "typ": "auswahl",
      "frage": "Ergänze. Ein Strafstoss wird aus ___ Metern geschossen.",
      "optionen": [
        "13",
        "22",
        "12",
        "11"
      ],
      "richtig": 3
    },
    {
      "kapitel": "b2",
      "typ": "auswahl",
      "frage": "Wann steht ein Angreifer im Abseits?",
      "optionen": [
        "Wenn er im eigenen Strafraum steht.",
        "Wenn er schneller läuft als der Verteidiger.",
        "Wenn er beim Zuspiel näher am gegnerischen Tor ist als der Ball und der zweitletzte Gegner.",
        "Wenn er den Ball annimmt."
      ],
      "richtig": 2
    },
    {
      "kapitel": "b2",
      "typ": "zuordnen",
      "frage": "Wer macht was?",
      "paare": [
        {
          "links": "Torhüter",
          "rechts": "Verhindert Gegentore"
        },
        {
          "links": "Verteidiger",
          "rechts": "Schützen das eigene Tor"
        },
        {
          "links": "Mittelfeld",
          "rechts": "Verbindet Abwehr und Angriff"
        },
        {
          "links": "Stürmer",
          "rechts": "Erzielen Tore"
        }
      ]
    },
    {
      "kapitel": "b2",
      "typ": "offen",
      "frage": "Ergänze. Bei der Formation 4-4-2 spielen 4 in der Abwehr, 4 im Mittelfeld und 2 im ….",
      "musterloesung": "Bei der Formation 4-4-2 spielen 4 in der Abwehr, 4 im Mittelfeld und 2 im Sturm.",
      "punkte": 1
    },
    {
      "kapitel": "b2",
      "typ": "offen",
      "frage": "Wie würdest du bei einer Ecke des Gegners verteidigen? Beschreibe in 3 bis 4 Sätzen.",
      "musterloesung": "Jeder Verteidiger übernimmt einen bestimmten Gegner (Manndeckung) oder einen Raum (Raumdeckung). Der Torhüter ruft laut an, wer wo steht. Zwei Spieler stehen an den Pfosten. Nach dem Klären läuft das Team schnell nach vorne.",
      "punkte": 2
    },
    {
      "kapitel": "b2",
      "typ": "offen",
      "frage": "Fairplay: Beschreibe eine Situation, in der ein Fussballer (oder du) fair gehandelt hat oder hätte handeln sollen.",
      "musterloesung": "Beispiel: Ein Spieler sieht, dass der Ball zuletzt von seinem Team ins Aus ging, obwohl der Schiedsrichter anders entschieden hat. Er gibt es zu. Das ist fair, auch wenn es das Team Nachteile kostet.",
      "punkte": 2
    },
    {
      "kapitel": "b2",
      "typ": "zuordnen",
      "frage": "Was gehört zusammen? Ordne zu.",
      "paare": [
        {
          "links": "Gelbe Karte",
          "rechts": "Verwarnung"
        },
        {
          "links": "Rote Karte",
          "rechts": "Platzverweis"
        },
        {
          "links": "Strafstoss",
          "rechts": "11 Meter"
        },
        {
          "links": "Abseits",
          "rechts": "Vor Ball und zweitletztem Gegner"
        },
        {
          "links": "Torhüter",
          "rechts": "Darf im Strafraum die Hände benutzen"
        },
        {
          "links": "4-4-2",
          "rechts": "Abwehr, Mittelfeld, Sturm"
        }
      ]
    },
    {
      "kapitel": "b2",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Hier darf der Torhüter den Ball mit den Händen spielen",
      "optionen": [
        "Elfmeter",
        "Einwurf",
        "Abseits",
        "Strafraum"
      ],
      "richtig": 3
    },
    {
      "kapitel": "b2",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Regel zur Position beim Zuspiel",
      "optionen": [
        "Abseits",
        "Mittelfeld",
        "Elfmeter",
        "Strafraum"
      ],
      "richtig": 0
    },
    {
      "kapitel": "b2",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Strafstoss aus 11 Metern",
      "optionen": [
        "Strafraum",
        "Verwarnung",
        "Elfmeter",
        "Einwurf"
      ],
      "richtig": 2
    },
    {
      "kapitel": "b2",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Der Ball ging über die Seitenlinie",
      "optionen": [
        "Mittelfeld",
        "Einwurf",
        "Abseits",
        "Strafraum"
      ],
      "richtig": 1
    },
    {
      "kapitel": "b2",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Bedeutung der gelben Karte",
      "optionen": [
        "Strafraum",
        "Abseits",
        "Elfmeter",
        "Verwarnung"
      ],
      "richtig": 3
    },
    {
      "kapitel": "b2",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Verbindet Abwehr und Angriff",
      "optionen": [
        "Abseits",
        "Mittelfeld",
        "Strafraum",
        "Elfmeter"
      ],
      "richtig": 1
    },
    {
      "kapitel": "b2",
      "typ": "mehrfach",
      "frage": "Welche Aussagen sind richtig? Wähle alle richtigen aus.",
      "optionen": [
        "Bei einem Abstoss gibt es kein Abseits.",
        "Ein Angreifer in der eigenen Hälfte kann im Abseits stehen.",
        "Ein Foul im eigenen Strafraum führt zu einem Strafstoss für den Gegner.",
        "Bei einem Eckstoss gibt es kein Abseits."
      ],
      "richtig": [
        0,
        2,
        3
      ]
    },
    {
      "kapitel": "b2",
      "typ": "auswahl",
      "frage": "Wer bin ich? Ich darf im eigenen Strafraum den Ball mit den Händen spielen.",
      "optionen": [
        "Der Verteidiger",
        "Der Stürmer",
        "Der Torhüter",
        "Der Schiedsrichter"
      ],
      "richtig": 2
    },
    {
      "kapitel": "b3",
      "typ": "auswahl",
      "frage": "Ergänze. Der Basketballkorb hängt auf ___ Metern Höhe.",
      "optionen": [
        "3.55",
        "2.85",
        "3.05",
        "3.25"
      ],
      "richtig": 2
    },
    {
      "kapitel": "b3",
      "typ": "auswahl",
      "frage": "Was ist ein Doppeldribbling?",
      "optionen": [
        "Zwei Spieler prellen gleichzeitig.",
        "Zwei Punkte mit einem Wurf.",
        "Den Ball nach dem Dribbling halten und dann nochmals dribbeln.",
        "Ein Wurf mit zwei Händen."
      ],
      "richtig": 2
    },
    {
      "kapitel": "b3",
      "typ": "zuordnen",
      "frage": "Ordne zu.",
      "paare": [
        {
          "links": "Freiwurf",
          "rechts": "1 Punkt"
        },
        {
          "links": "Wurf innerhalb der Dreipunktelinie",
          "rechts": "2 Punkte"
        },
        {
          "links": "Wurf hinter der Dreipunktelinie",
          "rechts": "3 Punkte"
        },
        {
          "links": "Schrittfehler",
          "rechts": "Zu viele Schritte ohne Dribbling"
        }
      ]
    },
    {
      "kapitel": "b3",
      "typ": "mehrfach",
      "frage": "Welche Aussagen sind richtig? Wähle alle richtigen aus.",
      "optionen": [
        "Man darf mit dem Ball in den Händen beliebig weit laufen.",
        "Die Angriffszeit beträgt 24 Sekunden.",
        "Nach 5 persönlichen Fouls scheidet ein Spieler aus.",
        "Im Basketball spielen 5 Spieler pro Team auf dem Feld."
      ],
      "richtig": [
        1,
        2,
        3
      ]
    },
    {
      "kapitel": "b3",
      "typ": "auswahl",
      "frage": "Welcher Pass eignet sich, wenn ein Gegner direkt vor dir steht?",
      "optionen": [
        "Bodenpass unter den Armen des Gegners durch",
        "Wurf aus dem Stand",
        "Hoher Pass über den Gegner",
        "Gar nicht passen"
      ],
      "richtig": 0
    },
    {
      "kapitel": "b3",
      "typ": "offen",
      "frage": "Ergänze. Das Prellen des Balls heisst auf Englisch ….",
      "musterloesung": "Das Prellen des Balls heisst auf Englisch Dribbling.",
      "punkte": 1
    },
    {
      "kapitel": "b3",
      "typ": "mehrfach",
      "frage": "Welche Aussagen sind richtig? Wähle alle richtigen aus.",
      "optionen": [
        "Bei der Mann-Mann-Verteidigung deckt jeder Spieler einen bestimmten Gegner.",
        "Ein Foul ist unerlaubter Körperkontakt.",
        "Bei der Zonenverteidigung deckt jeder Spieler einen Raum.",
        "Beim Freiwurf darf man den Schützen stören."
      ],
      "richtig": [
        0,
        1,
        2
      ]
    },
    {
      "kapitel": "b3",
      "typ": "offen",
      "frage": "Beobachte 5 Minuten lang ein Spiel. Wie oft wird gepasst, bevor geworfen wird? Welche Würfe sind erfolgreich?",
      "musterloesung": "Oft wird 3- bis 5-mal gepasst, bevor ein freier Wurf entsteht. Erfolgreiche Würfe sind meistens Korbleger und freie Würfe aus der Mitteldistanz. Gedrängte Würfe sind seltener erfolgreich.",
      "punkte": 2
    },
    {
      "kapitel": "b3",
      "typ": "offen",
      "frage": "Erkläre den Unterschied zwischen Mann-Mann- und Zonenverteidigung mit einem Beispiel.",
      "musterloesung": "Bei Mann-Mann deckt jede Verteidigerin eine Gegnerin und folgt ihr überall hin. Bei der Zone deckt jede einen festen Raum, zum Beispiel den Bereich unter dem Korb, und übernimmt Gegner, die in ihren Raum kommen.",
      "punkte": 2
    },
    {
      "kapitel": "b3",
      "typ": "zuordnen",
      "frage": "Was gehört zusammen? Ordne zu.",
      "paare": [
        {
          "links": "Freiwurf",
          "rechts": "1 Punkt"
        },
        {
          "links": "Normaler Wurf",
          "rechts": "2 Punkte"
        },
        {
          "links": "Dreipunktelinie",
          "rechts": "3 Punkte"
        },
        {
          "links": "Angriffszeit",
          "rechts": "24 Sekunden"
        },
        {
          "links": "Korbhöhe",
          "rechts": "3.05 Meter"
        },
        {
          "links": "Persönliche Fouls",
          "rechts": "Nach 5 scheidet man aus"
        }
      ]
    },
    {
      "kapitel": "b3",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Prellen des Balls",
      "optionen": [
        "Foul",
        "Zone",
        "Dribbling",
        "Travelling"
      ],
      "richtig": 2
    },
    {
      "kapitel": "b3",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Bringt einen Punkt",
      "optionen": [
        "Foul",
        "Dribbling",
        "Freiwurf",
        "Korb"
      ],
      "richtig": 2
    },
    {
      "kapitel": "b3",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Verteidigung, bei der jeder einen Raum deckt",
      "optionen": [
        "Foul",
        "Korb",
        "Zone",
        "Freiwurf"
      ],
      "richtig": 2
    },
    {
      "kapitel": "b3",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Unerlaubter Körperkontakt",
      "optionen": [
        "Travelling",
        "Dribbling",
        "Foul",
        "Zone"
      ],
      "richtig": 2
    },
    {
      "kapitel": "b3",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Hängt auf 3.05 Metern",
      "optionen": [
        "Korb",
        "Zone",
        "Foul",
        "Travelling"
      ],
      "richtig": 0
    },
    {
      "kapitel": "b3",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Englischer Name für den Schrittfehler",
      "optionen": [
        "Dribbling",
        "Travelling",
        "Korb",
        "Foul"
      ],
      "richtig": 1
    },
    {
      "kapitel": "b3",
      "typ": "zuordnen",
      "frage": "Ordne die Würfe nach der Punktzahl, von wenig zu viel. Ordne jedem Schritt seine Nummer zu.",
      "paare": [
        {
          "links": "Freiwurf",
          "rechts": "1."
        },
        {
          "links": "Wurf innerhalb der Dreipunktelinie",
          "rechts": "2."
        },
        {
          "links": "Wurf hinter der Dreipunktelinie",
          "rechts": "3."
        }
      ]
    },
    {
      "kapitel": "b3",
      "typ": "mehrfach",
      "frage": "Welche Aussagen sind richtig? Wähle alle richtigen aus.",
      "optionen": [
        "Ohne Dribbling sind 5 Schritte erlaubt.",
        "Ein Doppeldribbling ist erneutes Dribbeln, nachdem man den Ball gehalten hat.",
        "Ein Spiel nach FIBA dauert 4 × 10 Minuten.",
        "Man darf mit dem Ball in den Händen beliebig weit laufen.",
        "Der Korb hängt auf 3.05 Metern."
      ],
      "richtig": [
        1,
        2,
        4
      ]
    },
    {
      "kapitel": "b4",
      "typ": "auswahl",
      "frage": "Ordne jede Disziplin einer Grundform zu. 100-Meter-Sprint",
      "optionen": [
        "Springen",
        "Stossen/Werfen",
        "Laufen"
      ],
      "richtig": 2
    },
    {
      "kapitel": "b4",
      "typ": "auswahl",
      "frage": "Ordne jede Disziplin einer Grundform zu. Weitsprung",
      "optionen": [
        "Laufen",
        "Stossen/Werfen",
        "Springen"
      ],
      "richtig": 2
    },
    {
      "kapitel": "b4",
      "typ": "auswahl",
      "frage": "Ordne jede Disziplin einer Grundform zu. Kugelstossen",
      "optionen": [
        "Laufen",
        "Springen",
        "Stossen/Werfen"
      ],
      "richtig": 2
    },
    {
      "kapitel": "b4",
      "typ": "auswahl",
      "frage": "Ordne jede Disziplin einer Grundform zu. Hochsprung",
      "optionen": [
        "Laufen",
        "Stossen/Werfen",
        "Springen"
      ],
      "richtig": 2
    },
    {
      "kapitel": "b4",
      "typ": "auswahl",
      "frage": "Ergänze. Beim Cooper-Test läuft man ___ Minuten.",
      "optionen": [
        "14",
        "15",
        "12",
        "13"
      ],
      "richtig": 2
    },
    {
      "kapitel": "b4",
      "typ": "auswahl",
      "frage": "Wo wird im Weitsprung gemessen?",
      "optionen": [
        "Bis zum Ende der Sandgrube",
        "Vom Anlaufbeginn bis zur Landung",
        "Bis zu den Fussspitzen",
        "Vom Absprungbalken bis zum nächsten Abdruck im Sand"
      ],
      "richtig": 3
    },
    {
      "kapitel": "b4",
      "typ": "mehrfach",
      "frage": "Welche Aussagen sind richtig? Wähle alle richtigen aus.",
      "optionen": [
        "Beim Kugelstossen wird die Kugel geworfen (Schleuderbewegung).",
        "Der Flop ist eine Hochsprungtechnik.",
        "Der Tiefstart wird im Sprint verwendet.",
        "Beim Weitsprung muss man vor dem Balken abspringen."
      ],
      "richtig": [
        1,
        2,
        3
      ]
    },
    {
      "kapitel": "b4",
      "typ": "auswahl",
      "frage": "Was macht den Sprint schnell?",
      "optionen": [
        "Langer Rhythmus ohne Armeinsatz",
        "Möglichst wenig Bewegung",
        "Lange Pause vor dem Start",
        "Hohe Schrittfrequenz und kraftvoller Abdruck"
      ],
      "richtig": 3
    },
    {
      "kapitel": "b4",
      "typ": "offen",
      "frage": "Ergänze. Bei der Staffel wird der … in der Wechselzone übergeben.",
      "musterloesung": "Bei der Staffel wird der Stab in der Wechselzone übergeben.",
      "punkte": 1
    },
    {
      "kapitel": "b4",
      "typ": "zuordnen",
      "frage": "Weitsprung: Welche Phase hat welche Aufgabe?",
      "paare": [
        {
          "links": "Anlauf",
          "rechts": "Tempo aufbauen"
        },
        {
          "links": "Absprung",
          "rechts": "Kraftvoll vom Balken abdrücken"
        },
        {
          "links": "Flug",
          "rechts": "Körperhaltung halten"
        },
        {
          "links": "Landung",
          "rechts": "Füsse nach vorne in den Sand"
        }
      ]
    },
    {
      "kapitel": "b4",
      "typ": "offen",
      "frage": "Miss bei einer Mitschülerin oder einem Mitschüler 3 Versuche (Weitsprung oder Sprintzeit). Notiere die Werte. Was fällt dir auf?",
      "musterloesung": "Beispiel: 3.10 m, 3.25 m, 3.18 m. Der zweite Sprung war am weitesten, weil der Anlauf gleichmässiger war und der Absprung vor dem Balken sauber. Die Werte zeigen, wie wichtig Technik ist.",
      "punkte": 2
    },
    {
      "kapitel": "b4",
      "typ": "offen",
      "frage": "Welche Disziplin würdest du wählen und warum? Welche Fähigkeiten brauchst du dafür?",
      "musterloesung": "Ich würde Weitsprung wählen. Ich brauche Schnelligkeit für den Anlauf, Sprungkraft beim Absprung und Koordination, um den Absprung genau zu treffen.",
      "punkte": 2
    },
    {
      "kapitel": "b4",
      "typ": "zuordnen",
      "frage": "Was gehört zusammen? Ordne zu.",
      "paare": [
        {
          "links": "Tiefstart",
          "rechts": "Sprint"
        },
        {
          "links": "Flop",
          "rechts": "Hochsprung"
        },
        {
          "links": "Cooper-Test",
          "rechts": "12 Minuten laufen"
        },
        {
          "links": "Kugelstossen",
          "rechts": "Die Kugel liegt am Hals"
        },
        {
          "links": "Weitsprung",
          "rechts": "Absprung vor dem Balken"
        },
        {
          "links": "Staffel",
          "rechts": "Stab in der Wechselzone"
        }
      ]
    },
    {
      "kapitel": "b4",
      "typ": "zuordnen",
      "frage": "Bringe die Phasen des Weitsprungs in die richtige Reihenfolge. Ordne jedem Schritt seine Nummer zu.",
      "paare": [
        {
          "links": "Anlauf",
          "rechts": "1."
        },
        {
          "links": "Absprung",
          "rechts": "2."
        },
        {
          "links": "Flug",
          "rechts": "3."
        },
        {
          "links": "Landung",
          "rechts": "4."
        }
      ]
    },
    {
      "kapitel": "b4",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Kurzer Lauf mit höchstem Tempo",
      "optionen": [
        "Cooper",
        "Kugel",
        "Sprint",
        "Weitsprung"
      ],
      "richtig": 2
    },
    {
      "kapitel": "b4",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Gemessen wird vom Balken bis zum Abdruck im Sand",
      "optionen": [
        "Staffel",
        "Sprint",
        "Weitsprung",
        "Hochsprung"
      ],
      "richtig": 2
    },
    {
      "kapitel": "b4",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Der Flop gehört dazu",
      "optionen": [
        "Cooper",
        "Kugel",
        "Hochsprung",
        "Staffel"
      ],
      "richtig": 2
    },
    {
      "kapitel": "b4",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Der Stab wird übergeben",
      "optionen": [
        "Hochsprung",
        "Staffel",
        "Cooper",
        "Kugel"
      ],
      "richtig": 1
    },
    {
      "kapitel": "b4",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Wird gestossen, nicht geworfen",
      "optionen": [
        "Sprint",
        "Hochsprung",
        "Staffel",
        "Kugel"
      ],
      "richtig": 3
    },
    {
      "kapitel": "b4",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Name des 12-Minuten-Tests",
      "optionen": [
        "Sprint",
        "Weitsprung",
        "Hochsprung",
        "Cooper"
      ],
      "richtig": 3
    },
    {
      "kapitel": "b4",
      "typ": "mehrfach",
      "frage": "Welche Aussagen sind richtig? Wähle alle richtigen aus.",
      "optionen": [
        "Beim Weitsprung wird vom Anlaufbeginn bis zum Sand gemessen.",
        "Der Cooper-Test dauert 12 Minuten.",
        "Beim Flop geht man rückwärts über die Latte.",
        "Laufen, Springen und Werfen sind Grundformen der Leichtathletik."
      ],
      "richtig": [
        1,
        2,
        3
      ]
    },
    {
      "kapitel": "b4",
      "typ": "offen",
      "frage": "Ergänze. Für einen schnellen Sprint braucht es eine hohe Schrittfrequenz und einen kräftigen ….",
      "musterloesung": "Für einen schnellen Sprint braucht es eine hohe Schrittfrequenz und einen kräftigen Abdruck.",
      "punkte": 1
    },
    {
      "kapitel": "b5",
      "typ": "auswahl",
      "frage": "Was beschreibt die Superkompensation?",
      "optionen": [
        "Die Leistung bleibt immer gleich.",
        "Man braucht keine Erholung.",
        "Man wird nach Belastung dauerhaft müder.",
        "Nach Belastung und Erholung ist die Leistung höher als vorher."
      ],
      "richtig": 3
    },
    {
      "kapitel": "b5",
      "typ": "zuordnen",
      "frage": "Ordne das Prinzip der Beschreibung zu.",
      "paare": [
        {
          "links": "Regelmässigkeit",
          "rechts": "Mehrmals pro Woche trainieren"
        },
        {
          "links": "Progression",
          "rechts": "Belastung schrittweise steigern"
        },
        {
          "links": "Individualität",
          "rechts": "Training passt zur Person"
        },
        {
          "links": "Abwechslung",
          "rechts": "Verschiedene Übungen und Reize"
        }
      ]
    },
    {
      "kapitel": "b5",
      "typ": "offen",
      "frage": "Ergänze. Intensität, Umfang, Dauer, Dichte und … heissen Belastungsnormative.",
      "musterloesung": "Intensität, Umfang, Dauer, Dichte und Häufigkeit heissen Belastungsnormative.",
      "punkte": 1
    },
    {
      "kapitel": "b5",
      "typ": "mehrfach",
      "frage": "Welche Aussagen sind richtig? Wähle alle richtigen aus.",
      "optionen": [
        "Ziele sollten messbar sein.",
        "Alle Menschen brauchen genau denselben Trainingsplan.",
        "Training ohne Pausen bringt die schnellsten Fortschritte.",
        "Die Belastung sollte langsam gesteigert werden.",
        "Es gibt einen exakten Zeitpunkt, an dem man immer wieder trainieren muss."
      ],
      "richtig": [
        0,
        3
      ]
    },
    {
      "kapitel": "b5",
      "typ": "auswahl",
      "frage": "Welches Ziel ist ein SMART-Ziel?",
      "optionen": [
        "Ich will fitter werden.",
        "Ich trainiere einfach viel.",
        "Irgendwann bin ich schneller.",
        "In 6 Wochen laufe ich 15 Minuten ohne Pause."
      ],
      "richtig": 3
    },
    {
      "kapitel": "b5",
      "typ": "offen",
      "frage": "Ergänze. Die schrittweise Steigerung der Belastung heisst ….",
      "musterloesung": "Die schrittweise Steigerung der Belastung heisst Progression.",
      "punkte": 1
    },
    {
      "kapitel": "b5",
      "typ": "mehrfach",
      "frage": "Welche Aussagen sind richtig? Wähle alle richtigen aus.",
      "optionen": [
        "Mit einem Eingangstest erkennt man den Ausgangswert.",
        "Erholung ist Teil des Plans.",
        "Ein Plan wird nie überprüft.",
        "Bei Schmerzen trainiert man einfach weiter."
      ],
      "richtig": [
        0,
        1
      ]
    },
    {
      "kapitel": "b5",
      "typ": "offen",
      "frage": "Formuliere ein SMART-Ziel für dich in einem Satz.",
      "musterloesung": "In 8 Wochen steigere ich meinen Cooper-Test um 200 Meter, indem ich 2-mal pro Woche 20 Minuten laufe.",
      "punkte": 2
    },
    {
      "kapitel": "b5",
      "typ": "offen",
      "frage": "Erstelle einen 4-Wochen-Plan für dein Ziel mit je 2 Trainings pro Woche. Schreibe pro Woche 1 bis 2 Sätze.",
      "musterloesung": "Woche 1: 2 × 15 Minuten locker laufen. Woche 2: 2 × 18 Minuten. Woche 3: 1 × 20 Minuten, 1 × Intervalle (3 × 3 Minuten). Woche 4: 2 × 20 Minuten, am Schluss Test. Dazwischen immer einen Pausentag.",
      "punkte": 2
    },
    {
      "kapitel": "b5",
      "typ": "zuordnen",
      "frage": "Was gehört zusammen? Ordne zu.",
      "paare": [
        {
          "links": "Intensität",
          "rechts": "Wie hart"
        },
        {
          "links": "Umfang",
          "rechts": "Wie viel"
        },
        {
          "links": "Dauer",
          "rechts": "Wie lange"
        },
        {
          "links": "Dichte",
          "rechts": "Pausen"
        },
        {
          "links": "Häufigkeit",
          "rechts": "Wie oft"
        },
        {
          "links": "Progression",
          "rechts": "Schrittweise steigern"
        }
      ]
    },
    {
      "kapitel": "b5",
      "typ": "zuordnen",
      "frage": "Bringe den Ablauf der Trainingsplanung in die richtige Reihenfolge. Ordne jedem Schritt seine Nummer zu.",
      "paare": [
        {
          "links": "Ziel festlegen",
          "rechts": "1."
        },
        {
          "links": "Ausgangswert testen",
          "rechts": "2."
        },
        {
          "links": "Plan erstellen",
          "rechts": "3."
        },
        {
          "links": "Trainieren",
          "rechts": "4."
        },
        {
          "links": "Erneut testen",
          "rechts": "5."
        }
      ]
    },
    {
      "kapitel": "b5",
      "typ": "zuordnen",
      "frage": "SMART-Ziele: Wofür steht jeder Buchstabe?",
      "paare": [
        {
          "links": "S",
          "rechts": "spezifisch"
        },
        {
          "links": "M",
          "rechts": "messbar"
        },
        {
          "links": "A",
          "rechts": "attraktiv"
        },
        {
          "links": "R",
          "rechts": "realistisch"
        },
        {
          "links": "T",
          "rechts": "terminiert"
        }
      ]
    },
    {
      "kapitel": "b5",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Schrittweise Steigerung der Belastung",
      "optionen": [
        "Erholung",
        "SMART",
        "Umfang",
        "Progression"
      ],
      "richtig": 3
    },
    {
      "kapitel": "b5",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Gehört zum Plan und zum Training dazu",
      "optionen": [
        "Progression",
        "Erholung",
        "SMART",
        "Ziel"
      ],
      "richtig": 1
    },
    {
      "kapitel": "b5",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Belastungsnormativ: Wie viel?",
      "optionen": [
        "Umfang",
        "Ziel",
        "Progression",
        "Dichte"
      ],
      "richtig": 0
    },
    {
      "kapitel": "b5",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Wird vor dem Plan festgelegt",
      "optionen": [
        "Ziel",
        "SMART",
        "Progression",
        "Umfang"
      ],
      "richtig": 0
    },
    {
      "kapitel": "b5",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Formel für gute Ziele",
      "optionen": [
        "SMART",
        "Dichte",
        "Ziel",
        "Umfang"
      ],
      "richtig": 0
    },
    {
      "kapitel": "b5",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Belastungsnormativ: Pausen",
      "optionen": [
        "Dichte",
        "SMART",
        "Erholung",
        "Umfang"
      ],
      "richtig": 0
    },
    {
      "kapitel": "b5",
      "typ": "auswahl",
      "frage": "Welches Ziel ist NICHT messbar?",
      "optionen": [
        "Ich will irgendwie fitter werden.",
        "Ich laufe in 6 Wochen 15 Minuten ohne Pause.",
        "Ich steigere meinen Cooper-Test in 8 Wochen um 200 Meter.",
        "Ich mache bis Ende Monat 20 Kniebeugen am Stück."
      ],
      "richtig": 0
    },
    {
      "kapitel": "b6",
      "typ": "auswahl",
      "frage": "Schätze den Maximalpuls mit der Tanaka-Formel (208 minus 0,7 mal Alter) für 14 Jahre. Runde auf eine ganze Zahl. 208 − 0,7 × 14 = ___",
      "optionen": [
        "198",
        "208",
        "203",
        "188"
      ],
      "richtig": 0
    },
    {
      "kapitel": "b6",
      "typ": "auswahl",
      "frage": "60 % von 200 Schlägen pro Minute sind … Schläge pro Minute. 60 % von 200 = ___",
      "optionen": [
        "110",
        "100",
        "125",
        "120"
      ],
      "richtig": 3
    },
    {
      "kapitel": "b6",
      "typ": "zuordnen",
      "frage": "Ordne zu.",
      "paare": [
        {
          "links": "Dauermethode",
          "rechts": "Lange gleichmässig laufen"
        },
        {
          "links": "Intervallmethode",
          "rechts": "Belastung und Pause im Wechsel"
        },
        {
          "links": "Fahrtspiel",
          "rechts": "Tempo wechselt nach Gefühl"
        },
        {
          "links": "Talk-Test",
          "rechts": "Einfache Intensitätskontrolle über das Sprechen"
        }
      ]
    },
    {
      "kapitel": "b6",
      "typ": "auswahl",
      "frage": "Was passiert bei regelmässigem Ausdauertraining mit dem Ruhepuls?",
      "optionen": [
        "Er verschwindet.",
        "Er sinkt.",
        "Er bleibt immer gleich.",
        "Er steigt."
      ],
      "richtig": 1
    },
    {
      "kapitel": "b6",
      "typ": "mehrfach",
      "frage": "Welche Aussagen sind richtig? Wähle alle richtigen aus.",
      "optionen": [
        "Aerob heisst: mit Sauerstoff.",
        "Grundlagenausdauer trainiert man in ruhigem Tempo.",
        "Intervalltraining hat keine Pausen.",
        "Beim aeroben Training kann man sich noch unterhalten."
      ],
      "richtig": [
        0,
        1,
        3
      ]
    },
    {
      "kapitel": "b6",
      "typ": "auswahl",
      "frage": "Ein Kollege keucht und kann nicht mehr sprechen. Wo ist er?",
      "optionen": [
        "Das lässt sich nie sagen.",
        "Im aeroben Bereich bei 40 % des Maximalpulses.",
        "Im entspannten Ruhebereich.",
        "Eher im anaeroben Bereich, zu schnell für Grundlagenausdauer."
      ],
      "richtig": 3
    },
    {
      "kapitel": "b6",
      "typ": "auswahl",
      "frage": "Ergänze. Beim Cooper-Test läuft man ___ Minuten so weit wie möglich.",
      "optionen": [
        "15",
        "14",
        "11",
        "12"
      ],
      "richtig": 3
    },
    {
      "kapitel": "b6",
      "typ": "offen",
      "frage": "Miss deinen Ruhepuls (30 Sekunden zählen, mal 2). Dann nach 1 Minute Armkreisen oder 20 Kniebeugen, falls es deine Verletzung zulässt. Notiere beide Werte und wie schnell er wieder sinkt.",
      "musterloesung": "Beispiel: Ruhepuls 72, nach 20 Kniebeugen 108, nach 2 Minuten wieder bei 80. Je schneller der Puls sinkt, desto besser die Erholungsfähigkeit.",
      "punkte": 2
    },
    {
      "kapitel": "b6",
      "typ": "offen",
      "frage": "Plane eine 20-Minuten-Ausdauereinheit (Dauermethode) für die Klasse. Welches Tempo? Wie kontrollierst du es?",
      "musterloesung": "Alle laufen 20 Minuten im Tempo, bei dem man noch sprechen kann (Talk-Test). Wer keucht, wird langsamer. Zusätzlich kann der Puls nach 10 Minuten gemessen werden. Ziel: 60 bis 75 % des Maximalpulses.",
      "punkte": 2
    },
    {
      "kapitel": "b6",
      "typ": "zuordnen",
      "frage": "Was gehört zusammen? Ordne zu.",
      "paare": [
        {
          "links": "Aerob",
          "rechts": "Mit Sauerstoff"
        },
        {
          "links": "Anaerob",
          "rechts": "Ohne genug Sauerstoff"
        },
        {
          "links": "Dauermethode",
          "rechts": "Lange und gleichmässig"
        },
        {
          "links": "Intervallmethode",
          "rechts": "Belastung und Pause im Wechsel"
        },
        {
          "links": "Fahrtspiel",
          "rechts": "Tempo wechselt frei"
        },
        {
          "links": "Talk-Test",
          "rechts": "Noch sprechen können"
        }
      ]
    },
    {
      "kapitel": "b6",
      "typ": "offen",
      "frage": "Rechne mit einem Maximalpuls von 200 Schlägen pro Minute. 60 % davon sind … Schläge, 75 % davon sind … Schläge pro Minute.",
      "musterloesung": "60 % davon sind 120 Schläge, 75 % davon sind 150 Schläge pro Minute.",
      "punkte": 1
    },
    {
      "kapitel": "b6",
      "typ": "mehrfach",
      "frage": "Welche Aussagen sind richtig? Wähle alle richtigen aus.",
      "optionen": [
        "Beim anaeroben Training reicht der Sauerstoff nicht aus.",
        "Regelmässiges Ausdauertraining macht das Herz kräftiger.",
        "Die Dauermethode wechselt ständig zwischen Belastung und Pause.",
        "Beim aeroben Training kannst du dich beim Laufen noch unterhalten."
      ],
      "richtig": [
        0,
        1,
        3
      ]
    },
    {
      "kapitel": "b6",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Mit Sauerstoff",
      "optionen": [
        "Intervall",
        "Aerob",
        "Ausdauer",
        "Anaerob"
      ],
      "richtig": 1
    },
    {
      "kapitel": "b6",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Ohne genug Sauerstoff",
      "optionen": [
        "Ausdauer",
        "Cooper",
        "Intervall",
        "Anaerob"
      ],
      "richtig": 3
    },
    {
      "kapitel": "b6",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Belastung und Pause im Wechsel",
      "optionen": [
        "Intervall",
        "Fahrtspiel",
        "Ausdauer",
        "Anaerob"
      ],
      "richtig": 0
    },
    {
      "kapitel": "b6",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Das Tempo wechselt frei",
      "optionen": [
        "Fahrtspiel",
        "Ausdauer",
        "Anaerob",
        "Intervall"
      ],
      "richtig": 0
    },
    {
      "kapitel": "b6",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? 12-Minuten-Lauf",
      "optionen": [
        "Anaerob",
        "Aerob",
        "Cooper",
        "Fahrtspiel"
      ],
      "richtig": 2
    },
    {
      "kapitel": "b6",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Hält dich im Spiel und beschleunigt die Erholung",
      "optionen": [
        "Ausdauer",
        "Anaerob",
        "Fahrtspiel",
        "Cooper"
      ],
      "richtig": 0
    },
    {
      "kapitel": "b7",
      "typ": "zuordnen",
      "frage": "Welche Körperregion trainiert die Übung hauptsächlich?",
      "paare": [
        {
          "links": "Liegestütz",
          "rechts": "Brust, Trizeps und Rumpf"
        },
        {
          "links": "Kniebeuge",
          "rechts": "Beine und Gesäss"
        },
        {
          "links": "Plank",
          "rechts": "Rumpf"
        },
        {
          "links": "Ausfallschritt",
          "rechts": "Beine und Gleichgewicht"
        }
      ]
    },
    {
      "kapitel": "b7",
      "typ": "auswahl",
      "frage": "Welche Last eignet sich für den Einstieg ins Krafttraining?",
      "optionen": [
        "Das schwerste Gewicht, das man gerade noch hebt",
        "Nur Maschinen mit Maximalgewicht",
        "Das eigene Körpergewicht",
        "Krafttraining ist für Jugendliche verboten"
      ],
      "richtig": 2
    },
    {
      "kapitel": "b7",
      "typ": "mehrfach",
      "frage": "Welche Aussagen sind richtig? Wähle alle richtigen aus.",
      "optionen": [
        "Beim Krafttraining hält man den Atem an und presst.",
        "Muskelkater zeigt, dass das Training besonders gut war.",
        "Man trainiert 2 bis 3 Mal pro Woche mit Pausentagen.",
        "Technik ist wichtiger als viel Gewicht."
      ],
      "richtig": [
        2,
        3
      ]
    },
    {
      "kapitel": "b7",
      "typ": "offen",
      "frage": "Ergänze. Die Kraftarten heissen Maximalkraft, Schnellkraft und ….",
      "musterloesung": "Die Kraftarten heissen Maximalkraft, Schnellkraft und Kraftausdauer.",
      "punkte": 1
    },
    {
      "kapitel": "b7",
      "typ": "zuordnen",
      "frage": "Welche Kraftart ist gemeint?",
      "paare": [
        {
          "links": "Einmal sehr schwer heben",
          "rechts": "Maximalkraft"
        },
        {
          "links": "Hochspringen zum Block",
          "rechts": "Schnellkraft"
        },
        {
          "links": "Viele Liegestütze nacheinander",
          "rechts": "Kraftausdauer"
        }
      ]
    },
    {
      "kapitel": "b7",
      "typ": "auswahl",
      "frage": "Du hast ein verletztes Bein. Was ist (nach Absprache mit Lehrperson oder Arzt) möglich?",
      "optionen": [
        "Die Beine mit viel Gewicht trainieren",
        "Normal mitmachen",
        "Rumpf- und Oberkörperübungen, die das Bein nicht belasten",
        "Gar nichts tun und nur zuschauen"
      ],
      "richtig": 2
    },
    {
      "kapitel": "b7",
      "typ": "offen",
      "frage": "Ergänze. Für den Rumpf ist der Unterarmstütz, die …, eine sehr gute Übung.",
      "musterloesung": "Für den Rumpf ist der Unterarmstütz, die Plank, eine sehr gute Übung.",
      "punkte": 1
    },
    {
      "kapitel": "b7",
      "typ": "offen",
      "frage": "Beschreibe die richtige Ausführung einer Kniebeuge in 3 bis 4 Sätzen.",
      "musterloesung": "Füsse schulterbreit, Fussspitzen leicht nach aussen. Brust raus, Rücken gerade, Blick nach vorne. Hüfte nach hinten unten schieben, Knie zeigen in Richtung der Zehen. Dann kraftvoll aufstehen und dabei ausatmen.",
      "punkte": 2
    },
    {
      "kapitel": "b7",
      "typ": "offen",
      "frage": "Entwirf ein 10-Minuten-Programm mit 5 Körpergewichtsübungen (Name und Wiederholungen).",
      "musterloesung": "Beispiel: 15 Kniebeugen, 10 Liegestütze (auch auf Knien), 20 Sekunden Plank, 10 Ausfallschritte pro Seite, 15 Rumpf-Aufrichter. 2 Durchgänge, dazwischen 30 Sekunden Pause.",
      "punkte": 2
    },
    {
      "kapitel": "b7",
      "typ": "zuordnen",
      "frage": "Was gehört zusammen? Ordne zu.",
      "paare": [
        {
          "links": "Maximalkraft",
          "rechts": "Einmal sehr schwer heben"
        },
        {
          "links": "Schnellkraft",
          "rechts": "Hochspringen zum Block"
        },
        {
          "links": "Kraftausdauer",
          "rechts": "Viele Liegestütze nacheinander"
        },
        {
          "links": "Plank",
          "rechts": "Übung für den Rumpf"
        },
        {
          "links": "Kniebeuge",
          "rechts": "Beine und Gesäss"
        },
        {
          "links": "2 bis 3 Mal",
          "rechts": "Trainings pro Woche"
        }
      ]
    },
    {
      "kapitel": "b7",
      "typ": "zuordnen",
      "frage": "Bringe die Kniebeuge in die richtige Reihenfolge. Ordne jedem Schritt seine Nummer zu.",
      "paare": [
        {
          "links": "Füsse schulterbreit hinstellen",
          "rechts": "1."
        },
        {
          "links": "Brust raus, Rücken gerade, Blick nach vorne",
          "rechts": "2."
        },
        {
          "links": "Hüfte nach hinten unten schieben",
          "rechts": "3."
        },
        {
          "links": "Kraftvoll aufstehen und dabei ausatmen",
          "rechts": "4."
        }
      ]
    },
    {
      "kapitel": "b7",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Einmal sehr schwer heben",
      "optionen": [
        "Plank",
        "Maximalkraft",
        "Schnellkraft",
        "Rumpf"
      ],
      "richtig": 1
    },
    {
      "kapitel": "b7",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Hochspringen zum Block",
      "optionen": [
        "Technik",
        "Maximalkraft",
        "Plank",
        "Schnellkraft"
      ],
      "richtig": 3
    },
    {
      "kapitel": "b7",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Unterarmstütz für den Rumpf",
      "optionen": [
        "Schnellkraft",
        "Plank",
        "Technik",
        "Maximalkraft"
      ],
      "richtig": 1
    },
    {
      "kapitel": "b7",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Stabilisiert den ganzen Körper",
      "optionen": [
        "Schnellkraft",
        "Plank",
        "Maximalkraft",
        "Rumpf"
      ],
      "richtig": 3
    },
    {
      "kapitel": "b7",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Wichtiger als viel Gewicht",
      "optionen": [
        "Liegestütz",
        "Plank",
        "Technik",
        "Schnellkraft"
      ],
      "richtig": 2
    },
    {
      "kapitel": "b7",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Übung für Brust, Trizeps und Rumpf",
      "optionen": [
        "Technik",
        "Maximalkraft",
        "Rumpf",
        "Liegestütz"
      ],
      "richtig": 3
    },
    {
      "kapitel": "b7",
      "typ": "mehrfach",
      "frage": "Welche Aussagen sind richtig? Wähle alle richtigen aus.",
      "optionen": [
        "Technik ist wichtiger als schweres Gewicht.",
        "Beim Krafttraining soll man pressen und die Luft anhalten.",
        "Muskelkater entsteht bei ungewohnter Belastung.",
        "Krafttraining mit dem eigenen Körpergewicht ist für Jugendliche geeignet."
      ],
      "richtig": [
        0,
        2,
        3
      ]
    },
    {
      "kapitel": "b7",
      "typ": "offen",
      "frage": "Ergänze. Man trainiert … bis … Mal pro Woche und macht dazwischen mindestens einen Pausentag.",
      "musterloesung": "Man trainiert 2 bis 3 Mal pro Woche und macht dazwischen mindestens einen Pausentag.",
      "punkte": 1
    },
    {
      "kapitel": "b8",
      "typ": "offen",
      "frage": "Ergänze. Ein Unihockeyteam spielt mit 5 Feldspielern und einem ….",
      "musterloesung": "Ein Unihockeyteam spielt mit 5 Feldspielern und einem Torhüter.",
      "punkte": 1
    },
    {
      "kapitel": "b8",
      "typ": "auswahl",
      "frage": "Welche Regel gilt für den Stock?",
      "optionen": [
        "Der Ball darf bis Kopfhöhe gespielt werden.",
        "Der Ball darf nur bis Kniehöhe gespielt werden, ausgeholt wird nicht über Hüfthöhe.",
        "Der Stock darf geworfen werden.",
        "Der Stock darf zum Halten des Gegners benutzt werden."
      ],
      "richtig": 1
    },
    {
      "kapitel": "b8",
      "typ": "mehrfach",
      "frage": "Welche Aussagen sind richtig? Wähle alle richtigen aus.",
      "optionen": [
        "Das Spiel dauert bei Erwachsenen normalerweise 3 × 20 Minuten.",
        "Stossen und Checken sind verboten, kontrollierter Körpereinsatz im Kampf um den Ball ist erlaubt.",
        "Feldspieler dürfen den Ball mit der Hand spielen.",
        "Man darf den gegnerischen Stock anheben, um an den Ball zu kommen.",
        "Ein Foul kann zu einer 2-Minuten-Strafe führen."
      ],
      "richtig": [
        0,
        1,
        4
      ]
    },
    {
      "kapitel": "b8",
      "typ": "zuordnen",
      "frage": "Ordne zu.",
      "paare": [
        {
          "links": "Passen",
          "rechts": "Ball zu Mitspieler spielen"
        },
        {
          "links": "Schuss",
          "rechts": "Ball aufs Tor bringen"
        },
        {
          "links": "Annahme",
          "rechts": "Ball mit dem Stock kontrollieren"
        },
        {
          "links": "Ballführung",
          "rechts": "Ball mit dem Stock mitnehmen"
        }
      ]
    },
    {
      "kapitel": "b8",
      "typ": "auswahl",
      "frage": "Wie schaffst du eine Überzahl-Situation?",
      "optionen": [
        "Durch Schlagen auf den gegnerischen Stock",
        "Durch Stehenbleiben",
        "Durch gutes Freilaufen und schnelle Pässe",
        "Durch Festhalten des Gegners"
      ],
      "richtig": 2
    },
    {
      "kapitel": "b8",
      "typ": "auswahl",
      "frage": "Ergänze. Das Unihockey-Grossfeld ist 40 × ___ Meter gross.",
      "optionen": [
        "21",
        "40",
        "20",
        "19"
      ],
      "richtig": 2
    },
    {
      "kapitel": "b8",
      "typ": "auswahl",
      "frage": "Der Schiedsrichter hat einen Pfiff verpasst, der zu deinem Vorteil wäre. Was ist fair?",
      "optionen": [
        "Den Schiedsrichter beschimpfen.",
        "Das Spiel verlassen.",
        "Nichts sagen und profitieren.",
        "Offen sagen, wenn die Situation klar war."
      ],
      "richtig": 3
    },
    {
      "kapitel": "b8",
      "typ": "offen",
      "frage": "Beobachte ein Spiel. Wie bewegt sich ein Team in der Offensive (Pässe, Freilaufen)? Notiere 3 Punkte.",
      "musterloesung": "Beispiel: 1. Ein Spieler läuft frei und bietet sich an. 2. Es wird schnell quer gepasst, bis eine Lücke entsteht. 3. Der Schuss wird vorbereitet, indem die Verteidiger auf eine Seite gelockt werden.",
      "punkte": 2
    },
    {
      "kapitel": "b8",
      "typ": "offen",
      "frage": "Schreibe 3 Sicherheitsregeln für Unihockey in der Halle.",
      "musterloesung": "1. Den Ball nur bis Kniehöhe spielen und nie über Hüfthöhe ausholen. 2. Nicht stossen oder checken. 3. Den Stock des Gegners nicht anheben oder herunterdrücken.",
      "punkte": 2
    },
    {
      "kapitel": "b8",
      "typ": "zuordnen",
      "frage": "Was gehört zusammen? Ordne zu.",
      "paare": [
        {
          "links": "Grossfeld",
          "rechts": "40 × 20 Meter"
        },
        {
          "links": "Ballhöhe",
          "rechts": "Nur bis Kniehöhe"
        },
        {
          "links": "Ausholen",
          "rechts": "Nicht über Hüfthöhe"
        },
        {
          "links": "Hand",
          "rechts": "Für Feldspieler verboten"
        },
        {
          "links": "Spielzeit Erwachsene",
          "rechts": "3 × 20 Minuten"
        }
      ]
    },
    {
      "kapitel": "b8",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Damit wird der Ball gespielt",
      "optionen": [
        "Torhüter",
        "Stock",
        "Freilaufen",
        "Kniehöhe"
      ],
      "richtig": 1
    },
    {
      "kapitel": "b8",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Spielt neben den Feldspielern",
      "optionen": [
        "Torhüter",
        "Schlagschuss",
        "Freischlag",
        "Freilaufen"
      ],
      "richtig": 0
    },
    {
      "kapitel": "b8",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Folge eines Fouls",
      "optionen": [
        "Freilaufen",
        "Stock",
        "Torhüter",
        "Freischlag"
      ],
      "richtig": 3
    },
    {
      "kapitel": "b8",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Bis hierhin darf der Ball gespielt werden",
      "optionen": [
        "Schlagschuss",
        "Kniehöhe",
        "Freischlag",
        "Freilaufen"
      ],
      "richtig": 1
    },
    {
      "kapitel": "b8",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Schussart mit Ausholen",
      "optionen": [
        "Stock",
        "Freilaufen",
        "Schlagschuss",
        "Kniehöhe"
      ],
      "richtig": 2
    },
    {
      "kapitel": "b8",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Taktik: sich anbieten und Platz suchen",
      "optionen": [
        "Freilaufen",
        "Torhüter",
        "Stock",
        "Kniehöhe"
      ],
      "richtig": 0
    },
    {
      "kapitel": "b8",
      "typ": "mehrfach",
      "frage": "Welche Aussagen sind richtig? Wähle alle richtigen aus.",
      "optionen": [
        "Auf dem Kleinfeld spielt man oft mit 3 Feldspielern.",
        "Der gegnerische Stock darf heruntergedrückt werden.",
        "Ein Unihockeyteam hat auf dem Grossfeld 11 Spieler.",
        "Freilaufen und schnelle Pässe helfen, eine Überzahl zu schaffen."
      ],
      "richtig": [
        0,
        3
      ]
    },
    {
      "kapitel": "b8",
      "typ": "auswahl",
      "frage": "Welche Handlung ist im Kampf um den Ball erlaubt?",
      "optionen": [
        "Stossen",
        "Checken",
        "Den gegnerischen Stock anheben",
        "Kontrollierter Körpereinsatz"
      ],
      "richtig": 3
    },
    {
      "kapitel": "b9",
      "typ": "auswahl",
      "frage": "Ergänze. Jugendliche sollten täglich mindestens ___ Minuten bewegt sein.",
      "optionen": [
        "65",
        "50",
        "60",
        "80"
      ],
      "richtig": 2
    },
    {
      "kapitel": "b9",
      "typ": "mehrfach",
      "frage": "Welche Aussagen sind richtig? Wähle alle richtigen aus.",
      "optionen": [
        "Zu Fuss zur Schule gehen zählt als Alltagsbewegung.",
        "Langes Sitzen ist unproblematisch, wenn man abends trainiert.",
        "Bildschirmzeit hat nichts mit Bewegung zu tun.",
        "Bewegung hilft auch der Konzentration."
      ],
      "richtig": [
        0,
        3
      ]
    },
    {
      "kapitel": "b9",
      "typ": "zuordnen",
      "frage": "Was stärkt die Bewegung?",
      "paare": [
        {
          "links": "Herz-Kreislauf",
          "rechts": "Wird leistungsfähiger"
        },
        {
          "links": "Knochen",
          "rechts": "Werden stabiler"
        },
        {
          "links": "Muskeln",
          "rechts": "Werden stärker"
        },
        {
          "links": "Psyche",
          "rechts": "Stress wird abgebaut"
        }
      ]
    },
    {
      "kapitel": "b9",
      "typ": "auswahl",
      "frage": "Wie unterbrichst du langes Sitzen am besten?",
      "optionen": [
        "Noch tiefer sinken",
        "Einmal am Tag 5 Minuten",
        "Gar nicht",
        "Alle 30 bis 60 Minuten aufstehen und bewegen"
      ],
      "richtig": 3
    },
    {
      "kapitel": "b9",
      "typ": "offen",
      "frage": "Ergänze. Die Bewegungsempfehlungen kommen unter anderem von der Weltgesundheitsorganisation, abgekürzt ….",
      "musterloesung": "Die Bewegungsempfehlungen kommen unter anderem von der Weltgesundheitsorganisation, abgekürzt WHO.",
      "punkte": 1
    },
    {
      "kapitel": "b9",
      "typ": "auswahl",
      "frage": "Welche Aktivität zählt NICHT als Bewegung mit mittlerer bis hoher Intensität?",
      "optionen": [
        "Fussballspielen",
        "Zügig Treppen steigen",
        "Schnelles Velofahren",
        "Eine Stunde Serien schauen"
      ],
      "richtig": 3
    },
    {
      "kapitel": "b9",
      "typ": "offen",
      "frage": "Wie viele Minuten bewegst du dich an einem normalen Schultag? Wie kannst du mehr erreichen?",
      "musterloesung": "Ich laufe 10 Minuten zur Schule, habe 2 Stunden Sport pro Woche und gehe abends manchmal raus. Ich könnte öfter das Velo nehmen, in der Pause rausgehen und zu Hause kurz Treppen steigen.",
      "punkte": 2
    },
    {
      "kapitel": "b9",
      "typ": "offen",
      "frage": "Schreibe 3 Tipps für Mitschüler, wie man im Alltag mehr Bewegung einbaut.",
      "musterloesung": "1. Treppe statt Lift. 2. Kurze Wege zu Fuss oder mit dem Velo. 3. Beim Lernen alle 45 Minuten kurz aufstehen und sich strecken.",
      "punkte": 2
    },
    {
      "kapitel": "b9",
      "typ": "offen",
      "frage": "Setze dir ein Bewegungsziel für die nächste Woche (konkret und messbar).",
      "musterloesung": "Ich bewege mich in der nächsten Woche an 5 Tagen mindestens 30 Minuten zusätzlich zum Sportunterricht, zum Beispiel mit Spazieren oder Velofahren.",
      "punkte": 2
    },
    {
      "kapitel": "b9",
      "typ": "zuordnen",
      "frage": "Was gehört zusammen? Ordne zu.",
      "paare": [
        {
          "links": "Bewegungsempfehlung",
          "rechts": "60 Minuten pro Tag"
        },
        {
          "links": "Sitzpause",
          "rechts": "Alle 30 bis 60 Minuten"
        },
        {
          "links": "Alltagsbewegung",
          "rechts": "Treppe, Velo, zu Fuss"
        },
        {
          "links": "Muskeln und Knochen kräftigen",
          "rechts": "Etwa 3 Mal pro Woche"
        },
        {
          "links": "Bildschirmzeit",
          "rechts": "Begrenzen, besonders am Abend"
        }
      ]
    },
    {
      "kapitel": "b9",
      "typ": "auswahl",
      "frage": "Ergänze. Aktivitäten, die Muskeln und Knochen kräftigen, sollen etwa ___ Mal pro Woche dabei sein.",
      "optionen": [
        "3",
        "6",
        "5",
        "4"
      ],
      "richtig": 0
    },
    {
      "kapitel": "b9",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Stärkt Herz-Kreislauf, Knochen, Muskeln und Psyche",
      "optionen": [
        "Schlaf",
        "Bewegung",
        "Treppe",
        "Konzentration"
      ],
      "richtig": 1
    },
    {
      "kapitel": "b9",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Hängt mit Bewegung und Ernährung zusammen",
      "optionen": [
        "Konzentration",
        "Schlaf",
        "Treppe",
        "Bewegung"
      ],
      "richtig": 1
    },
    {
      "kapitel": "b9",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Alltagsbewegung auf zwei Rädern",
      "optionen": [
        "Schlaf",
        "Velo",
        "Treppe",
        "Herz"
      ],
      "richtig": 1
    },
    {
      "kapitel": "b9",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Statt Lift nehmen",
      "optionen": [
        "Konzentration",
        "Treppe",
        "Velo",
        "Bewegung"
      ],
      "richtig": 1
    },
    {
      "kapitel": "b9",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Wird durch Bewegung besser",
      "optionen": [
        "Herz",
        "Bewegung",
        "Treppe",
        "Konzentration"
      ],
      "richtig": 3
    },
    {
      "kapitel": "b9",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Wird durch Bewegung leistungsfähiger",
      "optionen": [
        "Schlaf",
        "Bewegung",
        "Herz",
        "Velo"
      ],
      "richtig": 2
    },
    {
      "kapitel": "b9",
      "typ": "mehrfach",
      "frage": "Welche Aussagen sind richtig? Wähle alle richtigen aus.",
      "optionen": [
        "Bewegung stärkt Herz-Kreislauf, Knochen und Muskeln.",
        "Treppe statt Lift zählt zur Alltagsbewegung.",
        "Bei mittlerer Intensität kommst du leicht ins Schwitzen und kannst noch sprechen.",
        "Wer abends Sport macht, darf tagsüber stundenlang sitzen."
      ],
      "richtig": [
        0,
        1,
        2
      ]
    },
    {
      "kapitel": "b10",
      "typ": "offen",
      "frage": "Ergänze. Die modernen Olympischen Spiele fanden 1896 erstmals in … statt.",
      "musterloesung": "Die modernen Olympischen Spiele fanden 1896 erstmals in Athen statt.",
      "punkte": 1
    },
    {
      "kapitel": "b10",
      "typ": "auswahl",
      "frage": "Wo hat das IOC seinen Sitz?",
      "optionen": [
        "Zürich",
        "Bern",
        "Lausanne",
        "Genf"
      ],
      "richtig": 2
    },
    {
      "kapitel": "b10",
      "typ": "zuordnen",
      "frage": "Ordne zu.",
      "paare": [
        {
          "links": "Pierre de Coubertin",
          "rechts": "Begründer der modernen Spiele"
        },
        {
          "links": "Olympia",
          "rechts": "Ort der antiken Spiele"
        },
        {
          "links": "Fünf Ringe",
          "rechts": "Die fünf Kontinente"
        },
        {
          "links": "Paralympics",
          "rechts": "Spiele für Athleten mit Beeinträchtigung"
        }
      ]
    },
    {
      "kapitel": "b10",
      "typ": "mehrfach",
      "frage": "Welche Aussagen sind richtig? Wähle alle richtigen aus.",
      "optionen": [
        "Die Winterspiele gibt es seit 1924.",
        "Respekt gehört zu den olympischen Werten.",
        "Olympische Spiele finden alle 4 Jahre statt.",
        "Das IOC hat seinen Sitz in Paris."
      ],
      "richtig": [
        0,
        1,
        2
      ]
    },
    {
      "kapitel": "b10",
      "typ": "offen",
      "frage": "Ergänze. Das Förderprogramm für Kinder und Jugendliche in der Schweiz heisst Jugend+ … (J+S).",
      "musterloesung": "Das Förderprogramm für Kinder und Jugendliche in der Schweiz heisst Jugend+ Sport (J+S).",
      "punkte": 1
    },
    {
      "kapitel": "b10",
      "typ": "auswahl",
      "frage": "Wer nimmt an den Paralympics teil?",
      "optionen": [
        "Nur Schülerinnen und Schüler",
        "Nur Profis über 40",
        "Athletinnen und Athleten mit Beeinträchtigung",
        "Nur Zuschauer"
      ],
      "richtig": 2
    },
    {
      "kapitel": "b10",
      "typ": "offen",
      "frage": "Wähle eine olympische Disziplin oder eine Schweizer Sportlerin bzw. einen Schweizer Sportler. Schreibe 4 bis 5 Sätze (mit Recherche).",
      "musterloesung": "Individuelle Antwort. Gute Antworten nennen: Name, Sportart, einen Erfolg oder Rekord, und warum die Person oder Disziplin interessant ist.",
      "punkte": 2
    },
    {
      "kapitel": "b10",
      "typ": "offen",
      "frage": "Was bedeutet Fairplay für dich? Gib ein Beispiel aus dem Sport.",
      "musterloesung": "Fairplay heisst, sich an die Regeln zu halten, den Gegner zu respektieren und Entscheide zu akzeptieren, auch wenn man verliert. Beispiel: Man hilft einem gefoulten Gegner auf.",
      "punkte": 2
    },
    {
      "kapitel": "b10",
      "typ": "offen",
      "frage": "Erstelle eine Quizfrage mit Antwort zu einem Kapitel dieser App, die du der Klasse stellen könntest.",
      "musterloesung": "Individuelle Antwort. Beispiel: Wie viele Berührungen hat ein Volleyballteam höchstens pro Ballwechsel? Antwort: drei.",
      "punkte": 2
    },
    {
      "kapitel": "b10",
      "typ": "zuordnen",
      "frage": "Was gehört zusammen? Ordne zu.",
      "paare": [
        {
          "links": "1896",
          "rechts": "Erste modernen Spiele in Athen"
        },
        {
          "links": "1924",
          "rechts": "Erste Winterspiele in Chamonix"
        },
        {
          "links": "Pierre de Coubertin",
          "rechts": "Begründer der modernen Spiele"
        },
        {
          "links": "Lausanne",
          "rechts": "Sitz des IOC"
        },
        {
          "links": "Fünf Ringe",
          "rechts": "Fünf Kontinente"
        },
        {
          "links": "J+S",
          "rechts": "Förderprogramm für Kinder und Jugendliche"
        }
      ]
    },
    {
      "kapitel": "b10",
      "typ": "zuordnen",
      "frage": "Ordne die Ereignisse zeitlich, vom frühesten zum spätesten. Ordne jedem Schritt seine Nummer zu.",
      "paare": [
        {
          "links": "Antike Spiele in Olympia",
          "rechts": "1."
        },
        {
          "links": "Erste modernen Spiele 1896 in Athen",
          "rechts": "2."
        },
        {
          "links": "Erste Winterspiele 1924 in Chamonix",
          "rechts": "3."
        }
      ]
    },
    {
      "kapitel": "b10",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Ort der antiken Spiele",
      "optionen": [
        "Lausanne",
        "Athen",
        "Olympia",
        "Zeus"
      ],
      "richtig": 2
    },
    {
      "kapitel": "b10",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Hier fanden 1896 die ersten modernen Spiele statt",
      "optionen": [
        "Athen",
        "Coubertin",
        "Paralympics",
        "Zeus"
      ],
      "richtig": 0
    },
    {
      "kapitel": "b10",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Sitz des IOC",
      "optionen": [
        "Zeus",
        "Lausanne",
        "Olympia",
        "Paralympics"
      ],
      "richtig": 1
    },
    {
      "kapitel": "b10",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Spiele für Athletinnen und Athleten mit Beeinträchtigung",
      "optionen": [
        "Lausanne",
        "Paralympics",
        "Athen",
        "Zeus"
      ],
      "richtig": 1
    },
    {
      "kapitel": "b10",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Begründer der modernen Spiele",
      "optionen": [
        "Coubertin",
        "Zeus",
        "Lausanne",
        "Athen"
      ],
      "richtig": 0
    },
    {
      "kapitel": "b10",
      "typ": "auswahl",
      "frage": "Welcher Begriff passt? Die antiken Spiele fanden zu seinen Ehren statt",
      "optionen": [
        "Athen",
        "Zeus",
        "Olympia",
        "Coubertin"
      ],
      "richtig": 1
    },
    {
      "kapitel": "b10",
      "typ": "mehrfach",
      "frage": "Welche Aussagen sind richtig? Wähle alle richtigen aus.",
      "optionen": [
        "Die antiken Spiele fanden zu Ehren des Zeus statt.",
        "Swiss Olympic ist der Dachverband des Schweizer Sports.",
        "Die olympischen Ringe stehen für die fünf Kontinente.",
        "Die modernen Spiele finden alle 2 Jahre statt."
      ],
      "richtig": [
        0,
        1,
        2
      ]
    },
    {
      "kapitel": "b10",
      "typ": "auswahl",
      "frage": "Wer ist der Dachverband des Schweizer Sports?",
      "optionen": [
        "Swiss Olympic",
        "Die FIFA",
        "Das IOC",
        "Jugend+Sport"
      ],
      "richtig": 0
    }
  ],
  "probetest": {
    "titel": "Probetest Sporttheorie",
    "minuten": 30,
    "hinweis": "Beantworte alle Fragen. Die offenen Fragen bewertest du am Schluss selbst mit der Musterlösung.",
    "fragen": [
      {
        "typ": "auswahl",
        "frage": "Warum wärmen wir uns auf?",
        "optionen": [
          "Damit die Lehrperson Zeit hat, die Anwesenheit zu notieren.",
          "Der Körper wird auf die Belastung vorbereitet, das Verletzungsrisiko sinkt und die Leistung steigt.",
          "Damit wir müde werden.",
          "Damit die Muskeln grösser werden."
        ],
        "richtig": 1,
        "abschnitt": "Teil A · Körper, Gesundheit, Erste Hilfe",
        "punkte": 1
      },
      {
        "typ": "auswahl",
        "frage": "Was misst der Puls?",
        "optionen": [
          "Die Menge Blut im Körper.",
          "Den Sauerstoff in der Lunge.",
          "Wie schnell du rennen kannst.",
          "Die Anzahl Herzschläge pro Minute."
        ],
        "richtig": 3,
        "abschnitt": "Teil A · Körper, Gesundheit, Erste Hilfe",
        "punkte": 1
      },
      {
        "typ": "auswahl",
        "frage": "Wie bewegt ein Muskel einen Knochen?",
        "optionen": [
          "Er wird länger und drückt.",
          "Er bewegt sich nicht, nur die Sehne arbeitet.",
          "Er verkürzt sich und zieht.",
          "Er stösst den Knochen weg."
        ],
        "richtig": 2,
        "abschnitt": "Teil A · Körper, Gesundheit, Erste Hilfe",
        "punkte": 1
      },
      {
        "typ": "auswahl",
        "frage": "Welche Fähigkeit ist beim Balancieren auf der Langbank besonders wichtig?",
        "optionen": [
          "Schnelligkeit",
          "Maximalkraft",
          "Ausdauer",
          "Koordination (Gleichgewicht)"
        ],
        "richtig": 3,
        "abschnitt": "Teil A · Körper, Gesundheit, Erste Hilfe",
        "punkte": 1
      },
      {
        "typ": "auswahl",
        "frage": "Was ist das beste Getränk beim Sport?",
        "optionen": [
          "Wasser oder ungesüsster Tee",
          "Grosse Mengen Süssgetränk",
          "Cola",
          "Energydrink"
        ],
        "richtig": 0,
        "abschnitt": "Teil A · Körper, Gesundheit, Erste Hilfe",
        "punkte": 1
      },
      {
        "typ": "auswahl",
        "frage": "Dein Kollege knickt um, der Knöchel schwillt an. Was machst du zuerst?",
        "optionen": [
          "Den Fuss kräftig massieren.",
          "Weiterspielen, es geht schon vorbei.",
          "Die Belastung stoppen, die Lehrperson holen und den Fuss hochlagern.",
          "Heiss duschen."
        ],
        "richtig": 2,
        "abschnitt": "Teil A · Körper, Gesundheit, Erste Hilfe",
        "punkte": 1
      },
      {
        "typ": "auswahl",
        "frage": "Wie lange hältst du eine Dehnposition?",
        "optionen": [
          "Man wippt kurz hin und her.",
          "1 bis 2 Sekunden",
          "15 bis 30 Sekunden",
          "10 Minuten"
        ],
        "richtig": 2,
        "abschnitt": "Teil A · Körper, Gesundheit, Erste Hilfe",
        "punkte": 1
      },
      {
        "typ": "auswahl",
        "frage": "Wozu dient das Skelett NICHT?",
        "optionen": [
          "Zum Stützen des Körpers",
          "Zum Schutz von Herz und Lunge",
          "Zum Verdauen der Nahrung",
          "Als Ansatzstelle für Muskeln"
        ],
        "richtig": 2,
        "abschnitt": "Teil A · Körper, Gesundheit, Erste Hilfe",
        "punkte": 1
      },
      {
        "typ": "auswahl",
        "frage": "Wann steigst du nach einer Verletzung wieder voll ein?",
        "optionen": [
          "Sobald es nur noch ein bisschen wehtut.",
          "Sobald die Klasse ein Spiel macht.",
          "Wenn der Arzt oder die Ärztin es erlaubt und du schmerzfrei bist, mit schrittweiser Steigerung.",
          "Nach genau einer Woche, bei jeder Verletzung."
        ],
        "richtig": 2,
        "abschnitt": "Teil A · Körper, Gesundheit, Erste Hilfe",
        "punkte": 1
      },
      {
        "typ": "auswahl",
        "frage": "Wann werden die Muskeln stärker?",
        "optionen": [
          "Nur beim Essen",
          "Nur während des Trainings",
          "Wenn man nie Pause macht",
          "In der Erholung nach dem Training"
        ],
        "richtig": 3,
        "abschnitt": "Teil A · Körper, Gesundheit, Erste Hilfe",
        "punkte": 1
      },
      {
        "typ": "zuordnen",
        "frage": "Ordne zu.",
        "paare": [
          {
            "links": "Bizeps",
            "rechts": "Beugt den Ellbogen"
          },
          {
            "links": "Trizeps",
            "rechts": "Streckt den Ellbogen"
          },
          {
            "links": "Sehne",
            "rechts": "Verbindet Muskel und Knochen"
          },
          {
            "links": "Band",
            "rechts": "Verbindet Knochen mit Knochen"
          }
        ],
        "abschnitt": "Teil A · Körper, Gesundheit, Erste Hilfe",
        "punkte": 4
      },
      {
        "typ": "zuordnen",
        "frage": "Ordne die PEACE-Buchstaben zu.",
        "paare": [
          {
            "links": "P = Protect",
            "rechts": "Verletzte Stelle in den ersten Tagen schonen"
          },
          {
            "links": "E = Elevate",
            "rechts": "Hochlagern"
          },
          {
            "links": "C = Compress",
            "rechts": "Leichter Druck mit einem Verband"
          },
          {
            "links": "E = Educate",
            "rechts": "Informieren und aktiv an der Heilung mitwirken"
          }
        ],
        "abschnitt": "Teil A · Körper, Gesundheit, Erste Hilfe",
        "punkte": 4
      },
      {
        "typ": "auswahl",
        "frage": "Wie viele Spieler hat ein Volleyballteam auf dem Feld?",
        "optionen": [
          "6",
          "7",
          "5",
          "11"
        ],
        "richtig": 0,
        "abschnitt": "Teil B · Sportarten und Training",
        "punkte": 1
      },
      {
        "typ": "auswahl",
        "frage": "Wie lange dauert ein Fussballspiel im Erwachsenenfussball?",
        "optionen": [
          "3 × 20 Minuten",
          "2 × 45 Minuten",
          "1 × 60 Minuten",
          "4 × 10 Minuten"
        ],
        "richtig": 1,
        "abschnitt": "Teil B · Sportarten und Training",
        "punkte": 1
      },
      {
        "typ": "auswahl",
        "frage": "Was ist ein Doppeldribbling?",
        "optionen": [
          "Zwei Spieler prellen gleichzeitig.",
          "Zwei Punkte mit einem Wurf.",
          "Den Ball nach dem Dribbling halten und dann nochmals dribbeln.",
          "Ein Wurf mit zwei Händen."
        ],
        "richtig": 2,
        "abschnitt": "Teil B · Sportarten und Training",
        "punkte": 1
      },
      {
        "typ": "auswahl",
        "frage": "Wo wird im Weitsprung gemessen?",
        "optionen": [
          "Bis zum Ende der Sandgrube",
          "Vom Anlaufbeginn bis zur Landung",
          "Bis zu den Fussspitzen",
          "Vom Absprungbalken bis zum nächsten Abdruck im Sand"
        ],
        "richtig": 3,
        "abschnitt": "Teil B · Sportarten und Training",
        "punkte": 1
      },
      {
        "typ": "auswahl",
        "frage": "Was beschreibt die Superkompensation?",
        "optionen": [
          "Die Leistung bleibt immer gleich.",
          "Man braucht keine Erholung.",
          "Man wird nach Belastung dauerhaft müder.",
          "Nach Belastung und Erholung ist die Leistung höher als vorher."
        ],
        "richtig": 3,
        "abschnitt": "Teil B · Sportarten und Training",
        "punkte": 1
      },
      {
        "typ": "auswahl",
        "frage": "Was passiert bei regelmässigem Ausdauertraining mit dem Ruhepuls?",
        "optionen": [
          "Er verschwindet.",
          "Er sinkt.",
          "Er bleibt immer gleich.",
          "Er steigt."
        ],
        "richtig": 1,
        "abschnitt": "Teil B · Sportarten und Training",
        "punkte": 1
      },
      {
        "typ": "auswahl",
        "frage": "Welche Last eignet sich für den Einstieg ins Krafttraining?",
        "optionen": [
          "Das schwerste Gewicht, das man gerade noch hebt",
          "Nur Maschinen mit Maximalgewicht",
          "Das eigene Körpergewicht",
          "Krafttraining ist für Jugendliche verboten"
        ],
        "richtig": 2,
        "abschnitt": "Teil B · Sportarten und Training",
        "punkte": 1
      },
      {
        "typ": "auswahl",
        "frage": "Welche Regel gilt für den Stock?",
        "optionen": [
          "Der Ball darf bis Kopfhöhe gespielt werden.",
          "Der Ball darf nur bis Kniehöhe gespielt werden, ausgeholt wird nicht über Hüfthöhe.",
          "Der Stock darf geworfen werden.",
          "Der Stock darf zum Halten des Gegners benutzt werden."
        ],
        "richtig": 1,
        "abschnitt": "Teil B · Sportarten und Training",
        "punkte": 1
      },
      {
        "typ": "auswahl",
        "frage": "Wie unterbrichst du langes Sitzen am besten?",
        "optionen": [
          "Noch tiefer sinken",
          "Einmal am Tag 5 Minuten",
          "Gar nicht",
          "Alle 30 bis 60 Minuten aufstehen und bewegen"
        ],
        "richtig": 3,
        "abschnitt": "Teil B · Sportarten und Training",
        "punkte": 1
      },
      {
        "typ": "auswahl",
        "frage": "Wo hat das IOC seinen Sitz?",
        "optionen": [
          "Zürich",
          "Bern",
          "Lausanne",
          "Genf"
        ],
        "richtig": 2,
        "abschnitt": "Teil B · Sportarten und Training",
        "punkte": 1
      },
      {
        "typ": "zuordnen",
        "frage": "Ordne das Prinzip der Beschreibung zu.",
        "paare": [
          {
            "links": "Regelmässigkeit",
            "rechts": "Mehrmals pro Woche trainieren"
          },
          {
            "links": "Progression",
            "rechts": "Belastung schrittweise steigern"
          },
          {
            "links": "Individualität",
            "rechts": "Training passt zur Person"
          },
          {
            "links": "Abwechslung",
            "rechts": "Verschiedene Übungen und Reize"
          }
        ],
        "abschnitt": "Teil B · Sportarten und Training",
        "punkte": 4
      },
      {
        "typ": "zuordnen",
        "frage": "Ordne zu.",
        "paare": [
          {
            "links": "Dauermethode",
            "rechts": "Lange gleichmässig laufen"
          },
          {
            "links": "Intervallmethode",
            "rechts": "Belastung und Pause im Wechsel"
          },
          {
            "links": "Fahrtspiel",
            "rechts": "Tempo wechselt nach Gefühl"
          },
          {
            "links": "Talk-Test",
            "rechts": "Einfache Intensitätskontrolle über das Sprechen"
          }
        ],
        "abschnitt": "Teil B · Sportarten und Training",
        "punkte": 4
      },
      {
        "typ": "offen",
        "frage": "Schreibe ein Mini-Aufwärmprogramm nach RAMP für deine Lieblingssportart: je eine Übung für R, A, M und P, mit einem Satz zum Zweck.",
        "musterloesung": "Beispiel Volleyball: R: 3 Minuten Traben und Seilspringen (Puls erhöhen). A: Kniebeugen und Unterarmstütz (Beine und Rumpf aktivieren). M: Schulter- und Hüftkreisen (Gelenke beweglich machen). P: 2 Steigerungsläufe und ein paar Aufschläge (auf schnelle Bewegungen vorbereiten).",
        "punkte": 4,
        "abschnitt": "Teil C · Anwenden"
      },
      {
        "typ": "offen",
        "frage": "Formuliere ein SMART-Ziel für dich in einem Satz.",
        "musterloesung": "In 8 Wochen steigere ich meinen Cooper-Test um 200 Meter, indem ich 2-mal pro Woche 20 Minuten laufe.",
        "punkte": 4,
        "abschnitt": "Teil C · Anwenden"
      }
    ]
  }
};
