# Skizzen Runde 2: neue Aufgabenarten

## QuellenAufgabe, Art `zweig` (Seite spannungsquellen, 5-6)

```
   ●──────┬────────┬────────┐
   │+     │        │        │
  ─┴─    ▽ LED 1  △ LED 3  ▽ LED 4
  ━━━     │        │        │
   │−    ▽ LED 2   │        │
   ●──────┴────────┴────────┘
```
Quelle links (lange dünne Platte oben oder unten), drei Zweige; ein Zweig hat zwei LEDs hintereinander (LED 1 und 2).
Man tippt je LED „leuchtet“ / „bleibt dunkel“ (wie Art `led`). Gedanke der Seite (neuer Kasten „Zwei LEDs in einem Zweig“):
Der Strom muss durch beide; sperrt eine, bleiben beide dunkel. Naiver Löser: jede LED einzeln beurteilen (ignoriert die Reihe),
dazu „alle leuchten“. Nach „Prüfen“ laufen die Perlen nur in leuchtenden Zweigen.

## QuellenAufgabe, Art `ziel` (Seite spannungsquellen, 5-6)

```
  [1,5 V +|]  [|+ 4,5 V]  [3 V +|]     Ziel: 6 V
  Batterie 1   Batterie 2   Batterie 3
  Welche Batterie drehst du um?  ( ) 1  ( ) 2  ( ) 3
```
Drei Batterien hintereinander, Spannungen an den Batterien (nicht im Text), Lage gezeichnet. Die Zielspannung steht im Text.
Genau eine Batterie umzudrehen ergibt das Ziel. Gedanke der Seite: das Verfahren im Kasten (Summe rechts, Summe links, abziehen).
Naive Löser: „die größte umdrehen“, „die anders herum liegende umdrehen“, „die erste umdrehen“; jeder ≥ 70 % falsch.

## WechselAufgabe, Art `frequenz` (Seite gleich-wechselstrom, 7-8)

```
 U in V
  +6 ┤ /\      /\      /\
   0 ┼/──\────/──\────/──\──  t in s
  −6 ┤    \/      \/      \/
     0    1    2    3    4
```
Eine Kurve der Wechselspannung über 4 s, Zeitachse mit Strichen je 0,5 s. Frequenz 0,25 bis 2 Hz (Stufen 0,25). Frage: Welche
Frequenz hat die Quelle? Vier Optionen in Hz. Gedanke der Seite (neuer Satz im Merke): Zähle die ganzen Wellen (ein Berg und ein Tal)
und teile durch die Zeit. Naive Löser: Zahl der Berge in 4 s (ohne zu teilen), Dauer einer Welle in s (Kehrwert). Keine Zahl der
Kurve im Text. Nur ein Standbild (keine Bewegung).

## generated `gw-frequenz` (Seite gleich-wechselstrom)

„Ein Strom wechselt in {t} s genau {n}-mal die Richtung. Welche Frequenz hat die Quelle?“ f = n / (2 · t). Naive Löser: n / t,
n · t. Rückmeldung nennt den Weg (zwei Wechsel je Schwingung), nicht die Zahl.
