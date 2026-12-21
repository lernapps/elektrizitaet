<script setup lang="ts">
// "Spannungsquellen ausprobieren": a battery, a power supply or a solar module drives a lamp and a LED. The learner picks
// the source, sets its voltage or its light and turns it around. Beads and arrowheads show the technical current
// direction, from the plus pole through the parts to the minus pole; the LED passes current in one direction only.
// Not an exercise: it emits no answer. The logic stands in Quellen.ts.
import { computed, ref } from "vue";
import Bauteil from "./Bauteil.vue";
import Leitung from "./Leitung.vue";
import { pfeil } from "./Bauteil.ts";
import { fill, fmt } from "./Fluss.ts";
import {
  BOTTOM,
  LAMP_X,
  LED_TRIANGLE,
  LED_X,
  SETTINGS,
  SOURCES,
  TOP,
  behaviour,
  levelName,
  pathOf,
  pieces,
  start as initial,
  volts,
  type Source,
} from "./Quellen.ts";

interface Texts {
  decimal: string;
  chooseSource: string;
  batterie: string;
  netzgeraet: string;
  solar: string;
  setVoltage: string;
  /** The label of the light button while the light is on, and while it is off. */
  lightOn: string;
  lightOff: string;
  turn: string;
  board: string;
  lamp: string;
  led: string;
  dark: string;
  dim: string;
  medium: string;
  bright: string;
  status: string;
  noCurrent: string;
  ledBlocked: string;
  plusTop: string;
  plusBottom: string;
  infoBatterie: string;
  infoNetzgeraet: string;
  infoSolar: string;
  direction: string;
  pause: string;
  resume: string;
}
const props = defineProps<{
  texts: Texts;
  /** The source the picture starts with. */
  start: "batterie" | "netzgeraet" | "solar";
}>();

const state = ref(initial(props.start));
// the beads can be stopped (WCAG 2.2.2: moving content that lasts more than five seconds)
const paused = ref(false);
const sep = computed(() => props.texts.decimal);
const b = computed(() => behaviour(state.value));
const wires = computed(() =>
  pieces(b.value).map((p) => ({
    d: pathOf(p),
    stufe: p.stufe,
    ...pfeil(p.arrow[0], p.arrow[1], p.arrow[2], p.arrow[3]),
  })),
);
const names = computed<Record<Source, string>>(() => ({
  batterie: props.texts.batterie,
  netzgeraet: props.texts.netzgeraet,
  solar: props.texts.solar,
}));
const info = computed(
  () => props.texts[`info${state.value.source[0]!.toUpperCase()}${state.value.source.slice(1)}` as "infoBatterie"],
);
const word = (level: number) => props.texts[levelName(level)];
const plusText = computed(() => (state.value.turned ? props.texts.plusBottom : props.texts.plusTop));
const statusText = computed(() => {
  const parts = [fill(props.texts.status, { lamp: word(b.value.lamp), led: word(b.value.led) })];
  if (b.value.current === 0) parts.push(props.texts.noCurrent);
  else if (b.value.led === 0) parts.push(props.texts.ledBlocked);
  return parts.join(" ");
});
const volt = computed(() => fmt(volts(state.value), 1, sep.value));
const boardLabel = computed(() => `${props.texts.board} ${plusText.value} ${statusText.value}`);

function pick(source: Source) {
  // the position of the source stays: changing the source does not turn it back
  state.value = { ...initial(source), setting: state.value.setting, turned: state.value.turned };
}
// the pointer of the power supply's dial: 3 V to the left, 6 V to the right
const dial = computed(() => ((state.value.setting - 4.5) / 1.5) * 60);
const plusUp = computed(() => !state.value.turned);
</script>

<template>
  <div class="qu">
    <div class="qu-bar" role="group" :aria-label="texts.chooseSource">
      <button v-for="id in SOURCES" :key="id" type="button" :aria-pressed="state.source === id" @click="pick(id)">
        {{ names[id] }}
      </button>
    </div>
    <div v-if="state.source === 'netzgeraet'" class="qu-bar" role="group" :aria-label="texts.setVoltage">
      <button
        v-for="v in SETTINGS"
        :key="v"
        type="button"
        :aria-pressed="state.setting === v"
        @click="state = { ...state, setting: v }"
      >
        {{ fmt(v, 1, sep) }} V
      </button>
    </div>
    <div v-if="state.source === 'solar'" class="qu-bar">
      <button type="button" :aria-pressed="state.light" @click="state = { ...state, light: !state.light }">
        {{ state.light ? texts.lightOn : texts.lightOff }}
      </button>
    </div>
    <div class="qu-bar">
      <button type="button" :aria-pressed="state.turned" @click="state = { ...state, turned: !state.turned }">
        {{ texts.turn }}
      </button>
      <button type="button" :aria-pressed="paused" @click="paused = !paused">
        {{ paused ? texts.resume : texts.pause }}
      </button>
    </div>

    <svg viewBox="0 0 360 260" role="img" :aria-label="boardLabel" focusable="false" :class="{ angehalten: paused }">
      <!-- the wires without current, then the wires with it -->
      <path class="draht" d="M50 88V40H270V240H50V192M150 40V240" />
      <Leitung v-for="(w, i) in wires" :key="i" v-bind="w" />

      <!-- the source: a box with its two poles; the nub marks the plus pole of a battery -->
      <rect x="14" y="88" width="72" height="104" rx="8" class="box" />
      <rect
        v-if="state.source === 'batterie'"
        x="42"
        :y="plusUp ? TOP[1] - 7 : BOTTOM[1]"
        width="16"
        height="7"
        class="box nub"
      />
      <template v-if="state.source === 'netzgeraet'">
        <circle cx="50" cy="114" r="11" class="box" />
        <line
          x1="50"
          y1="114"
          x2="50"
          y2="105"
          class="draht"
          :style="{ transform: `rotate(${dial}deg)`, transformOrigin: '50px 114px' }"
        />
        <line x1="5" y1="132" x2="14" y2="132" class="draht" />
        <line x1="5" y1="146" x2="14" y2="146" class="draht" />
      </template>
      <template v-if="state.source === 'solar'">
        <rect x="24" y="98" width="52" height="34" class="box" />
        <path class="fein" d="M41.3 98V132M58.7 98V132M24 115H76" />
        <circle cx="66" cy="172" r="5" :class="state.light ? 'sonne' : 'sonne aus'" />
        <path
          v-if="state.light"
          class="fein"
          d="M66 162V164M66 180V182M56 172H58M74 172H76M59 165L60.5 166.5M71.5 177.5L73 179M73 165L71.5 166.5M60.5 177.5L59 179"
        />
      </template>
      <text x="50" :y="state.source === 'solar' ? 156 : 168" text-anchor="middle" class="zahl">{{ volt }} V</text>
      <text x="62" :y="plusUp ? 80 : 212" class="zeichen">+</text>
      <text x="62" :y="plusUp ? 212 : 80" class="zeichen">−</text>

      <Bauteil art="lampe" :x="LAMP_X" :y="140" :senkrecht="true" :richtung="1" :hell="b.lamp" />
      <Bauteil art="led" :x="LED_X" :y="140" :senkrecht="true" :richtung="LED_TRIANGLE" :hell="b.led" />
      <text :x="LAMP_X + 40" y="145" class="name">{{ texts.lamp }}</text>
      <text :x="LED_X + 38" y="145" class="name">{{ texts.led }}</text>
    </svg>

    <p>{{ plusText }} {{ b.current === 0 ? "" : texts.direction }}</p>
    <p role="status">{{ statusText }}</p>
    <p class="qu-info">{{ info }}</p>
  </div>
</template>

<style scoped>
.qu {
  max-width: 28rem;
}
.qu-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0.5rem 0;
}
.qu-bar button {
  min-height: 2.75rem;
  padding: 0.25rem 0.75rem;
}
.qu-bar button[aria-pressed="true"] {
  font-weight: bold;
  outline: 3px solid currentColor;
  outline-offset: 1px;
}
svg.angehalten :deep(.perlen) {
  animation-play-state: paused;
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
.fein,
.box {
  fill: none;
  stroke: var(--page-text);
  stroke-linecap: round;
  stroke-linejoin: round;
}
.draht {
  stroke-width: 2.5;
}
.fein {
  stroke-width: 1.5;
}
.box {
  stroke-width: 3;
  fill: var(--page-surface);
}
.nub {
  fill: var(--page-text);
}
.sonne {
  fill: var(--page-text);
  stroke: var(--page-text);
}
.sonne.aus {
  fill: none;
  stroke-dasharray: 3 3;
}
text {
  fill: var(--page-text);
  font-size: 14px;
  font-family: inherit;
}
.zahl {
  font-weight: bold;
}
.zeichen {
  font-size: 20px;
  font-weight: bold;
}
</style>
