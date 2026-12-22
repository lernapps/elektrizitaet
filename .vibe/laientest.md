# Laientest und Fachprüfung: Seiten `spannungsquellen` und `gleich-wechselstrom`

Prüfer: frische Sub-Agenten, die den Code nicht geschrieben haben (einer nach dem anderen). Die Laien kennen den Alltag und die
Voraussetzungen der Karte (Seite A: Klasse 6, Stromkreis mit Batterie und Lampe; Seite B: Klasse 8, Spannung und Voltmeter). Sie lösen
zuerst nur die Übungen (je Aufgabenkomponente und je `generated`-Block fünf Aufgaben), lesen danach die Seite und lösen die Übungen
noch einmal. Fachprüfung: eine Physiklehrkraft mit der Prüfliste des Auftrags, deutsch und englisch, mit eigener Nachrechnung von je fünf
Aufgaben je Komponente und aller Tabellen der Tutor-Seiten. Die Zeichnungen prüfte ich selbst bei 360 px (Skript: kleinste Schrift,
überlappende Beschriftungen, Überlauf; Bilder angesehen).

## Runde 1 (beide Seiten, erste Fassung)

Funde, behoben:

- Lösung der Zellenkette rechnete falsch („1,5 − 4,5 − 4,5 = 7,5 V“): Die Summe nimmt jetzt die Batterien in der Lage des Ergebnisses
  zuerst und zieht die anderen ab; ein Test rechnet die Lösungstexte aller Seeds nach.
- Das Schaltzeichen der Batterie wurde nur in Worten erklärt: neues Bild `src/images/quelle-led.svg` mit Batterie und LED (Ziffern, Legende).
- Beispiel und Übung widersprachen sich scheinbar (eine Zelle falsch herum gegen die ganze Batterie umdrehen): Text und Übung nennen den
  Unterschied; die Übung `sq-umdrehen` ist jetzt eine Vorhersage zu Glühlampe und LED.
- Wörter vor ihrer Erklärung (Perlen, Pfeile, „mittel“, sperrt, Frequenz, Nulllinie, Zeigerinstrument, Zelle): ersetzt oder erklärt.
- Seite B: Beschriftung der Wechselspannungsquelle überdeckte die LEDs, die Antwortwörter („blinkt im Takt der Quelle“) und das Wort
  „Wechselspannungsquelle“ im Bild verrieten den Fall: Die Zeichnung zeigt nur das Wellenzeichen und „1,5 Hz“, die Antworten heißen
  „leuchtet ständig“, „leuchtet nur zeitweise“, „bleibt dunkel“.
- „50-mal hin und her“ in der Idee gegen „zweimal je Schwingung“ im Merke: Die Idee nennt 100 Richtungswechsel und 50 Schwingungen.
- Der Knopf „Weiter“ hieß wie die Navigation: jetzt „Fortsetzen“.
- Bewegung ohne Anhalten (WCAG 2.2.2): Die Punkte in `Quellen` und `QuellenAufgabe` haben jetzt „Anhalten“.
- Tabelle mit drei Spalten (läuft bei 360 px seitlich): zwei Spalten.

## Runde 1: Fachprüfung

Behoben: das Beispiel „Die Taschenlampe“ nennt die Rechnung („1,5 V − 1,5 V = 0 V“); „Zellen“ mit 3 V und 4,5 V in der Aufgabe heißen jetzt
„Batterien“; ein Satz sagt, dass echte LEDs ein Bauteil zur Strombegrenzung brauchen (auf beiden Seiten); „Stromquelle“ ist als
Alltagswort eingeordnet; Energiewörter in der Tabelle (chemische Energie, Lichtenergie); Rückmeldungen bei `sq-richtung` und
`sq-steckdose`; Kurven: „sinkende Linie“ steigt nicht mehr (nur über der Nulllinie), Wellen „über der Nulllinie“ berühren die Nulllinie
nicht mehr (Minimum 1,5 V); Sicherheitssatz mit Lehrkraft und Netzgerät aus dem Physikraum; „pulsierende Gleichspannung“ im Merke; sichtbarer Hinweis
„der Regler geht nur bis 1,5 Hz“; „Stecker am Ende eines Ladegeräts“ umformuliert; Minuszeichen am Zeiger; englische Fassung:
„An LED“, „in series“, „cycles“, „AC“-Wörter, „flat battery“ entfernt, „fall slowly“, „tells you nothing“.
Urteil der Prüfung zu Seite B: fachlich in Ordnung, Definition von Gleich- und Wechselspannung für Klasse 7-8 vertretbar, auch die
Kurve, die immer über der Nulllinie wellt, als (pulsierende) Gleichspannung.

## Runde 2 (Seite A und Seite B getrennt, jeder Prüfer frisch)

Im ersten Versuch beider Seiten zusammen lief der Prüfer in sein Zeitlimit und lieferte keinen Bericht; die Runde lief danach je Seite.

Funde, behoben:

- Bei allen festen Aufgaben stand die richtige Option an erster Stelle: Die Reihenfolge der Optionen ist gemischt (richtig an Platz 2 oder 3).
- Seite A löste man ohne die Seite: `sq-umdrehen` (jetzt Vorhersage mit LED), `sq-einstellbar` (die Option „Flachbatterie einstellen“ war
  absurd, jetzt „große, starke Batterie kann jede Spannung“) und `sq-steckdose` (jetzt „keine Spannungsquelle, weil sie nichts speichert“).
- Seite A: Die Seite erklärte nicht, wie man Batterien verschiedener Spannung hintereinander rechnet: Ein Kasten nennt das Verfahren
  (Summe der Platte rechts, Summe der Platte links, kleinere von der größeren abziehen), das Beispiel rechnet es mit drei Batterien.
- Seite A: „Vorwiderstand“ ersetzt („noch ein Bauteil, das den Strom begrenzt“), „Mignonzellen (AA-Batterien)“, „Gleichspannung“ im
  Netzgerät-Text erklärt, „wechselt ständig die Richtung“ aus der Rückmeldung der Steckdose gestrichen (steht erst auf Seite B).
- Seite A: Die Beschriftung „LED 1“ stand zwischen zwei Zweigen: Sie steht jetzt über dem Zweig. „Drehknopf“ und „die zwei Striche links“ gestrichen.
- Seite B: Die Seite sagte nicht, welche Platte der Pluspol ist und woher der Strom kommt: Der Text der Ausprobieren-Sektion nennt es mit einem
  Link auf die Seite „Spannungsquellen“. „Frequenz“ und „Hz“ sind an Ort und Stelle erklärt.
- Seite B: `gw-ladegeraet` und `gw-batterie` lagen fast wörtlich im Merke und waren aus dem Alltag lösbar: `gw-ladegeraet` fragt jetzt nach dem
  Grund (Wechsel- gegen Gleichspannung und Größe), `gw-batterie` nach einer Spannung, die auf einer Seite der Nulllinie wellt.

## Runde 3 (Seite A und Seite B getrennt, frische Prüfer)

Funde, behoben:

- Seite A: „technische Stromrichtung“ und „Gleichspannung“ standen in den Texten der Ausprobieren-Zeichnung vor der Erklärung: umformuliert („wie der Strom fließt“).
  Die zwei Batteriebilder (Kasten im Versuch, Schaltzeichen im Merke) sind verbunden: Ein Satz im Ausprobieren sagt es.
- Seite A: Die Punkte in den zwei Zweigen liefen ungleich schnell (sah nach „schneller = mehr Strom“ aus): alle Punkte laufen mit einem Tempo.
- Seite B: Das Schild der Quelle („1,5 Hz“) berührte den Lichtstrahl der LED und steht jetzt links über der Quelle. Die Zahlen der Zeitachse standen im Weg der
  Kurve und stehen unter dem Kurvenfeld. Die LEDs heißen im Versuch wie in den Übungen LED 1 und LED 2. Der Regler nennt seinen Bereich
  („Frequenz (0,25 bis 1,5 Hz)“). „Schwingung“ stand in der Idee vor der Erklärung: „50-mal hin und 50-mal zurück“.
  Die Rückmeldung bei `gw-richtungswechsel` für „2 · f“ sagte „gilt für eine Sekunde“ und verriet die Regel: Sie nennt nur noch die andere Zeit.

Bewusst gelassen (zu den Einträgen der Tabelle unten): Die Rückmeldungen nennen Fehler und Weg (Dreieck, Nulllinie, zwei Wechsel je Schwingung). Das
schreibt der Auftrag vor (Regel 6); wer nach einem Fehlversuch die Regel kennt, hat sie aus der Rückmeldung gelernt. Bei zwei Batterien liegen immer genau
zwei gegeneinander (sonst wäre die Summe aller richtig): Die Aufgabe mit drei Batterien ist die Abwechslung.

## Bewusst gelassen, mit Grund

| Aufgabe | Grund |
|---|---|
| `sq-pol`, `sq-richtung` (Seite A) | Der Baustein ist das Nennen von Quellen, Polen und die Vereinbarung der Stromrichtung. Eine Vereinbarung kann man nur lernen, nicht ableiten; ein Laie rät 1 von 2 oder 1 von 3. Die Anwendung prüfen die Komponenten `led` und `kette`. |
| `sq-einstellbar`, `sq-steckdose` (Seite A) | Der Baustein ist „Spannungsquellen nennen und sagen, wofür sie sich eignen“. Wer weiß, dass ein Netzgerät einstellbar ist, löst es; sonst rät er. Die Steckdose ist eine Sicherheitsaussage, die bewusst auch Alltagswissen trifft. |
| `gw-quellen` (Seite B) | Der Baustein verlangt „Beispiele nennen“. Der Dynamo und das Ladegerät sind für Klasse 8 nicht aus dem Alltag ableitbar; die Steckdose steht auf der Seite. |
| `gw-richtungswechsel` (Seite B) | Ohne die Seite 0 von 5 richtig (der Laie rechnet f · t). Die Rückmeldung nennt den Fehler und den Weg („bei jeder Schwingung wechselt der Strom zweimal die Richtung“), nie die Zahl: Regel 6 des Auftrags. |
| Kurven und LEDs (Seite B) | Mit der Seite lösbar, ohne die Seite zufällig oder falsch (2 von 5 bei den Kurven, 1 von 3 bei den LEDs). Das Kriterium (Nulllinie, Dreieck) steht in der Rückmeldung als Weg. |
| Bildtexte der Zeichnungen (`aria-label`) | Sie beschreiben, was gezeichnet ist („lange dünne Platte oben“, „Dreieck nach unten“). Das braucht ein Screenreader; es nennt die Lösung nicht. |
| Aufgabennummern springen nach „Neue Aufgabe“ auf 1 zurück, Knopf „Lösung“ erscheint nach dem ersten Fehlversuch | Laufzeit des Explainers, nicht der App. |
| Zellenkette mit drei Batterien für Klasse 5-6 eher schwer (Fachprüfung) | Bewusst als Transferaufgabe; 2 von 3 Aufgaben haben nur zwei Batterien, der Kasten nennt das Verfahren. |
| LED ohne Schutzwiderstand gezeichnet | Idealisierung in der Zeichnung; beide Seiten sagen, dass es ein weiteres Bauteil gibt. |
| Wechselspannungsquelle nur bis 1,5 Hz | Absicht: höchstens drei Lichtwechsel je Sekunde (WCAG 2.3.1). Die Seite sagt, dass die Steckdose 50 Schwingungen in der Sekunde macht und zu schnell zum Sehen wäre. |

## Stand

`lernapps check`: keine Fehler, keine Hinweise zu den neuen Seiten (14 Hinweise wie vorher, alle zu älteren Seiten). Tests: 168 grün
(Komponenten, naiver Löser je Aufgabenart und für `gw-richtungswechsel`, Echtzeit). Drei Runden Laientest sind durch. Offen sind nur die Einträge der Tabelle oben.

# Runde 2 (Epic lernapps/apps#376): ganze App

Prüfer: frische Sub-Agenten ohne Kontext, mit der Brief-Vorlage des Skills `lernapps-learner-check` (Adresse, Klassenstufe, Vorwissen
der Karte), je Kapitel nach der ersten überarbeiteten Seite; Fachprüfung durch einen zweiten Sub-Agenten (Kapitel `stromkreis`,
`schaltungen`, `alltag`). Seit dem Nachtrag des Orchestrators höchstens ein Laientest je Kapitel. Die Prüfer lösten die Übungen zuerst
ohne die Seite, dann mit ihr. Zwei Läufe brachen am Nutzungslimit ab und wurden frisch wiederholt.

## Was geändert wurde (für alle Kapitel)

- Eine Komponente je Bauart: Messgeräte sind überall `Skalenzeiger` (Zeiger und Skala, keine Zahl); Text unter dem Bild nur „Lies am
  Zeiger ab“, für Screenreader ein versteckter Satz mit Wert, Skalenende und Strichabstand. Strom überall als Punkte mit
  Pfeilspitze in Seitenfarben, Batterie überall mit + und Spannung (auch in den Zeichnungen), Schalter überall mit zwei Punkten
  und Hebel. Zahlenfelder lesen „+6“, „−2“, Komma und Einheit.
- Vor dem ersten Einsatz jeder der zehn Komponenten eine Geschichte, dann „Das siehst du“ und „Das bedienst du“ als eigene Absätze.

## Kapitel `stromkreis` (drei Prüfer-Runden auf der Musterseite, zwei auf den älteren Seiten)

- Fachfehler behoben: „Der Verbraucher wandelt den Strom in Licht um“ → Energie; der Strom wird nicht verbraucht.
- `einfacher-stromkreis`, `leiter-nichtleiter`: alle sechs Übungen waren ohne Seite lösbar. Neu: Kasten „Zwei Anschlüsse an der Lampe“
  mit Zeichnung `gluehlampe.svg`, Prüfstrecke, Graphit, Leitungswasser leitet schwach. Übungen: vier Aufbauten (wessen Lampe
  leuchtet), was fehlt Lea, Strom hin und zurück, Ben an der Prüfstrecke, Lea „nur Metalle“, Tim mit dem Bleistift.
- `spannungsquellen`: neue Arten `zweig` (zwei LEDs auf einem Weg) und `ziel` (welche Batterie umdrehen), je mit Lehrkasten; `sq-pol`
  als Fehler finden, `sq-richtung` als Vorhersage, `sq-einstellbar` (Gartenlampe), `sq-steckdose` (Ben und das Solarmodul).
  Kalt lösten die Prüfer `zweig` nicht und `ziel` nur mit Glück (das Modell „Summe minus umgedrehte“ trifft jetzt höchstens selten).

## Kapitel `schaltungen`

- `schalter-schaltzeichen`: alle drei Quizfragen waren ohne Seite lösbar. Neu: Zeichnung `schaltplaene.svg` mit vier Plänen; die
  Übungen lesen die Pläne (Lampe in Plan 1 bis 3, zwei Schalter hintereinander, Tims falsche Zeichen). Schaltzeichen des Schalters
  wie im Baubrett (zwei Punkte, Hebel), damit ein geschlossener Schalter nicht wie ein Kabel aussieht.
- `reihenschaltung`: `rs-ausfall` fragt jetzt, welche von zwei gleichen Lampen heller leuchtet (Merke: derselbe Strom durch alle).
- `parallelschaltung`: `ps-haus` ist der Fall Familie Kaya (Föhn, Sicherung); Merke sagt, dass ein leerer Zweig ein Kurzschluss ist und
  dass in der gemeinsamen Leitung der Strom aller Zweige fließt. „gleich hell“ → „fast gleich hell“ (Fachprüfung: echte Batterie).
- `SchaltungBauen` nennt ohne Zweige einen eigenen Kurzschluss-Text.

## Kapitel `alltag`

- Alle sechs Übungen waren ohne Seite lösbar. `wirkungen`: Tabelle mit zwei Spalten (bei 360 px abgeschnitten), Spule und
  Elektromagnet, Glühlampe gegen LED, dünnes Kabel, Klingel mit Unterbrecher; Übungen: Glühlampe/LED/umwickelter Nagel, Föhnkabel,
  gleich helle Lampen. `sicherheit` (Fachfehler): Batterie gibt keinen Stromschlag, aber nie kurzschließen; Sicherung schützt Kabel,
  FI-Schutzschalter Menschen; Auto bei Gewitter (nicht die Reifen); Übungen: Sicherung überbrücken, Auto, Föhn in der Wanne.

## Kapitel `wechselstrom`

- Neue Art `frequenz` (Frequenz an der Kurve ablesen, Kasten „Die Frequenz an einer Kurve ablesen“), neues `gw-frequenz`, die
  LED-Aufgabe hat fünf gleich häufige Antworten (Dreiecke gleich oder entgegengesetzt).

## Alter Stand im Browser

Übungs-IDs blieben, auch wo die Art wechselte (`led` → `zweig`, `kette` → `ziel`, true-false → Auswahl). Geprüft mit der Fassung von
`main`: alle Übungen der Seiten `spannungsquellen`, `gleich-wechselstrom`, `einfacher-stromkreis`, `sicherheit` und
`schalter-schaltzeichen` beantwortet und geprüft, localStorage und sessionStorage übernommen, dann die neue Fassung geladen. Gespeichert
war nur `lernapps:elektrizitaet:read` (gelesene Seiten), keine Antworten; die neuen Seiten laden ohne Fehler, alle Komponenten zeichnen.

## Kapitel `groessen`, `schaltungen-messen`, `wechselstrom` (je ein Laientest, Klasse 8, 360 px)

Funde, behoben:

- `OhmLabor`: Bei 50 Ω und 100 Ω war der Strom am Zeiger nicht ablesbar, die Achse des Diagramms hatte krumme Werte. Das Diagramm hat
  jetzt runde Achsenwerte und ein Gitter je Strich; die Punkte liegen auf den Linien.
- `DrahtLabor`: Der Anfangsstrom lag unter dem ersten Strich. Ein gestrichelter Strich auf der Skala zeigt jetzt den Anfang; die Aufgabe
  nennt ihn.
- `StromMessen`: Die Kurzschluss-Rückmeldung („es fließt kein Strom durch das Gerät“) widersprach dem Zeiger am Anschlag.
- Listen im Merke von `spannung` und `schaltungen-messen/reihenschaltung` standen als Fließtext mit Strichen.
- `SchaltungVorhersage`: Rückmeldungen für „Spannung am anderen Widerstand“ und „Strom im anderen Zweig“ (vorher irreführend „nur einen
  Widerstand benutzt“); Einleitungssatz auf `schaltungen-messen/parallelschaltung`.
- `gleich-wechselstrom`: Wellenzeichen der Quelle benannt; Rechteck als Wechselspannung und Gleichspannung unter der Nulllinie im Merke;
  Schwingung beim Rechteck; `gw-richtungswechsel` erkennt „nur die Frequenz“; Lösungstext ohne „1 Schwingungen“.

## Fachprüfung Kapitel `wechselstrom` (nachgeholt)

Ein fremder Sub-Agent als Physiklehrkraft Klasse 7-8 rechnete je Übung mindestens fünf Aufgaben selbst nach (LEDs, Kurven, Frequenz an
der Kurve, `gw-richtungswechsel`, `gw-frequenz`): alle Lösungen stimmen. Funde, behoben:

- Lösungstext der LED-Aufgabe sagte bei Wechselspannung und gleich gerichteten Dreiecken „leuchten abwechselnd“; jetzt eigener Text
  („zur selben Zeit, und nur zeitweise“). Die geprüfte Antwort war schon richtig.
- Geschichte vor `WechselLabor`: Ein Dynamo blinkt beim langsamen Fahren nicht sichtbar abwechselnd (viele Polpaare); jetzt „flackert,
  viel zu schnell fürs Auge“.
- Wasserbild: „Kolbenpumpe“ pumpt mit Ventilen in eine Richtung; jetzt „ein Kolben ohne Ventile schiebt es hin und her“.
- „Schwankt sie immer auf einer Seite“ → „Schwankt sie, bleibt aber auf einer Seite“; „technische Stromrichtung“ genannt; die Kurve des
  Rechtecks hatte am Ende der Zeitachse eine zusätzliche Flanke; Englisch („are connected to“, „Those are“, „Never experiment“,
  „longer thin line“ im Tutortext).

Gelassen: Die Definition „wechselt die Seite der Nulllinie“ vereinfacht (ohne Mittelwert null, ohne Mischspannung) – für 7-8
vertretbar. Bei der Frequenz sind zwei Optionen Füller (f/2, 3f); f/2 bleibt, damit die kleinste Zahl nie richtig ist. `gw-quellen`,
`gw-ladegeraet`, `gw-batterie` wiederholen das Merke (Anteil über Wiederholen 5 von 8); sie stammen aus Runde 1 und stehen dort in der
Tabelle „Bewusst gelassen“.

## Bewusst gelassen, mit Grund (Runde 2)

| Aufgabe | Grund |
|---|---|
| `sq-einstellbar`, `sq-steckdose` | Der Prüfer löste sie per Ausschluss (Gartenlampe, Ben und das Solarmodul). Beide sind Anwendungen der Tabelle „Drei Spannungsquellen“; der Orchestrator hat den Rest bestätigt. |
| `sq-umdrehen` | Wiederholt bewusst, was „Ausprobieren“ zeigt (Glühlampe und LED beim Umdrehen); die Anwendung prüfen `zweig` und `sq-pol`. |
| `ln-huelle` (Lea: nur Metalle), `ln-wasser` (Tim und der Bleistift) | Ein LLM-Prüfer löste sie durch Ausschluss und Logik. Ein Kind braucht dafür Graphit und die Prüfstrecke von der Seite; kalt kreuzte derselbe Prüfer bei `ln-leiter` falsch an. |
| Bauaufgaben `SchaltungBauen` | Das Brett zeigt die Plätze, die eine Aufgabe braucht (Regel im Leitfaden), darum sind `eine` und `reihe` leicht. Sie üben das Bauen und Testen; die Deutung prüfen die Quizfragen. |
| `ps-ausfall`, `ps-zuordnen`, `rs-wege`, `rs-schalterplatz` | Baustein „erkennen und unterscheiden“; `rs-wege` und `rs-schalterplatz` beantwortete der Prüfer kalt falsch. `ps-zuordnen` löste er per Ausschluss nach der Reihen-Seite. |
| `sa-einbau`, `sa-umrechnen`, `sp-zuordnen`, `sp-anschluss`, `wd-laenge`, `wd-kleiner`, `wd-ordnen`, `og-doppelt` | Grundwissen des Bausteins (Einheit, Anschluss, Abhängigkeit des Widerstands); Prüfer lösten sie mit „milli“, Alltag oder dem Bild vom Schlauch. Anwendung prüfen die Komponenten und die `generated`-Aufgaben (`sa-rechnen`, `og-strom`, `og-widerstand`). Auf Weisung des Orchestrators nicht mehr in PR #108 gehärtet, sondern als Folgeaufgabe; Folge-Issue lernapps/elektrizitaet#109 (Entwurf: `.vibe/folge/groessen-haerten.md`). |
| `rr-*`, `pr-*` (`generated`) | Ein Prüfer, der R = U / I und Reihen- und Parallelschaltung mit Lampen kennt, löst sie: Das ist die Anwendung, die der Baustein verlangt. Naive Löser für diese älteren Blöcke wurden nicht ergänzt, weil ihre Generatoren unverändert sind. |
| `StromMessen` (Widerstand vor der Widerstands-Seite), `SpannungMessen` (Spannungsteilung) | Beide sind Messübungen zum Probieren: Man findet das Ziel durch Messen. Die Rechnung dazu lehrt erst `ohmsches-gesetz` bzw. `schaltungen-messen`. |
| `WechselAufgabe` `leds` mit Batterie | Mit dem Wissen der Seite `spannungsquellen` lösbar; das ist die Voraussetzung der Karte. Die Fälle mit Wechselspannung brauchen die Seite. |
| `OhmLabor` nur 5 Aufgaben, `DrahtLabor` 18 | Der Generator gibt nicht mehr her (5 Widerstände; Kombinationen der Regler). Unverändert. |
| Fachprüfung Klasse 7-8 | Brach am Nutzungslimit ab; danach nach Auftrag keine weiteren Sub-Agenten. Die Rechnungen der neuen Aufgaben prüfen Tests (Lösung und naive Löser über 67 Seeds). |

## Stand Runde 2

`lernapps check`: keine Fehler, nur Hinweise (zu wenige Übungsarten auf einzelnen Seiten, Textmenge). Tests: 187 grün. Jede geänderte
Komponente bei 360 px mit mehreren Seeds angesehen.
