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

// Werbetexte dürfen nicht mehr versprechen als Bedingungen und Produkte (UWG).
const lies = datei => fs.readFileSync(path.join(__dirname, '..', datei), 'utf8');
const werbung = ['index.html', 'betrieb/texte.md', 'betrieb/postkarte.html'].map(lies).join('\n');

test('Gebietsschutz wird mit Frist versprochen, nie „für immer“', () => {
  const gebiet = html.match(/<p class="gebiet">([^<]*)<\/p>/)[1];
  assert.match(gebiet, /24 Monate/);
  assert.doesNotMatch(werbung, /nie gleich|Nachbarschaft/);
  assert.doesNotMatch(lies('betrieb/produkte.md') + lies('betrieb/handbuch.md'), /oder (die )?Feinabstimmung anbieten/);
});

test('keine Herkunftsangabe „aus Tirol“ für Mittel, die nicht aus Tirol sind', () => {
  assert.doesNotMatch(werbung, /Mitteln aus Tirol|Grundtöne aus Tirol/);
});

test('Postkarte und Terminmail sagen, was die Begehung kostet', () => {
  assert.match(lies('betrieb/postkarte.html'), /Begehung[^<]*190 €/);
  const mail = lies('betrieb/texte.md').split('### 2.2')[1].split('### 2.3')[0];
  assert.match(mail, /zwei Werktage/);
  assert.match(mail, /95 €/);
  assert.match(mail, /Bedingungen/);
});

test('Set-Text sagt, dass Musikdienst und Lizenz nicht im Preis stecken', () => {
  const set = html.match(/vier fertigen Sets<\/a>:([^<]*)</)[1];
  assert.match(set, /Musikdienst/);
  assert.match(set, /zahlst du selbst/);
});
