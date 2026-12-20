/** The drawn values of a generated block: numbers, texts and records. */
export type Wert = number | string | boolean | Wert[] | { [feld: string]: Wert };
/** A naive solver: answers with an everyday rule, without the page, and gives the answer of the block. */
export type Naiv = (werte: Record<string, Wert>) => Wert;
