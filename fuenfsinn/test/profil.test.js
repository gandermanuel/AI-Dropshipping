const test = require('node:test');
const assert = require('node:assert');
const { GRUNDTOENE, FRAGEN, profil, mailtoLink } = require('../app.js');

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
