# fünfsinn – Betriebssystem: fertige Produkte, Vorlagen, Abläufe, startklare Website

Design, 2026-12-05. Baut auf `2026-12-03-fuenfsinn-agentur-design.md` und `2026-12-04-fuenfsinn-redesign-design.md`
auf; alles dort Entschiedene gilt weiter, außer wo hier etwas anderes steht.

## Absicht und Warum

Manuel will, dass „alles sitzt“: fertige Produkte, ein durchgängiger Ablauf vom ersten Kontakt bis zum Abo, alle
Unterlagen, die man dafür braucht, und eine Website, die nur noch mit seinen Daten befüllt wird. Das einzige, was er
selbst erledigen will, ist die Gewerbeanmeldung. Er hat sich für **vier fertige Grundton-Sets** statt
Maßanfertigung entschieden: Das macht jedes Paket wiederholbar, schneller und damit bei unter 10 h pro Woche machbar.

Was trotzdem nur er tun kann (physisch oder rechtlich), wird ehrlich als kurze Liste ausgewiesen: Gewerbe, Konto,
Domain kaufen, Daten und Foto eintragen, Partner unterschreiben, Bedingungen von der WKO prüfen lassen, Versicherung,
Gespräche führen, Karten drucken lassen. Für jeden dieser Punkte liegt die Vorlage oder der Text bereit.

## Ziele

1. **Produktleiter, fertig beschrieben** (`betrieb/produkte.md`):
   - Sinnes-Check (online, kostenlos) → zeigt einen der vier Grundtöne.
   - Sinnes-Begehung 190 € → bestätigt den Grundton vor Ort, Kurzbericht mit 5 Sofortmaßnahmen, wird angerechnet.
   - **Grundton-Set ab 1.490 €**, eines von vier: Zirbe, Bergfrisch, Stube, Fels (Inhalt wie `GRUNDTOENE` in
     `app.js`). Fixer Umfang: Duft aus der Partner-Bibliothek (je Set zwei vorab gewählte Kandidaten, der Kunde
     riecht beide und wählt), ein Diffusor für einen Raum samt erster Füllung, Klangprofil mit Playlist-Vorgabe und
     Lizenzhinweis, Sinnes-Leitfaden für den Betrieb (Duft, Klang, Haptik, Licht, Geschmack), Einrichtung vor Ort,
     Nachjustieren nach 4 Wochen. „ab“ heißt: ein Raum, ein Gerät; jeder weitere Raum kommt ins Angebot.
   - **Feinabstimmung +350 €:** Der Duft wird mit dem Partner auf den Raum abgestimmt. Nur anbieten, wenn der Partner
     das schriftlich zusagt.
   - **Alle Sinne ab 2.900 €** = Set + Feinabstimmung + Sound-Logo (Musikpartner, exklusive Nutzungsrechte) + Haptik
     umgesetzt (eine Auflage Karten oder Gutscheine) + Licht-Termin vor Ort + ausgewählter Geschmacksmoment +
     Begleitung.
   - **Duft-Abo ab 39 €/Monat**, Lieferung direkt vom Partner, monatlich kündbar.
   - **Gebietsschutz:** Jedes Set gibt es pro Gemeinde (in Innsbruck pro Stadtteil) und Branche nur einmal. Das ist
     ein echtes Versprechen und wird in der Tabelle geführt.
   - Je Set ein **Duft-Briefing** für den Partner (Richtung, Noten, Intensität, Ausschlüsse), damit er passende Düfte
     aus seiner Bibliothek vorschlagen kann.
2. **Vorlagen als Word-Dateien** (`betrieb/vorlagen/`), mit Platzhaltern in eckigen Klammern:
   - Angebot (mit Unterschrift wird es zum Auftrag; Zahlungsplan 50/50; Optionen; Referenz-Erlaubnis fürs
     Gründungsangebot)
   - Ergänzende Bedingungen zu den Muster-AGB des Fachverbands Werbung und Marktkommunikation (Leistungsumfang der
     Sets, Anzahlung, Partnerprodukte und Kennzeichnung, Allergene, Musiklizenz beim Kunden, Nutzungsrechte,
     Gebietsschutz, Storno der Begehung, Abo-Kündigung). Klar als Entwurf markiert.
   - Rechnung, Anzahlungsrechnung, Schlussrechnung (zieht die Anzahlung ab), alle mit den Pflichtangaben nach § 11
     UStG und dem Kleinunternehmer-Hinweis „Umsatzsteuerfrei aufgrund der Kleinunternehmerregelung“.
   - Abo-Vereinbarung
   - Begehungs-Bogen (vor Ort ausfüllen) und Begehungs-Bericht (5 Sofortmaßnahmen, Set-Empfehlung)
   - Vier fertige Sinnes-Leitfäden, einer je Set, nur noch Betrieb und gewählten Duft eintragen.
3. **Eine Arbeitsmappe** (`betrieb/fuenfsinn-betrieb.xlsx`): Pipeline, Gebietsschutz (mit Doppelt-Warnung),
   Rechnungsbuch (fortlaufende Nummern, Lücken- und Doppelt-Warnung), Ausgaben (für die
   Einnahmen-Ausgaben-Rechnung), Stunden, Kalkulation (Eingabefelder, Formeln), Kennzahlen, Partner-Vergleich.
4. **Handbuch** (`betrieb/handbuch.md`): was nur Manuel tun muss, Gründung Schritt für Schritt mit Links (ID Austria,
   USP-eGründung bzw. GISA, NeuFöG über WKO-Gründerservice, Finanzamt, SVS, Konto, Kleinunternehmer), der Ablauf
   vom Erstkontakt bis zum Abo mit Vorlage und Frist je Schritt, der Wochenplan für unter 10 h, Kennzahlen und
   Entscheidungsregeln, Website einrichten und hochladen.
5. **Texte** (`betrieb/texte.md`): Anfragen an Duft-Partner, Musiker und Druckerei; Antwort auf Check-Mails;
   Terminbestätigung; Angebots-Begleitmail; zweimal Nachfassen; Abo-Angebot; Bitte um Referenz;
   Leitfaden für die 10 Gespräche ohne Verkauf; Google-Unternehmensprofil; 8 Instagram-Posts; 10-Minuten-Impuls.
6. **Duft-Postkarte** druckfertig (`betrieb/postkarte.html`, A6 mit 2 mm Beschnitt, Vorder- und Rückseite, im
   Browser als PDF sichern).
7. **Website startklar:**
   - `daten.json` (aus `daten.beispiel.json`, nicht in Git) + `node einrichten.js` erzeugt `fertig/` mit genau den
     Dateien, die auf den Server gehören. Das Skript ersetzt jeden `[Platzhalter: …]`, bricht ab, wenn einer
     unbekannt oder ein Pflichtwert leer ist, prüft E-Mail, Telefon, Domain und das Foto, und escaped alle Werte.
   - Optionale Abschnitte (UID, Drittland-Hinweis beim Mail-Anbieter) per `<!-- wenn schluessel -->…<!-- /wenn -->`.
   - Preis-Hinweis aus dem Steuerstatus: Kleinunternehmer → „Als Kleinunternehmer verrechne ich keine Umsatzsteuer.
     Alle Preise sind Endpreise.“, sonst „Alle Preise zzgl. 20 % USt.“
   - SEO: canonical, Open-Graph-Tags, JSON-LD (`ProfessionalService`, aus den Daten erzeugt), `robots.txt`,
     `sitemap.xml`, SVG-Favicon.
   - „Duft & Klang“ heißt jetzt „Grundton-Set“; neuer Abschnitt „Die vier Sets“ (statisch, ohne JavaScript lesbar,
     **nach** dem Check, damit er das Ergebnis nicht vorwegnimmt); Gebietsschutz-Satz; Feinabstimmung als Option.
   - Das Ergebnis des Checks zeigt zusätzlich das passende Set. Reihenfolge: Alle Sinne ab 2.900 € → dein Set ab
     1.490 € → Begehung 190 €. Der Auflösungstext zum Preisanker beschreibt genau diese Reihenfolge.
   - Die aufgeschobenen Kleinigkeiten aus dem Redesign: „Bergfrisch“ läuft bei 360 px und 125 % Schrift über; ohne
     geladenes `app.js` bleiben die Sinnesbilder verdeckt; „Zurück“ wird bei 360 px gestreckt; jeder Klang-Klick
     erzeugt einen neuen AudioContext.
8. **Konzept nachziehen:** Pakete, Kalkulation mit den neuen Stunden, Launch-Checkliste mit `daten.json`, Verweis
   aufs Handbuch.

## Nicht-Ziele

Kein Online-Buchen oder -Bezahlen, kein Shop und keine versendbare Box (nur als spätere Option erwähnt), keine
CRM- oder Buchhaltungs-Software, kein Newsletter, kein Tracking. Keine eigene Widerrufsbelehrung: Für
Verbraucherkunden gilt das WKO-Muster.

## Anti-Ziele

- Rechtstexte, die als geprüft wirken. Bedingungen und Hinweise sind Entwürfe; vor dem ersten Angebot prüft sie der
  WKO-Rechtsservice.
- Versprechen, die der Partner noch nicht gegeben hat (Feinabstimmung, Abo-Preis, Lieferung). Die Website geht erst
  mit unterschriebenem Partner online, wie in der Launch-Checkliste.
- Persönliche Daten in Git oder auf dem Server: `daten.json` ist ignoriert, `fertig/` enthält nur eine feste Liste
  von Dateien (nie Konzept, Tests, Betrieb, Daten).
- Künstliche Knappheit: Der Gebietsschutz gilt wirklich und wird geführt. Alle vier Tricks und ihre Auflösung bleiben
  wörtlich wahr.

## Rahmen

- Bestehender Stack bleibt: statisches HTML/CSS/JS, keine Abhängigkeiten im Projekt. Das Einrichten braucht nur Node,
  das auf Manuels Mac schon installiert ist. Word- und Excel-Dateien entstehen einmalig mit Hilfswerkzeugen
  außerhalb des Projekts; danach sind die Dateien selbst die Vorlage.
- Barrierefreiheit wie bisher, auch im neuen Abschnitt und im erweiterten Ergebnis.
- Zahlen in Kalkulation und Produkten sind Annahmen und als solche markiert; die Arbeitsmappe rechnet mit
  Eingabefeldern, damit echte Partnerpreise sofort durchschlagen.
- Ansprache: Website, Angebot, Leitfaden und Mails per „du“ (Markenton); Rechnungen und Bedingungen neutral.

## Ansätze

| Frage | Optionen | Entscheidung |
|---|---|---|
| Produkt | A) vier fertige Grundton-Sets · B) alles maßgeschneidert | **A**, Manuels Wahl |
| Werkzeuge für den Betrieb | Word + Excel als Dateien · Notion/Google (Konten, Cloud, DSGVO) · eigene Web-App (Aufwand ohne Nutzen) | **Word + Excel**, meine Wahl: funktioniert offline, auch mit Pages und Numbers, und jeder Steuerberater kann damit arbeiten |
| Website-Daten | Hand-Bearbeitung von drei Dateien (E-Mail steht an 6 Stellen) · `daten.json` + Einrichten-Skript · CMS | **Skript**, meine Wahl: eine Quelle, Prüfung auf Vergessenes, und `fertig/` ist genau das, was hochgeladen wird |
| Vier Sets auf der Website | per JavaScript aus `GRUNDTOENE` · statisch im HTML + Test auf Gleichlauf | **statisch + Test**: ohne JavaScript lesbar und für Suchmaschinen sichtbar |

## Dem Builder überlassen

Genaue Formulierungen der Vorlagen und Texte, Gestaltung der Word-Dateien und der Postkarte, Aufbau der
Arbeitsmappe im Detail, Layout des Set-Abschnitts. Den Builder-Check mit eigenem Prüfer habe ich ausgelassen, weil
Manuel keine weiteren Rückfragen will; die Gesamtprüfung am Ende bleibt.
