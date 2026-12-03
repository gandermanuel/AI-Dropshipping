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
    'Ich hätte gern einen Termin für einen Sinnes-Check vor Ort.',
    '',
    'Name:',
    'Betrieb:',
    'Telefon:',
  ].join('\n');
  return `mailto:${email}?subject=${encodeURIComponent(`Mein Sinnesprofil: ${p.name}`)}&body=${encodeURIComponent(text)}`;
}

if (typeof module !== 'undefined') module.exports = { GRUNDTOENE, FRAGEN, profil, mailtoLink };
