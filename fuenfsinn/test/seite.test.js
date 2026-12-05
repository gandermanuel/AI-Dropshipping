const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { GRUNDTOENE, PREISE } = require('../app.js');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

test('die vier Sets stehen mit Name, Stimmung und allen Sinnen wie im Check auf der Seite', () => {
  for (const t of Object.values(GRUNDTOENE)) {
    for (const feld of ['name', 'stimmung', 'duft', 'klang', 'haptik', 'licht', 'geschmack']) {
      assert.ok(html.includes(t[feld]), `${t.name}: ${feld} „${t[feld]}“ fehlt`);
    }
  }
});

test('die Sets kommen erst nach dem Check, damit sie das Ergebnis nicht vorwegnehmen', () => {
  assert.ok(html.indexOf('id="sets"') > html.indexOf('id="check-bereich"'));
});

test('alle Preise stehen auf der Seite', () => {
  for (const preis of Object.values(PREISE)) assert.ok(html.includes(preis), preis);
});

test('das alte Paket „Duft & Klang“ ist umbenannt', () => {
  assert.doesNotMatch(html, /Duft &amp; Klang|Duft & Klang/);
});

test('der Gebietsschutz ist erklärt', () => {
  assert.match(html, /Gemeinde[^<]*Branche/);
});
