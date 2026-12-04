# fünfsinn – Redesign mit Video und Beeinflussungs-Hook

Design, 2026-12-04. Baut auf `2026-12-03-fuenfsinn-agentur-design.md` auf; alles dort Entschiedene gilt weiter,
außer wo hier etwas anderes steht.

## Absicht und Warum

Manuel findet die Seite zu brav („Kindergartenprojekt“). Sie soll auf den ersten Blick wie eine hochwertige
Agentur wirken, mit Animationen und einem Video im Hintergrund, das die Sinne anspricht. Der Hook: Wer den
Sinnes-Check macht, wird dabei selbst mit Werbetricks beeinflusst und bekommt danach gezeigt, wie. Die Seite
beweist damit, was fünfsinn verkauft.

## Ziele

1. **Hero mit echtem Video:** ein Zusammenschnitt aus fünf Pexels-Clips, einer je Sinn (Räucherwerk-Rauch,
   Plattenspieler, Hände in trockenem Gras, Nebelwald, Honig), ca. 15 s, Schleife, ohne Ton, auf dem eigenen
   Server. Unten erscheint der jeweilige Sinn als Wort. Pause-Knopf.
2. **Sinnes-Check als geführter Einstieg:** eine Frage pro Bildschirm mit Übergängen, Fortschrittsbalken.
3. **Vier echte Tricks**, alle wahr:
   - Priming durch das Video (warme Bilder vor der ersten Frage),
   - Fortschrittsbalken startet nicht bei 0 (1 von 6 Schritten gilt als erledigt, also 17 %),
   - Frage 4 hat eine vorausgewählte Antwort („Leinen, Wolle, Filz“),
   - Preisanker im Ergebnis: zuerst „Alle Sinne ab 2.900 €“, dann die Begehung um 190 €.
4. **Auflösung** direkt unter dem Ergebnis: „Moment. Ich habe gerade viermal versucht, dich zu beeinflussen.“ Je Trick:
   was passiert ist und was davon bei dir sichtbar war (Anzahl warmer Antworten, Vorauswahl behalten oder
   geändert). Schluss: nichts davon war gelogen, genau so arbeite ich für deinen Betrieb.
5. **Hochwertige Gestaltung:** dunkel und filmisch, Bodoni Moda als Display-Schrift (selbst gehostet, OFL),
   Systemschrift ohne Serifen für Fließtext, Alpenrose nur für die Hauptaktion. Die fünf Sinne bekommen
   Standbilder aus dem Video. Abschnitte blenden beim Scrollen dezent ein.

## Nicht-Ziele

Kein Framework, keine Animations-Bibliothek, kein Build. Kein Ton im Video. Keine Messung, ob die Tricks wirken.

## Anti-Ziele

- Tricks, die etwas Falsches behaupten: falscher Countdown, erfundene Bewertungen oder Zahlen, künstliche
  Knappheit. Wer vor der Auflösung abspringt, darf nicht getäuscht worden sein (UWG, Marke).
- Die Auflösung behauptet nicht, dass ein Trick sicher gewirkt hat; sie zeigt, was sichtbar war.
- Externe Ressourcen (Google Fonts, YouTube) – DSGVO.
- Bewegung, die sich nicht abschalten lässt.

## Rahmen

- Barrierefreiheit: Video stumm, Pause-Knopf (WCAG 2.2.2), bei `prefers-reduced-motion` kein Autoplay und
  keine Animationen, nur Standbild. Tastatur durch den ganzen Check, Fokus auf der jeweils neuen Frage.
- Ohne JavaScript bleibt alles lesbar; der Check zeigt dann den bestehenden Hinweis.
- Gewicht: Desktop-Video ≤ 5 MB, Handy bekommt eine eigene Hochformat-Fassung (`<source media>`).
- Lizenz: Pexels-Lizenz (kostenlos, kommerziell, ohne Namensnennung); Quellen in `medien/QUELLEN.md` als
  Nachweis. Schrift mit `OFL.txt`.

## Ansätze

| Ansatz | Abwägung | Entscheidung |
|---|---|---|
| A) Statische Seite weiterführen, CSS-Animationen + IntersectionObserver | kein Build, schnell, DSGVO-sauber | **gewählt** |
| B) GSAP o. ä. selbst gehostet | weichere Scroll-Animationen, aber eine Abhängigkeit für Effekte, die CSS kann | verworfen |
| C) Framework (Astro/React) | Build-Schritt und Wartung ohne Nutzen für einen One-Pager | verworfen |

Video: echtes Video (Manuels Wahl) statt Code-Animation.

## Dem Builder überlassen

Schnittpunkte und Farbkorrektur der Clips, genaue Texte der Auflösung, Layout-Details der Abschnitte.
