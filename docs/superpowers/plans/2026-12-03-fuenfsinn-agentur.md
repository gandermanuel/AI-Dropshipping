# fünfsinn Website + Konzept – Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Statische One-Page-Website mit interaktivem Sinnes-Check plus Geschäftskonzept für eine sensorische Marketing-Agentur in Innsbruck.

**Architecture:** Reines HTML/CSS + ein `app.js` ohne Build-Schritt. Die Quiz-Logik ist eine reine Funktion, die im Browser und in Node läuft (Test mit `node --test`). Kontakt ausschließlich über `mailto:`/`tel:`.

**Tech Stack:** HTML5, CSS (Systemschriften), Vanilla JS, Web Audio API, Node 25 `node:test` für Tests.

**Spec:** `docs/superpowers/specs/2026-12-03-fuenfsinn-agentur-design.md`

## Global Constraints

- Keine externen Ressourcen (keine Fonts, CDNs, Embeds, Tracker); nur Systemschriften.
- Sprache Deutsch, Ich-Form, Standort Innsbruck, Arbeitstitel „fünfsinn“.
- Ton nur nach Klick, nie automatisch; `prefers-reduced-motion` respektieren.
- Keine erfundenen Kundenstimmen, Referenzen, Logos; Platzhalter sichtbar als `[Platzhalter: …]`.
- Duft-Partner nicht namentlich nennen.
- Preise: Sinnes-Check 190 €, Duft & Klang ab 1.290 €, Alle Sinne ab 2.900 €, Duft-Abo ab 39 €/Monat – jeweils „zzgl. allfälliger USt“.
- Kapazität im Text: höchstens 2 neue Paketkunden pro Monat.

## Review Focus

1. **JavaScript aus** → Quiz zeigt `<noscript>`-Hinweis, Kontakt bleibt nutzbar.
2. **Nur Tastatur** → Quiz mit nativen Radio-Buttons in `<fieldset>`, sichtbarer Fokus.
3. **Schmales Handy (360 px)** → kein horizontales Scrollen.
4. **Kein Mailprogramm / Clipboard-API fehlt (file://)** → Kopier-Knopf fällt auf Textauswahl zurück, kein Fehler.
5. **Umlaute im mailto-Link** → korrekt kodiert (Test in Task 1).

---

### Task 1: Sinnes-Check-Logik

**Files:**
- Create: `fuenfsinn/app.js` (Logik-Teil)
- Test: `fuenfsinn/test/profil.test.js`

**Interfaces:**
- Produces:
  - `GRUNDTOENE: Record<'zirbe'|'berg'|'stube'|'fels', {name, stimmung, duft, klang, haptik, licht, geschmack}>`
  - `FRAGEN: Array<{frage: string, antworten: Array<{text: string, ton: GrundtonKey}>}>` – genau 5 Fragen, je 4 Antworten (eine pro Grundton)
  - `profil(antworten: GrundtonKey[]) -> {key, ...GRUNDTOENE[key]} | null` – Mehrheit gewinnt; Gleichstand entscheidet die Antwort auf Frage 1; unbekannte Keys ignorieren; keine gültige Antwort → `null`
  - `mailtoLink(p, email: string) -> string` – Betreff + Text mit allen 5 Sinnen, `encodeURIComponent`
- Export: `if (typeof module !== 'undefined') module.exports = {GRUNDTOENE, FRAGEN, profil, mailtoLink}`

- [ ] **Step 1: Failing tests** in `fuenfsinn/test/profil.test.js`:
  - `profil(['berg','berg','zirbe','fels','berg']).key === 'berg'`
  - `profil(['stube','fels','fels','stube','zirbe']).key === 'stube'` (Gleichstand → Frage 1)
  - `profil([]) === null`, `profil(['xyz']) === null`
  - `FRAGEN.length === 5` und jede Frage deckt alle 4 Grundtöne ab
  - `mailtoLink(profil(['zirbe']), 'hallo@example.at')` beginnt mit `mailto:hallo@example.at?subject=`, enthält kein rohes `\n` und kein `ü`
- [ ] **Step 2:** `node --test fuenfsinn/test/` → FAIL (Modul fehlt)
- [ ] **Step 3:** Implementieren. Grundtöne (Tirol-Bezug): Zirbe (ruhig, geerdet), Bergfrisch (klar, lebendig), Stube (warm, gesellig), Fels (edel, reduziert).
- [ ] **Step 4:** `node --test fuenfsinn/test/` → alle PASS
- [ ] **Step 5:** Commit `feat(fuenfsinn): Sinnes-Check-Logik`

### Task 2: Website (index.html, style.css, UI in app.js)

**Files:**
- Create: `fuenfsinn/index.html`, `fuenfsinn/style.css`
- Modify: `fuenfsinn/app.js` (DOM-Teil, nur wenn `typeof document !== 'undefined'`)

**Interfaces:**
- Consumes: `FRAGEN`, `profil`, `mailtoLink` aus Task 1
- Produces: E-Mail-Adresse als eine Konstante `KONTAKT_EMAIL` in `app.js` und als Platzhalter in HTML

- [ ] **Step 1:** `index.html` mit Abschnitten: Hero → Idee → die fünf Sinne → Sinnes-Check (`<form id="check">`, wird aus `FRAGEN` gerendert, Ergebnis in `aria-live`-Region) → Pakete (Preise aus Global Constraints) → Ablauf (4 Schritte) → Über mich (Platzhalter-Foto) → Kontakt (mailto, tel, Kopier-Knopf) → Footer mit Impressum/Datenschutz.
- [ ] **Step 2:** `style.css`: warme Naturtöne, Systemschriften, responsive ab 360 px, sichtbarer Fokus, `prefers-reduced-motion`.
- [ ] **Step 3:** UI: Ergebnis-Knopf erst aktiv, wenn alle 5 Fragen beantwortet; „Klang hören“-Knopf spielt per Web Audio einen kurzen Akkord je Grundton (fehlt `AudioContext` → Knopf ausblenden); Kopier-Knopf mit Fallback auf Textauswahl.
- [ ] **Step 4:** Test weiterhin grün: `node --test fuenfsinn/test/`
- [ ] **Step 5:** Commit `feat(fuenfsinn): One-Page-Website`

### Task 3: Impressum + Datenschutz

**Files:** Create `fuenfsinn/impressum.html`, `fuenfsinn/datenschutz.html` (nutzen `style.css`)

- [ ] **Step 1:** Impressum nach § 5 ECG / § 25 MedienG mit Platzhaltern (Name, Adresse, Gewerbe „Werbeagentur“, Behörde Stadtmagistrat Innsbruck, WKO Tirol, UID falls vorhanden).
- [ ] **Step 2:** Datenschutz: keine Cookies, kein Tracking, Server-Logfiles beim Hoster, E-Mail-Kontakt, Betroffenenrechte, Datenschutzbehörde.
- [ ] **Step 3:** Commit `feat(fuenfsinn): Impressum und Datenschutz`

### Task 4: Konzept

**Files:** Create `fuenfsinn/konzept.md`

- [ ] **Step 1:** Recherche: 3–5 Duft-Manufakturen/Raumduft-Anbieter (AT, bevorzugt Tirol) mit B2B-Angebot; Quelle je Kandidat.
- [ ] **Step 2:** Abschnitte: Positionierung, Zielgruppen Tirol, Pakete + Leistungsumfang + Zeitaufwand, Partner (Kriterien + Kandidaten), Kundengewinnung (Sinnes-Check online, Duft-Postkarte, Begehungen), Recht (Gewerbe, SVS, Kleinunternehmer, CLP, AKM), Kalkulation (Startkosten < 1.000 €, Stundensatz, Break-even bei < 10 h/Woche), 90-Tage-Plan, Launch-Checkliste.
- [ ] **Step 3:** Commit `docs(fuenfsinn): Geschäftskonzept`

### Task 5: Prüfen

- [ ] **Step 1:** Website im Browser-Pane öffnen (Desktop + 375 px), Quiz durchspielen, Konsole ohne Fehler.
- [ ] **Step 2:** Konzept kritisch gegenlesen lassen; berechtigte Punkte einarbeiten.
- [ ] **Step 3:** Commit `fix(fuenfsinn): Review-Punkte`
