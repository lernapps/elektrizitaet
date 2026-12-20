<script setup lang="ts">
// A wire with the current in it: beads run along it in the direction of the path, and an arrowhead marks the direction,
// so the direction is also clear when the beads stand still (reduced motion). Colours come from the page.
import { computed } from "vue";
import { flow } from "./Fluss.ts";

const props = defineProps<{
  /** The path of the wire, drawn in the direction the current flows. */
  d: string;
  /** How strong the current is, 0 to 1; no beads and no arrowhead at 0. */
  stufe: number;
  /** Where the arrowhead sits and which way it points, in degrees (0 = to the right, 90 = down). */
  pfeilX: number;
  pfeilY: number;
  pfeilGrad: number;
}>();

const look = computed(() => flow(props.stufe, 1));
</script>

<template>
  <g>
    <path :d="d" class="draht" />
    <path
      v-if="stufe > 0.001"
      :d="d"
      class="perlen"
      :stroke-dasharray="`0.1 ${look.gap}`"
      :style="{ '--period': look.period, '--seconds': `${look.seconds}s` }"
    />
    <polygon
      v-if="stufe > 0.001"
      points="-5,-7 9,0 -5,7"
      class="pfeil"
      :transform="`translate(${pfeilX} ${pfeilY}) rotate(${pfeilGrad})`"
    />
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
  stroke-width: 2.5;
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
