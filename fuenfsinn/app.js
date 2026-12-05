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

// Eine Stelle für die Preise: Ergebnis und Auflösung nennen sie gleich, ein Test prüft die Seite dagegen.
const PREISE = { begehung: '190 €', set: 'ab 1.490 €', fein: '+ 350 €', alleSinne: 'ab 2.900 €', abo: 'ab 39 €' };

// Die vier Tricks im Check. Alle sind wahr, die Auflösung zeigt sie direkt nach dem Ergebnis.
const VORAUSWAHL = { frage: 3, ton: 'stube' };

// Endowed Progress: Der Start zählt schon als erledigter Schritt.
function fortschritt(beantwortet) {
  return Math.round((beantwortet + 1) / (FRAGEN.length + 1) * 100);
}

// videoLief: ob das Hero-Video bei dir überhaupt gespielt hat (nicht bei „Bewegung reduzieren“ oder Stromsparmodus).
function aufloesung(antworten, videoLief) {
  // Die vorausgewählte Frage zählt nicht als Beleg fürs Priming, sonst wäre „behalten“ doppelt gezählt.
  const frei = antworten.filter((_, i) => i !== VORAUSWAHL.frage);
  const warm = frei.filter(a => a === 'zirbe' || a === 'stube').length;
  const vorausText = FRAGEN[VORAUSWAHL.frage].antworten.find(a => a.ton === VORAUSWAHL.ton).text;
  return [
    {
      titel: 'Das Video ganz oben',
      was: 'Rauch, ein Plattenspieler, Gras, Nebel, Honig: Oben laufen warme, natürliche Bilder, bevor du die erste Frage liest. Sie sollen dich auf Wärme einstimmen. Das nennt man Priming.',
      beiDir: !videoLief
        ? 'Bei dir lief das Video nicht, zum Beispiel wegen „Bewegung reduzieren“. Dieser Trick hatte keine Chance.'
        : warm >= 3
          ? `${warm} von ${frei.length} frei gewählten Antworten waren warm (Zirbe oder Stube). Ob das am Video lag, weiß niemand sicher. Genau das macht Priming so wirksam.`
          : `Nur ${warm} von ${frei.length} frei gewählten Antworten waren warm. Bei dir zeigt sich davon wenig.`,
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
      titel: 'Der hohe Preis zuerst',
      was: `Im Ergebnis stand zuerst das Paket ${PREISE.alleSinne}, darunter dein Set ${PREISE.set} und die Begehung um ${PREISE.begehung}. Neben einem hohen Preis wirkt ein kleinerer noch kleiner. Das nennt man Preisanker.`,
      beiDir: 'Wirkten das Set oder die Begehung daneben günstig? Dann kann der Anker mitgewirkt haben.',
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

let klangCtx; // einer für alle Klicks: Browser begrenzen, wie viele AudioContexts gleichzeitig laufen
function spieleKlang(ton) {
  klangCtx ??= new (window.AudioContext || window.webkitAudioContext)();
  const ctx = klangCtx;
  ctx.resume();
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
}

if (typeof document !== 'undefined') {
  // Erst hier, nicht inline im Kopf: Lädt app.js nicht, bleiben die Sinnesbilder sichtbar statt verdeckt.
  document.documentElement.classList.add('js');
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hero-Video startet nur ohne „Bewegung reduzieren“. Pause-Knopf wegen WCAG 2.2.2.
  const video = document.querySelector('.hero-video');
  const videoKnopf = document.querySelector('.video-knopf');
  const takt = document.querySelectorAll('.sinn-takt li');
  const SCHNITT = 2.8; // Sekunden je Sinn im Zusammenschnitt, Wechsel mitten in der Überblendung
  let videoLief = false; // die Auflösung darf Priming nur behaupten, wenn das Video wirklich lief
  if (video && !ruhig) {
    video.addEventListener('playing', () => { videoLief = true; });
    video.preload = 'auto';
    video.play().then(() => { videoKnopf.hidden = false; }).catch(() => {}); // z. B. Stromsparmodus: Standbild bleibt
    videoKnopf.addEventListener('click', () => (video.paused ? video.play() : video.pause()));
    video.addEventListener('play', () => { videoKnopf.textContent = 'Video pausieren'; });
    video.addEventListener('pause', () => { videoKnopf.textContent = 'Video abspielen'; });
    video.addEventListener('timeupdate', () => {
      const i = Math.max(0, Math.min(takt.length - 1, Math.floor((video.currentTime - 0.4) / SCHNITT)));
      takt.forEach((li, j) => li.classList.toggle('aktiv', i === j));
    });
  }

  // Bilder der fünf Sinne öffnen sich, sobald sie ins Bild kommen.
  const zeigen = document.querySelectorAll('[data-zeigen]');
  if ('IntersectionObserver' in window) {
    const beobachter = new IntersectionObserver(eintraege => eintraege.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('sichtbar'); beobachter.unobserve(e.target); }
    }), { threshold: 0.2 });
    zeigen.forEach(el => beobachter.observe(el));
  } else zeigen.forEach(el => el.classList.add('sichtbar'));

  // Sinnes-Check: eine Frage pro Schritt.
  const form = document.getElementById('check');
  const ergebnis = document.getElementById('ergebnis');
  // Adresse aus dem href lesen: Den nutzt auch der Kontakt-Link, so gibt es nur eine Stelle zum Ändern.
  const email = (document.getElementById('mail')?.getAttribute('href') || '').replace(/^mailto:/, '');
  const ustHinweis = document.querySelector('[data-ust]')?.textContent.trim() || '';
  const klangMoeglich = Boolean(window.AudioContext || window.webkitAudioContext);
  const zaehler = form.querySelector('.zaehler');
  const balken = form.querySelector('.balken span');
  const zurueck = form.querySelector('[data-zurueck]');
  const weiter = form.querySelector('[data-weiter]');

  form.querySelector('.fragen').innerHTML = FRAGEN.map((f, i) => `
    <fieldset tabindex="-1" aria-describedby="zaehler">
      <legend>${f.frage}</legend>
      <div class="antworten">
        ${f.antworten.map(a => `<label><input type="radio" name="f${i}" value="${a.ton}"${i === VORAUSWAHL.frage && a.ton === VORAUSWAHL.ton ? ' checked' : ''}> ${a.text}</label>`).join('')}
      </div>
    </fieldset>`).join('');
  const schritte = [...form.querySelectorAll('fieldset')];
  let aktuell = 0;

  function zeige(i, fokus) {
    aktuell = i;
    schritte.forEach((f, j) => {
      f.hidden = j !== i;
      f.classList.toggle('neu', j === i);
      // Pflicht nur im sichtbaren Schritt, sonst blockieren versteckte Felder die Browser-Prüfung.
      f.querySelectorAll('input').forEach(input => { input.required = j === i; });
    });
    zaehler.textContent = `Frage ${i + 1} von ${FRAGEN.length}`;
    balken.style.width = `${fortschritt(i)}%`;
    zurueck.hidden = i === 0;
    weiter.textContent = i === FRAGEN.length - 1 ? 'Mein Profil zeigen' : 'Weiter';
    if (fokus) schritte[i].focus();
  }
  form.hidden = false;
  zeige(0, false);

  zurueck.addEventListener('click', () => zeige(aktuell - 1, true));
  // submit feuert erst, wenn im sichtbaren Schritt eine Antwort gewählt ist.
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (aktuell < FRAGEN.length - 1) return zeige(aktuell + 1, true);
    zeigeErgebnis(FRAGEN.map((_, i) => form.elements[`f${i}`].value));
  });

  function zeigeErgebnis(antworten) {
    const p = profil(antworten);
    const link = mailtoLink(p, email);
    const sinne = [['Duft', p.duft], ['Klang', p.klang], ['Haptik', p.haptik], ['Licht & Farbe', p.licht], ['Geschmack', p.geschmack]];
    form.hidden = true;
    // Reihenfolge ist Absicht und steht so in der Auflösung: großes Paket als Preisanker, Set, Begehung.
    ergebnis.innerHTML = `
      <div class="etikett ergebnis-teil">
        <p class="etikett-kopf">Dein Grundton</p>
        <h3 class="etikett-name" tabindex="-1">${p.name}</h3>
        <p class="stimmung">${p.stimmung}</p>
        <dl>${sinne.map(([dt, dd]) => `<div><dt>${dt}</dt><dd>${dd}</dd></div>`).join('')}</dl>
      </div>
      <div class="angebot ergebnis-teil">
        <div class="angebot-zeile"><p>Das ganze Konzept für alle Sinne</p><p class="angebot-preis">${PREISE.alleSinne}</p></div>
        <div class="angebot-zeile"><p>Dein <a href="#sets">Grundton-Set „${p.name}“</a>: Duft, Gerät, Klang und Leitfaden, fertig eingerichtet</p><p class="angebot-preis">${PREISE.set}</p></div>
        <div class="angebot-zeile"><p>Zum Kennenlernen: die Sinnes-Begehung bei dir vor Ort</p><p class="angebot-preis">${PREISE.begehung}</p></div>
        <div class="aktionen">
          <a class="knopf" href="${link}">Begehung anfragen</a>
          ${klangMoeglich ? '<button class="knopf hell" type="button" data-klang>Klang hören</button>' : ''}
          <button class="knopf hell" type="button" data-neu>Neu starten</button>
        </div>
        <p class="klein" data-ust-kopie></p>
      </div>
      <div class="aufloesung ergebnis-teil">
        <h3>Moment. Ich habe gerade viermal versucht, dich zu beeinflussen.</h3>
        <button class="knopf" type="button" data-zeig>Zeig mir, wie</button>
        <div class="tricks-bereich" hidden>
          <ol class="tricks" tabindex="-1" aria-label="Die vier Tricks">${aufloesung(antworten, videoLief).map(t => `
            <li><h4>${t.titel}</h4><p>${t.was}</p><p class="bei-dir">Bei dir: ${t.beiDir}</p></li>`).join('')}
          </ol>
          <p class="schluss">Nichts davon war gelogen. Genau so arbeite ich für deinen Betrieb: mit Duft, Klang und Licht, die wirken, ohne zu täuschen.</p>
          <div class="aktionen"><a class="knopf" href="${link}">Sinnes-Begehung anfragen</a></div>
        </div>
      </div>`;
    ergebnis.querySelector('[data-ust-kopie]').textContent = ustHinweis;
    ergebnis.querySelector('.etikett-name').focus();
    ergebnis.querySelector('[data-klang]')?.addEventListener('click', () => spieleKlang(p.key));
    ergebnis.querySelector('[data-neu]').addEventListener('click', () => {
      ergebnis.innerHTML = '';
      form.reset(); // setzt auch die Vorauswahl wieder
      form.hidden = false;
      zeige(0, true);
    });
    const zeig = ergebnis.querySelector('[data-zeig]');
    zeig.addEventListener('click', () => {
      ergebnis.querySelector('.tricks-bereich').hidden = false;
      zeig.hidden = true;
      ergebnis.querySelector('.tricks').focus();
    });
  }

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

if (typeof module !== 'undefined') module.exports = { GRUNDTOENE, FRAGEN, profil, mailtoLink, VORAUSWAHL, fortschritt, aufloesung, PREISE };
