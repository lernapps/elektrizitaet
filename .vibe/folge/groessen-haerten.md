# Entwurf Folge-Issue: Grundwissen-Übungen in groessen schwerer machen (Folge aus Runde 2)

Folge aus Runde 2 (PR #108, Epic lernapps/apps#376). Der fremde Laientest (Klasse 8, zuerst ohne die Seite) löste diese Übungen im
Kapitel `groessen` ohne die Seite. In PR #108 sind sie auf Weisung des Orchestrators nicht gehärtet.

## Übungen und Fund

| Seite | Übung | Wie der Prüfer sie ohne Seite löste |
|---|---|---|
| `groessen/stromstaerke` | `sa-einbau` | „in Reihe mit der Lampe“ ist die längste, genaueste Option; „einbauen“ gegen „hältst“ |
| `groessen/stromstaerke` | `sa-umrechnen` | milli = 1/1000 aus mm und ml |
| `groessen/stromstaerke` | `sa-rechnen` (`generated`) | dieselbe milli-Regel; der typische Fehler „400 statt 0,4“ bekommt nur die allgemeine Rückmeldung |
| `groessen/spannung` | `sp-zuordnen` | Spannungen aus dem Alltag (1,5 V auf AA-Zellen, 230 V Steckdose, 12 V Auto) |
| `groessen/spannung` | `sp-anschluss` | „Parallel zur Lampe“ ist die genaueste Option und passt zum Vorwissen Parallelschaltung |
| `groessen/widerstand` | `wd-laenge`, `wd-kleiner`, `wd-ordnen` | Alltagsbild Schlauch: kurz und dick lässt mehr durch |
| `groessen/ohmsches-gesetz` | `og-doppelt` | steht im ersten Satz der Idee und ist eine natürliche Vermutung |

Ganzer Bericht: `.vibe/laientest.md`, Abschnitt „Runde 2“.

## Ziel

- Jede Übung braucht einen Gedanken, den die Seite lehrt (neuer Fall, Vorhersage, Fehler finden, Messwert oder Diagramm deuten); die
  Optionen sind gleich gebaut.
- Für `generated` und Komponenten: Ein naiver Löser (Alltag, größte Zahl, milli ohne Umrechnung) scheitert bei den meisten der 67 Seeds
  (mindestens 70 %), keine feste Antwort trifft bei mehr als 30 %; ein Test prüft das wie `test/naiv.test.ts`.
- Übungs-IDs bleiben.
