<script setup lang="ts">
// A pointer instrument with a scale and numbers on it, and no digital readout: the learner reads the value off the needle.
// For alternating voltage the minimum is negative and the zero is in the middle.
import { computed } from "vue";
import { angle, marks, onDial } from "./Skalenzeiger.ts";

const props = defineProps<{
  /** The centre of the instrument. */
  x: number;
  y: number;
  min: number;
  max: number;
  /** The distance of two marks of the scale. */
  step: number;
  /** The value the needle shows. */
  value: number;
  /** The unit written on the dial. */
  unit: string;
  /** Whether the needle moves smoothly to a new value; an alternating voltage must not be smoothed. */
  weich: boolean;
}>();

const PIVOT = 34;
const px = computed(() => props.x);
const py = computed(() => props.y + PIVOT);
const scale = computed(() =>
  marks(props.min, props.max, props.step).map((m, i, all) => ({
    ...m,
    // every second mark carries its number when there are many: the numbers must not touch
    labelled: all.length <= 3 || i % 2 === 0,
    from: onDial(px.value, py.value, 56, m.angle),
    to: onDial(px.value, py.value, 49, m.angle),
    at: onDial(px.value, py.value, 38, m.angle),
  })),
);
const arc = computed(() => {
  const a = onDial(px.value, py.value, 56, -60);
  const b = onDial(px.value, py.value, 56, 60);
  return `M${a.x} ${a.y}A56 56 0 0 1 ${b.x} ${b.y}`;
});
const turn = computed(() => angle(props.value, props.min, props.max));
</script>

<template>
  <g class="zeiger">
    <rect :x="x - 72" :y="y - 46" width="144" height="100" rx="10" class="rahmen" />
    <path :d="arc" class="bogen" />
    <g v-for="m in scale" :key="m.value">
      <line :x1="m.from.x" :y1="m.from.y" :x2="m.to.x" :y2="m.to.y" class="strich" />
      <text v-if="m.labelled" :x="m.at.x" :y="m.at.y + 5" text-anchor="middle">{{
        String(m.value).replace("-", "−")
      }}</text>
    </g>
    <text :x="x" :y="y + 52" text-anchor="middle" class="einheit">{{ unit }}</text>
    <line
      :x1="px"
      :y1="py"
      :x2="px"
      :y2="py - 54"
      class="nadel"
      :class="{ weich }"
      :style="{ transform: `rotate(${turn}deg)`, transformOrigin: `${px}px ${py}px` }"
    />
    <circle :cx="px" :cy="py" r="4" class="achse" />
  </g>
</template>

<style scoped>
.rahmen {
  fill: var(--page-surface);
  stroke: var(--page-text);
  stroke-width: 3;
}
.bogen,
.strich,
.nadel {
  fill: none;
  stroke: var(--page-text);
  stroke-linecap: round;
}
.bogen {
  stroke-width: 1.5;
}
.strich {
  stroke-width: 2;
}
.nadel {
  stroke-width: 3;
}
.nadel.weich {
  transition: transform 0.6s ease-out;
}
.achse {
  fill: var(--page-text);
}
text {
  fill: var(--page-text);
  font-size: 14px;
  font-family: inherit;
}
.einheit {
  font-weight: bold;
}
@media (prefers-reduced-motion: reduce) {
  .nadel.weich {
    transition: none;
  }
}
</style>
