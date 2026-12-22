---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

## Curriculum

Deutschland, länderübergreifend, Schulform-übergreifend, Jahrgang 5 bis 8 (Physik bzw. Naturwissenschaften). Die Lerntexte
nennen kein Land und keinen Lehrplan; das Zitat steht nur hier und im Plan.

- **Klasse 5 und 6** (Kapitel `stromkreis`, `schaltungen`, `alltag`): **kein offizielles Lehrplandokument zitiert**. Die
  Recherche fand nur schulinterne Pläne und Unterrichtsmaterial, die übereinstimmend dieselben Themen nennen (Stromkreis,
  Leiter/Nichtleiter, Schalter und Schaltpläne, Reihen- und Parallelschaltung, Wirkungen des Stroms, Sicherheit). Lehrplan
  nicht geprüft; das Zitat ist nachzureichen, sobald ein Land festgelegt ist.
- **Klasse 7 und 8** (Kapitel `groessen`, `schaltungen-messen`): Lehrplanzitat Bayern, Gymnasium: *Fachlehrplan Physik 8 –
  Phänomene experimentell untersuchen und modellieren*, Staatsinstitut für Schulqualität und Bildungsforschung (ISB),
  LehrplanPLUS, Jahrgangsstufe 8, Lernbereich 1 „Elektrischer Strom“ (ca. 14 Std.),
  <https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/8/physik>, geöffnet am 2026-10-15. Er nennt: Stromkreismodell,
  Stromstärke, Spannung, Widerstand mit Definitionsgleichung, Kennlinien, Reihen- und Parallelschaltung mit höchstens drei
  Widerständen, Kurzschluss, Haushaltsinstallation. Das ohmsche Gesetz steht dort nicht ausdrücklich (nur „ohmscher und
  nicht-ohmscher Widerstand“); es ist aufgenommen, weil andere Länder es in diesen Jahrgängen behandeln (nicht geprüft). Die
  Jahrgangsstufe ist je nach Land verschieden (Bayern: 8); die App sagt deshalb „Klasse 7 und 8“.
- **Wechselstrom**: Kapitel `wechselstrom` hinter `schaltungen-messen`, bisher eine Seite (`gleich-wechselstrom`, Baustein der
  Karte 7-8: Gleich- und Wechselspannung unterscheiden, Beispiele nennen). Später dort: Generator, Transformator.
- **Später**: danach Leistung und Energie, Magnetismus und Elektromagnet. Die Kapitel dieser Klassen heißen nach
  dem Thema, nicht „Gleichstrom“, weil die Größen auch für Wechselstrom gelten; die Einleitung sagt, dass es um Gleichstrom
  geht.


## Competencies

Kapitel `stromkreis` (Der Stromkreis)
- Ich kann einen einfachen Stromkreis aus Stromquelle, Verbraucher und Leitungen beschreiben und erklären, warum er
  geschlossen sein muss. Seite `stromkreis/einfacher-stromkreis`; Übungen `sk-geschlossen`, `sk-teile`, `sk-offen`.
- Ich kann Stoffe als Leiter oder Nichtleiter einordnen. Seite `stromkreis/leiter-nichtleiter`; `ln-leiter`,
  `ln-huelle`, `ln-wasser`.

Kapitel `stromkreis`, dritte Seite
- Ich kann Spannungsquellen (Batterie, Netzgerät, Solarmodul) nennen, ihre Pole und die technische Stromrichtung beschreiben und
  sagen, wofür sie sich eignen. Seite `stromkreis/spannungsquellen` (Baustein `spannungsquellen`, 5-6); Komponenten `Quellen`
  (ausprobieren) und `QuellenAufgabe` (`zweig`, `ziel`; die älteren Arten `led`, `kette` sind im Code, aber auf keiner Seite),
  `sq-pol`, `sq-richtung`, `sq-umdrehen`, `sq-einstellbar`, `sq-steckdose`.

Kapitel `schaltungen` (Schaltungen)
- Ich kann die Schaltzeichen für Batterie, Lampe und Schalter lesen und die Wirkung eines Schalters erklären. Seite
  `schaltungen/schalter-schaltzeichen`; `sz-zuordnen`, `sz-offen`, `sz-schalter`.
- Ich kann eine Reihenschaltung erkennen und vorhersagen, was passiert, wenn ein Bauteil ausfällt. Seite
  `schaltungen/reihenschaltung`; `rs-ausfall`, `rs-wege`, `rs-reihenfolge`.
- Ich kann eine Parallelschaltung erkennen und von der Reihenschaltung unterscheiden. Seite
  `schaltungen/parallelschaltung`; `ps-ausfall`, `ps-zuordnen`, `ps-haus`.
- Ich kann Stromkreise planen und bauen, die eine vorgegebene Aufgabe erfüllen. Komponente `SchaltungBauen`, auf den Seiten
  verteilt: `schaltungen/schalter-schaltzeichen` (Ziele `eine`, `schalter`), `schaltungen/reihenschaltung` (`reihe`),
  `schaltungen/parallelschaltung` (`parallel`, `je-schalter`, `haupt`; dort auch `be-kurzschluss`).

Kapitel `alltag` (Strom im Alltag)
- Ich kann Wärme-, Licht- und Magnetwirkung des Stroms an Geräten zuordnen. Seite `alltag/wirkungen`; `wk-zuordnen`,
  `wk-kabel`, `wk-gluehlampe`.
- Ich kann Alltagssituationen mit Strom als sicher oder gefährlich beurteilen und begründen. Seite
  `alltag/sicherheit`; `si-sicher`, `si-gewitter`, `si-sicherung`.

Kapitel `groessen` (Größen im Stromkreis)
- Ich kann die Stromstärke in A und mA angeben, am Amperemeter ablesen und das Amperemeter richtig einbauen. Seite
  `groessen/stromstaerke`; Komponente `StromMessen`, `sa-einbau`, `sa-umrechnen`, `sa-rechnen` (`generated`).
- Ich kann Spannung als „Antrieb“ des Stroms erklären, in V angeben und das Voltmeter richtig anschließen. Seite
  `groessen/spannung`; Komponente `SpannungMessen`, `sp-anschluss`, `sp-offen`, `sp-zuordnen`.
- Ich kann erklären, wovon der Widerstand eines Drahts abhängt (Material, Länge, Querschnitt), und ihn in Ω angeben. Seite
  `groessen/widerstand`; Komponente `DrahtLabor`, `wd-laenge`, `wd-kleiner`, `wd-ordnen`.
- Ich kann mit R = U / I eine fehlende Größe berechnen und eine Kennlinie lesen. Seite `groessen/ohmsches-gesetz`;
  Komponente `OhmLabor`, `og-strom`, `og-widerstand` (beide `generated`), `og-doppelt`.

Kapitel `schaltungen-messen` (Schaltungen mit Messgeräten)
- Ich kann Stromstärke und Spannung in einer Reihenschaltung mit zwei Widerständen vorhersagen und berechnen. Seite
  `schaltungen-messen/reihenschaltung`; Komponente `SchaltungVorhersage` (`reihe-strom`, `reihe-spannung`), `rr-strom`,
  `rr-teilspannung` (beide `generated`), `rr-ampere`.
- Ich kann Stromstärke und Spannung in einer Parallelschaltung (zwei Zweige) vorhersagen und berechnen. Seite
  `schaltungen-messen/parallelschaltung`; Komponente `SchaltungVorhersage` (`parallel-gesamt`, `parallel-zweig`),
  `pr-gesamtstrom`, `pr-zweigstrom` (beide `generated`), `pr-spannung`.


Kapitel `wechselstrom` (Gleich- und Wechselstrom)
- Ich kann Gleich- und Wechselspannung unterscheiden und Beispiele für beide nennen. Seite `wechselstrom/gleich-wechselstrom`
  (Baustein `gleich-wechselstrom`, 7-8); Komponenten `WechselLabor` (ausprobieren) und `WechselAufgabe` (`leds`, `kurven`,
  `frequenz`), `gw-richtungswechsel` und `gw-frequenz` (`generated`), `gw-quellen`, `gw-ladegeraet`, `gw-batterie`.


## Content structure

Jede Seite hat dieselben vier Sektionen in dieser Reihenfolge: `idee` (Die Idee: 2 bis 4 Sätze, Alltagsbezug),
`merke` (Das merkst du dir: `definition`-Blöcke für Fachwörter, Tabelle oder Figur, Regeln als Liste), `beispiel`
(ein `example`-Kasten) und `uebung` (3 Quizübungen und, wo die Kompetenz es verlangt, dazu eine Komponente als erste Übung: seit Klasse 7 und 8 hat jede Seite der
Kapitel `groessen` und `schaltungen-messen` eine; die Seiten von Klasse 5 und 6 haben eine für das Bauen). Seiten mit einer Bedienkomponente zum Ausprobieren (`spannungsquellen`, `gleich-wechselstrom`) haben zwischen `idee` und `merke` die Sektion
`ausprobieren`. Eine Seite
umfasst eine Kompetenz und passt auf einen Bildschirm voll Text. Kapitel haben 2 bis 4 Seiten.


## Terminology

**Sprachen:** Deutsch und Englisch (`languages: [de, en]` in `src/app.yaml`). Jeder Lerntext ist eine Map `{ de: …, en: … }`,
auch die `texts` der Komponente. Links in Fragen verweisen für beide Sprachen auf den deutschen Wikipedia-Artikel; der englische
Linktitel sagt „(German Wikipedia)“. Englische Fachwörter: circuit, power source, load, wire, switch, circuit symbol, circuit
diagram, series circuit, parallel circuit, short circuit, fuse, conductor, insulator.

- Stromkreis (nicht „Stromlauf“), Stromquelle, Verbraucher, Leitung, Schalter, Schaltzeichen, Schaltplan,
  Reihenschaltung, Parallelschaltung, Kurzschluss, Sicherung; Leiter und Nichtleiter (Isolator als Nebenwort).
- „Der Strom fließt“ ist die Sprechweise; Elektronen kommen erst in höheren Jahrgängen vor. In Klasse 5 und 6 gibt es keine
  Größen. Ab Kapitel `groessen` heißen sie Stromstärke $I$ (Ampere, A; 1 A = 1000 mA), Spannung $U$ (Volt, V) und Widerstand
  $R$ (Ohm, Ω). Als Bild dient der Wasserkreislauf (Pumpe, enges Rohr); jede Seite sagt, dass das Bild Grenzen hat. Zahlen
  haben immer eine Einheit; Dezimalkomma in Deutsch, Dezimalpunkt in Englisch (`decimal` in den Texten der Komponente).
- Englisch zusätzlich: current (Stromstärke), voltage, resistance, resistor, ammeter, voltmeter, Ohm's law, characteristic
  curve, total resistance. Deutsch zusätzlich: Stromstärke, Spannung, Widerstand (auch das Bauteil), Amperemeter, Voltmeter,
  ohmsches Gesetz, Kennlinie, Gesamtwiderstand. Das Amperemeter wird **in Reihe eingebaut**, das Voltmeter **parallel
  angeschlossen**.
- Die Lernenden werden mit „du“ angesprochen. Jedes Fachwort steht einmal als `definition` (daraus entsteht das Glossar).


## Exercise patterns

- **Einordnen** (Kompetenz: Stoffe, Bauteile, Geräte zuordnen): `multiple-choice` oder `matching` mit je Option einer
  wahren `info`. Beispiel: `src/stromkreis/leiter-nichtleiter.yaml`, `ln-leiter`. Bei `matching` hat jede rechte Seite
  genau einen Partner (keine doppelten Antworten).
- **Vorhersagen** (Kompetenz: Reihen-/Parallelschaltung): `single-choice` oder `true-false` zum Ausfall einer Lampe.
  Beispiel: `src/schaltungen/parallelschaltung.yaml`, `ps-ausfall`.
- **Beurteilen** (Kompetenz: Sicherheit): `multiple-choice` mit sicheren und unsicheren Handlungen, die Begründung
  steht in der `info`. Beispiel: `src/alltag/sicherheit.yaml`, `si-sicher`.
- Die ersten drei Muster nutzen die Fragetypen `single-choice`, `multiple-choice`, `true-false`, `matching` und `ordering`.
- **Rechnen** (Kompetenz: eine Größe mit Einheit berechnen): `generated`-Aufgabe mit Zahlen aus kurzen Listen
  (`oneOf`): Spannung 3 bis 12 V (3, 4,5, 6, 9, 12), Widerstände 10, 20, 30, 50, 100 (200) Ω, Ströme in Zehntelampere. `where`
  hält das Ergebnis auf höchstens drei (Ampere) bzw. null (Ohm) Nachkommastellen und hindert, dass ein Fehler gleich der Antwort
  ist (`U != 2 * U1`). Die Antwort ist eine Zahl mit Einheit: `compare: { number: { format, decimals, unit: { de, en } } }`
  (die Einheit ist eine Sprachtabelle). Jede Aufgabe hat zwei typische Fehler mit Rückmeldung („R / U statt U / R“, „nur den
  ersten Widerstand genommen“, „Parallelschaltung gerechnet“, „mA nicht umgerechnet“), einen Tipp und die Schritte mit Formel.
  Beispiel: `src/groessen/ohmsches-gesetz.yaml`, `og-strom`.
- **Sehen und messen** (Kompetenz: Größen ablesen, Messgeräte richtig anschließen, Zusammenhänge erkennen): Komponenten, in
  denen man den Stromkreis sieht, statt Zahlen zu tippen. Gemeinsam ist ihnen die Darstellung (seit Runde 2 in allen Komponenten gleich): der Strom läuft als
  Punkte mit einer Pfeilspitze durch die Leitungen, dichter und schneller bei größerer Stromstärke (`Fluss.vue`, Aussehen in
  `Fluss.ts`; die Pfeilspitze sitzt auf dem längsten Stück und zeigt die technische Stromrichtung von + nach −, `pfeil` schiebt sie
  weg von Messplätzen); bei reduzierter Bewegung stehen die Punkte still und tragen die Stärke in ihrer Dichte. Die Batterie ist das
  Schaltzeichen mit „+“ links an der langen dünnen Platte und der Spannung daneben („6 V“, in `SchaltungBauen` „4,5 V“). Ein
  Messgerät steht im Schaltplan als Kreis mit A oder V; sein Zeiger mit Skala (`Skalenzeiger`, `dial` wählt Ende, Striche und
  Zahlen, `size` 1,4 unter dem Schaltplan) zeigt den Wert, nie eine Zahl. Der Text unter der Zeichnung sagt nur „Lies am Zeiger
  ab“; für Screenreader steht der Wert unsichtbar daneben (Text `needle`). Farben nur aus den Seitenvariablen. Die Zahlen jeder
  Aufgabe kommen aus einem Startwert, Ziele sind runde Werte und werden aus einer echten Lösung gerechnet; geprüft wird, was die
  Messgeräte zeigen, nicht der Aufbau. Eine Komponente je Kompetenz:
  - `StromMessen` (`groessen/stromstaerke`): ein Amperemeter an einer von drei Stellen einbauen (obere oder untere Leitung:
    richtig, quer über der Batterie: Kurzschluss), dann den Widerstand wählen, bis der Zielstrom fließt.
  - `SpannungMessen` (`groessen/spannung`): ein Voltmeter an zwei der vier Punkte eines Kreises mit zwei Widerständen
    anschließen, bis es den Zielwert zeigt; die Leitungen sind nach der Höhe der Spannung rot bis blau gefärbt.
  - `DrahtLabor` (`groessen/widerstand`): Länge (1 bis 6 m) und Dicke (0,1 bis 0,5 mm²) eines Drahts bei 3 V einstellen, bis der
    Strom mindestens k-mal so groß ist wie am Anfang; der Draht wird so lang und dick gezeichnet, wie er eingestellt ist.
  - `OhmLabor` (`groessen/ohmsches-gesetz`): Spannung einstellen (0 bis 12 V in Schritten von 1,5 V), Messpunkte setzen, die ein
    Diagramm füllen, und den unbekannten Widerstand angeben (mindestens drei Punkte, Abweichung höchstens 0,5 Ω).
  - `SchaltungVorhersage` (`schaltungen-messen/reihenschaltung` und `parallelschaltung`): erst eine Zahl vorhersagen (Aufgabenarten
    `reihe-strom`, `reihe-spannung`, `parallel-gesamt`, `parallel-zweig`), dann prüfen: Nur eine richtige Vorhersage schaltet ein,
    Punkte laufen, das Messgerät bestätigt sie; eine falsche lässt den Stromkreis aus, damit das Messgerät die Lösung
    nicht verrät.
  Jede Komponente liegt als `<Name>.vue`, `<Name>.ts` (Logik: `generate`, `check`, `solution`, `wrong`) und `<Name>.test.ts` in
  `src/components/` (der Build erlaubt nur diese Namensform). Gemeinsame Hilfen (Zufall, Runden, Zahlenformat mit Dezimalzeichen
  der Sprache, Texte füllen, Aussehen des Flusses, Lage der Pfeilspitze) stehen in `Fluss.ts`, die des Messgeräts in `Skalenzeiger.ts`. Die Props einer
  Komponente sind einfache Typen (`string`, `number`, Literal-Unions im Text von `defineProps`, kein `null`). Die Komponenten
  können nicht: Wechselstrom, Innenwiderstände, nicht-ohmsche Bauteile, mehr als zwei Widerstände (außer dem Draht), Leistung. Eine
  neue Aufgabenart braucht: einen Eintrag in `generate`, `check` und der Darstellung, einen Test, den Text `task…` in den `texts`
  der Seite (beide Sprachen).
- **Bauen** (Kompetenz: Schaltungen planen): Komponente `SchaltungBauen` (`src/components/SchaltungBauen.vue`, Logik
  `SchaltungBauen.ts`), auf den Seiten `schalter-schaltzeichen`, `reihenschaltung` und `parallelschaltung` jeweils mit den Zielen
  dieser Seite (Prop `goals`); der Strom läuft als Punkte (`flows` verteilt ihn auf Hauptleitung und Zweige), leuchtende Lampen
  haben einen Schein. Sechs Aufgaben (Ziele `eine`, `schalter`, `reihe`, `parallel`, `je-schalter`, `haupt`). Grafisches Schaltbrett (SVG) mit sechs festen Plätzen: zwei in der Hauptleitung (Platz 1 = `m1`,
  Platz 6 = `m2`) und zwei je senkrechtem Zweig einer Parallelschaltung (Plätze 2 bis 5 = `p1a`, `p1b`, `p2a`, `p2b`). Man
  wählt Kabel, Lampe oder Schalter und tippt auf einen Platz; im Modus „Testen“ legt man Schalter um und schraubt Lampen
  heraus. Ein leerer Platz ist ein Kabel; sind beide Zweige ganz leer, entfällt die Parallelschaltung. Der Simulator prüft pro
  Aufgabe das Verhalten bei allen Schalterstellungen und mit herausgeschraubten Lampen, nicht den Aufbau. Eine neue Aufgabe
  braucht: ein Ziel in `Goal`, `meets` und `solutionSlots` (Logik), einen Test, den Text `goal…` in den `texts` der Seite (beide
  Sprachen) und einen Eintrag in `goals`. Sie kann nur Reihe und einen Parallelabschnitt mit Lampen und Schaltern; keine
  Spannung, keine Helligkeit.
Eine Datendatei in `src/data/` gibt es noch nicht; sobald Stoffe oder Bauteile in mehreren Übungen vorkommen, entsteht
`src/data/stoffe.yaml`.


- **Quellen, Richtung, Wechselstrom** (neue Seiten, seit der Erweiterung um `spannungsquellen` und `gleich-wechselstrom`): Die Aufgaben
  prüfen, was nur die Seite lehrt, nicht Alltagswissen.
  - `QuellenAufgabe`, Art `zweig` (Seite): drei Wege zwischen den Leitungen, auf einem zwei LEDs übereinander; ein Weg leitet nur, wenn
    jede LED darauf in Stromrichtung zeigt (Kasten „Zwei LEDs auf einem Weg“). Etwa 85 % der Aufgaben haben ein gemischtes Paar, damit
    das Beurteilen jeder LED für sich falsch ist.
  - `QuellenAufgabe`, Art `ziel` (Seite): vier Batterien, Spannung und + nur im Bild, die Zielspannung im Text; genau eine Batterie
    umzudrehen gibt sie. Die richtige Batterie steht in jedem Block von vier Aufgabennummern an jeder Stelle einmal; Abkürzungen
    (größte, anders liegende, Spannung = Unterschied, Summe minus eine) treffen höchstens in 15 % der Ziehungen.
  - `QuellenAufgabe`, Art `led` (nicht mehr auf der Seite): vier LEDs zwischen zwei Leitungen, Dreiecke nach oben oder unten, die Quelle mit der langen dünnen
    Platte (Pluspol) oben oder unten; man sagt, welche LEDs leuchten (technische Stromrichtung, die LED sperrt gegen ihr Dreieck).
  - `QuellenAufgabe`, Art `kette` (nicht mehr auf der Seite): zwei oder drei Zellen hintereinander, manche umgedreht, die Spannungen stehen an den Zellen, nicht im
    Text; man wählt die Spannung zwischen den freien Enden (gleich liegende addieren, eine umgedrehte zieht ab). Die vier Werte sind
    Lesarten der Pole, die Summe aller ist immer dabei, die Reihenfolge ist zufällig.
  - `WechselAufgabe`, Art `leds`: Quelle (Batterie oder Wechselspannung) und zwei LEDs, Dreiecke gleich oder entgegengesetzt; je LED
    „leuchtet ständig“, „leuchtet nur zeitweise“ oder „bleibt dunkel“. Die fünf möglichen Antworten sind etwa gleich oft richtig
    (Wechselspannung in einem Fünftel). Nach einer richtigen Antwort läuft das Bild in Echtzeit weiter.
  - `WechselAufgabe`, Art `frequenz`: eine Kurve über 2 oder 4 s, Strich je halbe Sekunde, ganze Zahl von Schwingungen; vier Frequenzen
    zur Wahl (richtig, Schwingungen der ganzen Zeit, die Hälfte, Dauer einer Schwingung oder das Doppelte), die richtige je Viererblock
    an jeder Stelle einmal, die kleinste Zahl nie richtig. Kasten „Die Frequenz an einer Kurve ablesen“.
  - `gw-frequenz` (`generated`): Frequenz aus n Richtungswechseln in t Sekunden, f = n / (2 t).
  - `WechselAufgabe`, Art `kurven`: vier Kurven der Spannung über der Zeit, man markiert die Wechselspannung. Immer dabei: eine Welle, die
    über der Nulllinie bleibt (Gleichspannung), und eine sinkende oder waagerechte Linie, auch unter der Nulllinie.
  - `gw-richtungswechsel` (`generated`): Richtungswechsel in t Sekunden bei f Hz = 2 · f · t. Der naive Löser (f · t) steht in
    `test/naiv/neue-seiten.ts` (mehrere je Block erlaubt); `test/naiv.test.ts` verlangt, dass jeder auf mindestens 70 % der Seeds 1 bis
    67 falsch liegt, dass keine feste Antwort auf mehr als 30 % richtig ist, und prüft jeden `generated`-Block der beiden Seiten auf
    einen Löser. Die Aufgabenkomponenten haben ihren naiven Löser (`naiv`)
    in der `.ts` und testen ihn selbst.
- Alle neuen Komponenten: Farben nur aus den Seitenvariablen (`--page-text`, `--page-surface`, …), Bedeutung durch Form, Strich und
  Beschriftung (der Strom: Perlen mit Pfeilspitze, damit die Richtung auch im Standbild gilt). Schrift in den Zeichnungen 14 im
  `viewBox` von 360 Breite (bei 360 px mindestens 11,5 px). Messgeräte (`Skalenzeiger`) haben Zeiger und Skala, keine Digitalanzeige.
- Echtzeit: `WechselLabor` und die Vorführung in `WechselAufgabe` laufen mit der Uhr (`performance.now()`, `sweepTime` in `Strom.ts`), eine
  Sekunde je Sekunde, und bleiben stehen, bis die Lernenden „Anhalten“ drücken oder eine neue Aufgabe wählen. Bei `prefers-reduced-motion`
  steht ein Standbild; `WechselLabor` bietet dann einen Zeitregler. Die Frequenz der Wechselspannungsquelle ist höchstens 1,5 Hz (die
  zwei LEDs zusammen leuchten höchstens dreimal je Sekunde, WCAG 2.3.1); 50 Hz der Steckdose stehen nur als Zahl im Text.
- Die Steckdose kommt nur als Warnung und als Beispiel für Wechselspannung vor (230 V, 50 Hz), nie als Quelle für Versuche. Die
  technische Stromrichtung (außerhalb der Quelle vom Pluspol durch die Verbraucher zum Minuspol) gilt in allen Bildern; im Wasserbild
  ist der Pluspol der Ausgang der Pumpe; Gleichstrom ist die Pumpe mit einer Richtung, Wechselstrom die Kolbenpumpe.


## Components: one list, used the same everywhere

Jede Komponente wird beim **ersten Einsatz** mit einer kleinen Geschichte eingeführt („Stell dir vor …“, 2 bis 3 Sätze, eine
Lage aus Alltag oder Physikraum), danach **„Das siehst du: …“** und **„Das bedienst du: …“** (fett, in einem `text`-Block direkt
vor dem Block). Spätere Einsätze nennen nur die Aufgabe. Gemeinsam in allen: der Strom als **Punkte mit Pfeilspitzen**
(technische Stromrichtung von + nach −, nie „Elektronen“), die Batterie als Schaltzeichen mit **„+“** an der langen dünnen
Platte und ihrer Spannung daneben (nur `Quellen` zeichnet Kästen), Messgeräte als **Kreis mit A oder V** im Schaltplan und
**Zeiger mit Skala** darunter (`Skalenzeiger`, keine Zahl), Knöpfe **„Strom einschalten“/„Strom ausschalten“**, **„Neu
anfangen“**, **„Anhalten“/„Fortsetzen“**, Antworten bei LEDs **„leuchtet“/„bleibt dunkel“**.

| Komponente | Bedienung | Begriffe | Beschriftung im Bild | Einführung |
|---|---|---|---|---|
| `Quellen` | Quelle wählen (Batterie, Netzgerät, Solarmodul), „Quelle umdrehen“, Spannung am Netzgerät, „Licht: an“/„Licht: aus“, „Anhalten“ | Spannungsquelle, Pol, Pluspol, Minuspol, LED, Lampe | Kasten mit + und −, Spannung im Kasten, „Lampe“, „LED“ | `stromkreis/spannungsquellen` (Physikraum, drei Quellen) |
| `QuellenAufgabe` | `zweig`: je LED „leuchtet“/„bleibt dunkel“; `ziel`: Batterie 1 bis 4 wählen | Weg, lange dünne Platte, freie Enden | `zweig`: „LED 1“ bis „LED 4“, +; `ziel`: Spannung über, Nummer unter jeder Batterie, + | `stromkreis/spannungsquellen` (Schaltplan an der Tafel) |
| `SchaltungBauen` | Bauteil wählen (Lampe, Schalter, Kabel), auf Platz tippen, „Strom einschalten“, im Strom Schalter umlegen und Lampen herausschrauben, „Neu anfangen“ | Platz, Schalter, Lampe, Kabel | Batterie mit + und „4,5 V“, gestrichelte Plätze | `schaltungen/schalter-schaltzeichen` |
| `StromMessen` | Stelle 1 bis 3 antippen (Amperemeter einbauen), Widerstand wählen, „Strom einschalten“, „Neu anfangen“ | Amperemeter, Stromstärke, Widerstand | Batterie mit + und Spannung, „… Ω“, Stellen 1 bis 3, Kreis mit A, Skala in A | `groessen/stromstaerke` (Wasseruhr) |
| `SpannungMessen` | zwei Punkte antippen (Voltmeter anschließen), „Strom einschalten“, „Neu anfangen“ | Voltmeter, Spannung, Punkt | Punkte 1 bis 4, rot bis blau gefärbte Leitung, Kreis mit V, Skala in V | `groessen/spannung` |
| `DrahtLabor` | Regler „Länge des Drahts“ (1 bis 6 m), „Dicke des Drahts“ (0,1 bis 0,5 mm²), „Neu anfangen“ | Draht, Länge, Dicke, Widerstand | Batterie 3 V, Kreis mit A, Skala in A | `groessen/widerstand` |
| `OhmLabor` | Regler „Spannung“ (0 bis 12 V in 1,5-V-Schritten), „Messpunkt setzen“, Widerstand eintippen, „Neu anfangen“ | Messpunkt, Diagramm, Widerstand | „?“ am Widerstand, Kreise mit V und A, zwei Skalen, Achsen „U in V“, „I in A“ | `groessen/ohmsches-gesetz` |
| `SchaltungVorhersage` | Vorhersage eintippen, „Prüfen“; nur eine richtige schaltet ein; „Neu anfangen“ | Vorhersage, Hauptleitung, Zweig | Batterie mit + und Spannung, „… Ω“, Kreis mit A oder V, Skala | `schaltungen-messen/reihenschaltung` |
| `WechselLabor` | Quelle wählen (Batterie oder Wechselspannungsquelle), „Batterie umdrehen“, Regler Frequenz (0,25 bis 1,5 Hz), „Anhalten“ | Gleichspannung, Wechselspannung, Frequenz, Nulllinie | Batterie mit + und „4,5 V“ oder Wellenzeichen mit Hz, „LED 1“, „LED 2“, Skala −6 bis 6 V, Kurve „U in V“, Sekunden | `wechselstrom/gleich-wechselstrom` (Fahrraddynamo) |
| `WechselAufgabe` | `leds`: je LED „leuchtet ständig“/„leuchtet nur zeitweise“/„bleibt dunkel“; `kurven`: je Kurve markieren; `frequenz`: eine von vier Frequenzen | Schwingung, Frequenz, Nulllinie | wie `WechselLabor`; Kurven 1 bis 4; `frequenz`: „U in V“, „t in s“, Sekunden, Strich je halbe Sekunde | `wechselstrom/gleich-wechselstrom` (Schaltungen unter dem Tuch) |

## Figures

Schaltbilder sind eigene SVG-Zeichnungen in `src/images/` (`stromkreis`, `reihenschaltung`, `parallelschaltung`,
`schaltzeichen`, `schaltplaene` mit vier nummerierten Plänen für die Übungen von `schalter-schaltzeichen`, `gluehlampe` mit Fußkontakt
und Gewinde), schwarze Linien auf weißem Grund. Jede Batterie trägt ein + an der langen dünnen Platte; der Schalter hat zwei Punkte
und einen Hebel (offen schräg, geschlossen dick auf der Linie), wie im Baubrett, damit er nie wie ein Kabel aussieht. Seit Klasse 7 und 8 auch `amperemeter`, `voltmeter`, `kennlinie`, `reihe-messen`, `parallel-messen`: Messgeräte als Kreis mit dem
Buchstaben A oder V (Symbol, kein Wort); die Batterie mit langer dünner Platte oben (Plus) und kurzer dicker darunter (Minus), Widerstände als Rechteck, die Kennlinie mit den Achsenzeichen I und U und Ziffern 1, 2
für gleiche Schritte. Die Bilder enthalten **keine Wörter**, nur Ziffern (1, 2, 3 …), damit sie in
beiden Sprachen gelten; die Legende („Beschriftung: 1 Batterie, 2 Lampe …“) steht in der Bildunterschrift, je Sprache. In der
Parallelschaltung gibt es keine Querleitung, die die Zweige überbrückt, Schaltzeichen nach der üblichen Norm
(Batterie, Lampe als Kreis mit Kreuz, Schalter mit Lücke). Quelle ist die Adresse des Repos `https://github.com/lernapps/elektrizitaet` (sprachneutral: die Bildnachweise stehen
sonst in der Sprache der Seite, und ein Text ließe sich dort nicht übersetzen), Lizenz `CC0-1.0`.
Der Alt-Text beschreibt, was die Zeichnung zeigt (Bauteile und Lage), die Bildunterschrift sagt, worauf man achten soll.


## Sources

Die Fakten stammen aus den Wikipedia-Artikeln, die in `src/app.yaml` unter `sources` stehen (geladen und geprüft,
Quelle für Fakten, nicht für Formulierungen); für die Größen: Elektrische Stromstärke, Elektrische Spannung, Elektrischer
Widerstand, Ohmsches Gesetz (am 2026-10-15 geöffnet: richtiger Artikel, keine Begriffsklärung). Die Fragen verlinken jeweils auf
einen passenden Artikel. Serlo und LeifiPhysik sind nicht verwendet: Serlo hat zur Elektrizitätslehre nur Seiten ohne Inhalt
(„Fächer im Aufbau“), LeifiPhysik lieferte 403 (nicht umgangen). Eigenes Material der Auftraggeber
bleibt lokal und wird nie committet.


## Adding a chapter or round

1. Kompetenz als „Ich kann …“ in „Competencies“ eintragen und Lehrplanbezug in „Curriculum“ ergänzen.
2. Ordner `src/<kapitel>/` mit `chapter.yaml` anlegen, in `src/app.yaml` unter `chapters` eintragen.
3. Pro Kompetenz eine Seite mit den Sektionen `idee`, `merke`, `beispiel`, `uebung` schreiben und in `pages` listen.
4. Übungen nach den Mustern oben, jede Frage mit mindestens einem geprüften Link.
5. Jede Seite mit Themenpfad in die Katalogeintrags-`topics` (`<kapitel>/<seite>/`) aufnehmen.
6. `npx lernapps check` laufen lassen, committen.

Nächstes Kapitel: `wechselstrom` hinter `schaltungen-messen` in `src/app.yaml`; zuerst die Kompetenzen oben eintragen und
das Lehrplanzitat prüfen (Bayern, Gymnasium, Jahrgangsstufe 9 oder 10, nicht geprüft).


## Rules learned from mistakes

- **Runde 2 (fremder Laientest):** Fast jede Quizfrage, die eine Regel der Seite nur wiederholte, lösten die Prüfer aus dem Alltag
  oder per Ausschluss. Eine Übung fragt darum nach einem neuen Fall, einer Vorhersage, einem Fehler zum Finden oder deutet ein Bild;
  den Gedanken dafür lehrt die Seite vorher in einem Kasten. Optionen sind gleich gebaut (jede mit „denn …“), die richtige wechselt den
  Platz. Generierte Auswahl hat mindestens vier etwa gleich oft richtige Antworten. Ein Rest, den Prüfer per Ausschluss lösen, steht mit
  Grund in `.vibe/laientest.md`.
- **Fachliches aus Runde 2:** Der Verbraucher wandelt Energie, nicht den Strom; durch alle Lampen einer Reihe fließt derselbe Strom. Eine
  Batterie gibt keinen Stromschlag, aber Kurzschluss macht Drähte heiß. Die Sicherung schützt Kabel, der FI-Schutzschalter Menschen.

- **KI-Tutor:** `tutor.rules` in `src/app.yaml` gibt der App eigene Regeln an den Tutor (Wasserbild mit Grenzen, keine Elektronen, Gleichstrom, Rechenwege
  auf Papier, jeder gleichwertige Aufbau zählt). Die Anbieter bleiben bei der Voreinstellung (Claude); die App lädt vor einem Klick nichts.

- **Übungskomponenten:** Die Regeln für Übungskomponenten (sie sind nur die Eingabe ihrer Aufgabe und melden `answer`; Prop `seed`,
  `generate`, `check`, `solution`, `wrong`, `reason`, `describe`, `about`, `examples`, kein `nojs`, die Namen in `src/components/`)
  stehen im allgemeinen Skill `lernapps-explainer` und gelten unverändert; hier steht nur, was diese App dazu entschieden hat:
  - Die sechs Komponenten sind `StromMessen`, `SpannungMessen`, `DrahtLabor`, `OhmLabor`, `SchaltungVorhersage` und `SchaltungBauen`; sie
    teilen sich Hilfen in `Fluss.ts` (Zufall, Zahlenformat mit Dezimalzeichen der Sprache, Texte füllen, Aussehen des Flusses) und
    `Skalenzeiger.ts`. Die Gründe für falsche Antworten stehen als Texte `why…` in den `texts` der Seite; `diagnose` im Logikmodul wählt
    die Fehlerart, `reason` gibt den Text dazu. Ein eigenes „Prüfen“ und einen Text `check` gibt es nicht: der Explainer zeichnet
    „Prüfen“ unter der Komponente. „Neu anfangen“ (`reset`) bleibt in der Komponente und meldet wieder keine Antwort.
  - Eine Komponente meldet erst eine Antwort, wenn das Kind etwas tut (Regler, Platz, Punkt, Bauteil, Zahl); vorher und nach „Neu
    anfangen“ meldet sie `undefined`, und „Prüfen“ ist gesperrt. Eine leere oder unlesbare Vorhersage ist keine Antwort (kein Text
    `whyEmpty`). Unvollständige Antworten (ein Punkt des Voltmeters, Messpunkte ohne Widerstand) sind Antworten und bekommen ihren
    Text `why…`.
  - Für den KI-Tutor geben alle sechs `template`, `params`, `mistakes` und `show`. Der Widerstand in `OhmLabor` ist verdeckt (in
    `params`, nicht im `template`). `SchaltungVorhersage` teilt die Texte `task…` der Aufgabenarten einer Seite in den gemeinsamen
    Satz (Schaltung mit `{R1}`, `{R2}`, `{U}`) und `{Frage}`. `SchaltungBauen` gibt als Aufgabe den Text `goal…` und zeigt eine
    Schaltung als kurzen Text (Teile in Reihe, oder Hauptleitung und Zweige). `mistakes` nennt nur feste Fehlwerte; ein Fehler mit
    vielen Antworten (Amperemeter quer, falscher Widerstand, zu wenige Messpunkte, falsche Bauteilzahl) bleibt `undefined`.
  - Beispielantworten (`examples`): je Komponente zuerst überlegen, was der Text erlaubt (Lampe plus Schalter bei „eine Lampe“, die beiden
    Punkte des Voltmeters vertauscht, Amperemeter oben oder unten, jeder Zweig-Aufbau mit gleichem Verhalten) und was typisch falsch
    ist; die Beispiele der Komponenten mit eigenen Aufgabenwerten rechnet man mit einem kleinen Skript aus den Logikmodulen, je Seed.
  - Figuren verraten die Antwort nicht: die Stromachse in `OhmLabor` wächst mit den Messpunkten, sie hängt nicht vom Widerstand ab.
- **Eindeutigkeit der Prüfung:** Der allgemeine Skill verlangt, die Eigenschaft zu prüfen, die der Text sagt, nicht die Musterlösung. In dieser
  App heißt das: `ordering` nur, wenn die Reihenfolge eindeutig ist (nach Größe, nach Zeit), nicht bei Bauteilen in Reihe, wo sie egal ist
  (dort Wahr-oder-falsch); `matching` nur mit je genau einem passenden Partner; zwei Übungen dürfen sich nicht widersprechen (die
  Glühlampe ist Wärmewirkung, die LED Lichtwirkung); ein Test je Bauziel prüft mehrere gleichwertige Aufbauten.
- Die Prüfung einer Bauaufgabe urteilt nur über das, was ihr Text verlangt: die Aufgabe `eine` erlaubt zum Beispiel einen Schalter im
  Kreis, solange die Lampe leuchtet. Nach dem Prüfen sagt `reason` (Text `why…`, Auswahl durch `diagnose`), was fehlt: Zahl der Lampen, Zahl der Schalter,
  Kurzschluss, etwas dunkel (offener Schalter) oder Verhalten.
- Der Explainer schreibt keine Weiterleitungen: eine entfernte Seite (hier `schaltungen/bau-editor`) gibt danach 404, und der Themenpfad
  im Katalogeintrag muss im selben Zug ersetzt werden.
- Messen und Bauen folgen der Reihenfolge „bauen, dann Strom einschalten, dann prüfen“: Vor dem Einschalten fließt nichts, leuchtet
  nichts und zeigt kein Messgerät etwas, Kurzschluss-Warnungen kommen erst mit dem Strom; „Prüfen“ schaltet selbst ein (die Komponente reagiert auf die Prop
  `checked`; `SchaltungVorhersage` zeigt dann den echten Wert und sperrt das Feld bis „Neu anfangen“). Beim Bauen
  wählt man ein Bauteil und tippt auf einen Platz; das Schalter-Werkzeug klappt einen eingebauten Schalter auf und zu, bei
  eingeschaltetem Strom prüft jedes Tippen (Schalter umlegen, Lampe herausschrauben).
- Ein Brett zeigt nur die Plätze, die die Aufgabe braucht: die Ziele `eine`, `schalter`, `reihe` haben zwei Plätze in einem
  Stromkreis (beide Plätze sind gültig), nur die Ziele mit parallelen Lampen haben die zwei Zweige.

- Kommas in YAML-Flow-Listen (`[a, b]`, `{ left: a, right: b }`) trennen Zellen und Felder: Texte mit Komma in Anführungszeichen.
- Links zwischen Seiten haben die Form `/<kapitel>/<seite>/`, nicht relativ.
- Der Block `labelled-figure` zeigt das Bild ohne JavaScript nicht (die Prüfung `explainer › without JavaScript` scheitert):
  stattdessen `figure` mit Ziffern im Bild und Legende in der Bildunterschrift.
- Texte in YAML-Flow-Listen mit „?“ in Anführungszeichen setzen.
- Eine Seite braucht mindestens eine Quiz-Übung, auch wenn sie eine Komponente enthält.
- `vue-tsc` prüft nur `src/` (`tsconfig.json` mit `"include": ["src"]`); ein Behelf mit `@types/node` ist nicht mehr nötig.

