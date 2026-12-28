<script setup>
import { computed } from 'vue'
const props = defineProps({ heading: String, entries: Array, groups: Array })
const sections = computed(() => props.groups.map(([key, label]) => ({
  label, items: props.entries.filter(item => key === 'favorite' ? item.favorite : item.group === key)
})).filter(section => section.items.length))

function percent(item) {
  const value = item.pages > 0 && item.page != null ? item.page / item.pages * 100 : item.progress
  return Number.isFinite(value) ? Math.round(Math.min(100, Math.max(0, value))) : null
}
</script>

<template>
  <section v-if="sections.length || $slots.default" class="home-section">
    <div class="section-header"><h2>{{ heading }}</h2></div>
    <slot />
    <div v-for="section in sections" :key="section.label" class="collection">
      <h3>{{ section.label }}</h3>
      <div class="media-list">
        <article v-for="(item, i) in section.items" :key="i">
          <img v-if="item.cover" :src="item.cover" alt="" loading="lazy" @error="$event.target.hidden = true">
          <div>
            <strong>{{ item.title }}</strong>
            <p>{{ [item.author, item.publisher, item.platform, item.type, item.year, item.note].filter(Boolean).join(' · ') }}</p>
            <template v-if="percent(item) !== null">
              <progress :value="percent(item)" max="100" :aria-label="item.title"></progress>
              <p>{{ percent(item) }}% <span v-if="item.pages && item.page != null">· pág. {{ item.page }} de {{ item.pages }}</span></p>
            </template>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
