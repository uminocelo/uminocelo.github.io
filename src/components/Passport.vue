<script setup>
import { computed, ref, shallowRef, onUnmounted } from 'vue'
import Pingo from './Pingo.vue'
import { personal } from '@/data/content'

const hour = ref(new Date().getHours())
const timer = setInterval(() => { hour.value = new Date().getHours() }, 60000)
onUnmounted(() => clearInterval(timer))
const asleep = computed(() => hour.value < 6)
const known = ref([])
const active = shallowRef(null)
const taps = ref(0)
const opened = ref(false)
const reactions = ['Pi!', 'Pingo deu um pulinho.', 'Uma passagem se abriu!']
try {
  const saved = JSON.parse(localStorage.getItem('pingo-passport') || '[]')
  known.value = personal.universes.map(u => u.power).filter(key => saved.includes(key))
} catch { /* O passaporte também funciona sem armazenamento. */ }

function discover(universe) {
  active.value = active.value === universe ? null : universe
  if (!known.value.includes(universe.power)) {
    known.value.push(universe.power)
    try { localStorage.setItem('pingo-passport', JSON.stringify(known.value)) } catch {}
  }
  taps.value = 0
}
function greet() {
  taps.value = taps.value % 3 + 1
  if (taps.value === 3) opened.value = true
}
</script>

<template>
  <section class="home-section">
    <div class="section-header"><h2>universos favoritos</h2></div>
    <div class="worlds">
      <button v-for="(u, i) in personal.universes" :key="u.power"
        :aria-pressed="active === u" @click="discover(u)">
        <span>0{{ i + 1 }}　{{ known.includes(u.power) ? '✦' : '◇' }}</span>
        {{ u.name }}
        <template v-for="(value, key) in u.details" :key="key">
          <small v-if="value">{{ key }} · {{ value }}</small>
        </template>
      </button>
    </div>
    <div class="passport hero-frame">
      <div class="section-header">
        <h2>passaporte digital</h2>
        <span class="section-caption">LV. 0{{ 1 + known.length }}</span>
      </div>
      <strong>Pingo</strong> · {{ asleep ? 'dormindo' : 'explorando' }}
      <span class="section-caption"> · {{ known.length }}/{{ personal.universes.length }} mundos</span>
      <p role="status">{{ taps ? (asleep && taps < 3 ? 'Zzz…' : reactions[taps - 1]) : active?.secret || 'Escolha um universo ou faça carinho no Pingo.' }}</p>
      <div class="trail">
        <button :class="{ walking: !asleep }" aria-label="Fazer carinho no Pingo" @click="greet">
          <Pingo :key="taps" :power="active?.power" :sleeping="asleep"/>
        </button>
      </div>
      <a v-if="opened" href="/pingo/index.html" class="game-link">Jogar Pingo Skyrunner ↗</a>
    </div>
  </section>
</template>
