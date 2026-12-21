<script setup lang="ts">
// "Gleich- und Wechselstrom ausprobieren": a battery (direct voltage) or an alternating source drives two LEDs, one pointing
// down and one pointing up, and a pointer instrument and a trace show the voltage. The picture runs with the clock
// (performance.now), one second per second, and stops when the learner presses "Anhalten". With prefers-reduced-motion
// it stands still: the learner moves the time with a slider. Not an exercise: it emits no answer. Logic: WechselLabor.ts.
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import Bauteil from "./Bauteil.vue";
import Leitung from "./Leitung.vue";
import Skalenzeiger from "./Skalenzeiger.vue";
import { pfeil } from "./Bauteil.ts";
import { fill, fmt } from "./Fluss.ts";
import { SWEEP, sweepTime } from "./Strom.ts";
import { pathOf } from "./Quellen.ts";
import {
  A_X,
  B_X,
  FREQUENCIES,
  GRAPH,
  behaviour,
  graphX,
  graphY,
  leds,
  pieces,
  start,
  trace,
  tracePath,
  voltage,
} from "./WechselLabor.ts";

interface Texts {
  decimal: string;
  chooseSource: string;
  direct: string;
  alternating: string;
  turn: string;
  frequency: string;
  hertz: string;
  pause: string;
  resume: string;
  time: string;
  seconds: string;
  volt: string;
  ledA: string;
  ledB: string;
  board: string;
  statusDirectA: string;
  statusDirectB: string;
  statusAlternating: string;
  sourceDirect: string;
  sourceAlternating: string;
  axisVolt: string;
}
const props = defineProps<{ texts: Texts }>();

const mode = ref(start());
const t = ref(0);
const running = ref(true);
const still = ref(false); // prefers-reduced-motion: the picture stands still, the learner moves the time
let startMs = 0;
let clock: ReturnType<typeof setInterval> | undefined;

const sep = computed(() => props.texts.decimal);
const u = computed(() => voltage(mode.value, t.value));
const light = computed(() => leds(mode.value, t.value));
const wires = computed(() =>
  pieces(u.value).map((p) => ({
    d: pathOf(p),
    stufe: p.stufe,
    ...pfeil(p.arrow[0], p.arrow[1], p.arrow[2], p.arrow[3]),
  })),
);
const keyOf = (i: number) => `${i}${u.value > 0 ? "d" : "u"}`;
const samples = computed(() => trace(mode.value, t.value));
const path = computed(() => tracePath(samples.value));
const freq = computed(() => fmt(mode.value.f, 2, sep.value));
const status = computed(() =>
  fill(
    props.texts[
      { directA: "statusDirectA", directB: "statusDirectB", alternating: "statusAlternating" }[
        behaviour(mode.value)
      ] as "statusDirectA"
    ],
    {
      f: freq.value,
    },
  ),
);
const sourceLabel = computed(() =>
  mode.value.alternating ? fill(props.texts.sourceAlternating, { f: freq.value }) : props.texts.sourceDirect,
);
const ticks = computed(() => Array.from({ length: SWEEP + 1 }, (_, i) => i));

function restart() {
  t.value = 0;
  startMs = performance.now();
}
function tick() {
  if (running.value && !still.value) t.value = sweepTime(startMs, performance.now());
}
function setMode(alternating: boolean) {
  mode.value = { ...mode.value, alternating };
  restart();
}
function setFrequency(e: Event) {
  mode.value = { ...mode.value, f: FREQUENCIES[Number((e.target as HTMLInputElement).value)] ?? 1 };
  restart();
}
function toggle() {
  running.value = !running.value;
  // going on from where it stopped
  if (running.value) startMs = performance.now() - t.value * 1000;
}
function scrub(e: Event) {
  t.value = Number((e.target as HTMLInputElement).value);
}
watch(still, (s) => {
  if (s) running.value = false;
});

onMounted(() => {
  still.value = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still.value) {
    running.value = false;
    // a still picture shows a moment in which something happens
    t.value = 0.25 / mode.value.f;
  } else {
    restart();
    // the time comes from the clock, not from counting frames: so the picture runs in real time
    clock = setInterval(tick, 33);
  }
});
onBeforeUnmount(() => {
  if (clock !== undefined) clearInterval(clock);
});
const fIndex = computed(() => FREQUENCIES.indexOf(mode.value.f));
</script>

<template>
  <div class="wl">
    <div class="wl-bar" role="group" :aria-label="texts.chooseSource">
      <button type="button" :aria-pressed="!mode.alternating" @click="setMode(false)">{{ texts.direct }}</button>
      <button type="button" :aria-pressed="mode.alternating" @click="setMode(true)">{{ texts.alternating }}</button>
    </div>
    <div v-if="!mode.alternating" class="wl-bar">
      <button
        type="button"
        :aria-pressed="mode.sign === -1"
        @click="mode = { ...mode, sign: mode.sign === 1 ? -1 : 1 }"
      >
        {{ texts.turn }}
      </button>
    </div>
    <label v-else class="wl-freq">
      <span>{{ texts.frequency }}: {{ freq }} {{ texts.hertz }}</span>
      <input type="range" min="0" :max="FREQUENCIES.length - 1" step="1" :value="fIndex" @input="setFrequency" />
    </label>
    <div class="wl-bar">
      <button v-if="!still" type="button" :aria-pressed="!running" @click="toggle">
        {{ running ? texts.pause : texts.resume }}
      </button>
      <label v-else class="wl-freq">
        <span>{{ texts.time }}: {{ fmt(t, 2, sep) }} {{ texts.seconds }}</span>
        <input type="range" min="0" :max="SWEEP" step="0.05" :value="t" @input="scrub" />
      </label>
    </div>

    <svg viewBox="0 0 360 470" role="img" :aria-label="`${texts.board} ${status}`" focusable="false">
      <!-- the circuit: source, two LEDs side by side -->
      <path class="draht" d="M50 76V30H250V160H50V114M150 30V160" />
      <Leitung v-for="(w, i) in wires" :key="keyOf(i)" v-bind="w" />
      <Bauteil
        v-if="!mode.alternating"
        art="zelle"
        :x="50"
        :y="95"
        :senkrecht="true"
        :richtung="mode.sign === 1 ? -1 : 1"
        :hell="0"
      />
      <Bauteil v-else art="wechsel" :x="50" :y="95" :senkrecht="true" :richtung="1" :hell="0" />
      <text v-if="!mode.alternating" x="26" :y="mode.sign === 1 ? 93 : 113" text-anchor="end" class="plus">+</text>
      <text x="6" y="66" class="beschriftung">{{ sourceLabel }}</text>
      <Bauteil art="led" :x="A_X" :y="95" :senkrecht="true" :richtung="1" :hell="light.a" />
      <Bauteil art="led" :x="B_X" :y="95" :senkrecht="true" :richtung="-1" :hell="light.b" />
      <text :x="A_X + 12" y="62" class="beschriftung">{{ texts.ledA }}</text>
      <text :x="B_X + 12" y="62" class="beschriftung">{{ texts.ledB }}</text>

      <!-- the pointer instrument: the zero in the middle -->
      <Skalenzeiger :x="180" :y="250" :min="-6" :max="6" :step="3" :value="u" :unit="texts.volt" :weich="false" />

      <!-- the trace of the voltage over the time -->
      <path class="achse" :d="`M${GRAPH.x0} ${graphY(7)}V${graphY(-7)}M${GRAPH.x0} ${GRAPH.y0}H${graphX(SWEEP)}`" />
      <text x="2" :y="graphY(6) + 5" class="beschriftung">+6</text>
      <text x="2" :y="graphY(-6) + 5" class="beschriftung">−6</text>
      <text x="2" :y="GRAPH.y0 + 5" class="beschriftung">0</text>
      <text x="2" y="340" class="beschriftung">{{ texts.axisVolt }}</text>
      <g v-for="s in ticks" :key="s">
        <path class="achse" :d="`M${graphX(s)} ${GRAPH.y0 - 4}V${GRAPH.y0 + 4}`" />
        <text :x="graphX(s) + (s === 0 ? 6 : 0)" :y="GRAPH.y0 + 56" text-anchor="middle" class="beschriftung">
          {{ s }}
        </text>
      </g>
      <text :x="graphX(SWEEP) - 4" :y="GRAPH.y0 + 72" text-anchor="end" class="beschriftung">{{ texts.seconds }}</text>
      <path class="kurve" :d="path" />
      <circle :cx="graphX(t)" :cy="graphY(u)" r="5" class="punkt" />
    </svg>
    <p role="status">{{ status }}</p>
  </div>
</template>

<style scoped>
.plus {
  fill: var(--page-text);
  font-size: 18px;
  font-weight: bold;
}
.wl {
  max-width: 28rem;
}
.wl-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0.5rem 0;
}
.wl-bar button {
  min-height: 2.75rem;
  padding: 0.25rem 0.75rem;
}
.wl-bar button[aria-pressed="true"] {
  font-weight: bold;
  outline: 3px solid currentColor;
  outline-offset: 1px;
}
.wl-freq {
  display: grid;
  gap: 0.25rem;
  margin: 0.5rem 0;
  max-width: 20rem;
}
.wl-freq input {
  min-height: 2.75rem;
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
.kurve {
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
.punkt {
  fill: var(--page-text);
  stroke: var(--page-surface);
  stroke-width: 2;
}
text {
  fill: var(--page-text);
  font-size: 14px;
  font-family: inherit;
}
</style>
