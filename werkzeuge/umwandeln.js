// Wandelt die alte Sporttheorie (src/data*.js) in das Format der Lernapp (inhalt/thema.js) um.
const fs = require('fs'), vm = require('vm'), path = require('path');
// Aufruf: alte Dateien (src/lib.js, data*.js aus dem Git-Verlauf) nach werkzeuge/alt/ legen und
//   die Globi-thema.js als werkzeuge/globi-thema.js (nur für den Passwort-Prüfwert), dann:
//   node werkzeuge/umwandeln.js inhalt/thema.js
const ALT = path.join(__dirname, 'alt');
const src = ['lib.js', 'data.js', 'data2.js', 'data3.js'].map(f => fs.readFileSync(path.join(ALT, f), 'utf8')).join('\n') + ';globalThis.X={U,shuffle}';
vm.runInThisContext(src);
const { U, shuffle } = X;

const ICON = { a1: '🔥', a2: '❤️', a3: '💪', a4: '🎯', a5: '🍎', a6: '🩹', a7: '🧘', a8: '🦴', a9: '🤕', a10: '😴',
  b1: '🏐', b2: '⚽', b3: '🏀', b4: '🏃', b5: '📈', b6: '🚴', b7: '🏋️', b8: '🏑', b9: '🌿', b10: '🏅' };

// Kartentitel (eine Karte pro Merkpunkt der alten Einheit)
const TITEL = {
  a1: ['Wann und wie lange?', 'Was bewirkt Aufwärmen?', 'Das RAMP-Modell', 'Aufwärmen ist aktiv', 'Dehnen vor dem Sport?'],
  a2: ['Das Herz', 'Aufgaben des Blutes', 'Zwei Kreisläufe', 'Der Puls', 'Puls messen', 'Maximalpuls schätzen'],
  a3: ['Muskeln ziehen nur', 'Gegenspieler', 'Bizeps und Trizeps', 'Sehnen und Bänder', 'Dynamisch und statisch'],
  a4: ['Kraft', 'Ausdauer', 'Schnelligkeit', 'Beweglichkeit', 'Koordination'],
  a5: ['Die Lebensmittelpyramide', 'Früchte und Gemüse', 'Die weiteren Stufen', 'Kohlenhydrate', 'Eiweiss und Fett', 'Trinken beim Sport', 'Nach der Belastung'],
  a6: ['Häufige Sportverletzungen', 'PECH ist veraltet', 'PEACE: die ersten Tage', 'LOVE: danach', 'Notrufnummern', 'Wann zum Arzt?'],
  a7: ['Cool-down', 'Statisch dehnen', 'Wie stark dehnen?', 'Dynamisch oder statisch?', 'Beweglichkeit trainieren', 'Was Dehnen nicht kann'],
  a8: ['Das Skelett', 'Die Wirbelsäule', 'Die Doppel-S-Form', 'Gelenkarten', 'Knorpel und Gelenkschmiere'],
  a9: ['Verletzt im Sportunterricht', 'Wiedereinstieg', 'Schrittweise steigern', 'Schmerz als Signal', 'Gesunde Körperteile trainieren'],
  a10: ['Wie viel Schlaf?', 'Was im Schlaf passiert', 'Reiz und Anpassung', 'Zu wenig Erholung', 'Gute Gewohnheiten'],
  b1: ['Die Spielidee', 'Feld und Netz', 'Drei Berührungen', 'Zählweise', 'Aufschlag und Rotation', 'Technik', 'Positionen'],
  b2: ['Mannschaft und Spielzeit', 'Der Torhüter', 'Abseits', 'Elfmeter', 'Karten', 'Standardsituationen', 'Positionen und Formation'],
  b3: ['Mannschaft, Korb, Spielzeit', 'Punkte', 'Dribbeln', 'Schrittfehler', 'Angriffszeit', 'Fouls', 'Verteidigung'],
  b4: ['Die Grundformen', 'Sprint', 'Weitsprung', 'Hochsprung', 'Kugelstossen', 'Cooper-Test', 'Staffel'],
  b5: ['Superkompensation', 'Trainingsprinzipien', 'Belastungsnormative', 'SMART-Ziele', 'So planst du ein Training'],
  b6: ['Aerob und anaerob', 'Der Talk-Test', 'Grundlagenausdauer', 'Trainingsmethoden', 'Was Ausdauertraining bewirkt', 'Ausdauer messen'],
  b7: ['Kraftarten', 'Mit dem eigenen Körpergewicht', 'Technik vor Gewicht', 'Ist Krafttraining schädlich?', 'Wie oft?', 'Der Rumpf', 'Muskelkater'],
  b8: ['Spielfeld und Mannschaft', 'Ball und Stock', 'Keine Hände', 'Körpereinsatz', 'Technik', 'Taktik'],
  b9: ['Bewegungsempfehlung', 'Muskeln und Knochen kräftigen', 'Langes Sitzen', 'Bildschirmzeit', 'Was Bewegung bewirkt', 'Alltagsbewegung', 'Alles hängt zusammen'],
  b10: ['Die antiken Spiele', 'Die modernen Spiele', 'Sommer und Winter', 'Die fünf Ringe', 'Das IOC', 'Olympische Werte', 'Paralympics', 'Sport in der Schweiz']
};

const kurz = s => s.replace(/\s+/g, ' ').trim();
const kapitel = [], uebungen = [];
const KAPITELTEXT = {};

for (const u of U) {
  const titel = TITEL[u.id];
  if (!titel || titel.length !== u.k.length) throw new Error('Titel passen nicht: ' + u.id + ' ' + u.k.length);
  const karten = [{ titel: 'Worum geht es?', text: u.intro }]
    .concat(u.k.map((t, i) => ({ titel: titel[i], text: t })));
  const k = { id: u.id, titel: u.title, icon: ICON[u.id], karten };
  if (u.v && u.v.length) k.links = u.v.map(l => ({ titel: l.t, url: l.u, quelle: l.s, art: { V: 'Video', L: 'Lesen', I: 'Interaktiv', P: 'PDF' }[l.k] || 'Link' }));
  kapitel.push(k);
  KAPITELTEXT[u.id] = u.intro + ' ' + u.k.join(' ') + ' ' + JSON.stringify(u.tasks.filter(t => t.t !== 'cw'));
}

// Wörter aus dem Kreuzworträtsel lesbar machen: AE -> ä usw., wenn es das Wort so im Kapitel gibt
function lesbar(wort, uid) {
  const w = wort.toLowerCase();
  const txt = KAPITELTEXT[uid];
  const varianten = [w];
  for (const [a, b] of [['ae', 'ä'], ['oe', 'ö'], ['ue', 'ü']]) {
    for (const v of varianten.slice()) { let i = v.indexOf(a); while (i !== -1) { varianten.push(v.slice(0, i) + b + v.slice(i + 2)); i = v.indexOf(a, i + 1); } }
  }
  // Schreibweise aus dem Kapiteltext übernehmen (z. B. RAMP, SMART, Gemüse)
  for (const v of varianten.slice().reverse()) {
    const m = txt.match(new RegExp('(?:^|[^A-Za-zÄÖÜäöüß])(' + v + ')(?=[^A-Za-zÄÖÜäöüß]|$)', 'i'));
    if (m) return m[1].charAt(0).toUpperCase() + m[1].slice(1);
  }
  return w.charAt(0).toUpperCase() + w.slice(1);
}

function auswahl(kap, frage, richtig, falsch, seed, extra) {
  const opts = shuffle([richtig, ...falsch], seed);
  return Object.assign({ kapitel: kap, typ: 'auswahl', frage, optionen: opts, richtig: opts.indexOf(richtig) }, extra || {});
}

let nr = 0;
const ersteMC = {}, ersteMA = {}, ersteOP = {};
for (const u of U) {
  u.tasks.forEach((t, i) => {
    const seed = u.id + '-' + i;
    if (t.t === 'mc') {
      const r = t.opts.find(o => o.ok).x, f = t.opts.filter(o => !o.ok).map(o => o.x);
      const q = auswahl(u.id, t.q, r, f, seed);
      uebungen.push(q); if (!ersteMC[u.id]) ersteMC[u.id] = q;
    } else if (t.t === 'tf') {
      const opts = t.rows.map(r => r[0]), richtig = t.rows.map((r, j) => r[1] ? j : -1).filter(j => j >= 0);
      if (richtig.length) {
        const ord = shuffle(opts.map((_, j) => j), seed);
        uebungen.push({ kapitel: u.id, typ: 'mehrfach', frage: 'Welche Aussagen sind richtig? Wähle alle richtigen aus.', optionen: ord.map(j => opts[j]), richtig: ord.map((j, n) => richtig.includes(j) ? n : -1).filter(n => n >= 0) });
      } else {
        t.rows.forEach((r, j) => uebungen.push(auswahl(u.id, 'Richtig oder falsch? ' + r[0], 'Falsch', ['Richtig'], 'x')));
      }
    } else if (t.t === 'ma' || t.t === 'mem') {
      const paare = t.p.map(([a, b]) => ({ links: a, rechts: b }));
      const rechte = [...new Set(paare.map(p => p.rechts))];
      if (rechte.length !== paare.length) {
        // gleiche rechte Seite mehrfach: je eine Auswahlfrage pro Paar
        paare.forEach((p, j) => uebungen.push(auswahl(u.id, kurz(t.q) + ' ' + p.links, p.rechts, rechte.filter(r => r !== p.rechts), seed + 'd' + j)));
        return;
      }
      const q = { kapitel: u.id, typ: 'zuordnen', frage: t.t === 'mem' ? 'Was gehört zusammen? Ordne zu.' : t.q, paare };
      uebungen.push(q); if (t.t === 'ma' && !ersteMA[u.id]) ersteMA[u.id] = q;
    } else if (t.t === 'so') {
      uebungen.push({ kapitel: u.id, typ: 'zuordnen', frage: kurz(t.q.replace('mit den Pfeilen ', '')) + ' Ordne jedem Schritt seine Nummer zu.',
        paare: t.items.map((x, j) => ({ links: x, rechts: (j + 1) + '.' })) });
    } else if (t.t === 'fi') {
      if (t.lab) return; // Buchstabensalat lässt sich nicht sinnvoll übertragen
      const antworten = t.ans.map(a => a[0]);
      const teile = t.text.split('___');
      // Jede Lücke als eigene Auswahlfrage; Ablenker = Antworten der anderen Lücken
      const andere = [...new Set(antworten)];
      const zahl = antworten.length === 1 && /^\d+(\.\d+)?$/.test(antworten[0]);
      if (zahl) {
        const a = antworten[0], n = Number(a), dez = a.includes('.') ? a.split('.')[1].length : 0;
        const fmt = x => dez ? x.toFixed(dez) : String(Math.round(x));
        const kand = (dez ? [n + 0.2, n - 0.2, n + 0.5, n - 0.5] : n >= 50 ? [n + 10, n - 10, n + 20, n - 20, n + 5] : [n + 1, n - 1, n + 2, n * 2, n + 3])
          .filter(x => x > 0).map(fmt).filter((x, j, arr) => x !== a && arr.indexOf(x) === j);
        const satz = kurz(t.q.replace(/___/g, '…') + ' ' + t.text).replace(/\s+([.,;:!?])/g, '$1');
        uebungen.push(auswahl(u.id, satz, a, shuffle(kand, seed).slice(0, 3), seed + 'z'));
        return;
      }
      if (andere.length < 3) {
        // zu wenig Ablenker: als offene Frage mit Lösung
        let voll = teile[0]; antworten.forEach((a, j) => { voll += a + teile[j + 1]; });
        uebungen.push({ kapitel: u.id, typ: 'offen', frage: kurz(t.q.replace(/___/g, '…')) + ' ' + kurz(t.text.replace(/___/g, '…')), musterloesung: voll, punkte: 1 });
        return;
      }
      antworten.forEach((a, j) => {
        let s = '';
        teile.forEach((tt, n) => { s += tt; if (n < antworten.length) s += n === j ? ' ___ ' : antworten[n]; });
        // nur den Satz mit der Lücke zeigen
        const saetze = s.split(/(?<=[.!?])\s+(?=[A-ZÄÖÜ0-9])/);
        const satz = kurz(saetze.find(x => x.includes('___')) || s).replace(/\s+([.,;:!?])/g, '$1');
        const falsch = shuffle(andere.filter(x => x !== a), seed + j).slice(0, 3);
        uebungen.push(auswahl(u.id, 'Welches Wort fehlt? ' + satz, a, falsch, seed + 'g' + j));
      });
    } else if (t.t === 'op') {
      const q = { kapitel: u.id, typ: 'offen', frage: t.q, musterloesung: t.m, punkte: 2 };
      uebungen.push(q); if (!ersteOP[u.id]) ersteOP[u.id] = q;
    } else if (t.t === 'cw') {
      const woerter = t.w.map(([w]) => lesbar(w, u.id));
      t.w.forEach(([w, hinweis], j) => {
        const falsch = shuffle(woerter.filter((_, n) => n !== j), seed + 'c' + j).slice(0, 3);
        uebungen.push(auswahl(u.id, 'Welcher Begriff passt? ' + hinweis, woerter[j], falsch, seed + 'cw' + j));
      });
    }
    nr++;
  });
}

// ---------- Probetest ----------
const fragen = [];
const teilA = U.filter(u => u.min === 45), teilB = U.filter(u => u.min === 90);
const ohneKap = q => { const c = JSON.parse(JSON.stringify(q)); delete c.kapitel; return c; };
for (const [abschnitt, liste] of [['Teil A · Körper, Gesundheit, Erste Hilfe', teilA], ['Teil B · Sportarten und Training', teilB]]) {
  for (const u of liste) if (ersteMC[u.id]) fragen.push(Object.assign(ohneKap(ersteMC[u.id]), { abschnitt, punkte: 1 }));
  for (const id of (abschnitt.startsWith('Teil A') ? ['a3', 'a6'] : ['b5', 'b6'])) {
    if (ersteMA[id]) fragen.push(Object.assign(ohneKap(ersteMA[id]), { abschnitt, punkte: ersteMA[id].paare.length }));
  }
}
fragen.push(Object.assign(ohneKap(ersteOP.a1), { abschnitt: 'Teil C · Anwenden', punkte: 4 }));
fragen.push(Object.assign(ohneKap(ersteOP.b5 || ersteOP.b6), { abschnitt: 'Teil C · Anwenden', punkte: 4 }));

const sortieren = [
  { titel: 'Welche motorische Fähigkeit?', kategorien: [
    { name: 'Kraft', begriffe: ['Liegestütz', 'Kugelstossen', 'Kniebeuge', 'Einen Widerstand überwinden'] },
    { name: 'Ausdauer', begriffe: ['20 Minuten laufen', 'Cooper-Test', 'Lange durchhalten'] },
    { name: 'Schnelligkeit', begriffe: ['Sprint', 'Schnell auf den Startschuss reagieren', '60-m-Lauf'] },
    { name: 'Koordination', begriffe: ['Jonglieren', 'Balancieren', 'Gleichgewicht halten'] }] },
  { titel: 'Welche RAMP-Phase?', kategorien: [
    { name: 'Raise', begriffe: ['Locker traben', 'Seilspringen', 'Fangspiel'] },
    { name: 'Activate', begriffe: ['Kniebeugen', 'Ausfallschritte', 'Rumpfübung'] },
    { name: 'Mobilise', begriffe: ['Hüftkreisen', 'Armkreisen'] },
    { name: 'Potentiate', begriffe: ['Steigerungsläufe', 'Kurze Sprünge', 'Aufschläge'] }] },
  { titel: 'Woher kommt die Energie?', kategorien: [
    { name: 'Kohlenhydrate', begriffe: ['Brot', 'Pasta', 'Reis', 'Kartoffeln'] },
    { name: 'Eiweiss', begriffe: ['Tofu', 'Eier', 'Fisch', 'Hülsenfrüchte'] },
    { name: 'Fett', begriffe: ['Nüsse', 'Öl', 'Butter'] }] },
  { titel: 'PEACE oder LOVE?', kategorien: [
    { name: 'PEACE (erste 1 bis 3 Tage)', begriffe: ['Schonen, nicht belasten', 'Hochlagern', 'Leichter Druck mit Verband', 'Informieren und selbst mitwirken'] },
    { name: 'LOVE (danach)', begriffe: ['Wieder belasten, soweit schmerzfrei', 'Zuversichtlich bleiben', 'Ausdauerbewegung ohne Schmerzen', 'Gezielte Übungen für Kraft und Gleichgewicht'] }] },
  { titel: 'Aerob oder anaerob?', kategorien: [
    { name: 'Aerob', begriffe: ['30 Minuten lockerer Dauerlauf', 'Beim Laufen noch sprechen können', 'Lange, ruhige Belastung', 'Velotour im Plaudertempo'] },
    { name: 'Anaerob', begriffe: ['100-m-Sprint', 'Kurz und sehr intensiv', 'Schlusssprint mit voller Kraft', 'Nicht mehr sprechen können'] }] },
  { titel: 'Welche Sportart?', kategorien: [
    { name: 'Volleyball', begriffe: ['Pritschen', 'Baggern', 'Libero', 'Rotation nach Aufschlagwechsel'] },
    { name: 'Fussball', begriffe: ['Abseits', 'Elfmeter', 'Eckstoss', 'Einwurf'] },
    { name: 'Basketball', begriffe: ['Dreipunktelinie', '24 Sekunden Angriffszeit', 'Schrittfehler', 'Korb auf 3.05 m'] },
    { name: 'Unihockey', begriffe: ['Ball nur bis Kniehöhe', 'Schlagschuss', 'Stock nicht über Hüfthöhe'] }] },
  { titel: 'Kugelgelenk oder Scharniergelenk?', kategorien: [
    { name: 'Kugelgelenk', begriffe: ['Schulter', 'Hüfte', 'Bewegung in alle Richtungen'] },
    { name: 'Scharniergelenk', begriffe: ['Ellbogen', 'Knie', 'Nur beugen und strecken'] }] }
];

const globi = fs.readFileSync(path.join(__dirname, 'globi-thema.js'), 'utf8');
const lp = JSON.parse(globi.slice(globi.indexOf('{', globi.indexOf('window.LERNINHALT')), globi.lastIndexOf('}') + 1)).lehrperson;

const M = {
  titel: 'Sporttheorie',
  fach: 'Sport',
  stufe: '7. Klasse',
  maskottchen: {
    name: 'Coach',
    bild: 'bilder/maskottchen.png',
    begruessung: 'Hoi! Ich bin dein Coach für die Sporttheorie. Lies die Lernkarten, übe die Fragen und mach den Probetest. Zwischendurch gibt es eine Spielrunde.',
    lob: ['Treffer!', 'Genau so!', 'Stark, das sitzt!', 'Volltreffer, weiter so!', 'Sauber gelöst!'],
    trost: ['Knapp daneben. Lies die Erklärung nochmals.', 'Kein Problem, aus Fehlern lernt man.', 'Nicht aufgeben, das nächste Mal klappt es.']
  },
  lehrperson: lp,
  begleiter: { name: '', bild: '', zeigen: false },
  spiel: { fragenProRunde: 3, sekunden: 30, spiele: ['flug', 'faenger', 'jagd', 'sortieren', 'stadt'] },
  sortieren,
  kapitel,
  uebungen,
  probetest: {
    titel: 'Probetest Sporttheorie',
    minuten: 30,
    hinweis: 'Beantworte alle Fragen. Die offenen Fragen bewertest du am Schluss selbst mit der Musterlösung.',
    fragen
  }
};

const kopf = `/*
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
window.LERNINHALT = `;
fs.writeFileSync(process.argv[2], kopf + JSON.stringify(M, null, 2) + ';\n');
const typ = {}; uebungen.forEach(q => typ[q.typ] = (typ[q.typ] || 0) + 1);
console.log('Kapitel', kapitel.length, 'Karten', kapitel.reduce((n, k) => n + k.karten.length, 0), 'Übungen', uebungen.length, typ, 'Probetest', fragen.length, 'Punkte', fragen.reduce((n, f) => n + (f.punkte || 1), 0));
