<script setup>
import { now } from '@/data/content'
const items = Object.entries(now).filter(([, value]) => value)
</script>

<template>
  <section v-if="items.length" class="home-section">
    <div class="section-header"><h2>agora</h2></div>
    <div v-for="[label, value] in items" :key="label" class="info-line">
      <span class="section-caption">{{ label }}</span>{{ value }}
    </div>
  </section>
</template>
