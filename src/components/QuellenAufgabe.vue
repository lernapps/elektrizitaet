<script setup lang="ts">
// The exercises on the page "Spannungsquellen". The component is only the input of its task: it draws the circuit and emits
// the answer; "Prüfen", the feedback and "Neue Aufgabe" come from the explainer. The logic is in QuellenAufgabe.ts.
//  - art "led": four LEDs between two wires and a source; the learner says for each LED whether it lights.
//  - art "kette": cells in a row; the learner chooses the voltage between the free ends.
//  - art "zweig": three ways between two wires, one with two LEDs one above the other; for each LED whether it lights.
//  - art "ziel": four batteries in a row; the learner picks the one to turn around for the target voltage.
// After "Prüfen" with a right answer the LED picture runs: beads in the wires, rays at the lit LEDs. A wrong answer shows
// nothing more than the feedback of the explainer.
import { computed, ref, watch } from "vue";
import Bauteil from "./Bauteil.vue";
import Leitung from "./Leitung.vue";
import { SPAN, pfeil } from "./Bauteil.ts";
import { fill, fmt } from "./Fluss.ts";
import {
  LED_X,
  WAY_X,
  check,
  demo,
  generate,
  zweigLeds,
  type Answer,
  type Art,
  type KetteTask,
  type LedTask,
  type ZielTask,
  type ZweigTask,
} from "./QuellenAufgabe.ts";
import { pathOf } from "./Quellen.ts";

interface Texts {
  task: string;
  decimal: string;
  answerLed: string;
  answerKette: string;
  ledName: string;
  lit: string;
  dark: string;
  boardLed: string;
  boardKette: string;
  plateTop: string;
  plateBottom: string;
  down: string;
  up: string;
  cell: string;
  left: string;
  right: string;
  whyAll: string;
  whyReversed: string;
  whySingle: string;
  whySum: string;
  whyOrientation: string;
  pause: string;
  resume: string;
  /** zweig and ziel */
  boardZweig: string;
  ways: string;
  whyPair: string;
  answerZiel: string;
  boardZiel: string;
  battery: string;
  whyTurn: string;
}
const props = defineProps<{
  art: "led" | "kette" | "zweig" | "ziel";
  seed: number;
  texts: Texts;
  /** Whether the explainer checked the answer that stands now. */
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const task = computed(() => generate(props.seed, { art: props.art as Art }));
const led = computed(() => task.value as LedTask);
const kette = computed(() => task.value as KetteTask);
const zweig = computed(() => task.value as ZweigTask);
const ziel = computed(() => task.value as ZielTask);
const taskText = computed(() =>
  props.art === "ziel" ? fill(props.texts.task, { T: fmt(ziel.value.target, 1, sep.value) }) : props.texts.task,
);
const lights4 = computed(() => props.art === "led" || props.art === "zweig");
const sep = computed(() => props.texts.decimal);

const paused = ref(false);
const lights = ref<boolean[]>([false, false, false, false]);
const chosen = ref<number | undefined>(undefined);
const answer = computed<Answer | undefined>(() => (lights4.value ? undefined : chosen.value));
function clear() {
  lights.value = [false, false, false, false];
  chosen.value = undefined;
  emit("answer", undefined);
}
watch(() => [props.seed, props.art], clear);

function toggle(i: number) {
  lights.value = lights.value.map((l, k) => (k === i ? !l : l));
  emit("answer", [...lights.value]);
}
function choose(v: number) {
  chosen.value = v;
  emit("answer", v);
}

// the picture runs only after a right answer
const right = computed(() => {
  if (!props.checked) return false;
  return lights4.value
    ? check(task.value, lights.value)
    : answer.value !== undefined && check(task.value, answer.value);
});
const running = computed(() =>
  right.value && props.art === "led" ? demo(led.value) : right.value && props.art === "zweig" ? demo(zweig.value) : [],
);
const wires = computed(() =>
  running.value.map((p) => ({
    d: pathOf(p),
    stufe: p.stufe,
    ...pfeil(p.arrow[0], p.arrow[1], p.arrow[2], p.arrow[3]),
  })),
);

const ledLabel = (i: number) => `${props.texts.ledName} ${i + 1}`;
const boardLed = computed(() => {
  const t = led.value;
  const parts = t.triangles.map((d, i) => `${ledLabel(i)}: ${d === 1 ? props.texts.down : props.texts.up}`);
  return `${props.texts.boardLed} ${t.plus === 1 ? props.texts.plateTop : props.texts.plateBottom} ${parts.join("; ")}`;
});

// the cells in a row: centres, the pieces of wire between them
const centres = computed(() => (kette.value.cells.length === 2 ? [115, 245] : [75, 180, 285]));
const links = computed(() => {
  const xs = [14, ...centres.value.flatMap((c) => [c - SPAN, c + SPAN]), 346];
  return Array.from({ length: xs.length / 2 }, (_, i) => `M${xs[2 * i]} 70H${xs[2 * i + 1]}`).join("");
});
// zweig: the LEDs on their ways, the board described for a screen reader
const zweigPlaces = computed(() => zweigLeds(zweig.value.pair));
const boardZweig = computed(() => {
  const t = zweig.value;
  const parts = t.triangles.map((d, i) => `${ledLabel(i)}: ${d === 1 ? props.texts.down : props.texts.up}`);
  const ways = fill(props.texts.ways, { n: String(t.pair + 1) });
  return `${props.texts.boardZweig} ${t.plus === 1 ? props.texts.plateTop : props.texts.plateBottom} ${ways} ${parts.join("; ")}`;
});
const zweigWires = computed(() => {
  const ways = WAY_X.map((x) => `M${x} 40V240`).join("");
  return `M50 111V40H${WAY_X[2]}V240H50V149${ways}`;
});

// ziel: four batteries in a row
const ZIEL_X = [60, 140, 220, 300];
const zielLinks = computed(() => {
  const xs = [14, ...ZIEL_X.flatMap((c) => [c - SPAN, c + SPAN]), 346];
  return Array.from({ length: xs.length / 2 }, (_, i) => `M${xs[2 * i]} 70H${xs[2 * i + 1]}`).join("");
});
const cellLabel = (c: { volts: number; plus: 1 | -1 }) =>
  fill(props.texts.cell, { v: fmt(c.volts, 1, sep.value), side: c.plus === 1 ? props.texts.right : props.texts.left });
const boardKette = computed(() => `${props.texts.boardKette} ${kette.value.cells.map(cellLabel).join("; ")}`);
const boardZiel = computed(
  () =>
    `${props.texts.boardZiel} ${ziel.value.cells.map((c, i) => `${props.texts.battery} ${i + 1}: ${cellLabel(c)}`).join("; ")}`,
);
</script>

<template>
  <div class="qa">
    <p>{{ taskText }}</p>

    <template v-if="art === 'led'">
      <svg viewBox="0 0 360 260" role="img" :aria-label="boardLed" focusable="false" :class="{ angehalten: paused }">
        <path class="draht" d="M50 111V40H300V240H50V149M120 40V240M180 40V240M240 40V240M300 40V240" />
        <Leitung v-for="(w, i) in wires" :key="i" v-bind="w" />
        <Bauteil art="zelle" :x="50" :y="130" :senkrecht="true" :richtung="led.plus === 1 ? -1 : 1" :hell="0" />
        <g v-for="(x, i) in LED_X" :key="x">
          <Bauteil
            art="led"
            :x="x"
            :y="140"
            :senkrecht="true"
            :richtung="led.triangles[i]!"
            :hell="right && led.lit[i] ? 1 : 0"
          />
          <text :x="x" y="26" text-anchor="middle">{{ ledLabel(i) }}</text>
        </g>
      </svg>
      <div v-if="wires.length > 0" class="qa-bar">
        <button type="button" :aria-pressed="paused" @click="paused = !paused">
          {{ paused ? texts.resume : texts.pause }}
        </button>
      </div>
      <div class="qa-bar" role="group" :aria-label="texts.answerLed">
        <button v-for="(x, i) in LED_X" :key="x" type="button" :aria-pressed="lights[i]" @click="toggle(i)">
          {{ ledLabel(i) }}: {{ lights[i] ? texts.lit : texts.dark }}
        </button>
      </div>
    </template>

    <template v-else-if="art === 'zweig'">
      <svg viewBox="0 0 360 260" role="img" :aria-label="boardZweig" focusable="false" :class="{ angehalten: paused }">
        <path class="draht" :d="zweigWires" />
        <Leitung v-for="(w, i) in wires" :key="i" v-bind="w" />
        <Bauteil art="zelle" :x="50" :y="130" :senkrecht="true" :richtung="zweig.plus === 1 ? -1 : 1" :hell="0" />
        <text x="24" :y="zweig.plus === 1 ? 120 : 156" text-anchor="end" class="plus">+</text>
        <g v-for="(l, i) in zweigPlaces" :key="i">
          <Bauteil
            art="led"
            :x="l.x"
            :y="l.y"
            :senkrecht="true"
            :richtung="zweig.triangles[i]!"
            :hell="right && zweig.lit[i] ? 1 : 0"
          />
          <text :x="l.x + 18" :y="l.y + 5">{{ ledLabel(i) }}</text>
        </g>
      </svg>
      <div v-if="wires.length > 0" class="qa-bar">
        <button type="button" :aria-pressed="paused" @click="paused = !paused">
          {{ paused ? texts.resume : texts.pause }}
        </button>
      </div>
      <div class="qa-bar" role="group" :aria-label="texts.answerLed">
        <button v-for="i in [0, 1, 2, 3]" :key="i" type="button" :aria-pressed="lights[i]" @click="toggle(i)">
          {{ ledLabel(i) }}: {{ lights[i] ? texts.lit : texts.dark }}
        </button>
      </div>
    </template>

    <template v-else-if="art === 'ziel'">
      <svg viewBox="0 0 360 120" role="img" :aria-label="boardZiel" focusable="false">
        <path class="draht" :d="zielLinks" />
        <circle cx="14" cy="70" r="5" class="ende" />
        <circle cx="346" cy="70" r="5" class="ende" />
        <g v-for="(c, i) in ziel.cells" :key="i">
          <Bauteil art="zelle" :x="ZIEL_X[i]!" :y="70" :senkrecht="false" :richtung="c.plus" :hell="0" />
          <text :x="ZIEL_X[i]! + 14 * c.plus" y="48" text-anchor="middle" class="plus">+</text>
          <text :x="ZIEL_X[i]!" y="26" text-anchor="middle">{{ fmt(c.volts, 1, sep) }} V</text>
          <text :x="ZIEL_X[i]!" y="110" text-anchor="middle" class="nummer">{{ i + 1 }}</text>
        </g>
      </svg>
      <fieldset class="qa-wahl">
        <legend>{{ texts.answerZiel }}</legend>
        <label v-for="n in [1, 2, 3, 4]" :key="n">
          <input type="radio" name="quellen-ziel" :checked="chosen === n" @change="choose(n)" />
          <span>{{ texts.battery }} {{ n }}</span>
        </label>
      </fieldset>
    </template>

    <template v-else>
      <svg viewBox="0 0 360 110" role="img" :aria-label="boardKette" focusable="false">
        <path class="draht" :d="links" />
        <circle cx="14" cy="70" r="5" class="ende" />
        <circle cx="346" cy="70" r="5" class="ende" />
        <g v-for="(c, i) in kette.cells" :key="i">
          <Bauteil art="zelle" :x="centres[i]!" :y="70" :senkrecht="false" :richtung="c.plus" :hell="0" />
          <text :x="centres[i]!" y="34" text-anchor="middle">{{ fmt(c.volts, 1, sep) }} V</text>
        </g>
      </svg>
      <fieldset class="qa-wahl">
        <legend>{{ texts.answerKette }}</legend>
        <label v-for="o in kette.options" :key="o">
          <input type="radio" name="quellen-kette" :checked="chosen === o" @change="choose(o)" />
          <span>{{ fmt(o, 1, sep) }} V</span>
        </label>
      </fieldset>
    </template>
  </div>
</template>

<style scoped>
.qa {
  max-width: 28rem;
}
svg.angehalten :deep(.perlen) {
  animation-play-state: paused;
}
svg {
  display: block;
  width: 100%;
  height: auto;
  border: 1px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-surface);
}
.draht {
  fill: none;
  stroke: var(--page-text);
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.ende {
  fill: var(--page-surface);
  stroke: var(--page-text);
  stroke-width: 2.5;
}
text {
  fill: var(--page-text);
  font-size: 14px;
  font-family: inherit;
}
.plus {
  font-size: 20px;
  font-weight: bold;
}
.nummer {
  font-weight: bold;
}
.qa-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0.5rem 0;
}
.qa-bar button {
  min-height: 2.75rem;
  padding: 0.25rem 0.75rem;
}
.qa-bar button[aria-pressed="true"] {
  font-weight: bold;
  outline: 3px solid currentColor;
  outline-offset: 1px;
}
.qa-wahl {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1rem;
  margin: 0.5rem 0;
  border: 1px solid var(--page-border);
  border-radius: 0.25rem;
  padding: 0.5rem 0.75rem;
}
.qa-wahl label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.75rem;
}
</style>
