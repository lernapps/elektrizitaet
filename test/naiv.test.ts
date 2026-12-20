// A naive solver for each generated block of the new pages: it answers by everyday rules, without the page. On most tasks it
// has to be wrong, otherwise the range of values is too easy (rule exercise-needs-the-page). Every generated block of the
// pages listed in PAGES needs an entry in test/naiv/*.ts; a block without one fails the test. The older pages of the app
// are not checked here.
import { parse } from "yaml";
import { expect, test } from "vite-plus/test";
import { generate } from "../node_modules/@lernapps/app-templates/runtime/explainer/generated/values.ts";
import { Fraction } from "../node_modules/@lernapps/app-templates/runtime/explainer/fraction.ts";

import type { Naiv, Wert } from "./naiv/typ.ts";

const PAGES = ["/stromkreis/spannungsquellen.yaml", "/wechselstrom/gleich-wechselstrom.yaml"];

// @ts-expect-error -- vp check does not know import.meta.glob; Vite replaces the call when the tests run
const files = import.meta.glob(["./naiv/*.ts", "!./naiv/typ.ts"], { eager: true, import: "default" }) as Record<
  string,
  Record<string, Naiv>
>;
const NAIV: Record<string, Naiv> = Object.assign({}, ...Object.values(files));

const THRESHOLD = 0.7;
const SEEDS = Array.from({ length: 67 }, (_, i) => i + 1);

// @ts-expect-error -- vp check does not know import.meta.glob; Vite replaces the call when the tests run
const yamls = import.meta.glob("../src/**/*.yaml", { query: "?raw", import: "default", eager: true }) as Record<
  string,
  string
>;

function plain(w: unknown): Wert {
  if (w instanceof Fraction) return w.toNumber();
  if (Array.isArray(w)) return w.map(plain);
  if (w !== null && typeof w === "object") return Object.fromEntries(Object.entries(w).map(([k, x]) => [k, plain(x)]));
  return w as Wert;
}
function blocks(node: unknown, into: Record<string, unknown>[] = []): Record<string, unknown>[] {
  if (Array.isArray(node)) node.forEach((k) => blocks(k, into));
  else if (node !== null && typeof node === "object") {
    const o = node as Record<string, unknown>;
    if (o.type === "generated") into.push(o);
    Object.values(o).forEach((k) => blocks(k, into));
  }
  return into;
}

const pages: unknown[] = [];
for (const [path, text] of Object.entries(yamls)) {
  if (PAGES.some((p) => path.endsWith(p))) pages.push(parse(text));
}
const all = blocks(pages);

test("both new pages are read and every generated block has a naive solver", () => {
  expect(pages).toHaveLength(PAGES.length);
  expect(all.length).toBeGreaterThan(0);
  expect(all.map((b) => b.id as string).filter((id) => !(id in NAIV))).toEqual([]);
});

for (const block of all) {
  const naiv = NAIV[block.id as string];
  if (naiv === undefined) continue;
  test(`the naive solver is mostly wrong at ${String(block.id)}`, () => {
    let wrong = 0;
    for (const seed of SEEDS) {
      const task = generate(
        block as unknown as Parameters<typeof generate>[0],
        seed,
        {} as Parameters<typeof generate>[2],
      );
      const right = plain(task.answer);
      const values = plain(task.values) as Record<string, Wert>;
      if (naiv(values) !== right) wrong++;
    }
    expect(wrong / SEEDS.length).toBeGreaterThanOrEqual(THRESHOLD);
  });
}
