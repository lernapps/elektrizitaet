---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Keep all four keys.
# Archetype as in the app's first plan; set it when you start. Never changes.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit. Change the value line below, never this comment.
phase: commit
# prePushFailures: failed pre-push runs of this increment, written by the hook. Never change it.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks. Never change it.
failedChecks: {}
---

# Increment: Spannungsquellen und Gleich-/Wechselstrom

*Gestartet 2026-12-20 (Auftrag lernapps/apps#345 Teil A, Epic #376). Die App läuft live; alles Bestehende bleibt.*

## Goal

Zwei neue Seiten, beide Sprachen: `stromkreis/spannungsquellen` (Baustein `spannungsquellen`, 5-6) und
`wechselstrom/gleich-wechselstrom` (Baustein `gleich-wechselstrom`, 7-8, neues Kapitel `wechselstrom` am Ende).

## Key decisions

- Kompatibel: keine Seiten-ID, kein Kapitel, kein Text entfernt. Geändert nur: die Aussage „Wechselstrom kommt später“ in
  `intro` und in der Tutorregel (zeigt jetzt auf die neue Seite), und die Seitenliste von `stromkreis` (neue Seite zuletzt).
- `lernapps check` auf tooling 0.26.6 mit der live Karte: keine Fehler zu `widerstand`, `ohmsches-gesetz`,
  `reihenschaltung-groessen`, `parallelschaltung-groessen` (Karte 9-10, App 7-8). Es gibt keine Regel zur Stufe.
- Stromrichtung: technische Stromrichtung, außerhalb der Quelle vom Pluspol durch den Verbraucher zum Minuspol. Wasserbild:
  Pluspol = Ausgang der Pumpe. Elektronen kommen nicht vor.
- Wechselspannung: Frequenz im Versuch höchstens 1,5 Hz (die zwei LEDs zusammen höchstens dreimal je Sekunde, WCAG 2.3.1); 50 Hz der Steckdose
  nur als Zahl. 230 V nur als Warnung und Beispiel.
- Komponenten (eigene, im Stil der App, Farben nur aus den Seitenvariablen, Bedeutung durch Form und Beschriftung):
  `Quellen` (ausprobieren), `QuellenAufgabe` (`led`, `kette`), `WechselLabor` (ausprobieren, Echtzeit), `WechselAufgabe`
  (`leds`, `kurven`), dazu `Bauteil` (Symbole) und `Skalenzeiger` (Zeiger mit Nullpunkt in der Mitte).
- Übungen: harte Bedingung des Owners (`exercise-needs-the-page` wie ein Fehler), naive Löser in den Tests, Laientest durch frische
  Sub-Agenten, Bericht in `.vibe/laientest.md`.

## Notes

- Der Eintrag `entries/elektrizitaet.yaml` und die Karte bleiben unberührt (Publisher-Bot, Issue #679).
- Weitere Hinweise zum Inhalt stehen in `.agents/skills/app-content/SKILL.md`.

## Code

### Tasks

- [x] Gemeinsame Logik `Strom.ts`, `Bauteil`, `Skalenzeiger`
- [x] Seite `spannungsquellen` mit `Quellen` und `QuellenAufgabe`, beide Sprachen
- [x] Laientest kurz nach der ersten Seite
- [x] Seite `gleich-wechselstrom` mit `WechselLabor` und `WechselAufgabe`, beide Sprachen
- [x] Tests mit naiven Lösern, Echtzeit-Test, 360-px-Prüfung mit 5 Seeds
- [x] Laientest und Fachprüfung über alle neuen Seiten, Bericht `.vibe/laientest.md`
- [x] `lernapps check`, PR

## Commit

- [ ] PR auf `main` in lernapps/elektrizitaet, nicht selbst mergen
