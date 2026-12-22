<script setup lang="ts">
// A circuit with a battery and a resistor for the task of the number seed: build the ammeter in and choose the
// resistor. It is the input of the task: it emits the place and the resistor with answer (undefined until the learner
// changes either), and the explainer draws "Prüfen", checks it with StromMessen.ts and gives the feedback. Once the
// answer is checked (checked), the power is on and the ammeter shows what it measures.
import { computed, ref, watch } from "vue";
import Fluss from "./Fluss.vue";
import Skalenzeiger from "./Skalenzeiger.vue";
import { fill, fmt } from "./Fluss.ts";
import { dial } from "./Skalenzeiger.ts";
import { STOCK, generate, measure, type Answer, type Spot } from "./StromMessen.ts";

interface Texts {
  board: string;
  resistors: string;
  resistor: string;
  spot: string;
  spotA: string;
  spotB: string;
  spotPar: string;
  spotFree: string;
  spotTaken: string;
  hint: string;
  short: string;
  ammeter: string;
  /** For a screen reader: where the needle stands, with {v}. */
  needle: string;
  noAmmeter: string;
  taskLabel: string;
  task: string;
  /** The app's messages for the typical mistakes, which reason in StromMessen.ts gives. */
  whyAmmeter: string;
  whyShort: string;
  whyValue: string;
  reset: string;
  decimal: string;
  switchOn: string;
  switchOff: string;
  off: string;
}
const props = defineProps<{
  seed: number;
  texts: Texts;
  /** Whether the explainer checked the answer the circuit gives now. */
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

// The explainer gives the seed: the number of the task.
const task = computed(() => generate(props.seed, props));
const spot = ref<Spot>(null);
const powered = ref(false);
const ohm = ref(task.value.start);

const answer = computed(() => ({ spot: spot.value, ohm: ohm.value }));
const reading = computed(() => measure(task.value.volts, answer.value));
// Nothing flows and no meter shows anything until the power is on.
const current = computed(() => (powered.value ? reading.value.loop : 0));
const shown = computed(() => (powered.value ? reading.value.ammeter : null));
const scale = computed(() => task.value.volts / STOCK[0]!);
const range = computed(() => dial(scale.value));
// Across the source the ammeter is a short circuit: its needle hits the end of the scale.
const needleAt = computed(() =>
  !powered.value ? 0 : reading.value.short ? range.value.max * 1.2 : (shown.value ?? 0),
);
const sep = computed(() => props.texts.decimal);

const POS = { a: { x: 130, y: 40 }, b: { x: 200, y: 230 }, par: { x: 100, y: 135 } };
const NAMES = computed(() => ({ a: props.texts.spotA, b: props.texts.spotB, par: props.texts.spotPar }));
const spots = ["a", "b", "par"] as const;

const taskText = computed(() =>
  fill(props.texts.task, { U: fmt(task.value.volts, 0, sep.value), T: fmt(task.value.target, 3, sep.value) }),
);
const spotLabel = (id: (typeof spots)[number]) =>
  `${props.texts.spot} ${spots.indexOf(id) + 1}: ${NAMES.value[id]}, ${spot.value === id ? props.texts.spotTaken : props.texts.spotFree}`;
const press = (id: (typeof spots)[number]) => {
  spot.value = spot.value === id ? null : id;
  emit("answer", { ...answer.value });
};
const readingText = computed(() =>
  !powered.value
    ? props.texts.off
    : reading.value.short
      ? props.texts.short
      : reading.value.ammeter === null
        ? props.texts.noAmmeter
        : props.texts.ammeter,
);
const needleText = computed(() =>
  powered.value && reading.value.ammeter !== null
    ? fill(props.texts.needle, {
        v: `${fmt(reading.value.ammeter, 3, sep.value)} A`,
        max: `${fmt(range.value.max, 2, sep.value)} A`,
        step: `${fmt(range.value.step, 2, sep.value)} A`,
      })
    : "",
);
// The answer: the place and the resistor, given when the learner changes either; none again after "Zurücksetzen".
const choose = (value: number) => {
  ohm.value = value;
  emit("answer", { ...answer.value });
};
const reset = () => {
  powered.value = false;
  spot.value = null;
  ohm.value = task.value.start;
  emit("answer", undefined);
};
watch(() => props.seed, reset);
// "Prüfen" switches the power on, so that the ammeter shows what it measures.
watch(
  () => props.checked,
  (checked) => {
    if (checked) powered.value = true;
  },
);
</script>

<template>
  <div class="sm">
    <p>
      <strong>{{ texts.taskLabel }}</strong> {{ taskText }}
    </p>
    <p class="sm-hint">{{ texts.hint }}</p>

    <div class="sm-board" role="group" :aria-label="texts.board">
      <svg viewBox="0 0 400 430" aria-hidden="true" focusable="false">
        <rect width="400" height="430" class="sm-grund" />
        <Fluss d="M50 128V40H220" :current="current" :scale="scale" :pfeil="0.75" />
        <Fluss d="M280 40H350V230H50V146" :current="current" :scale="scale" :pfeil="0.25" />
        <Fluss v-if="powered && reading.short" d="M100 40V230" :current="scale * 4" :scale="scale" :pfeil="0.75" />
        <path d="M30 128H70" class="sm-linie" stroke-width="3" />
        <path d="M40 146H60" class="sm-linie" stroke-width="7" />
        <text x="24" y="122" text-anchor="end" class="sm-text">+</text>
        <text x="82" y="150" class="sm-text">{{ fmt(task.volts, 0, sep) }} V</text>
        <rect x="220" y="28" width="60" height="24" class="sm-bauteil" />
        <text x="250" y="20" text-anchor="middle" class="sm-text">{{ ohm }} Ω</text>
        <template v-for="(id, i) in spots" :key="id">
          <template v-if="spot !== id">
            <circle :cx="POS[id].x" :cy="POS[id].y" r="18" class="sm-platz" />
            <text :x="POS[id].x" :y="POS[id].y + 5" text-anchor="middle" class="sm-text sm-leise">{{ i + 1 }}</text>
          </template>
          <template v-else>
            <circle :cx="POS[id].x" :cy="POS[id].y" r="18" class="sm-bauteil" />
            <text :x="POS[id].x" :y="POS[id].y + 6" text-anchor="middle" class="sm-text sm-fett">A</text>
          </template>
        </template>
        <Skalenzeiger
          v-if="spot !== null"
          :x="200"
          :y="340"
          :min="0"
          :max="range.max"
          :step="range.step"
          :label="range.label"
          :separator="sep"
          :value="needleAt"
          unit="A"
          :weich="true"
          :size="1.4"
        />
      </svg>
      <button
        v-for="id in spots"
        :key="id"
        type="button"
        class="sm-spot"
        :style="{ left: `${(POS[id].x / 400) * 100}%`, top: `${(POS[id].y / 430) * 100}%` }"
        :aria-label="spotLabel(id)"
        @click="press(id)"
      ></button>
    </div>

    <div class="sm-bar" role="group" :aria-label="texts.resistors">
      <button v-for="value in STOCK" :key="value" type="button" :aria-pressed="ohm === value" @click="choose(value)">
        {{ fill(texts.resistor, { n: String(value) }) }}
      </button>
    </div>
    <p role="status" :class="{ 'sm-warn': powered && reading.short }">
      {{ readingText }} <span class="sm-sr">{{ needleText }}</span>
    </p>
    <div class="sm-bar">
      <button type="button" :aria-pressed="powered" @click="powered = !powered">
        {{ powered ? texts.switchOff : texts.switchOn }}
      </button>
      <button type="button" @click="reset()">{{ texts.reset }}</button>
    </div>
  </div>
</template>

<style scoped>
.sm-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0.5rem 0;
}
.sm-bar button {
  min-height: 2.75rem;
  padding: 0.25rem 0.75rem;
}
.sm-bar button[aria-pressed="true"] {
  font-weight: bold;
  outline: 3px solid currentColor;
  outline-offset: 1px;
}
.sm-board {
  position: relative;
  max-width: 28rem;
  border: 1px solid currentColor;
  border-radius: 0.4rem;
  overflow: hidden;
}
.sm-board svg {
  display: block;
  width: 100%;
  height: auto;
}
.sm-spot {
  position: absolute;
  width: 16%;
  min-width: 2.75rem;
  aspect-ratio: 1;
  transform: translate(-50%, -50%);
  background: transparent;
  border: 0;
  border-radius: 50%;
  cursor: pointer;
}
.sm-spot:hover {
  outline: 2px dashed var(--page-accent);
}
.sm-spot:focus-visible {
  outline: 3px solid var(--page-accent);
  outline-offset: 1px;
}
.sm-warn {
  font-weight: bold;
}
.sm-grund {
  fill: var(--page-surface);
}
.sm-linie {
  stroke: var(--page-text);
}
.sm-bauteil {
  fill: var(--page-surface);
  stroke: var(--page-text);
  stroke-width: 3;
}
.sm-platz {
  fill: var(--page-surface);
  stroke: var(--page-muted);
  stroke-width: 2;
  stroke-dasharray: 5 4;
}
.sm-text {
  fill: var(--page-text);
  font-size: 14px;
}
.sm-leise {
  fill: var(--page-muted);
}
.sm-fett {
  font-weight: bold;
  font-size: 16px;
}
.sm-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
</style>
