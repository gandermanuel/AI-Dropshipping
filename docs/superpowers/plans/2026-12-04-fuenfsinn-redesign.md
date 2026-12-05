# fünfsinn Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Die One-Page-Website bekommt ein Video-Hero, hochwertige Gestaltung mit Animationen und einen geführten Sinnes-Check, der vier echte Werbetricks einsetzt und danach auflöst.

**Architecture:** Bleibt statisch (HTML/CSS/Vanilla-JS, kein Build). Neue Logik als reine Funktionen in `app.js` (Node-testbar wie bisher), DOM-Teil darunter. Medien liegen in `fuenfsinn/medien/`, Schrift in `fuenfsinn/schrift/`.

**Tech Stack:** HTML, CSS (Animationen, IntersectionObserver), Vanilla-JS, `node:test`, ffmpeg für den Schnitt.

**Spec:** `docs/superpowers/specs/2026-12-04-fuenfsinn-redesign-design.md`

## Global Constraints

- Keine externen Ressourcen, keine Cookies, kein Tracking; Video und Schrift selbst gehostet.
- Desktop-Video ≤ 5 MB; Handy-Fassung im Hochformat über `<source media>`.
- Video: `muted autoplay loop playsinline`, Pause-Knopf; bei `prefers-reduced-motion: reduce` kein Autoplay, Standbild.
- Alle Tricks sind wahr: keine erfundenen Zahlen, Bewertungen, Countdowns oder Knappheit.
- Fortschritt = `(beantwortet + 1) / (FRAGEN.length + 1)`, gerundet; Start 17 %.
- Vorauswahl: Frage 4 (Index 3), Antwort `stube` („Leinen, Wolle, Filz“).
- Warme Antworten = `zirbe` oder `stube`.
- Texte in Du-Form, de-AT; Preise wie bisher (190 €, ab 1.490 €, ab 2.900 €, ab 39 €/Monat).
- Tests: `node --test fuenfsinn/test/*.test.js`.

## Review Focus

- Tastatur: Enter in einer Frage geht zur nächsten, Fokus landet auf der neuen Frage, „Zurück“ behält Antworten.
- `prefers-reduced-motion`: kein Autoplay, keine Einblend-Animationen, Inhalte trotzdem sichtbar.
- Ohne JavaScript: alle Abschnitte sichtbar (Einblenden nur mit `.js`-Klasse), Check zeigt Hinweis.
- 360 px Breite und 125 % Schrift: kein horizontales Überlaufen, Hero-Text lesbar über dem Video.
- Kontrast: heller Text über dem Video an jeder Stelle des Schnitts lesbar (Verlauf).

---

### Task 1: Auflösungs-Logik

**Files:**
- Modify: `fuenfsinn/app.js` (reine Funktionen, Export)
- Test: `fuenfsinn/test/profil.test.js`

**Interfaces:**
- Produces: `VORAUSWAHL = { frage: 3, ton: 'stube' }`, `fortschritt(beantwortet: number) -> number` (Prozent), `aufloesung(antworten: string[]) -> {titel, was, beiDir}[]` (4 Einträge: Video, Balken, Vorauswahl, Preisanker).

- [ ] **Step 1: Failing tests**
  - `fortschritt(0) === 17`, `fortschritt(5) === 100`
  - `VORAUSWAHL` zeigt auf eine Antwort, die es in Frage 4 gibt
  - `aufloesung(['zirbe','stube','berg','stube','fels'])`: 4 Einträge; Video-Eintrag nennt „3 von 5“; Vorauswahl-Eintrag sagt „behalten“; Balken-Eintrag nennt „17 %“
  - `aufloesung([... , 'fels' an Index 3, ...])`: Vorauswahl-Eintrag sagt „geändert“; bei 1 warmen Antwort kein „gewirkt“-Satz, sondern dass es schwer war, dich zu beeinflussen
- [ ] **Step 2:** Run tests → FAIL (`fortschritt is not a function`)
- [ ] **Step 3:** Implement in `app.js`, export
- [ ] **Step 4:** Run tests → PASS (alle)
- [ ] **Step 5:** Commit `feat(fuenfsinn): Auflösungs-Logik für den Beeinflussungs-Check`

### Task 2: Medien

**Files:**
- Create: `fuenfsinn/medien/sinne.mp4` (1920×1080), `fuenfsinn/medien/sinne-hoch.mp4` (540×960), `fuenfsinn/medien/sinne.jpg` (Poster), `fuenfsinn/medien/{riechen,hoeren,fuehlen,sehen,schmecken}.jpg` (Standbilder 4:5), `fuenfsinn/medien/QUELLEN.md`
- Create: `fuenfsinn/schrift/bodoni-moda-latin.woff2`, `fuenfsinn/schrift/OFL.txt`

- [ ] **Step 1:** Schnitt: je Clip 3,6 s, Überblendung 0,8 s, Ein-/Ausblenden aus Schwarz; Reihenfolge Riechen, Hören, Fühlen, Sehen, Schmecken (Wechsel alle 2,8 s, Gesamt 14,8 s); leicht entsättigt
- [ ] **Step 2:** Prüfen: `ffprobe` Dauer ≈ 14,8 s, kein Ton; Desktop ≤ 5 MB; Standbilder ansehen
- [ ] **Step 3:** Commit `feat(fuenfsinn): Video, Standbilder und Schrift`

### Task 3: Seite neu gestalten

**Files:**
- Modify: `fuenfsinn/index.html`, `fuenfsinn/style.css`, `fuenfsinn/app.js` (Video-Steuerung, Sinn-Beschriftung, Einblenden)

**Interfaces:**
- Consumes: Medien aus Task 2.

- [ ] **Step 1:** Hero mit Video (Poster, zwei Quellen), Verlauf, Pause-Knopf, Sinn-Wort im Takt (`Math.min(4, floor(t / 2.8))`)
- [ ] **Step 2:** Abschnitte neu: Idee als großes Zitat, fünf Sinne mit Standbildern, Pakete, Ablauf, Über mich, Kontakt; Einblenden per IntersectionObserver nur mit `.js`
- [ ] **Step 3:** Impressum/Datenschutz mit neuem Stil prüfen
- [ ] **Step 4:** Tests laufen weiter (`node --test fuenfsinn/test/*.test.js` → PASS)
- [ ] **Step 5:** Commit `feat(fuenfsinn): Redesign mit Video-Hero`

### Task 4: Geführter Check, Ergebnis mit Anker, Auflösung

**Files:**
- Modify: `fuenfsinn/app.js`, `fuenfsinn/index.html`, `fuenfsinn/style.css`

**Interfaces:**
- Consumes: `fortschritt`, `VORAUSWAHL`, `aufloesung`, `profil`, `mailtoLink`.

- [ ] **Step 1:** Eine Frage pro Schritt, Weiter/Zurück, Balken mit `fortschritt`, Vorauswahl gesetzt, Fokus auf neuer Frage
- [ ] **Step 2:** Ergebnis: Etikett, darunter Angebot (2.900 € zuerst, dann 190 € mit E-Mail-Knopf), dann Auflösung mit „Zeig mir, wie“ und vier Karten aus `aufloesung`
- [ ] **Step 3:** Tests → PASS
- [ ] **Step 4:** Commit `feat(fuenfsinn): geführter Sinnes-Check mit Auflösung`

### Task 5: Prüfen und Abschluss

- [ ] **Step 1:** Browser: Desktop, 360 px, reduzierte Bewegung, Tastaturdurchlauf, Konsole ohne Fehler
- [ ] **Step 2:** `konzept.md`: Hook kurz beschreiben (Kapitel Website/Kundengewinnung)
- [ ] **Step 3:** Commit und Push, PR-Beschreibung ergänzen
