<script setup lang="ts">
// A switched-off circuit with two resistors and a meter for the task of the number seed: the learner predicts what the
// meter shows. It is the input of the task: it emits the number typed with answer (undefined while there is none), and
// the explainer draws "Prüfen", checks it with SchaltungVorhersage.ts and gives the feedback. Once a right prediction
// is checked (checked), the circuit is switched on, the meter confirms it and the field is locked until "Neu
// anfangen"; a wrong one leaves the circuit off, so that the meter does not give the solution away. Enter in the
// field checks too.
import { computed, ref, watch } from "vue";
import Fluss from "./Fluss.vue";
import Skalenzeiger from "./Skalenzeiger.vue";
import { fill, fmt } from "./Fluss.ts";
import { dial } from "./Skalenzeiger.ts";
import { branches, check, generate, parse, unit, type Answer } from "./SchaltungVorhersage.ts";

interface Texts {
  board: string;
  prediction: string;
  /** For a screen reader, once the circuit is on: where the needle stands and the scale, with {v}, {max}, {step}. */
  needle: string;
  on: string;
  off: string;
  taskReiheStrom: string;
  taskReiheSpannung: string;
  taskParallelGesamt: string;
  taskParallelZweig: string;
  taskLabel: string;
  /** The app's messages for the typical mistakes, which reason in SchaltungVorhersage.ts gives. */
  whySeries: string;
  whyParallel: string;
  whyOne: string;
  whyWhole: string;
  whyHalf: string;
  whyOtherPart: string;
  whyOtherBranch: string;
  whyOther: string;
  reset: string;
  decimal: string;
}
const props = defineProps<{
  seed: number;
  kinds: ("reihe-strom" | "reihe-spannung" | "parallel-gesamt" | "parallel-zweig")[];
  texts: Texts;
  /** Whether the explainer checked the prediction the field gives now. */
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

// The explainer gives the seed: the number of the task.
const task = computed(() => generate(props.seed, props));
const typed = ref("");
const on = ref(false);

const sep = computed(() => props.texts.decimal);
const series = computed(() => task.value.kind.startsWith("reihe"));
const volts = computed(() => task.value.volts);
const loop = computed(() => (series.value ? volts.value / (task.value.r1 + task.value.r2) : 0));
const split = computed(() => branches(task.value));
const total = computed(() => split.value.first + split.value.second);
const scale = computed(() => (series.value ? volts.value / 20 : (2 * volts.value) / 10));
// Without current the circuit is switched off: no dots, the needle at zero.
const flowOf = (x: number) => (on.value ? x : 0);
const shown = computed(() => (on.value ? task.value.value : 0));
const needleText = computed(() =>
  on.value
    ? fill(props.texts.needle, {
        v: `${fmt(shown.value, 3, sep.value)} ${meterUnit.value}`,
        max: `${fmt(range.value.max, 2, sep.value)} ${meterUnit.value}`,
        step: `${fmt(range.value.step, 2, sep.value)} ${meterUnit.value}`,
      })
    : "",
);
const meterUnit = computed(() => (task.value.kind === "reihe-spannung" ? "V" : "A"));
const range = computed(() => dial(task.value.kind === "reihe-spannung" ? volts.value : scale.value));
const named = computed(() => parse(typed.value));

const taskText = computed(() => {
  const t = props.texts;
  const text = {
    "reihe-strom": t.taskReiheStrom,
    "reihe-spannung": t.taskReiheSpannung,
    "parallel-gesamt": t.taskParallelGesamt,
    "parallel-zweig": t.taskParallelZweig,
  }[task.value.kind];
  return fill(text, { U: fmt(volts.value, 0, sep.value), R1: String(task.value.r1), R2: String(task.value.r2) });
});
const label = computed(() => `${props.texts.prediction} (${unit(task.value.kind)})`);
const reset = () => {
  typed.value = "";
  on.value = false;
};
watch(() => props.seed, reset);
// The answer: the number typed; none while the field is empty or holds no number, and none again after a reset.
watch(named, (value) => emit("answer", value === undefined ? undefined : { value }));
// Once the explainer checked a right prediction, the circuit is switched on and the meter confirms it.
watch(
  () => props.checked,
  (checked) => {
    if (checked && named.value !== undefined && check(task.value, { value: named.value })) on.value = true;
  },
);
</script>

<template>
  <div class="sv">
    <p>
      <strong>{{ texts.taskLabel }}</strong> {{ taskText }}
    </p>

    <div class="sv-board" role="group" :aria-label="texts.board">
      <svg v-if="series" viewBox="0 0 400 430" aria-hidden="true" focusable="false">
        <rect width="400" height="430" class="sv-grund" />
        <Fluss d="M50 128V40H120" :current="flowOf(loop)" :scale="scale" />
        <Fluss d="M180 40H240" :current="flowOf(loop)" :scale="scale" :pfeil="0" />
        <Fluss d="M300 40H350V230H50V146" :current="flowOf(loop)" :scale="scale" :pfeil="0.25" />
        <path d="M30 128H70" class="sv-linie" stroke-width="3" />
        <path d="M40 146H60" class="sv-linie" stroke-width="7" />
        <text x="24" y="122" text-anchor="end" class="sv-text">+</text>
        <text x="82" y="150" class="sv-text">{{ fmt(volts, 0, sep) }} V</text>
        <rect x="120" y="28" width="60" height="24" class="sv-bauteil" />
        <rect x="240" y="28" width="60" height="24" class="sv-bauteil" />
        <text x="150" y="20" text-anchor="middle" class="sv-text">{{ task.r1 }} Ω</text>
        <text x="270" y="20" text-anchor="middle" class="sv-text">{{ task.r2 }} Ω</text>
        <template v-if="task.kind === 'reihe-strom'">
          <circle cx="200" cy="230" r="18" class="sv-bauteil" />
          <text x="200" y="236" text-anchor="middle" class="sv-text sv-fett">A</text>
        </template>
        <template v-else>
          <path d="M240 40L270 112M300 40L270 112" class="sv-kabel" />
          <circle cx="270" cy="130" r="18" class="sv-bauteil" />
          <text x="270" y="136" text-anchor="middle" class="sv-text sv-fett">V</text>
        </template>
        <Skalenzeiger
          :x="200"
          :y="340"
          :min="0"
          :max="range.max"
          :step="range.step"
          :label="range.label"
          :separator="sep"
          :value="shown"
          :unit="meterUnit"
          :weich="true"
          :size="1.4"
        />
      </svg>
      <svg v-else viewBox="0 0 400 440" aria-hidden="true" focusable="false">
        <rect width="400" height="440" class="sv-grund" />
        <Fluss d="M50 128V40H200" :current="flowOf(total)" :scale="scale" :pfeil="0.3" />
        <Fluss d="M200 40H320" :current="flowOf(split.second)" :scale="scale" />
        <Fluss d="M200 40V270" :current="flowOf(split.first)" :scale="scale" />
        <Fluss d="M320 40V270" :current="flowOf(split.second)" :scale="scale" :pfeil="0.3" />
        <Fluss d="M320 270H200" :current="flowOf(split.second)" :scale="scale" />
        <Fluss d="M200 270H50V146" :current="flowOf(total)" :scale="scale" />
        <path d="M30 128H70" class="sv-linie" stroke-width="3" />
        <path d="M40 146H60" class="sv-linie" stroke-width="7" />
        <text x="24" y="122" text-anchor="end" class="sv-text">+</text>
        <text x="82" y="150" class="sv-text">{{ fmt(volts, 0, sep) }} V</text>
        <rect x="188" y="100" width="24" height="56" class="sv-bauteil" />
        <rect x="308" y="100" width="24" height="56" class="sv-bauteil" />
        <text x="176" y="132" text-anchor="end" class="sv-text">{{ task.r1 }} Ω</text>
        <text x="296" y="132" text-anchor="end" class="sv-text">{{ task.r2 }} Ω</text>
        <circle cx="200" cy="40" r="4" class="sv-knoten" />
        <circle cx="200" cy="270" r="4" class="sv-knoten" />
        <template v-if="task.kind === 'parallel-gesamt'">
          <circle cx="150" cy="40" r="18" class="sv-bauteil" />
          <text x="150" y="46" text-anchor="middle" class="sv-text sv-fett">A</text>
        </template>
        <template v-else>
          <circle cx="320" cy="205" r="18" class="sv-bauteil" />
          <text x="320" y="211" text-anchor="middle" class="sv-text sv-fett">A</text>
        </template>
        <Skalenzeiger
          :x="200"
          :y="355"
          :min="0"
          :max="range.max"
          :step="range.step"
          :label="range.label"
          :separator="sep"
          :value="shown"
          unit="A"
          :weich="true"
          :size="1.4"
        />
      </svg>
    </div>

    <label class="sv-row">
      {{ label }}
      <input v-model="typed" type="text" inputmode="decimal" size="8" :disabled="on" />
    </label>
    <p role="status">
      {{ on ? texts.on : texts.off }} <span class="sv-sr">{{ needleText }}</span>
    </p>
    <div class="sv-bar">
      <button type="button" @click="reset()">{{ texts.reset }}</button>
    </div>
  </div>
</template>

<style scoped>
.sv-grund {
  fill: var(--page-surface);
}
.sv-linie {
  stroke: var(--page-text);
}
.sv-bauteil {
  fill: var(--page-surface);
  stroke: var(--page-text);
  stroke-width: 3;
}
.sv-kabel {
  fill: none;
  stroke: var(--page-text);
  stroke-width: 2;
  stroke-dasharray: 5 4;
}
.sv-knoten {
  fill: var(--page-text);
}
.sv-text {
  fill: var(--page-text);
  font-size: 14px;
}
.sv-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.sv-fett {
  font-weight: bold;
}
.sv-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0.5rem 0;
}
.sv-bar button {
  min-height: 2.75rem;
  padding: 0.25rem 0.75rem;
}
.sv-board {
  max-width: 28rem;
  border: 1px solid currentColor;
  border-radius: 0.4rem;
  overflow: hidden;
}
.sv-board svg {
  display: block;
  width: 100%;
  height: auto;
}
.sv-row {
  display: grid;
  gap: 0.25rem;
  max-width: 28rem;
  margin: 0.75rem 0;
}
.sv-row input {
  min-height: 2.75rem;
  max-width: 10rem;
}
</style>
