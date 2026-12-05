# fünfsinn Betriebssystem Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Vier fertige Grundton-Sets mit allen Unterlagen, Abläufen und einer Website, die nur noch Manuels Daten braucht.

**Architecture:** Website bleibt statisch. Ein Node-Skript ohne Abhängigkeiten (`einrichten.js`) füllt Platzhalter aus
`daten.json` und schreibt die hochladbare Fassung nach `fertig/`. Betriebsunterlagen liegen unter `fuenfsinn/betrieb/`
als Markdown, Word und Excel; Word und Excel werden einmalig mit Werkzeugen im Scratchpad erzeugt und als Dateien
eingecheckt.

**Tech Stack:** HTML/CSS/Vanilla JS, Node (`node:test`, `node:fs`), Word/Excel-Erzeugung per docx- und xlsx-Skill.

**Spec:** `docs/superpowers/specs/2026-12-05-fuenfsinn-betriebssystem-design.md`

## Global Constraints

- Keine Abhängigkeiten im Projekt, keine externen Ressourcen auf der Website.
- Preise: Begehung `190 €`, Grundton-Set `ab 1.490 €`, Feinabstimmung `+ 350 €`, Alle Sinne `ab 2.900 €`, Duft-Abo `ab 39 €` im Monat.
- Set-Namen und Inhalte exakt wie `GRUNDTOENE` in `fuenfsinn/app.js`.
- Kleinunternehmer-Hinweis wörtlich: „Umsatzsteuerfrei aufgrund der Kleinunternehmerregelung“.
- Preis-Hinweis Website: KU → „Als Kleinunternehmer verrechne ich keine Umsatzsteuer. Alle Preise sind Endpreise.“, sonst „Alle Preise zzgl. 20 % USt.“
- Jeder Trick- und Auflösungssatz bleibt wörtlich wahr.
- `daten.json` und `fuenfsinn/fertig/` stehen in `.gitignore`; das Repo ist öffentlich.
- Rechtstexte tragen sichtbar „Entwurf, vor Verwendung vom WKO-Rechtsservice prüfen lassen“.
- Tests: `node --test fuenfsinn/test/*.test.js`, alle grün.

## Review Focus

1. Ein Wert in `daten.json` mit `<`, `"` oder `</script>` darf weder HTML noch JSON-LD brechen.
2. Ein Platzhalter in der Quelle, den das Skript nicht kennt, muss das Einrichten abbrechen, nicht durchrutschen.
3. `fertig/` darf nie `daten.json`, `konzept.md`, `betrieb/` oder `test/` enthalten.
4. Reihenfolge der Preise im Ergebnis und der Text zum Preisanker müssen übereinstimmen.
5. Rechnungsvorlagen erfüllen § 11 UStG (Name/Anschrift beider, Menge/Art, Leistungsdatum, Entgelt + Hinweis, Ausstellungsdatum, fortlaufende Nummer; Schlussrechnung zieht Anzahlung ab).

---

### Task 1: Preise, Sets und Ergebnis auf der Website

**Files:** Modify `fuenfsinn/app.js`, `fuenfsinn/index.html`, `fuenfsinn/style.css`; Test `fuenfsinn/test/profil.test.js`, Create `fuenfsinn/test/seite.test.js`

**Interfaces:** Produces `PREISE = { begehung: '190 €', set: 'ab 1.490 €', fein: '+ 350 €', alleSinne: 'ab 2.900 €', abo: 'ab 39 €' }`, exportiert.

- [ ] Tests zuerst: `aufloesung` nennt `PREISE.alleSinne`, dann `PREISE.set`, dann `PREISE.begehung` in dieser Reihenfolge (Index-Vergleich im `was`-Text); `seite.test.js`: `index.html` enthält jeden `GRUNDTOENE[k].name` und `.duft`, jeden Wert aus `PREISE`, nicht mehr „Duft &amp; Klang“, und einen Satz mit „Gemeinde“ und „Branche“. Laufen lassen → FAIL.
- [ ] `PREISE` einführen, Ergebnis rendert drei Zeilen (Alle Sinne → „Dein Grundton-Set „{name}““ → Begehung) aus `PREISE`; Auflösungstext passend. Preis-Hinweis im Ergebnis liest den Text aus `[data-ust]` der Seite statt eigener Kopie.
- [ ] `index.html`: Paket „Grundton-Set“ mit Feinabstimmung als Option, Abschnitt „Die vier Sets“ nach den Paketen (je Set Name, Stimmung, passt zu, fünf Sinne), Gebietsschutz-Satz, `data-ust` am Preis-Hinweis.
- [ ] Minors: Etikett-Name bricht bei 360 px/125 % nicht aus; Sinnesbilder werden nur verdeckt, wenn `app.js` läuft (Klasse aus `app.js` statt Inline-Skript); „Zurück“ nicht gestreckt; ein AudioContext wird wiederverwendet.
- [ ] Tests grün; im Browser bei 360 px und 1440 px prüfen (Check bis Ergebnis, Auflösung, kein Überlauf, keine Konsolenfehler). Commit `feat(fuenfsinn): Grundton-Sets auf der Website`.

### Task 2: Einrichten-Skript und SEO

**Files:** Create `fuenfsinn/einrichten.js`, `fuenfsinn/daten.beispiel.json`, `fuenfsinn/robots.txt`, `fuenfsinn/sitemap.xml`, `fuenfsinn/favicon.svg`, `fuenfsinn/test/einrichten.test.js`; Modify `index.html`, `impressum.html`, `datenschutz.html`, `.gitignore`

**Interfaces:** `einrichten.js` exportiert `telefonLink(s) → string`, `pruefeDaten(d, dateiDa) → string[]`, `ersetze(text, d) → string` (wirft bei unbekanntem Platzhalter), `jsonLd(d) → string`, `baue(quelle, ziel, d)`. Platzhalter-Tabelle: Vor- und Nachname, Straße und Hausnummer, PLZ, E-Mail, Telefonnummer, Telefon-Link, Domain, UID-Nummer, Name und Sitz des Hosters, Frist laut Hoster, Name und Sitz des E-Mail-Anbieters, Drittland-Grundlage, Über mich, Foto-Datei, Foto-Beschreibung, USt-Hinweis. Optional: `uid`, `mail_drittland`.

- [ ] Tests zuerst: `telefonLink('0512 123 456') === '+43512123456'`, `'+43 660 1234567'` und `'0043 660 1234567'` → `'+436601234567'`; `pruefeDaten(beispiel)` leer, fehlender Name/kaputte Mail/Domain mit `https://`/PLZ nicht vierstellig/fehlendes Foto melden je einen Fehler, leere `uid` erlaubt; `ersetze` escaped `<b>"`; unbekannter Platzhalter wirft mit seinem Namen; `<!-- wenn uid -->` fällt bei leerer UID weg; USt-Hinweis je nach `kleinunternehmer`; `jsonLd` mit Name `</script>` enthält kein `</script>`; `baue` auf die echte Quelle mit Beispieldaten in ein Temp-Verzeichnis: kein `[Platzhalter`, `example.at`, `<!-- wenn` übrig, und `daten.json`, `konzept.md`, `betrieb`, `test` fehlen. → FAIL.
- [ ] Implementieren. Ohne `daten.json` kopiert das Skript die Beispieldatei, sagt was zu tun ist und endet mit Code 1.
- [ ] Quelle umstellen (`hallo@example.at` → `[Platzhalter: E-Mail]`, Foto als `<img>`, UID- und Drittland-Abschnitt als `wenn`-Blöcke), Head: canonical, Open Graph, `<!-- json-ld -->`, Favicon.
- [ ] Tests grün, `node einrichten.js` einmal mit Beispieldaten, `fertig/index.html` im Browser öffnen. Commit `feat(fuenfsinn): Website mit einem Befehl einrichten`.

### Task 3: Produkte, Handbuch, Texte

**Files:** Create `fuenfsinn/betrieb/produkte.md`, `fuenfsinn/betrieb/handbuch.md`, `fuenfsinn/betrieb/texte.md`

- [ ] `produkte.md`: Produktleiter, je Set ein Blatt (Inhalt, passt zu, nicht enthalten, Duft-Briefing für den Partner), Feinabstimmung, Alle Sinne, Abo, Gebietsschutz-Regel.
- [ ] `handbuch.md` und `texte.md` mit allen Punkten aus Ziel 4 und 5 der Spec; Links nur auf offizielle Stellen (usp.gv.at, gisa.gv.at, wko.at, svs.at, bmf.gv.at).
- [ ] Gegenlesen: Preise = Global Constraints, Set-Inhalte = `GRUNDTOENE`. Commit `docs(fuenfsinn): Produkte, Handbuch und Texte`.

### Task 4: Word-Vorlagen

**Files:** Create `fuenfsinn/betrieb/vorlagen/{angebot,bedingungen,rechnung,anzahlungsrechnung,schlussrechnung,abo-vereinbarung,begehung-bogen,begehung-bericht,leitfaden-zirbe,leitfaden-bergfrisch,leitfaden-stube,leitfaden-fels}.docx`

- [ ] Mit dem docx-Skill erzeugen (Generator im Scratchpad, nicht im Repo). Platzhalter in `[eckigen Klammern]`.
- [ ] Prüfen: jede Datei öffnet sich (Validierung des Skills); Text auslesen und auf die § 11-Felder, den KU-Hinweis, „Anzahlung“ in der Schlussrechnung und den Entwurfs-Vermerk greppen. Commit `docs(fuenfsinn): Word-Vorlagen`.

### Task 5: Arbeitsmappe

**Files:** Create `fuenfsinn/betrieb/fuenfsinn-betrieb.xlsx`

- [ ] Mit dem xlsx-Skill erzeugen: Blätter Start, Pipeline, Gebietsschutz, Rechnungen, Ausgaben, Stunden, Kalkulation, Kennzahlen, Partner. Auswahllisten für Status, Set, Branche; Warnung bei doppeltem Set je Gemeinde+Branche und bei doppelter oder lückenhafter Rechnungsnummer; Kalkulation mit Eingabefeldern.
- [ ] Prüfen: Formeln ohne Fehler (Neuberechnung laut Skill), Deckungsbeitrag pro Stunde der Pakete stimmt mit `konzept.md` überein. Commit `docs(fuenfsinn): Arbeitsmappe`.

### Task 6: Duft-Postkarte

**Files:** Create `fuenfsinn/betrieb/postkarte.html`

- [ ] A6 + 2 mm Beschnitt (`@page { size: 152mm 109mm }`), Vorder- und Rückseite, eigene Schrift aus `../schrift/`, Kartencode-Feld, Domain als Text. Im Browser drucken/als PDF ansehen. Commit `docs(fuenfsinn): Duft-Postkarte`.

### Task 7: Konzept nachziehen, Abschluss

- [ ] `konzept.md`: Kapitel 4 (Pakete), 8 (Kalkulation mit Set 10 h, Alle Sinne 25 h), 10 (Einrichten), 11 (Checkliste mit `daten.json`), Verweis auf `betrieb/handbuch.md`. Memory-Datei nachziehen.
- [ ] Ganze Testsuite, Gesamtprüfung durch einen frischen Prüfer, eine Korrekturrunde, Commit, Push, PR-Beschreibung ergänzen.
