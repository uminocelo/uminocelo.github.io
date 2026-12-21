<script setup>
import { computed, ref } from 'vue'
import { posts } from '@/data/content'

const query = ref('')

// Every word typed must appear in the post's title, tags, excerpt or text.
const filteredPosts = computed(() => {
  if (query.value === '#til') return posts.filter(post => post.tags.includes('til'))
  const terms = query.value.toLowerCase().split(/\s+/).filter(Boolean)
  if (!terms.length) return posts
  return posts.filter((post) => terms.every((term) => post.searchText.includes(term)))
})
</script>

<template>
  <section class="page-section">
    <header class="page-header">
      <p class="page-kicker">&gt; arquivo</p>
      <h1 class="page-title">blog</h1>
      <p class="page-subtitle">textos e notas · <a href="/feed.xml">RSS</a></p>
      <button v-if="posts.some(post => post.tags.includes('til'))" class="til-filter"
        :aria-pressed="query === '#til'" @click="query = query === '#til' ? '' : '#til'">#til</button>
    </header>

    <input
      v-if="posts.length"
      v-model="query"
      class="blog-search"
      type="search"
      placeholder="buscar posts…"
      aria-label="Buscar posts"
    />

    <div v-if="filteredPosts.length" class="archive-list">
      <RouterLink
        v-for="post in filteredPosts"
        :key="post.slug"
        class="archive-row"
        :to="`/blog/${post.slug}`"
      >
        <span class="archive-title">{{ post.title }}</span>
        <span class="archive-dots"></span>
        <span class="archive-date">{{ post.readingMinutes }} min</span>
        <time class="archive-date" :datetime="post.date">{{ post.date }}</time>
      </RouterLink>
    </div>
    <p v-else-if="posts.length" class="empty-state">nenhum post corresponde a “{{ query }}”.</p>
    <p v-else class="empty-state">ainda não há posts.</p>
  </section>
</template>
