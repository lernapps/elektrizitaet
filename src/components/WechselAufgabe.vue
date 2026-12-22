<script setup lang="ts">
// The exercises on the page "Gleich- und Wechselstrom". The component is only the input of its task: it draws the circuit or
// the curves and emits the answer; "Prüfen", the feedback and "Neue Aufgabe" come from the explainer. Logic: WechselAufgabe.ts.
//  - art "leds": a source and two LEDs, triangles the same way or opposite; the learner says what each LED does.
//  - art "kurven": four curves of a voltage over time; the learner marks the alternating ones.
//  - art "frequenz": one curve of an alternating voltage over 2 or 4 seconds; the learner chooses its frequency. It stands
//    still: the time axis with its seconds is what the learner reads.
// After "Prüfen" with a right answer the LED picture runs with the clock, one second per second, and goes on until the
// learner asks for a new task or stops it; with prefers-reduced-motion it stands still. A wrong answer shows nothing more.
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import Bauteil from "./Bauteil.vue";
import Leitung from "./Leitung.vue";
import { pfeil } from "./Bauteil.ts";
import { fill, fmt } from "./Fluss.ts";
import { type Wave, ledLevel, sourceVolts, sweepTime, waveAt } from "./Strom.ts";
import { pathOf } from "./Quellen.ts";
import { A_X, B_X, pieces } from "./WechselLabor.ts";
import {
  DOES,
  check,
  generate,
  type Answer,
  type Art,
  type Does,
  type FrequenzTask,
  type KurvenTask,
  type LedsTask,
} from "./WechselAufgabe.ts";

interface Texts {
  task: string;
  decimal: string;
  ledName: string;
  immer: string;
  wechselnd: string;
  dunkel: string;
  mark: string;
  isAlt: string;
  notAlt: string;
  curve: string;
  boardLeds: string;
  boardCurves: string;
  sourceDirect: string;
  sourceAlternating: string;
  sourceShort: string;
  down: string;
  up: string;
  plateTop: string;
  plateBottom: string;
  above: string;
  below: string;
  kindKonstant: string;
  kindFallend: string;
  kindPulsierend: string;
  kindSinus: string;
  kindRechteck: string;
  pause: string;
  resume: string;
  axisVolt: string;
  axisTime: string;
  whyBothOn: string;
  whyDirectBlinks: string;
  whyAlternatingSteady: string;
  whySwapped: string;
  whyMixed: string;
  whyWavy: string;
  whyChanging: string;
  whyNegative: string;
  whyCurves: string;
  solutionDirect: string;
  solutionAlternating: string;
  solutionAlternatingSame: string;
  /** frequenz */
  answerFrequenz: string;
  boardFrequenz: string;
  whyCycles: string;
  whyPeriod: string;
  whyFrequency: string;
}
const props = defineProps<{
  art: "leds" | "kurven" | "frequenz";
  seed: number;
  texts: Texts;
  /** Whether the explainer checked the answer that stands now. */
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const task = computed(() => generate(props.seed, { art: props.art as Art }));
const leds = computed(() => task.value as LedsTask);
const curves = computed(() => task.value as KurvenTask);
const freq = computed(() => task.value as FrequenzTask);
const sep = computed(() => props.texts.decimal);

const picked = ref<(Does | undefined)[]>([undefined, undefined]);
const marked = ref<boolean[]>([false, false, false, false]);
const chosen = ref<number | undefined>(undefined);
function choose(v: number) {
  chosen.value = v;
  emit("answer", v);
}
function clear() {
  chosen.value = undefined;
  picked.value = [undefined, undefined];
  marked.value = [false, false, false, false];
  running.value = true;
  emit("answer", undefined);
}
watch(() => [props.seed, props.art], clear);
function pickDoes(i: number, d: Does) {
  picked.value = picked.value.map((p, k) => (k === i ? d : p));
  emit("answer", picked.value.every((p) => p !== undefined) ? ([...picked.value] as Does[]) : undefined);
}
function toggle(i: number) {
  marked.value = marked.value.map((m, k) => (k === i ? !m : m));
  emit("answer", [...marked.value]);
}

// the circuit
const right = computed(() => {
  if (!props.checked) return false;
  return props.art === "leds"
    ? picked.value.every((p) => p !== undefined) && check(task.value, picked.value as Does[])
    : check(task.value, marked.value);
});
// the time of the running picture: with the clock, started when the answer was right
const t = ref(0);
const running = ref(true);
const still = ref(false);
let startMs = 0;
let clock: ReturnType<typeof setInterval> | undefined;
const play = computed(() => right.value && props.art === "leds");
const u = computed(() =>
  play.value ? sourceVolts(leds.value.alternating, t.value, leds.value.f, leds.value.sign) : 0,
);
const level = (i: 0 | 1) => (play.value ? ledLevel(u.value, leds.value.triangles[i]) : 0);
// the current runs through every LED whose triangle points the way it flows now
const open = computed(() =>
  [A_X, B_X].filter((_, i) => (u.value > 0 ? leds.value.triangles[i] === 1 : leds.value.triangles[i] === -1)),
);
const wires = computed(() =>
  open.value
    .flatMap((x) => pieces(u.value, x, x))
    .map((p) => ({
      d: pathOf(p),
      stufe: p.stufe,
      ...pfeil(p.arrow[0], p.arrow[1], p.arrow[2], p.arrow[3]),
    })),
);
const keyOf = (i: number) => `${i}${u.value > 0 ? "d" : "u"}`;
watch(play, (on) => {
  if (!on) return;
  startMs = performance.now();
  running.value = true;
  t.value = still.value ? 0.25 / (leds.value.f || 1) : 0;
});
function tick() {
  if (play.value && running.value && !still.value) t.value = sweepTime(startMs, performance.now());
}
function toggleRun() {
  running.value = !running.value;
  if (running.value) startMs = performance.now() - t.value * 1000;
}
onMounted(() => {
  still.value = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!still.value) clock = setInterval(tick, 33);
});
onBeforeUnmount(() => {
  if (clock !== undefined) clearInterval(clock);
});

const ledLabel = (i: number) => `${props.texts.ledName} ${i + 1}`;
const sourceText = computed(() =>
  leds.value.alternating ? fill(props.texts.sourceAlternating, { f: fmt(leds.value.f, 1, sep.value) }) : "",
);
const sourceShort = computed(() => fill(props.texts.sourceShort, { f: fmt(leds.value.f, 2, sep.value) }));
const boardLeds = computed(() => {
  const t0 = leds.value;
  const source = t0.alternating
    ? sourceText.value
    : `${props.texts.sourceDirect} ${t0.sign === 1 ? props.texts.plateTop : props.texts.plateBottom}`;
  const parts = t0.triangles.map((d, i) => `${ledLabel(i)}: ${d === 1 ? props.texts.down : props.texts.up}`);
  return `${props.texts.boardLeds} ${source} ${parts.join("; ")}`;
});

// the curves: four small graphs, 60 ms wide
const CELLS = [
  [5, 5],
  [185, 5],
  [5, 150],
  [185, 150],
] as const;
const PER_MS = 2.3;
const PER_VOLT = 7.5;
const curvePath = (ox: number, oy: number, c: { kind: Wave; sign: 1 | -1; period: number }) => {
  const y0 = oy + 76;
  const pts: string[] = [];
  for (let ms = 0; ms <= 60; ms += 1) {
    const v = waveAt(c.kind, ms, c.period, c.sign);
    pts.push(`${pts.length === 0 ? "M" : "L"}${(ox + 24 + PER_MS * ms).toFixed(1)} ${(y0 - PER_VOLT * v).toFixed(1)}`);
  }
  return pts.join("");
};
const kindText = (k: Wave) => props.texts[`kind${k[0]!.toUpperCase()}${k.slice(1)}` as "kindKonstant"];
const curveText = (i: number) => {
  const c = curves.value.curves[i]!;
  return `${props.texts.curve} ${i + 1}: ${fill(kindText(c.kind), { where: c.sign === 1 ? props.texts.above : props.texts.below })}`;
};
const boardCurves = computed(
  () => `${props.texts.boardCurves} ${curves.value.curves.map((_, i) => curveText(i)).join("; ")}`,
);

// frequenz: one graph across the width, the seconds on the time axis, a short mark every half second
const F = { x0: 44, x1: 340, y0: 110, perVolt: 13 };
const fx = (t: number) => F.x0 + ((F.x1 - F.x0) * t) / freq.value.seconds;
const fy = (u: number) => F.y0 - F.perVolt * u;
const halves = computed(() => Array.from({ length: freq.value.seconds * 2 + 1 }, (_, i) => i / 2));
const freqPath = computed(() => {
  const t0 = freq.value;
  const pts: string[] = [];
  const n = 400;
  for (let i = 0; i <= n; i++) {
    const t = (t0.seconds * Math.min(i, n - 0.01)) / n;
    const u = waveAt(t0.kind, t * 1000, 1000 / t0.f);
    pts.push(`${i === 0 ? "M" : "L"}${fx(t).toFixed(1)} ${fy(u).toFixed(1)}`);
  }
  return pts.join("");
});
const boardFrequenz = computed(() =>
  fill(props.texts.boardFrequenz, {
    T: String(freq.value.seconds),
    n: fmt(freq.value.f * freq.value.seconds, 2, sep.value),
  }),
);
</script>

<template>
  <div class="wa">
    <p>{{ texts.task }}</p>

    <template v-if="art === 'leds'">
      <svg viewBox="0 0 360 190" role="img" :aria-label="boardLeds" focusable="false">
        <path class="draht" d="M50 76V30H250V160H50V114M150 30V160" />
        <Leitung v-for="(w, i) in wires" :key="keyOf(i)" v-bind="w" />
        <Bauteil
          v-if="!leds.alternating"
          art="zelle"
          :x="50"
          :y="95"
          :senkrecht="true"
          :richtung="leds.sign === 1 ? -1 : 1"
          :hell="0"
        />
        <Bauteil v-else art="wechsel" :x="50" :y="95" :senkrecht="true" :richtung="1" :hell="0" />
        <text v-if="leds.alternating" x="6" y="66">{{ sourceShort }}</text>
        <template v-else>
          <text x="6" y="66">{{ fmt(4.5, 1, sep) }} V</text>
          <text x="26" :y="leds.sign === 1 ? 93 : 113" text-anchor="end" class="plus">+</text>
        </template>
        <Bauteil art="led" :x="A_X" :y="95" :senkrecht="true" :richtung="leds.triangles[0]" :hell="level(0)" />
        <Bauteil art="led" :x="B_X" :y="95" :senkrecht="true" :richtung="leds.triangles[1]" :hell="level(1)" />
        <text :x="A_X + 12" y="62">{{ ledLabel(0) }}</text>
        <text :x="B_X + 12" y="62">{{ ledLabel(1) }}</text>
      </svg>
      <div v-if="play && !still" class="wa-bar">
        <button type="button" :aria-pressed="!running" @click="toggleRun">
          {{ running ? texts.pause : texts.resume }}
        </button>
      </div>
      <fieldset v-for="i in [0, 1]" :key="i" class="wa-wahl">
        <legend>{{ ledLabel(i) }}</legend>
        <label v-for="d in DOES" :key="d">
          <input type="radio" :name="`wechsel-led-${i}`" :checked="picked[i] === d" @change="pickDoes(i, d)" />
          <span>{{ texts[d] }}</span>
        </label>
      </fieldset>
    </template>

    <template v-else-if="art === 'frequenz'">
      <svg viewBox="0 0 360 230" role="img" :aria-label="boardFrequenz" focusable="false">
        <path class="achse" :d="`M${F.x0} ${fy(7.5)}V${fy(-7.5)}M${F.x0} ${F.y0}H${F.x1 + 6}`" />
        <path
          v-for="h in halves"
          :key="h"
          class="achse"
          :d="`M${fx(h)} ${F.y0 - (h % 1 === 0 ? 7 : 4)}V${F.y0 + (h % 1 === 0 ? 7 : 4)}`"
        />
        <text :x="F.x0 - 6" :y="fy(6) + 5" text-anchor="end">+6</text>
        <text :x="F.x0 - 6" :y="F.y0 + 5" text-anchor="end">0</text>
        <text :x="F.x0 - 6" :y="fy(-6) + 5" text-anchor="end">−6</text>
        <text :x="F.x0 + 6" y="16">{{ texts.axisVolt }}</text>
        <g v-for="s in freq.seconds + 1" :key="s">
          <text :x="fx(s - 1)" y="222" text-anchor="middle">{{ s - 1 }}</text>
        </g>
        <text :x="F.x1 + 14" y="206" text-anchor="end">{{ texts.axisTime }}</text>
        <path class="kurve" :d="freqPath" />
      </svg>
      <fieldset class="wa-wahl wa-reihe">
        <legend>{{ texts.answerFrequenz }}</legend>
        <label v-for="o in freq.options" :key="o">
          <input type="radio" name="wechsel-frequenz" :checked="chosen === o" @change="choose(o)" />
          <span>{{ fmt(o, 3, sep) }} Hz</span>
        </label>
      </fieldset>
    </template>

    <template v-else>
      <svg viewBox="0 0 360 290" role="img" :aria-label="boardCurves" focusable="false">
        <g v-for="([ox, oy], i) in CELLS" :key="i">
          <rect :x="ox" :y="oy" width="170" height="135" class="rahmen" />
          <path class="achse" :d="`M${ox + 24} ${oy + 22}V${oy + 128}M${ox + 24} ${oy + 76}H${ox + 164}`" />
          <text :x="ox + 6" :y="oy + 18" class="fett">{{ i + 1 }}</text>
          <text :x="ox + 6" :y="oy + 81">0</text>
          <text :x="ox + 30" :y="oy + 17">{{ texts.axisVolt }}</text>
          <text :x="ox + 164" :y="oy + 131" text-anchor="end">{{ texts.axisTime }}</text>
          <path class="kurve" :d="curvePath(ox, oy, curves.curves[i]!)" />
        </g>
      </svg>
      <div class="wa-bar" role="group" :aria-label="texts.mark">
        <button v-for="(_, i) in curves.curves" :key="i" type="button" :aria-pressed="marked[i]" @click="toggle(i)">
          {{ texts.curve }} {{ i + 1 }}: {{ marked[i] ? texts.isAlt : texts.notAlt }}
        </button>
      </div>
    </template>
  </div>
</template>

<style scoped>
.wa {
  max-width: 28rem;
}
svg {
  display: block;
  width: 100%;
  height: auto;
  border: 1px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-surface);
}
.draht,
.achse,
.kurve,
.rahmen {
  fill: none;
  stroke: var(--page-text);
  stroke-linecap: round;
  stroke-linejoin: round;
}
.draht {
  stroke-width: 2.5;
}
.achse {
  stroke-width: 1.5;
}
.kurve {
  stroke-width: 3;
}
.rahmen {
  stroke: var(--page-border);
  stroke-width: 1;
}
text {
  fill: var(--page-text);
  font-size: 14px;
  font-family: inherit;
}
.plus {
  font-size: 18px;
  font-weight: bold;
}
.fett {
  font-weight: bold;
}
.wa-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0.5rem 0;
}
.wa-bar button {
  min-height: 2.75rem;
  padding: 0.25rem 0.75rem;
}
.wa-bar button[aria-pressed="true"] {
  font-weight: bold;
  outline: 3px solid currentColor;
  outline-offset: 1px;
}
.wa-wahl {
  display: grid;
  gap: 0.25rem;
  margin: 0.5rem 0;
  border: 1px solid var(--page-border);
  border-radius: 0.25rem;
  padding: 0.5rem 0.75rem;
}
.wa-reihe {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1rem;
}
.wa-wahl label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.75rem;
}
</style>
