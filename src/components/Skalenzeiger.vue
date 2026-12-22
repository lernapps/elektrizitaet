<script setup lang="ts">
// A pointer instrument with a scale and numbers on it, and no digital readout: the learner reads the value off the needle.
// For alternating voltage the minimum is negative and the zero is in the middle.
import { computed } from "vue";
import { fmt } from "./Fluss.ts";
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
  /** The distance of two numbers on the scale; without it every second mark carries its number when there are many. */
  label?: number;
  /** The decimal separator of the language. */
  separator?: string;
  /** How large the instrument is drawn, 1 by default; the writing keeps its size. */
  size?: number;
  /** A value marked by a thin dashed line on the scale, for example where the needle stood at the start. */
  marke?: number;
}>();

// The geometry grows with `size`; the writing keeps its size. The numbers stand outside the arc, where the needle
// never covers them.
const k = computed(() => props.size ?? 1);
const R = computed(() => 56 * k.value);
const px = computed(() => props.x);
const py = computed(() => props.y + 34 * k.value);
const frame = computed(() => {
  const reach = R.value + 14;
  const half = reach * Math.sin(Math.PI / 3) + 22;
  return { x: px.value - half, y: py.value - reach - 16, width: 2 * half, height: reach + 16 + 30 };
});
const scale = computed(() =>
  marks(props.min, props.max, props.step).map((m, i, all) => {
    // the numbers must not touch: every `label`, or every second mark when there are many
    const labelled = props.label
      ? Math.abs(m.value / props.label - Math.round(m.value / props.label)) < 1e-6
      : all.length <= 3 || i % 2 === 0;
    return {
      ...m,
      labelled,
      from: onDial(px.value, py.value, R.value, m.angle),
      to: onDial(px.value, py.value, R.value - (labelled ? 10 : 6), m.angle),
      at: onDial(px.value, py.value, R.value + 14, m.angle),
    };
  }),
);
const arc = computed(() => {
  const a = onDial(px.value, py.value, R.value, -60);
  const b = onDial(px.value, py.value, R.value, 60);
  return `M${a.x} ${a.y}A${R.value} ${R.value} 0 0 1 ${b.x} ${b.y}`;
});
const turn = computed(() => angle(props.value, props.min, props.max));
const mark = computed(() =>
  props.marke === undefined
    ? null
    : {
        from: onDial(px.value, py.value, R.value * 0.35, angle(props.marke, props.min, props.max)),
        to: onDial(px.value, py.value, R.value + 2, angle(props.marke, props.min, props.max)),
      },
);
</script>

<template>
  <g class="zeiger">
    <rect :x="frame.x" :y="frame.y" :width="frame.width" :height="frame.height" rx="10" class="rahmen" />
    <path :d="arc" class="bogen" />
    <g v-for="m in scale" :key="m.value">
      <line :x1="m.from.x" :y1="m.from.y" :x2="m.to.x" :y2="m.to.y" class="strich" />
      <text v-if="m.labelled" :x="m.at.x" :y="m.at.y + 5" text-anchor="middle">{{
        fmt(m.value, 2, separator ?? ".").replace("-", "−")
      }}</text>
    </g>
    <text :x="px" :y="py + 22" text-anchor="middle" class="einheit">{{ unit }}</text>
    <line v-if="mark" :x1="mark.from.x" :y1="mark.from.y" :x2="mark.to.x" :y2="mark.to.y" class="marke" />
    <line
      :x1="px"
      :y1="py"
      :x2="px"
      :y2="py - R + 4"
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
.marke {
  stroke: var(--page-text);
  stroke-width: 2;
  stroke-dasharray: 4 3;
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
  .marke {
    stroke: var(--page-text);
    stroke-width: 2;
    stroke-dasharray: 4 3;
  }
  .nadel.weich {
    transition: none;
  }
}
</style>
