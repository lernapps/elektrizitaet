---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, as in the app's first plan. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs of this increment, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: {}
---

# Increment: runde-2

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-21. Explore, Plan, Code, Commit.*

## Goal

Runde 2 (Epic lernapps/apps#376, Teil A von #345): Jede der zehn Bedienkomponenten wird beim ersten Einsatz mit einer kleinen
Geschichte eingeführt, alle Komponenten sehen gleich aus und heißen gleich, nichts Ungenutztes; die zwei Seiten aus PR #105 und
jede Übung, die ein fremder Laie ohne die Seite löst, werden schwerer.

## Key decisions

- Seiten-IDs, URLs, Kapitel und Tutorregeln bleiben unverändert (bestehende Links und Fortschritt). Auftrag.
- Übungs-IDs bleiben, auch wenn die Art einer Übung wechselt; ein gespeicherter Stand der alten Art darf die Seite nicht brechen (Test oder Browser-Check mit altem localStorage). Nachtrag des Orchestrators.
- Jede Falle lehrt die Seite vorher: schwerer heißt, die Übung braucht einen Gedanken der Seite; fehlt er, kommt ein kurzer Block auf die Seite oder die Falle fliegt raus. Mehrere naive Löser je Generator erlaubt, jeder einzeln ≥ 70 % falsch. Nachtrag des Orchestrators.
- Zusatztest je Generator: keine konstante Antwort und nicht „die größte Zahl“ trifft bei mehr als 30 % der 67 Seeds; Aufgaben mit nur 2 Antworten möglichst vermeiden, sonst Begründung im Bericht. Nachtrag des Orchestrators.
- Musterseite = `stromkreis/spannungsquellen` nach Slice 1 und 2, mit Laientest und Screenshots (360 px, Desktop), Checkpoint vor Slice 3. Orchestrator.
- Slice 1 ändert nur Darstellung und Texte der fünf Messkomponenten, nicht `generate`/`check`: deren Generatoren gelten als nicht angefasst, also kein neuer naiver Löser dort (Bericht nennt es). (guess)
- „Nichts Ungenutztes“ prüfte ich selbst je Komponente (Texte, Legenden, Regler, Zustände; ungenutzt war der Text `light` in `Quellen`, entfernt); kein weiterer Sub-Agent, weil der Orchestrator nach dem Nutzungslimit Sub-Agenten auf je einen Laientest je Kapitel begrenzt hat.
- `scope`: keines, wie bisher; Runde 2 ändert den Umfang der App nicht.
- Nachträge des Orchestrators: generierte Auswahl braucht mindestens 4 etwa gleich oft richtige Antworten (sonst Zahl, Reihenfolge oder Auswahl aus mehreren Teilen); Rückmeldung nennt den Gedanken der Seite, nie die Gegenantwort; Hinweise nennen Abschnitte mit echtem Titel; Zahlenfelder lesen „6 e“, „+6“, „−2“, Komma; Zuordnungen bei 360 px ansehen, rechte Seiten kurz.
- Ein Messgerät für die ganze App: `Skalenzeiger` (Zeiger und Skala, keine Zahl). `Zeiger.vue` mit Digitalanzeige fällt weg. Regel „Messgeräte“ der Runde 2.
- Eine Strom-Darstellung: Perlen mit Pfeilspitze (wie `Leitung`), auch in `Fluss` (älteres Orange ohne Pfeil fällt weg). (guess)
- Die Batterie heißt in jeder Zeichnung gleich: Schaltzeichen mit + an der langen Platte und ihre Spannung daneben („4,5 V“), nicht das Wort „Batterie“. (guess)

## Notes

- Keine neuen Kompetenzen; die Bausteine der Seiten bleiben. Keine neue Recherche nötig: Fakten wie in Runde 1 (Wikipedia-Quellen in `app.yaml`).
- Zehn Bedienkomponenten, Ort der Einführung (erste Nutzung in der Reihenfolge der App): `Quellen` und `QuellenAufgabe`
  (`stromkreis/spannungsquellen`), `SchaltungBauen` (`schaltungen/schalter-schaltzeichen`), `StromMessen` (`groessen/stromstaerke`),
  `SpannungMessen` (`groessen/spannung`), `DrahtLabor` (`groessen/widerstand`), `OhmLabor` (`groessen/ohmsches-gesetz`),
  `SchaltungVorhersage` (`schaltungen-messen/reihenschaltung`), `WechselLabor` und `WechselAufgabe` (`wechselstrom/gleich-wechselstrom`).
- Bestand der Unterschiede: zwei Messgeräte (`Zeiger`: Kreis, Bogen ohne Striche, Zahl darunter; `Skalenzeiger`: Skala, keine Zahl), zwei
  Strombilder (`Fluss`: orange Punkte ohne Richtung; `Leitung`: Perlen mit Pfeilspitze), Batterie mal „Batterie“, mal „6 V“, mal ohne Wort
  (OhmLabor), mal als Kasten mit + und − (`Quellen`). Knöpfe: „Strom einschalten/ausschalten“, „Neu anfangen“, „Anhalten/Fortsetzen“.
- Didaktik der Einführung: vor dem ersten Einsatz ein Text „Stell dir vor …“ (2 bis 3 Sätze, eine Lage aus dem Alltag oder dem
  Physikraum), danach „Das siehst du: … Das bedienst du: …“. Spätere Einsätze nennen nur die Aufgabe.
- Schwerere Übungen (Seite `spannungsquellen`, 5-6): Kette mit Batterien verschiedener Spannung, die man aus der Zeichnung abliest,
  LED-Schaltungen mit zwei LEDs hintereinander in einem Zweig. Seite `gleich-wechselstrom` (7-8): Frequenz aus einer Kurve ablesen
  (Zeitachse in der Zeichnung, keine Zahl im Text), Richtungswechsel rückwärts (aus Wechseln und Zeit die Frequenz).
- Umfang: alle 15 Seiten für Einführung, Einheitlichkeit und „nichts Ungenutztes“; schwerere Übungen nur auf den zwei Seiten und wo der
  Laientest „ohne die Seite lösbar“ meldet. Nicht: neue Seiten, neue Kapitel, neue Größen, Folge-Issue.

## Explore

<!--
- All content questions belong here; Plan maps the answers onto the app. Ask; write no code.
- Skip what earlier answers or the app already tell. At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Read the README of the archetype's template (its path is in skill `lernapps-app`): what the app can do now.
      Tell the creator what is new, if it matters for this increment.
- [x] Load the content guide `.agents/skills/app-content/SKILL.md` and read the earlier plans in `.vibe/plans/`: what
      the app teaches, how its content is made, what is open.
- [x] Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] (skipped: keine neuen Kompetenzen; Quellen wie in Runde 1) Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Ja, weiter zum Plan. Skalenzeiger ohne Digitalzahl überall; Perlen mit Pfeilspitze, sie heißen Strom, nie Elektronen, Richtung = technische Stromrichtung (von + nach −), kein Satz darf den Elektronen von − nach + der App 9-10 widersprechen; Batterie als Schaltzeichen mit Spannung, Quellen behält den Kasten; Geschichten ja, Wasseruhr gut; IDs, URLs, Tutorregeln, Übungs-IDs bleiben. (Orchestrator)

### Answers

- Checkpoint Musterseite: „Ja, die anderen Kapitel folgen diesem Muster. Pflicht: Messwert und Skala als visuell versteckter Text für Screenreader bei jedem Skalenzeiger, ebenso Batteriespannungen in `ziel` und die LED-Schaltung in `zweig`. Rest per Ausschluss (sq-einstellbar, sq-steckdose) mit Begründung in Ordnung.“ (Orchestrator)

- Auftrag des Orchestrators (für den Owner, autonomes Arbeiten): Runde 2 mit fünf Punkten; Punkte 2 bis 4 für die ganze App, schwerere
  Übungen nur auf den 2 Seiten aus PR #105 und wo der Laientest „ohne die Seite lösbar“ meldet. IDs, URLs, Tutorregeln unverändert. Kein Folge-Issue.

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-explainer-design` says, and say why the guide's patterns do not fit.
- [x] Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Ja, bau so. Musterseite stromkreis/spannungsquellen nach Slice 1 mit Laientest, Checkpoint mit Screenshots 360 px und Desktop vor Slice 3; Slice 1: alle betroffenen Komponenten bei 360 px mit 5 Seeds ansehen; gw-frequenz: Seite zeigt vorher zwei Richtungswechsel je Periode. (Orchestrator)

### Content method

- Muster bleiben die des Leitfadens (Einordnen, Vorhersagen, Beurteilen, Rechnen, Sehen und messen, Bauen, Quellen/Richtung/Wechselstrom).
- Neu, Muster „Ablesen und deuten“ und „Anwenden“: `QuellenAufgabe` Art `zweig` (LEDs hintereinander) und `ziel` (welche Batterie
  umdrehen), `WechselAufgabe` Art `frequenz` (Frequenz an der Kurve ablesen), `generated` `gw-frequenz`. Skizzen:
  `.vibe/sketches/runde-2-neue-arten.md`. Jede neue Art bekommt vorher einen kurzen Block auf der Seite, der den Gedanken lehrt.
- Einführung je Komponente: ein `text`-Block direkt vor der ersten Nutzung: „Stell dir vor …“ (Lage), dann „Das siehst du: …“ und
  „Das bedienst du: …“. Der bisherige „So geht es“-Text in der Komponente wird gekürzt, nichts doppelt.
- Gemeinsames Aussehen: ein Messgerät (`Skalenzeiger`), ein Strombild (Perlen mit Pfeilspitze, „Strom“, technische Stromrichtung von +
  nach −), eine Batterie (Schaltzeichen, + an der langen dünnen Platte, Spannung daneben), gleiche Knöpfe („Strom einschalten“,
  „Strom ausschalten“, „Neu anfangen“, „Anhalten“, „Fortsetzen“).
- Kann nicht: Elektronen (kommen erst in 9-10, kein Satz widerspricht der Elektronenbewegung von − nach +), Innenwiderstand,
  Frequenzen über 1,5 Hz in Bewegung.
- Lernhandlung je neuer Art: `zweig` – den Weg des Stroms durch einen ganzen Zweig verfolgen und sehen, dass eine sperrende LED den
  Zweig sperrt. `ziel` – das Verfahren der Seite rückwärts anwenden: probieren, welche Umkehr die Zielspannung gibt. `frequenz` – an der
  Zeitachse ganze Wellen zählen und durch die Zeit teilen. Voraussetzungen: alle auf der Seite selbst; keine neue Wiederholseite.

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] (skipped: Branch runde-2 ab origin/main, Vorgabe des Orchestrators) `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] (skipped: tooling 0.26.7 und app-templates 0.45.5 sind schon die neuesten) Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Slice 1 (ich, allein, vor allen anderen): gemeinsames Aussehen. Fluss zeichnet Perlen mit Pfeilspitze wie Leitung (Farben der Seite); StromMessen, SpannungMessen, DrahtLabor, OhmLabor, SchaltungVorhersage messen mit Skalenzeiger statt Zeiger (keine Digitalzahl; Zeiger.vue/.ts entfernt); Batterie überall Schaltzeichen mit + und Spannung, SchaltungBauen ohne das Wort Batterie; naiv() in jeder angefassten Logik mit Test; 360 px mit 5 Seeds.
- [x] Slice 2 (ich): Kapitel stromkreis. spannungsquellen: Geschichte vor Quellen und vor QuellenAufgabe; neue Arten QuellenAufgabe zweig (zwei LEDs hintereinander in einem Zweig) und ziel (welche Batterie umdrehen für eine Zielspannung), dazu je ein kurzer Block auf der Seite, der den Gedanken lehrt; Übungs-IDs bleiben. Danach Laientest und Fachprüfung des Kapitels (fremde Sub-Agenten), Funde beheben.
- [x] Slice 3 (ich): Kapitel schaltungen. Geschichte vor SchaltungBauen auf schalter-schaltzeichen, spätere Seiten nur Aufgabe; Laientest des Kapitels, Funde beheben.
- [x] Slice 4 (ich): Kapitel alltag. Keine Komponente; Laientest des Kapitels, was ohne Seite lösbar ist, wird schwerer oder fliegt raus.
- [x] Slice 5 (ich): Kapitel groessen. Geschichten vor StromMessen (Wasseruhr), SpannungMessen, DrahtLabor, OhmLabor; Laientest nach stromstaerke, dann übrige Seiten, Funde beheben.
- [x] Slice 6 (ich): Kapitel schaltungen-messen. Geschichte vor SchaltungVorhersage auf reihenschaltung; Laientest des Kapitels, Funde beheben.
- [x] Slice 7 (ich): Kapitel wechselstrom. Geschichten vor WechselLabor und WechselAufgabe; neue Art WechselAufgabe frequenz (Frequenz an der Zeitachse der Kurve ablesen) und generated gw-frequenz (Frequenz aus Richtungswechseln und Zeit) mit naiven Lösern; Laientest und Fachprüfung, Funde beheben.
- [x] Slice 8 (ich): Liste je Komponente in app-content (Name, Bedienung, Begriffe, Beschriftung, Seite der Einführung); Prüfung „nichts Ungenutztes“ je Komponente durch einen fremden Sub-Agenten; alter localStorage-Stand bricht keine Seite; Bericht Runde 2 in .vibe/laientest.md.
<!-- tasks: slices (8 added): one per competency, as written in Plan -->
- [x] A new pattern: load skill `lernapps-learner-check`, do its learner check on the page. Fix what it finds.
- [x] A new pattern: do the subject check of skill `lernapps-learner-check` on the page. Fix what it finds.
- [x] **Checkpoint:** the pattern page, after the first slice. Show it to the creator. A new pattern: ask whether
      the others may follow it, and wait.
      Creator: Ja, die anderen Kapitel folgen diesem Muster; Pflicht: Messwert und Skala für Screenreader. (Orchestrator)
- [x] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

- [x] If pages or exercises changed, load skill `lernapps-explainer-self-assessment` and update the self-assessment
      as it says. Commit.
- [x] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [x] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
      Creator: Folge-Issue #109 angelegt; PR #108 geht dem Owner zur Entscheidung vor; nicht mergen, Arbeit beenden. (Orchestrator)
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [ ] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [ ] The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [ ] The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [ ] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, content guide, messages or answers, and your choice. "None" if none. -->
