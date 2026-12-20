<script setup>
import { computed, ref } from 'vue'
import { posts, tilTopics } from '@/data/content'

const query = ref('')

// Every word typed must appear in the post's title, tags, excerpt or text.
const filteredPosts = computed(() => {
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
      <p class="page-subtitle">textos e notas</p>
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

    <div v-if="tilTopics.length" class="archive-subsection">
      <h2 class="archive-subheading">TIL (Today I Learned)</h2>
      <div class="archive-list">
        <RouterLink
          v-for="item in tilTopics"
          :key="item.slug"
          class="archive-row"
          :to="`/til/${item.slug}`"
        >
          <span class="archive-title">
            <span class="til-topic">{{ item.topic }}</span>
            {{ item.title }}
          </span>
          <span class="archive-dots"></span>
          <time class="archive-date" :datetime="item.date">{{ item.date }}</time>
        </RouterLink>
      </div>
    </div>
  </section>
</template>
