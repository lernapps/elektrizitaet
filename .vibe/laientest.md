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
