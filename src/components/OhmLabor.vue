<script setup lang="ts">
// The Ohm's law lab for the task of the number seed: set voltages, record measuring points and name the unknown
// resistor. It is the input of the task: it emits the points and the resistance typed with answer (undefined until the
// learner records a point or types), and the explainer draws "Prüfen", checks it with OhmLabor.ts and gives the
// feedback; Enter in the field checks too.
import { computed, ref, watch } from "vue";
import Fluss from "./Fluss.vue";
import Skalenzeiger from "./Skalenzeiger.vue";
import { fill, fmt, readNumber } from "./Fluss.ts";
import { dial, marks } from "./Skalenzeiger.ts";
import { MAX, STEPS, STOCK, generate, measure, type Answer, type Point } from "./OhmLabor.ts";

interface Texts {
  board: string;
  plot: string;
  voltage: string;
  record: string;
  points: string;
  resistance: string;
  hint: string;
  taskLabel: string;
  task: string;
  /** The app's messages for the typical mistakes, which reason in OhmLabor.ts gives. */
  whyPoints: string;
  whyAnswer: string;
  whyValue: string;
  reset: string;
  decimal: string;
  /** For a screen reader: where the two needles stand, with {u} and {i}. */
  needles: string;
}
const props = defineProps<{ seed: number; texts: Texts }>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

// The explainer gives the seed: the number of the task.
const task = computed(() => generate(props.seed, props));
const step = ref(0);
const points = ref<Point[]>([]);
const typed = ref("");

const sep = computed(() => props.texts.decimal);
const volts = computed(() => STEPS[step.value]!);
const now = computed(() => measure(task.value, volts.value));
const top = computed(() => MAX / STOCK[0]!);
const voltRange = dial(MAX);
const ampRange = computed(() => dial(top.value));
const needleText = computed(() =>
  fill(props.texts.needles, {
    u: `${fmt(now.value.volts, 1, sep.value)} V`,
    i: `${fmt(now.value.amps, 3, sep.value)} A`,
    imax: `${fmt(ampRange.value.max, 2, sep.value)} A`,
    istep: `${fmt(ampRange.value.step, 2, sep.value)} A`,
  }),
);
const named = computed(() => readNumber(typed.value) ?? null);

// The plot: 25 units per volt to the right, up to the largest current of the exercise, 190 units high.
const X0 = 60;
const Y0 = 225;
const px = (v: number) => X0 + 25 * v;
// The scale of the current grows with the points; it must not depend on the resistor, which would give it away.
// The axis ends at a round value above the largest point, with a light grid line at every mark, so that a point can be
// read off exactly.
const yAxis = computed(() => dial(Math.max(0.1, ...points.value.map((p) => p.amps)) * 1.1));
const yMax = computed(() => yAxis.value.max);
const py = (a: number) => Y0 - (190 * a) / yMax.value;
const xTicks = [0, 3, 6, 9, 12];
const xGrid = STEPS;
const yGrid = computed(() => marks(0, yAxis.value.max, yAxis.value.step).map((m) => m.value));
const yTicks = computed(() => marks(0, yAxis.value.max, yAxis.value.label).map((m) => m.value));

const taskText = computed(() => props.texts.task);
const recordedText = computed(() => fill(props.texts.points, { n: String(points.value.length) }));
const record = () => {
  if (volts.value > 0 && !points.value.some((p) => p.volts === volts.value)) points.value.push(now.value);
};
const reset = () => {
  step.value = 0;
  points.value = [];
  typed.value = "";
};
watch(() => props.seed, reset);
// The answer: the points recorded and the resistance typed; none while the learner has done neither.
watch(
  [points, named],
  () => {
    const started = points.value.length > 0 || typed.value.trim() !== "";
    emit("answer", started ? { points: points.value.map((p) => ({ ...p })), ohm: named.value } : undefined);
  },
  { deep: true },
);
</script>

<template>
  <div class="ol">
    <p>
      <strong>{{ texts.taskLabel }}</strong> {{ taskText }}
    </p>
    <p>{{ texts.hint }}</p>

    <div class="ol-board" role="group" :aria-label="texts.board">
      <svg viewBox="0 0 400 350" aria-hidden="true" focusable="false">
        <rect width="400" height="350" class="ol-grund" />
        <Fluss d="M50 108V30H170" :current="now.amps" :scale="top" />
        <Fluss d="M230 30H350V200H50V126" :current="now.amps" :scale="top" :pfeil="0.25" />
        <path d="M30 108H70" class="ol-linie" stroke-width="3" />
        <path d="M40 126H60" class="ol-linie" stroke-width="7" />
        <text x="24" y="102" text-anchor="end" class="ol-text">+</text>
        <rect x="170" y="18" width="60" height="24" class="ol-bauteil" />
        <text x="200" y="35" text-anchor="middle" class="ol-text ol-fett">?</text>
        <path d="M170 30V70H200M200 70H230V30" class="ol-kabel" />
        <circle cx="200" cy="88" r="18" class="ol-bauteil" />
        <text x="200" y="94" text-anchor="middle" class="ol-text ol-fett">V</text>
        <circle cx="350" cy="115" r="18" class="ol-bauteil" />
        <text x="350" y="121" text-anchor="middle" class="ol-text ol-fett">A</text>
        <Skalenzeiger
          :x="100"
          :y="270"
          :min="0"
          :max="voltRange.max"
          :step="voltRange.step"
          :label="voltRange.label"
          :separator="sep"
          :value="now.volts"
          unit="V"
          :weich="true"
          :size="1.15"
        />
        <Skalenzeiger
          :x="300"
          :y="270"
          :min="0"
          :max="ampRange.max"
          :step="ampRange.step"
          :label="ampRange.label"
          :separator="sep"
          :value="now.amps"
          unit="A"
          :weich="true"
          :size="1.15"
        />
      </svg>
    </div>

    <label class="ol-row">
      {{ texts.voltage }} {{ fmt(volts, 1, sep) }} V
      <input v-model.number="step" type="range" min="0" :max="STEPS.length - 1" step="1" />
    </label>
    <div class="ol-bar">
      <button type="button" @click="record()">{{ texts.record }}</button>
    </div>

    <div class="ol-board" role="img" :aria-label="`${texts.plot} ${recordedText}`">
      <svg viewBox="0 0 400 270" aria-hidden="true" focusable="false">
        <rect width="400" height="270" class="ol-grund" />
        <g class="ol-gitter">
          <path v-for="v in xGrid" :key="`gx${v}`" :d="`M${px(v)} ${Y0}V${py(yMax)}`" />
          <path v-for="(a, i) in yGrid" :key="`gy${i}`" :d="`M${X0} ${py(a)}H${px(12)}`" />
        </g>
        <g class="ol-achse">
          <path :d="`M${X0} ${Y0}V20M${X0} ${Y0}H380`" />
          <path v-for="t in xTicks" :key="`x${t}`" :d="`M${px(t)} ${Y0}v6`" />
          <path v-for="(t, i) in yTicks" :key="`y${i}`" :d="`M${X0 - 6} ${py(t)}h6`" />
        </g>
        <g class="ol-text ol-klein" text-anchor="middle">
          <text v-for="t in xTicks" :key="`xt${t}`" :x="px(t)" :y="Y0 + 20">{{ t }}</text>
          <text v-for="(t, i) in yTicks" :key="`yt${i}`" :x="X0 - 10" :y="py(t) + 4" text-anchor="end">
            {{ fmt(t, 3, sep) }}
          </text>
          <text :x="380" :y="Y0 + 40" class="ol-fett" text-anchor="end">U in V</text>
          <text :x="X0 + 8" y="14" class="ol-fett" text-anchor="start">I in A</text>
        </g>
        <circle v-for="p in points" :key="p.volts" :cx="px(p.volts)" :cy="py(p.amps)" r="6" class="ol-punkt" />
      </svg>
    </div>

    <p role="status">
      {{ recordedText }} <span class="ol-sr">{{ needleText }}</span>
    </p>
    <label class="ol-row">
      {{ texts.resistance }}
      <input v-model="typed" type="text" inputmode="decimal" size="6" />
    </label>
    <div class="ol-bar">
      <button type="button" @click="reset()">{{ texts.reset }}</button>
    </div>
  </div>
</template>

<style scoped>
.ol-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0.5rem 0;
}
.ol-bar button {
  min-height: 2.75rem;
  padding: 0.25rem 0.75rem;
}
.ol-board {
  max-width: 28rem;
  border: 1px solid currentColor;
  border-radius: 0.4rem;
  overflow: hidden;
  margin: 0.5rem 0;
}
.ol-board svg {
  display: block;
  width: 100%;
  height: auto;
}
.ol-row {
  display: grid;
  gap: 0.25rem;
  max-width: 28rem;
  margin: 0.5rem 0;
}
.ol-row input[type="range"] {
  width: 100%;
  min-height: 2.75rem;
}
.ol-grund {
  fill: var(--page-surface);
}
.ol-linie {
  stroke: var(--page-text);
}
.ol-bauteil {
  fill: var(--page-surface);
  stroke: var(--page-text);
  stroke-width: 3;
}
.ol-kabel,
.ol-achse {
  fill: none;
  stroke: var(--page-text);
  stroke-width: 2;
}
.ol-gitter {
  fill: none;
  stroke: var(--page-border);
  stroke-width: 1;
}
.ol-kabel {
  stroke-dasharray: 5 4;
}
.ol-text {
  fill: var(--page-text);
  font-size: 14px;
}
.ol-klein {
  font-size: 12px;
}
.ol-fett {
  font-weight: bold;
  font-size: 14px;
}
.ol-punkt {
  fill: var(--page-accent);
}
.ol-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.ol-row input[type="text"] {
  min-height: 2.75rem;
  max-width: 10rem;
}
</style>
