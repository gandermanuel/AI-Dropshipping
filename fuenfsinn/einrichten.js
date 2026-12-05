// Website einrichten: liest daten.json, füllt alle [Platzhalter: …] und schreibt nach fertig/ genau das,
// was auf den Server gehört. Aufruf im Ordner fuenfsinn:  node einrichten.js
const fs = require('node:fs');
const path = require('node:path');
const { domainToASCII } = require('node:url');

// Nur diese Dateien kommen nach fertig/. Nie: daten.json, konzept.md, betrieb/, test/.
const DATEIEN = ['index.html', 'impressum.html', 'datenschutz.html', 'style.css', 'app.js', 'robots.txt', 'sitemap.xml', 'favicon.svg', 'medien', 'schrift'];
const OPTIONAL = ['uid', 'mail_drittland'];
const PFLICHT = {
  name: 'Vor- und Nachname, wie im Gewerberegister',
  strasse: 'Straße und Hausnummer deines Firmensitzes',
  plz: 'Postleitzahl, vier Ziffern',
  mail: 'E-Mail-Adresse für Kunden',
  telefon: 'Telefonnummer, z. B. 0660 123 45 67',
  domain: 'Domain ohne https://, z. B. fuenfsinn.at',
  hoster: 'Name und Sitz des Webhosters, z. B. „Beispiel GmbH, Wien“',
  logfile_frist: 'nach wie vielen Tagen der Hoster Logfiles löscht, z. B. „14 Tagen“',
  mailanbieter: 'Name und Sitz des E-Mail-Anbieters',
  ueber_mich: '2–3 Sätze über dich',
  foto: 'Dateiname deines Fotos im Ordner medien/, z. B. ich.jpg',
  foto_alt: 'was auf dem Foto zu sehen ist',
};
const UST = {
  ja: 'Als Kleinunternehmer verrechne ich keine Umsatzsteuer. Alle Preise sind Endpreise.',
  nein: 'Alle Preise zzgl. 20 % USt.',
};
const PLATZHALTER = {
  'Vor- und Nachname': d => d.name,
  'Straße und Hausnummer': d => d.strasse,
  'PLZ': d => d.plz,
  'E-Mail': d => d.mail,
  'Telefonnummer': d => d.telefon,
  'Telefon-Link': d => telefonLink(d.telefon),
  'Domain': d => domainToASCII(d.domain),
  'UID-Nummer': d => d.uid,
  'Name und Sitz des Hosters': d => d.hoster,
  'Frist laut Hoster': d => d.logfile_frist,
  'Name und Sitz des E-Mail-Anbieters': d => d.mailanbieter,
  'Drittland-Grundlage': d => d.mail_drittland,
  'Über mich': d => d.ueber_mich,
  'Foto-Datei': d => d.foto,
  'Foto-Beschreibung': d => d.foto_alt,
  'USt-Hinweis': d => (d.kleinunternehmer ? UST.ja : UST.nein),
};

function telefonLink(nummer) {
  let n = String(nummer).replace(/[^\d+]/g, '');
  if (n.startsWith('00')) n = `+${n.slice(2)}`;
  else if (!n.startsWith('+')) n = `+43${n.replace(/^0/, '')}`;
  return n.replace(/^\+430/, '+43'); // „+43 (0)512 …“ ohne die Null
}

// dateiDa(relativerPfad) sagt, ob eine Datei im Website-Ordner liegt (im Test ersetzbar).
function pruefeDaten(d, dateiDa) {
  const fehler = [];
  for (const [feld, hilfe] of Object.entries(PFLICHT)) {
    if (typeof d[feld] !== 'string' || !d[feld].trim()) fehler.push(`${feld}: fehlt (${hilfe})`);
  }
  const gefuellt = feld => typeof d[feld] === 'string' && d[feld].trim();
  if (gefuellt('mail') && !/^[^\s@<>"']+@[^\s@<>"']+\.[a-z]{2,}$/i.test(d.mail)) fehler.push('mail: keine gültige E-Mail-Adresse');
  if (gefuellt('telefon') && !(/^\+?[\d\s/()-]+$/.test(d.telefon) && d.telefon.replace(/\D/g, '').length >= 6)) fehler.push('telefon: nur Ziffern, Leerzeichen, +, /, - erlaubt');
  if (gefuellt('domain') && !/^([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/i.test(domainToASCII(d.domain))) fehler.push('domain: nur der Name, ohne https:// und ohne /, z. B. fuenfsinn.at');
  if (gefuellt('plz') && !/^\d{4}$/.test(d.plz)) fehler.push('plz: vier Ziffern, z. B. 6020');
  if (typeof d.kleinunternehmer !== 'boolean') fehler.push('kleinunternehmer: true oder false (ohne Anführungszeichen)');
  for (const feld of OPTIONAL) if (d[feld] !== undefined && typeof d[feld] !== 'string') fehler.push(`${feld}: Text oder leer ""`);
  if (gefuellt('foto')) {
    if (!/^[\w-]+\.(jpe?g|png|webp)$/i.test(d.foto)) fehler.push('foto: nur ein Dateiname wie ich.jpg (jpg, png oder webp), kein Ordner');
    else if (!dateiDa(`medien/${d.foto}`)) fehler.push(`foto: medien/${d.foto} gibt es nicht, lege das Foto dort ab`);
  }
  return fehler;
}

const escape = wert => String(wert ?? '').replace(/[&<>"']/g, z => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[z]));

function jsonLd(d) {
  const url = `https://${domainToASCII(d.domain)}/`;
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'fünfsinn',
    description: 'Marketing für alle Sinne für kleine Betriebe in Tirol: Duft, Klang, Haptik, Licht und Geschmack.',
    url,
    image: `${url}medien/sinne.jpg`,
    email: d.mail,
    telephone: telefonLink(d.telefon),
    founder: { '@type': 'Person', name: d.name },
    address: { '@type': 'PostalAddress', streetAddress: d.strasse, postalCode: d.plz, addressLocality: 'Innsbruck', addressRegion: 'Tirol', addressCountry: 'AT' },
    areaServed: 'Tirol',
  }).replace(/</g, '\\u003c'); // sonst könnte ein Wert das <script> schließen
}

function ersetze(text, d) {
  let aus = text.replace(/<!-- wenn (\w+) -->([\s\S]*?)<!-- \/wenn -->/g, (_, feld, inhalt) => {
    if (!OPTIONAL.includes(feld)) throw new Error(`Unbekannter optionaler Abschnitt: ${feld}`);
    return String(d[feld] ?? '').trim() ? inhalt : '';
  });
  aus = aus.replace('<!-- json-ld -->', () => `<script type="application/ld+json">${jsonLd(d)}</script>`);
  const unbekannt = new Set();
  aus = aus.replace(/\[Platzhalter: ([^\]]+)\]/g, (ganz, name) => {
    if (!PLATZHALTER[name]) { unbekannt.add(name); return ganz; }
    return escape(PLATZHALTER[name](d));
  });
  if (unbekannt.size) throw new Error(`Unbekannter Platzhalter: ${[...unbekannt].join(', ')}`);
  const rest = aus.match(/\[Platzhalter|example\.at|<!-- \/?wenn/);
  if (rest) throw new Error(`Nicht ersetzt: ${rest[0]}`);
  return aus;
}

function baue(quelle, ziel, d) {
  const fehler = pruefeDaten(d, rel => fs.existsSync(path.join(quelle, rel)));
  if (fehler.length) throw new Error(`Bitte in daten.json ergänzen:\n- ${fehler.join('\n- ')}`);
  // Erst alles ersetzen, dann schreiben: Bei einem Fehler entsteht kein halbes fertig/.
  const texte = DATEIEN.filter(f => /\.(html|txt|xml)$/.test(f))
    .map(f => [f, ersetze(fs.readFileSync(path.join(quelle, f), 'utf8'), d)]);
  fs.rmSync(ziel, { recursive: true, force: true });
  for (const f of DATEIEN) fs.cpSync(path.join(quelle, f), path.join(ziel, f), { recursive: true });
  for (const [f, text] of texte) fs.writeFileSync(path.join(ziel, f), text);
}

if (require.main === module) {
  const datei = path.join(__dirname, 'daten.json');
  if (!fs.existsSync(datei)) {
    fs.copyFileSync(path.join(__dirname, 'daten.beispiel.json'), datei);
    console.log('Ich habe daten.json angelegt. Trag deine Daten ein und starte dann noch einmal: node einrichten.js');
    process.exit(1);
  }
  try {
    baue(__dirname, path.join(__dirname, 'fertig'), JSON.parse(fs.readFileSync(datei, 'utf8')));
    console.log('Fertig. Lade den Inhalt des Ordners fertig/ zu deinem Hoster hoch.');
  } catch (e) {
    console.error(e instanceof SyntaxError ? `daten.json ist kein gültiges JSON: ${e.message}` : e.message);
    process.exit(1);
  }
}

module.exports = { telefonLink, pruefeDaten, ersetze, jsonLd, baue, DATEIEN };
