<script setup>
import { computed, watchEffect } from 'vue'
import { posts } from '@/data/content'

const props = defineProps({ slug: { type: String, required: true } })
const entry = computed(() => posts.find(post => post.slug === props.slug))

watchEffect(() => {
  document.title = entry.value ? `${entry.value.title} — Celo` : 'Celo'
})
</script>

<template>
  <article v-if="entry" class="post-article">
    <header class="post-header">
      <RouterLink class="back-link" to="/">&larr; voltar</RouterLink>
      <div class="post-meta">
        <time :datetime="entry.date">{{ entry.date }}</time>
        <template v-if="entry.readingMinutes">
          <span>/</span>
          <span>{{ entry.readingMinutes }} min de leitura</span>
        </template>
        <template v-if="entry.draft">
          <span>/</span>
          <span class="post-badge">rascunho</span>
        </template>
        <template v-if="entry.tags?.length">
          <span>/</span>
          <span v-for="tag in entry.tags" :key="tag">#{{ tag }}</span>
        </template>
      </div>
      <h1 class="post-title">{{ entry.title }}</h1>
    </header>

    <img v-if="entry.image" class="post-cover" :src="entry.image" :alt="entry.title" />

    <div class="post-body" v-html="entry.html"></div>
  </article>

  <section v-else class="page-section">
    <RouterLink class="back-link" to="/">&larr; voltar ao início</RouterLink>
    <h1 class="page-title">Não encontrado</h1>
  </section>
</template>
