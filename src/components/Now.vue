<script setup>
import { now, updated } from '@/data/about'
const items = Object.entries(now).filter(([, value]) => value)
</script>

<template>
  <section v-if="items.length" class="home-section">
    <div class="section-header"><h2>agora</h2><time v-if="updated" class="section-caption" :datetime="updated">atualizado em {{ updated.split('-').reverse().join('/') }}</time></div>
    <div v-for="[label, value] in items" :key="label" class="info-line">
      <span class="section-caption">{{ label }}</span>{{ value }}
    </div>
  </section>
</template>
