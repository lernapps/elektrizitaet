<script setup lang="ts">
// A wire with the current in it, drawn as in every exercise of the app: beads run along the wire in the direction of the
// path (the technical current direction, from the plus pole through the parts to the minus pole), and an arrowhead marks
// that direction, so it is also clear when the beads stand still (reduced motion). Colours come from the page.
import { computed } from "vue";
import { arrowOn, flow } from "./Fluss.ts";

const props = defineProps<{
  /** The path of the wire, drawn in the direction the current flows. */
  d: string;
  /** The current in amperes; no beads and no arrowhead when it is zero. */
  current: number;
  /** The largest current of the exercise, for the look of the beads. */
  scale: number;
  /** The colour of the wire, for the height of the voltage. */
  colour?: string;
  /** Where on the longest piece of the wire the arrowhead sits, 0 to 1 (0.5 by default); 0 draws none. */
  pfeil?: number;
}>();

const look = computed(() => flow(props.current, props.scale));
const arrow = computed(() => arrowOn(props.d, props.pfeil ?? 0.5));
</script>

<template>
  <g>
    <path :d="d" class="draht" :style="colour ? { stroke: colour, strokeWidth: 4 } : undefined" />
    <template v-if="current > 0.0001">
      <path
        class="perlen"
        :d="d"
        :stroke-dasharray="`0.1 ${look.gap}`"
        :style="{ '--period': look.period, '--seconds': `${look.seconds}s` }"
      />
      <polygon
        v-if="pfeil !== 0"
        points="-5,-7 9,0 -5,7"
        class="pfeil"
        :transform="`translate(${arrow.x} ${arrow.y}) rotate(${arrow.deg})`"
      />
    </template>
  </g>
</template>

<style scoped>
.draht,
.perlen {
  fill: none;
  stroke: var(--page-text);
  stroke-linecap: round;
  stroke-linejoin: round;
}
.draht {
  stroke-width: 3;
}
.perlen {
  stroke-width: 7;
  animation: perlen var(--seconds) linear infinite;
}
.pfeil {
  fill: var(--page-text);
  stroke: var(--page-surface);
  stroke-width: 1.5;
}
@keyframes perlen {
  to {
    stroke-dashoffset: calc(var(--period) * -1);
  }
}
@media (prefers-reduced-motion: reduce) {
  .perlen {
    animation: none;
  }
}
</style>
