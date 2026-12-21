<script setup>
import { computed, watchEffect } from 'vue'
import { posts, tilTopics } from '@/data/content'
import { linkify } from '@/utils/linkify'

const props = defineProps({
  slug: {
    type: String,
    required: true
  },
  type: {
    type: String,
    default: 'post'
  }
})

const entry = computed(() => {
  const source = props.type === 'til' ? tilTopics : posts
  return source.find((item) => item.slug === props.slug)
})

const isMarkdown = computed(() => typeof entry.value?.html === 'string')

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
        <template v-if="type === 'til'">
          <span>/</span>
          <span class="post-badge">TIL · {{ entry.topic }}</span>
        </template>
        <template v-else-if="entry.tags?.length">
          <span>/</span>
          <span v-for="tag in entry.tags" :key="tag">#{{ tag }}</span>
        </template>
      </div>
      <h1 class="post-title">{{ entry.title }}</h1>
    </header>

    <img v-if="entry.image" class="post-cover" :src="entry.image" :alt="entry.title" />

    <div v-if="isMarkdown" class="post-body" v-html="entry.html"></div>
    <div v-else class="post-body">
      <p v-for="(paragraph, idx) in entry.content" :key="idx">
        <template v-for="(part, i) in linkify(paragraph)" :key="i">
          <a v-if="part.href" :href="part.href" target="_blank" rel="noopener noreferrer">{{ part.text }}</a>
          <template v-else>{{ part.text }}</template>
        </template>
      </p>
    </div>
  </article>

  <section v-else class="page-section">
    <RouterLink class="back-link" to="/">&larr; voltar ao início</RouterLink>
    <h1 class="page-title">Não encontrado</h1>
  </section>
</template>
