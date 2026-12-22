<script setup lang="ts">
// A circuit with a wire whose length and thickness the learner sets, for the task of the number seed. It is the input
// of the task: it emits the wire set with answer (undefined until the learner moves a slider), and the explainer draws
// "Prüfen", checks it with DrahtLabor.ts and gives the feedback.
import { computed, ref, watch } from "vue";
import Fluss from "./Fluss.vue";
import Skalenzeiger from "./Skalenzeiger.vue";
import { fill, fmt } from "./Fluss.ts";
import { dial } from "./Skalenzeiger.ts";
import { LENGTHS, TENTHS, VOLTS, current, generate, type Answer } from "./DrahtLabor.ts";

interface Texts {
  board: string;
  length: string;
  thickness: string;
  summary: string;
  hint: string;
  taskLabel: string;
  task: string;
  /** The app's messages for the typical mistakes, which reason in DrahtLabor.ts gives. */
  whySame: string;
  whyLess: string;
  reset: string;
  decimal: string;
  /** For a screen reader: where the needle stands, with {v}. */
  needle: string;
}
const props = defineProps<{ seed: number; texts: Texts }>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

// The explainer gives the seed: the number of the task.
const task = computed(() => generate(props.seed, props));
const length = ref(task.value.length);
const tenths = ref(task.value.tenths);

const sep = computed(() => props.texts.decimal);
const start = computed(() => current(task.value.length, task.value.tenths));
const now = computed(() => current(length.value, tenths.value));
const scale = current(LENGTHS[0]!, TENTHS[TENTHS.length - 1]!);
const range = dial(scale);
const needleText = computed(() =>
  fill(props.texts.needle, {
    v: `${fmt(now.value, 2, sep.value)} A`,
    max: `${fmt(range.max, 2, sep.value)} A`,
    step: `${fmt(range.step, 2, sep.value)} A`,
  }),
);

// The wire is as long and as thick as the learner sets it: 30 units per metre, 6 units per tenth of a square millimetre.
const wire = computed(() => ({ width: 30 * length.value, height: 6 * tenths.value + 6 }));
const left = 110;

const taskText = computed(() =>
  fill(props.texts.task, { K: String(task.value.factor), I: fmt(start.value, 2, sep.value) }),
);
const summary = computed(() =>
  fill(props.texts.summary, {
    L: String(length.value),
    A: fmt(tenths.value / 10, 1, sep.value),
    I: fmt(now.value, 2, sep.value),
    V: fmt(VOLTS, 0, sep.value),
  }),
);
// The answer: the wire, given each time the learner moves a slider; none again after "Zurücksetzen".
let resetting = false;
watch(
  [length, tenths],
  () => {
    if (!resetting) emit("answer", { length: length.value, tenths: tenths.value });
  },
  { flush: "sync" },
);
const reset = () => {
  resetting = true;
  length.value = task.value.length;
  tenths.value = task.value.tenths;
  resetting = false;
  emit("answer", undefined);
};
watch(() => props.seed, reset);
</script>

<template>
  <div class="dl">
    <p>
      <strong>{{ texts.taskLabel }}</strong> {{ taskText }}
    </p>
    <p>{{ texts.hint }}</p>

    <div class="dl-board" role="group" :aria-label="texts.board">
      <svg viewBox="0 0 400 400" aria-hidden="true" focusable="false">
        <rect width="400" height="400" class="dl-grund" />
        <Fluss :d="`M50 128V40H${left}`" :current="now" :scale="scale" />
        <Fluss :d="`M${left + wire.width} 40H350V230H50V146`" :current="now" :scale="scale" :pfeil="0.25" />
        <path d="M30 128H70" class="dl-linie" stroke-width="3" />
        <path d="M40 146H60" class="dl-linie" stroke-width="7" />
        <text x="24" y="122" text-anchor="end" class="dl-text">+</text>
        <text x="82" y="150" class="dl-text">{{ fmt(VOLTS, 0, sep) }} V</text>
        <rect :x="left" :y="40 - wire.height / 2" :width="wire.width" :height="wire.height" rx="4" class="dl-draht" />
        <Fluss :d="`M${left} 40H${left + wire.width}`" :current="now" :scale="scale" colour="transparent" :pfeil="0" />
        <circle cx="200" cy="230" r="18" class="dl-bauteil" />
        <text x="200" y="236" text-anchor="middle" class="dl-text dl-fett">A</text>
        <Skalenzeiger
          :x="200"
          :y="315"
          :min="0"
          :max="range.max"
          :step="range.step"
          :label="range.label"
          :separator="sep"
          :value="now"
          :marke="start"
          unit="A"
          :weich="true"
          :size="1.4"
        />
      </svg>
    </div>

    <div class="dl-controls">
      <label>
        {{ texts.length }}: {{ length }} m
        <input v-model.number="length" type="range" :min="LENGTHS[0]" :max="LENGTHS[LENGTHS.length - 1]" step="1" />
      </label>
      <label>
        {{ texts.thickness }}: {{ fmt(tenths / 10, 1, sep) }} mm²
        <input v-model.number="tenths" type="range" :min="TENTHS[0]" :max="TENTHS[TENTHS.length - 1]" step="1" />
      </label>
    </div>
    <p role="status">
      {{ summary }} <span class="dl-sr">{{ needleText }}</span>
    </p>
    <div class="dl-bar">
      <button type="button" @click="reset()">{{ texts.reset }}</button>
    </div>
  </div>
</template>

<style scoped>
.dl-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0.5rem 0;
}
.dl-bar button {
  min-height: 2.75rem;
  padding: 0.25rem 0.75rem;
}
.dl-board {
  max-width: 28rem;
  border: 1px solid currentColor;
  border-radius: 0.4rem;
  overflow: hidden;
}
.dl-board svg {
  display: block;
  width: 100%;
  height: auto;
}
.dl-controls {
  display: grid;
  gap: 0.5rem;
  max-width: 28rem;
  margin: 0.75rem 0;
}
.dl-controls label {
  display: grid;
  gap: 0.25rem;
}
.dl-grund {
  fill: var(--page-surface);
}
.dl-linie {
  stroke: var(--page-text);
}
.dl-bauteil {
  fill: var(--page-surface);
  stroke: var(--page-text);
  stroke-width: 3;
}
.dl-draht {
  fill: var(--page-border);
  stroke: var(--page-text);
  stroke-width: 3;
}
.dl-text {
  fill: var(--page-text);
  font-size: 14px;
}
.dl-fett {
  font-weight: bold;
}
.dl-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.dl-controls input {
  width: 100%;
  min-height: 2.75rem;
}
</style>
