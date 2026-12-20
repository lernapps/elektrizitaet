<script setup lang="ts">
// One circuit symbol of the source pages: cell, LED, lamp or alternating source. Black strokes in the colour of the
// page's text; what a lit part looks like is told by rays and by a text beside it, not by a colour.
import { computed } from "vue";
import { SPAN, at, cell, led, rays, tilde } from "./Bauteil.ts";
import type { Dir } from "./Strom.ts";

const props = defineProps<{
  art: "zelle" | "led" | "lampe" | "wechsel";
  x: number;
  y: number;
  /** The wire runs up and down (true) or from left to right (false). */
  senkrecht: boolean;
  /** Zelle: the side of the plus pole (1 = right or below). LED: the way the triangle points. */
  richtung: Dir;
  /** Lamp and LED: how brightly it lights, 0 to 1. */
  hell: number;
}>();

const zelle = computed(() => cell(props.x, props.y, props.senkrecht, props.richtung));
const diode = computed(() => led(props.x, props.y, props.senkrecht, props.richtung));
const strahlen = computed(() => rays(props.x, props.y, props.hell, props.art === "lampe" ? 16 : 14));
const enden = computed(() => [
  at(props.x, props.y, props.senkrecht, -SPAN, 0),
  at(props.x, props.y, props.senkrecht, SPAN, 0),
]);
const kreuz = computed(() => {
  const d = 11.3;
  return `M${props.x - d} ${props.y - d}L${props.x + d} ${props.y + d}M${props.x + d} ${props.y - d}L${props.x - d} ${props.y + d}`;
});
</script>

<template>
  <g class="bauteil">
    <template v-if="art === 'zelle'">
      <line v-for="(l, i) in zelle.leads" :key="i" :x1="l.x1" :y1="l.y1" :x2="l.x2" :y2="l.y2" class="draht" />
      <line :x1="zelle.long.x1" :y1="zelle.long.y1" :x2="zelle.long.x2" :y2="zelle.long.y2" class="draht" />
      <line :x1="zelle.short.x1" :y1="zelle.short.y1" :x2="zelle.short.x2" :y2="zelle.short.y2" class="dick" />
    </template>
    <template v-else-if="art === 'led'">
      <line v-for="(l, i) in diode.leads" :key="i" :x1="l.x1" :y1="l.y1" :x2="l.x2" :y2="l.y2" class="draht" />
      <polygon :points="diode.triangle" class="draht flaeche" />
      <line :x1="diode.bar.x1" :y1="diode.bar.y1" :x2="diode.bar.x2" :y2="diode.bar.y2" class="draht" />
      <line v-for="(l, i) in diode.light" :key="`l${i}`" :x1="l.x1" :y1="l.y1" :x2="l.x2" :y2="l.y2" class="fein" />
      <line v-for="(l, i) in strahlen" :key="`r${i}`" :x1="l.x1" :y1="l.y1" :x2="l.x2" :y2="l.y2" class="strahl" />
    </template>
    <template v-else>
      <line
        v-for="(p, i) in enden"
        :key="i"
        :x1="p.x"
        :y1="p.y"
        :x2="at(x, y, senkrecht, i === 0 ? -16 : 16, 0).x"
        :y2="at(x, y, senkrecht, i === 0 ? -16 : 16, 0).y"
        class="draht"
      />
      <circle :cx="x" :cy="y" r="16" class="draht flaeche" />
      <path v-if="art === 'lampe'" :d="kreuz" class="draht" />
      <path v-else :d="tilde(x, y)" class="draht" />
      <line v-for="(l, i) in strahlen" :key="`r${i}`" :x1="l.x1" :y1="l.y1" :x2="l.x2" :y2="l.y2" class="strahl" />
    </template>
  </g>
</template>

<style scoped>
.draht,
.dick,
.fein,
.strahl {
  stroke: var(--page-text);
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.draht {
  stroke-width: 3;
}
.dick {
  stroke-width: 7;
}
.fein {
  stroke-width: 2;
}
.strahl {
  stroke-width: 3;
}
.flaeche {
  fill: var(--page-surface);
}
</style>
