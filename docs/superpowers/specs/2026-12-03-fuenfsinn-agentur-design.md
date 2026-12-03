# fünfsinn – Agentur für sensorisches Marketing (Tirol)

Design, 2026-12-03. Arbeitstitel „fünfsinn“ (Firmenbuch/Marke noch nicht geprüft).

## Absicht und Warum

Manuel gründet eine Ein-Personen-Agentur in Innsbruck. Sie hilft **Einzelunternehmern in Tirol**
(Friseur, Café, Physio, Hofladen, Ferienwohnung, Studio …), ihre Marke mit **allen Sinnen**
erlebbar zu machen: Duft, Klang, Haptik, Licht/Farbe, Geschmack. Er will damit Dienstleistung
**und** Produkte verkaufen. Die Website soll selbst schon sensorisch wirken und so Kunden anlocken –
sie ist das erste Referenzstück.

## Ziele

1. **Website**, die Einzelunternehmer in Tirol anspricht und zu Anfrage oder Termin führt.
2. **Sinnes-Check online** als Lockmittel: 5 Fragen → sofort ein Sinnesprofil der eigenen Marke
   → Knopf „Profil schicken / Termin anfragen“ (vorausgefüllte E-Mail).
3. **Konzept** (`fuenfsinn/konzept.md`): Positionierung, Zielgruppen, Pakete und Preise, Partner,
   Kundengewinnung (inkl. Duft-Postkarte), Recht, einfache Kalkulation, 90-Tage-Startplan.

## Nicht-Ziele

Kein Online-Shop/Checkout/Lager, kein CMS, keine Datenbank, kein Login, nur Deutsch, kein Tracking.

## Anti-Ziele (wäre ein Fehlschlag, auch wenn es technisch läuft)

- Erfundene Kundenstimmen, Referenzen oder Logos (UWG, Vertrauen). Nur klar markierte Platzhalter.
- Ton, der von selbst startet; Pop-ups; Druckverkauf – widerspricht der Marke.
- Externe Ressourcen (Google Fonts, CDNs, Embeds) – DSGVO-Risiko.
- Stockfotos, die wie eigene Arbeit wirken.

## Rahmen

- **Recht AT:** Impressum (§ 5 ECG, § 25 MedienG), Datenschutzerklärung – mit Platzhaltern für Manuels Daten.
- **Zielgruppe B2B** (Unternehmer) – kein Verbraucher-Widerrufsrecht als Kernthema.
- **Raumduft ist ein CLP-pflichtiges Gemisch:** Partner-Manufaktur ist Hersteller/Inverkehrbringer,
  fünfsinn vermittelt bzw. verkauft deren fertig gekennzeichnete Ware.
- **Musik im Geschäft ist AKM-pflichtig** – Klangkonzept weist darauf hin bzw. nutzt lizenzfreie Musik.
- **Barrierefreiheit:** Tastatur bedienbar, gute Kontraste, `prefers-reduced-motion`, Ton nur auf Klick.
- **Hosting:** beliebiger statischer Host.

## Ansätze

| Ansatz | Abwägung | Entscheidung |
|---|---|---|
| A) Eigene statische Website (HTML/CSS, etwas JS) | schnell, kein Abo, kein Tracking, voll lieferbar; Texte ändern = Datei bearbeiten | **gewählt** |
| B) Shopify | Shop schon vorhanden, aber ~30 €/Monat und Shop jetzt nicht nötig | verworfen |
| C) Baukasten (Wix, Squarespace) | selbst klickbar, aber Abo, Tracking standardmäßig, nicht als Produkt lieferbar | verworfen |

Geschäftsmodell: **Mischform** (von Manuel gewählt) – feste Pakete sind der Kern, günstiger
Sinnes-Check vor Ort als Einstieg, Duft liefert eine Partner-Manufaktur im Paket.

## Entschieden

- Standort Innsbruck, Ansprache in Ich-Form, Preise sind Vorschläge.
- Fotos: Platzhalter für Manuels echte Fotos.

**Pakete (Vorschlag, im Konzept begründet):**

| Paket | Inhalt | Preis |
|---|---|---|
| Sinnes-Begehung (vor Ort; Online-Quiz heißt Sinnes-Check) | 90 min, alle 5 Sinne, Kurzbericht mit 5 Sofortmaßnahmen; wird bei Buchung eines Pakets angerechnet | 190 € |
| Duft & Klang | Duft aus der Partner-Bibliothek abgestimmt, Diffusor, Klangkonzept inkl. Lizenzlösung, Nachbesuch | ab 1.490 € |
| Alle Sinne | zusätzlich Sound-Logo, Haptik (Visitenkarten, Gutscheine, Verpackung), Licht/Farbe-Beratung, Geschmacksmoment, Umsetzungsbegleitung | ab 2.900 € |
| Duft-Abo | Nachfüllung über Partner, laufend | ab 39 €/Monat |

**Website-Aufbau** (`fuenfsinn/`):

- `index.html` – One-Pager: Hero → Idee („Kunden erinnern sich an Gefühle“) → die fünf Sinne →
  Sinnes-Check (Quiz) → Pakete → Ablauf in 4 Schritten → Über mich (Platzhalter) → Kontakt (E-Mail, Telefon).
- `impressum.html`, `datenschutz.html`
- `style.css` – Systemschriften, warme Naturtöne (Tiroler Holz, Stein, Wald), keine externen Dateien.
- `app.js` – Quiz-Logik + sanfter Klang per Web Audio API (keine Audiodateien, nur auf Klick).
- Kontakt ohne Formular-Backend: `mailto:` mit vorausgefülltem Sinnesprofil.

## Manuels Ausgangslage (beantwortet)

- **Zeit:** nebenbei, unter 10 h/Woche → Kapazität max. 1–2 Paketkunden pro Monat; Pakete so schneiden,
  dass sie in dieser Zeit lieferbar sind; Akquise mit wenig Aufwand.
- **Budget:** unter 1.000 € → Minimalstart: kleine Postkarten-Auflage, Duftproben über den Partner, kein eigener Musterkoffer.
- **Stand:** kein Gewerbe, kein Partner → Konzept erklärt die Schritte (Werbeagentur ist laut WKO ein freies Gewerbe)
  und listet Partner-Kandidaten mit Auswahlkriterien. Kleinunternehmerregelung wahrscheinlich → Website schreibt
  „zzgl. allfälliger USt“, bis der Status klar ist.
- **Name:** „fünfsinn“ bleibt Arbeitstitel, Prüfung steht in der Launch-Checkliste.

## Entscheidungen nach dem Gegenlesen (Claudes Calls)

- **Preise öffentlich** als „ab“-Preise, netto für Unternehmer. Transparenz passt zur Marke.
- **Partner wird auf der Website nicht namentlich genannt**, solange kein Vertrag besteht; das Konzept führt Auswahlkriterien und Kandidaten.
- **Kontakt:** `mailto:` plus sichtbare Adresse mit Kopier-Knopf für Leute ohne Mailprogramm.
- **Name:** „Fünfsinn“ ist auch ein Familienname (u. a. einer Autorin zum Thema Markenbildung, NRW) und Name eines Musikkollektivs – vor Launch Firmenbuch, Markenregister und Domain prüfen.
- **Launch-Checkliste** im Konzept: alles, was vor dem Online-Gehen echte Daten braucht (Impressum, Fotos, Partner).

## Dem Builder überlassen

Genaue Texte, Farbwerte, Quizfragen und Zuordnung zu Profilen, Layout-Details, Gliederungstiefe des Konzepts.
