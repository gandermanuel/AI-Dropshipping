const test = require('node:test');
const assert = require('node:assert');
const { GRUNDTOENE, FRAGEN, profil, mailtoLink, VORAUSWAHL, fortschritt, aufloesung, PREISE } = require('../app.js');

test('Mehrheit der Antworten bestimmt den Grundton', () => {
  assert.strictEqual(profil(['berg', 'berg', 'zirbe', 'fels', 'berg']).key, 'berg');
});

test('Gleichstand entscheidet die Antwort auf Frage 1', () => {
  assert.strictEqual(profil(['stube', 'fels', 'fels', 'stube', 'zirbe']).key, 'stube');
});

test('ohne gültige Antwort gibt es kein Profil', () => {
  assert.strictEqual(profil([]), null);
  assert.strictEqual(profil(['xyz']), null);
});

test('Profil enthält alle fünf Sinne', () => {
  const p = profil(['zirbe']);
  for (const sinn of ['duft', 'klang', 'haptik', 'licht', 'geschmack']) assert.ok(p[sinn], sinn);
});

test('fünf Fragen, jede deckt alle vier Grundtöne ab', () => {
  assert.strictEqual(FRAGEN.length, 5);
  for (const f of FRAGEN) {
    assert.deepStrictEqual(f.antworten.map(a => a.ton).sort(), Object.keys(GRUNDTOENE).sort());
  }
});

test('mailto-Link ist korrekt kodiert', () => {
  const link = mailtoLink(profil(['zirbe']), 'hallo@example.at');
  assert.ok(link.startsWith('mailto:hallo@example.at?subject='));
  assert.ok(!link.includes('\n'));
  assert.ok(!link.includes('ü'));
  assert.ok(decodeURIComponent(link).includes(GRUNDTOENE.zirbe.duft));
});

test('mailto-Link fragt nach der bezahlten Sinnes-Begehung, nicht nach dem Gratis-Check', () => {
  const text = decodeURIComponent(mailtoLink(profil(['fels']), 'hallo@example.at'));
  assert.ok(text.includes('Sinnes-Begehung'));
  assert.ok(!text.includes('Sinnes-Check vor Ort'));
});

test('Fortschritt startet bei 17 % und endet bei 100 %', () => {
  assert.strictEqual(fortschritt(0), 17);
  assert.strictEqual(fortschritt(FRAGEN.length), 100);
});

test('Vorauswahl zeigt auf eine echte Antwort in Frage 4', () => {
  assert.strictEqual(VORAUSWAHL.frage, 3);
  assert.ok(FRAGEN[VORAUSWAHL.frage].antworten.some(a => a.ton === VORAUSWAHL.ton));
});

test('Auflösung: vier Tricks, mit dem, was bei dir sichtbar war', () => {
  const tricks = aufloesung(['zirbe', 'stube', 'zirbe', 'stube', 'fels'], true);
  assert.strictEqual(tricks.length, 4);
  for (const t of tricks) assert.ok(t.titel && t.was && t.beiDir);
  assert.match(tricks[0].beiDir, /3 von 4/); // die vorausgewählte Frage zählt nicht als Beleg
  assert.match(tricks[1].was, /17 %/);
  assert.match(tricks[2].beiDir, /behalten/);
  assert.match(tricks[3].was, /ab 2\.900 €/);
});

test('Auflösung: geänderte Vorauswahl und wenig warme Antworten', () => {
  const tricks = aufloesung(['berg', 'fels', 'berg', 'fels', 'zirbe'], true);
  assert.match(tricks[0].beiDir, /1 von 4/);
  assert.match(tricks[0].beiDir, /wenig/);
  assert.match(tricks[2].beiDir, /geändert/);
});

test('Auflösung behauptet nichts, was nicht passiert ist', () => {
  const ohneVideo = aufloesung(['zirbe', 'stube', 'zirbe', 'stube', 'fels'], false);
  assert.match(ohneVideo[0].beiDir, /lief das Video nicht/);
  assert.doesNotMatch(ohneVideo[0].beiDir, /warm/);
  for (const t of aufloesung(['zirbe', 'stube', 'zirbe', 'stube', 'fels'], true)) {
    assert.doesNotMatch(t.was + t.beiDir, /hat der Anker gezogen|war dein Kopf/);
  }
});

test('Preisanker nennt die Preise in der Reihenfolge, in der das Ergebnis sie zeigt', () => {
  const { was } = aufloesung(['zirbe', 'stube', 'zirbe', 'stube', 'fels'], true)[3];
  const pos = [PREISE.alleSinne, PREISE.set, PREISE.begehung].map(preis => was.indexOf(preis));
  assert.ok(pos.every(i => i >= 0), was);
  assert.deepStrictEqual([...pos].sort((a, b) => a - b), pos);
});
