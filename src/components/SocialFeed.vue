<script setup>
import { computed, ref } from 'vue'
import { listSocialPosts } from '@/data/social'
import { profile } from '@/data/content'

const networks = ['tiktok', 'instagram', 'youtube', 'x']
const filter = ref('todos')
const posts = computed(() => listSocialPosts())
const visiblePosts = computed(() => {
  if (filter.value === 'todos') return posts.value
  return posts.value.filter((post) => post.platform === filter.value)
})

const filters = [
  { id: 'todos', label: 'todos' },
  { id: 'tiktok', label: 'tiktok' },
  { id: 'instagram', label: 'instagram' }
]
</script>

<template>
  <section id="redes" class="home-section social-section" aria-labelledby="social-heading">
    <div class="section-header">
      <h2 id="social-heading">redes sociais</h2>
      <span class="section-caption">@{{ profile.handle }}</span>
    </div>
    <div class="network-links">
      <a v-for="name in networks" :key="name" :href="profile.links[name]"
         target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path v-if="name === 'tiktok'" d="M14 3v13a5 5 0 1 1-5-5M14 3q1 6 7 6" stroke-width="3.5" />
          <g v-else-if="name === 'instagram'">
            <rect x="3" y="3" width="18" height="18" rx="5"/>
            <circle cx="12" cy="12" r="4"/>
            <circle cx="17.5" cy="6.5" r=".55"/>
          </g>
          <g v-else-if="name === 'youtube'">
            <rect x="1.5" y="5" width="21" height="14" rx="4"/>
            <path d="M10 9v6l5-3z" fill="currentColor" stroke="none"/>
          </g>
          <path v-else d="M3 3h5l13 18h-5zM4 21l6.6-7.6M13.4 10.6L20 3"/>
        </svg>
        {{ name }} <span aria-hidden="true">↗</span>
      </a>
    </div>

    <div v-if="posts.length" class="social-toolbar">
      <div class="social-filters" role="tablist" aria-label="Filtrar posts por rede">
        <button
          v-for="item in filters"
          :key="item.id"
          class="social-filter"
          type="button"
          role="tab"
          :aria-selected="filter === item.id"
          :class="{ active: filter === item.id }"
          @click="filter = item.id"
        >
          [ {{ item.label }} ]
        </button>
      </div>
    </div>

    <div v-if="visiblePosts.length" class="social-grid">
      <article
        v-for="post in visiblePosts"
        :key="post.key"
        class="social-frame"
        :data-platform="post.platform"
      >
        <header class="social-frame-header">
          <span class="social-platform">{{ post.platform }}</span>
          <time v-if="post.date" class="social-date" :datetime="post.date">{{ post.date }}</time>
          <a
            class="social-external"
            :href="post.href"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="`Abrir post no ${post.platform}`"
          >↗</a>
        </header>
        <p v-if="post.title" class="social-title">{{ post.title }}</p>
        <div class="social-embed">
          <iframe
            :src="post.embedUrl"
            :title="post.title || `Post do ${post.platform}`"
            loading="lazy"
            referrerpolicy="strict-origin-when-cross-origin"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
            allowfullscreen
          ></iframe>
        </div>
      </article>
    </div>

    <p v-else-if="posts.length" class="empty-state">nenhum post nesta rede.</p>
  </section>
</template>
