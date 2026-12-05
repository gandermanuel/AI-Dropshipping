const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { telefonLink, pruefeDaten, ersetze, jsonLd, baue, DATEIEN } = require('../einrichten.js');

const QUELLE = path.join(__dirname, '..');

// Vollständige Testdaten; das Foto zeigt auf ein Bild, das es in medien/ wirklich gibt.
const daten = () => ({
  name: 'Manuel Muster',
  strasse: 'Museumstraße 1',
  plz: '6020',
  mail: 'hallo@fuenfsinn.at',
  telefon: '0660 123 45 67',
  domain: 'fuenfsinn.at',
  kleinunternehmer: true,
  uid: '',
  hoster: 'Beispiel Hosting GmbH, Wien',
  logfile_frist: '14 Tagen',
  mailanbieter: 'Beispiel Hosting GmbH, Wien',
  mail_drittland: '',
  ueber_mich: 'Ich rieche zuerst, dann rede ich.',
  foto: 'sinne.jpg',
  foto_alt: 'Manuel bei einer Begehung',
});
const alleDa = () => true;

test('Telefonnummer wird zum internationalen tel:-Link', () => {
  assert.strictEqual(telefonLink('0512 123 456'), '+43512123456');
  assert.strictEqual(telefonLink('+43 660 1234567'), '+436601234567');
  assert.strictEqual(telefonLink('+43 (0)512 123456'), '+43512123456');
  assert.strictEqual(telefonLink('0043 (0) 660 1234567'), '+436601234567');
  assert.strictEqual(telefonLink('0043 660 1234567'), '+436601234567');
  assert.strictEqual(telefonLink('0660 / 123-45-67'), '+436601234567');
});

test('vollständige Daten sind in Ordnung, UID und Drittland dürfen leer sein', () => {
  assert.deepStrictEqual(pruefeDaten(daten(), alleDa), []);
});

test('fehlende oder kaputte Werte werden einzeln gemeldet', () => {
  const faelle = [
    ['name', ''],
    ['mail', 'hallo(at)fuenfsinn.at'],
    ['domain', 'https://fuenfsinn.at'],
    ['plz', '602'],
    ['telefon', 'ruf an'],
    ['kleinunternehmer', 'ja'],
    ['foto', '../daten.json'],
  ];
  for (const [feld, wert] of faelle) {
    const fehler = pruefeDaten({ ...daten(), [feld]: wert }, alleDa);
    assert.strictEqual(fehler.length, 1, `${feld}: ${fehler}`);
    assert.match(fehler[0], new RegExp(`^${feld}`));
  }
});

test('ein Foto, das nicht in medien/ liegt, wird gemeldet', () => {
  const fehler = pruefeDaten(daten(), rel => rel !== 'medien/sinne.jpg');
  assert.deepStrictEqual(fehler.map(f => f.split(':')[0]), ['foto']);
});

test('die Beispieldatei allein reicht nicht, sie muss ausgefüllt werden', () => {
  const beispiel = JSON.parse(fs.readFileSync(path.join(QUELLE, 'daten.beispiel.json'), 'utf8'));
  assert.ok(pruefeDaten(beispiel, alleDa).length >= 10);
});

test('Umlaut-Domain wird zur Punycode-Adresse', () => {
  const d = { ...daten(), domain: 'fünfsinn.at' };
  assert.deepStrictEqual(pruefeDaten(d, alleDa), []);
  assert.match(ersetze('https://[Platzhalter: Domain]/', d), /^https:\/\/xn--/);
});

test('Werte werden für HTML escaped', () => {
  const d = { ...daten(), ueber_mich: '<b>"Duft" & Klang</b>' };
  assert.strictEqual(ersetze('<p>[Platzhalter: Über mich]</p>', d), '<p>&lt;b&gt;&quot;Duft&quot; &amp; Klang&lt;/b&gt;</p>');
});

test('ein unbekannter Platzhalter bricht mit seinem Namen ab', () => {
  assert.throws(() => ersetze('[Platzhalter: Lieblingsfarbe]', daten()), /Lieblingsfarbe/);
});

test('übrig gebliebene Beispieladresse bricht ab', () => {
  assert.throws(() => ersetze('<a href="mailto:hallo@example.at">', daten()), /example\.at/);
});

test('optionale Abschnitte fallen ohne Wert weg und bleiben mit Wert', () => {
  const quelle = 'a<!-- wenn uid --><p>UID: [Platzhalter: UID-Nummer]</p><!-- /wenn -->b';
  assert.strictEqual(ersetze(quelle, daten()), 'ab');
  assert.strictEqual(ersetze(quelle, { ...daten(), uid: 'ATU12345678' }), 'a<p>UID: ATU12345678</p>b');
});

test('ein Abschnitt mit unbekanntem Schlüssel bricht ab, statt still zu verschwinden', () => {
  assert.throws(() => ersetze('<!-- wenn uidd -->x<!-- /wenn -->', daten()), /uidd/);
});

test('Preis-Hinweis folgt dem Steuerstatus', () => {
  assert.strictEqual(ersetze('[Platzhalter: USt-Hinweis]', daten()), 'Als Kleinunternehmer verrechne ich keine Umsatzsteuer. Alle Preise sind Endpreise.');
  assert.strictEqual(ersetze('[Platzhalter: USt-Hinweis]', { ...daten(), kleinunternehmer: false }), 'Alle Preise zzgl. 20 % USt.');
});

test('JSON-LD ist gültig und kann das Skript-Tag nicht schließen', () => {
  const d = { ...daten(), name: 'Manuel </script><script>alert(1)</script>' };
  const ld = jsonLd(d);
  assert.doesNotMatch(ld, /<\/script/i);
  const obj = JSON.parse(ld);
  assert.strictEqual(obj['@type'], 'ProfessionalService');
  assert.strictEqual(obj.url, 'https://fuenfsinn.at/');
  assert.strictEqual(obj.founder.name, d.name);
});

test('baue: aus der echten Website entsteht fertig/ ohne Reste und ohne private Dateien', () => {
  const ziel = fs.mkdtempSync(path.join(os.tmpdir(), 'fuenfsinn-'));
  try {
    baue(QUELLE, ziel, { ...daten(), uid: 'ATU12345678', mail_drittland: 'Grundlage ist das EU-US Data Privacy Framework.' });
    assert.deepStrictEqual(fs.readdirSync(ziel).sort(), [...DATEIEN].sort());
    for (const datei of fs.readdirSync(ziel).filter(f => /\.(html|txt|xml)$/.test(f))) {
      const text = fs.readFileSync(path.join(ziel, datei), 'utf8');
      assert.doesNotMatch(text, /\[Platzhalter|example\.at|<!-- \/?wenn|<!-- json-ld/, datei);
    }
    const index = fs.readFileSync(path.join(ziel, 'index.html'), 'utf8');
    assert.match(index, /<script type="application\/ld\+json">/);
    assert.match(index, /href="mailto:hallo@fuenfsinn\.at"/);
    assert.match(index, /href="tel:\+436601234567"/);
    assert.match(fs.readFileSync(path.join(ziel, 'impressum.html'), 'utf8'), /ATU12345678/);
  } finally {
    fs.rmSync(ziel, { recursive: true, force: true });
  }
});

test('baue: bei einem Fehler bleibt kein halbes fertig/ zurück', () => {
  const ziel = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'fuenfsinn-')), 'fertig');
  assert.throws(() => baue(QUELLE, ziel, { ...daten(), mail: '' }));
  assert.ok(!fs.existsSync(ziel));
});
