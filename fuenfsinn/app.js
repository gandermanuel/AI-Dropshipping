// Sinnes-Check: 5 Fragen → einer von 4 Tiroler Grundtönen → Profil für alle fünf Sinne.

const GRUNDTOENE = {
  zirbe: {
    name: 'Zirbe',
    stimmung: 'ruhig, geerdet, natürlich',
    duft: 'Zirbenholz mit einem Hauch Moos',
    klang: 'leise Akustik, Naturgeräusche, viel Pause',
    haptik: 'unbehandeltes Holz, raues Naturpapier',
    licht: 'warmweiß (2.700 K), Grün- und Holztöne',
    geschmack: 'Tee aus Tiroler Bergkräutern',
  },
  berg: {
    name: 'Bergfrisch',
    stimmung: 'klar, wach, lebendig',
    duft: 'Bergminze, Zitrone, Luft nach dem Regen',
    klang: 'helle Töne, leichter Rhythmus, fließendes Wasser',
    haptik: 'glattes, kühles Papier, Glas',
    licht: 'neutralweiß (4.000 K), Weiß und Eisblau',
    geschmack: 'Wasser mit Minze und Zitrone',
  },
  stube: {
    name: 'Stube',
    stimmung: 'warm, gesellig, herzlich',
    duft: 'Heu, Honig und Bienenwachs',
    klang: 'Gitarre, Hackbrett, gedämpftes Stimmengewirr',
    haptik: 'Leinen, Wolle, Filz',
    licht: 'sehr warm (2.200–2.700 K), kleine Lampen statt Deckenlicht',
    geschmack: 'Gebäck vom Bäcker ums Eck',
  },
  fels: {
    name: 'Fels',
    stimmung: 'edel, reduziert, klar',
    duft: 'Vetiver, kühler Stein, ein Hauch Leder',
    klang: 'Klavier, wenige Töne, viel Stille',
    haptik: 'schweres Papier mit Prägung, Stein, Metall',
    licht: 'gezielte Spots (3.000 K), Anthrazit und Messing',
    geschmack: 'Espresso und dunkle Schokolade',
  },
};

const FRAGEN = [
  {
    frage: 'Wenn Kunden dich verlassen, sollen sie sich … fühlen.',
    antworten: [
      { text: 'ruhig und geerdet', ton: 'zirbe' },
      { text: 'wach und erfrischt', ton: 'berg' },
      { text: 'willkommen wie bei Freunden', ton: 'stube' },
      { text: 'besonders, wie nach etwas Hochwertigem', ton: 'fels' },
    ],
  },
  {
    frage: 'Welcher Ort in Tirol passt zu deinem Angebot?',
    antworten: [
      { text: 'Zirbenwald am frühen Morgen', ton: 'zirbe' },
      { text: 'Bergsee nach dem Aufstieg', ton: 'berg' },
      { text: 'Bauernstube am Abend', ton: 'stube' },
      { text: 'Felsgrat im letzten Licht', ton: 'fels' },
    ],
  },
  {
    frage: 'Wie soll es bei dir klingen?',
    antworten: [
      { text: 'leise, mit viel Raum', ton: 'zirbe' },
      { text: 'hell und beschwingt', ton: 'berg' },
      { text: 'lebendig, mit Stimmen und Lachen', ton: 'stube' },
      { text: 'wenige Töne, viel Stille', ton: 'fels' },
    ],
  },
  {
    frage: 'Was sollen Kunden in der Hand halten?',
    antworten: [
      { text: 'Holz und raues Papier', ton: 'zirbe' },
      { text: 'glattes Papier und Glas', ton: 'berg' },
      { text: 'Leinen, Wolle, Filz', ton: 'stube' },
      { text: 'schweres Papier, Stein, Metall', ton: 'fels' },
    ],
  },
  {
    frage: 'Was bietest du einem Gast an?',
    antworten: [
      { text: 'einen Kräutertee', ton: 'zirbe' },
      { text: 'Wasser mit Minze', ton: 'berg' },
      { text: 'etwas Gebackenes', ton: 'stube' },
      { text: 'einen Espresso', ton: 'fels' },
    ],
  },
];

function profil(antworten) {
  const gueltig = antworten.filter(a => Object.hasOwn(GRUNDTOENE, a));
  if (!gueltig.length) return null;
  const zaehler = {};
  for (const a of gueltig) zaehler[a] = (zaehler[a] || 0) + 1;
  const max = Math.max(...Object.values(zaehler));
  // Bei Gleichstand gewinnt der früheste Treffer – Frage 1 ist die Grundstimmung.
  const key = gueltig.find(a => zaehler[a] === max);
  return { key, ...GRUNDTOENE[key] };
}

function mailtoLink(p, email) {
  const text = [
    'Hallo,',
    '',
    `ich habe den Sinnes-Check gemacht. Mein Grundton ist „${p.name}“ (${p.stimmung}).`,
    '',
    `Duft: ${p.duft}`,
    `Klang: ${p.klang}`,
    `Haptik: ${p.haptik}`,
    `Licht & Farbe: ${p.licht}`,
    `Geschmack: ${p.geschmack}`,
    '',
    'Ich hätte gern einen Termin für eine Sinnes-Begehung bei mir im Betrieb.',
    '',
    'Name:',
    'Betrieb:',
    'Telefon:',
  ].join('\n');
  return `mailto:${email}?subject=${encodeURIComponent(`Mein Sinnesprofil: ${p.name}`)}&body=${encodeURIComponent(text)}`;
}

// Die vier Tricks im Check. Alle sind wahr, die Auflösung zeigt sie direkt nach dem Ergebnis.
const VORAUSWAHL = { frage: 3, ton: 'stube' };

// Endowed Progress: Der Start zählt schon als erledigter Schritt.
function fortschritt(beantwortet) {
  return Math.round((beantwortet + 1) / (FRAGEN.length + 1) * 100);
}

function aufloesung(antworten) {
  const warm = antworten.filter(a => a === 'zirbe' || a === 'stube').length;
  const vorausText = FRAGEN[VORAUSWAHL.frage].antworten.find(a => a.ton === VORAUSWAHL.ton).text;
  return [
    {
      titel: 'Das Video ganz oben',
      was: 'Rauch, Holz, Gras, Nebel, Honig: Bevor du die erste Frage gelesen hattest, war dein Kopf schon auf Wärme und Natur eingestellt. Das nennt man Priming.',
      beiDir: warm >= 3
        ? `${warm} von ${antworten.length} Antworten waren warm (Zirbe oder Stube). Ob es am Video lag, weiß niemand sicher. Genau das macht Priming so wirksam.`
        : `Nur ${warm} von ${antworten.length} Antworten waren warm. Du warst schwer zu beeinflussen.`,
    },
    {
      titel: 'Der Fortschrittsbalken',
      was: `Er stand schon bei ${fortschritt(0)} %, bevor du überhaupt geantwortet hattest. Wer glaubt, schon angefangen zu haben, hört seltener auf.`,
      beiDir: `Du hast alle ${FRAGEN.length} Fragen beantwortet.`,
    },
    {
      titel: 'Die vorausgewählte Antwort',
      was: `Bei Frage ${VORAUSWAHL.frage + 1} war „${vorausText}“ schon angeklickt. Eine Voreinstellung lassen viele einfach stehen.`,
      beiDir: antworten[VORAUSWAHL.frage] === VORAUSWAHL.ton ? 'Du hast sie behalten.' : 'Du hast sie geändert. Gut aufgepasst.',
    },
    {
      titel: 'Der Preis von 2.900 €',
      was: 'Du hast zuerst das große Paket um 2.900 € gesehen. Danach wirken 190 € für die Begehung klein. Das nennt man Preisanker.',
      beiDir: 'Wirkten die 190 € auf dich günstig? Dann hat der Anker gezogen.',
    },
  ];
}

// Ein kurzer Akkord je Grundton (Frequenzen in Hz), nur auf Klick.
const AKKORDE = {
  zirbe: [146.83, 220, 293.66],
  berg: [440, 554.37, 659.25],
  stube: [174.61, 220, 261.63, 329.63],
  fels: [261.63, 392],
};

function spieleKlang(ton) {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  const ctx = new Ctx();
  AKKORDE[ton].forEach((frequenz, i) => {
    const osc = ctx.createOscillator();
    const lautstaerke = ctx.createGain();
    const start = ctx.currentTime + i * 0.12;
    osc.type = ton === 'berg' ? 'triangle' : 'sine';
    osc.frequency.value = frequenz;
    lautstaerke.gain.setValueAtTime(0.0001, start);
    lautstaerke.gain.exponentialRampToValueAtTime(0.08, start + 0.04);
    lautstaerke.gain.exponentialRampToValueAtTime(0.0001, start + 2.4);
    osc.connect(lautstaerke).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 2.5);
  });
  setTimeout(() => ctx.close(), 3500);
}

if (typeof document !== 'undefined') {
  const form = document.getElementById('check');
  const ergebnis = document.getElementById('ergebnis');
  // Adresse aus dem href lesen: Den nutzt auch der Kontakt-Link, so gibt es nur eine Stelle zum Ändern.
  const email = (document.getElementById('mail')?.getAttribute('href') || '').replace(/^mailto:/, '');
  const klangMoeglich = Boolean(window.AudioContext || window.webkitAudioContext);

  form.querySelector('.fragen').innerHTML = FRAGEN.map((f, i) => `
    <fieldset>
      <legend><span class="nr">Frage ${i + 1} von ${FRAGEN.length}</span>${f.frage}</legend>
      <div class="antworten">
        ${f.antworten.map(a => `<label><input type="radio" name="f${i}" value="${a.ton}" required> ${a.text}</label>`).join('')}
      </div>
    </fieldset>`).join('');

  // Pflichtfelder prüft der Browser selbst, bevor submit feuert.
  form.addEventListener('submit', e => {
    e.preventDefault();
    const p = profil(FRAGEN.map((_, i) => form.elements[`f${i}`].value));
    const sinne = [['Duft', p.duft], ['Klang', p.klang], ['Haptik', p.haptik], ['Licht & Farbe', p.licht], ['Geschmack', p.geschmack]];
    ergebnis.innerHTML = `
      <div class="etikett neu">
        <p class="etikett-kopf">Dein Grundton</p>
        <h3 class="etikett-name" tabindex="-1">${p.name}</h3>
        <p class="stimmung">${p.stimmung}</p>
        <dl>${sinne.map(([dt, dd]) => `<div><dt>${dt}</dt><dd>${dd}</dd></div>`).join('')}</dl>
        <div class="aktionen">
          <a class="knopf" href="${mailtoLink(p, email)}">Profil per E-Mail schicken</a>
          ${klangMoeglich ? '<button class="knopf zweit" type="button" data-klang>Klang hören</button>' : ''}
        </div>
        <p class="hinweis">Das ist ein erster Eindruck. Bei einer Sinnes-Begehung vor Ort finden wir heraus, was wirklich zu deinem Betrieb passt.</p>
      </div>`;
    ergebnis.querySelector('.etikett-name').focus();
    ergebnis.querySelector('[data-klang]')?.addEventListener('click', () => spieleKlang(p.key));
  });

  document.querySelectorAll('[data-kopieren]').forEach(knopf => {
    knopf.addEventListener('click', async () => {
      const ziel = document.getElementById(knopf.dataset.kopieren);
      try {
        await navigator.clipboard.writeText(ziel.textContent.trim());
        knopf.textContent = 'Kopiert';
      } catch {
        // Ohne Clipboard-API (z. B. file://) wenigstens markieren.
        getSelection().selectAllChildren(ziel);
        knopf.textContent = 'Markiert, jetzt kopieren';
      }
    });
  });
}

if (typeof module !== 'undefined') module.exports = { GRUNDTOENE, FRAGEN, profil, mailtoLink, VORAUSWAHL, fortschritt, aufloesung };
