<script setup>
import { computed, ref } from 'vue'
import { listSocialPosts, socialProfiles } from '@/data/social'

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
      <h2 id="social-heading">Últimos posts nas redes sociais</h2>
      <span class="section-caption">
        <a :href="socialProfiles.tiktok" target="_blank" rel="noopener noreferrer">tiktok</a>
        ·
        <a :href="socialProfiles.instagram" target="_blank" rel="noopener noreferrer">instagram</a>
        ·
        <a :href="socialProfiles.youtube" target="_blank" rel="noopener noreferrer">youtube</a>
        ·
        <a :href="socialProfiles.x" target="_blank" rel="noopener noreferrer">x</a>
      </span>
    </div>

    <div class="social-toolbar">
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

    <div v-else class="social-empty">
      <p class="social-empty-kicker">&gt; feed pronto</p>
      <p class="social-empty-copy">
        Os últimos posts oficiais do TikTok, Instagram, YouTube e X aparecem aqui.
        Enquanto isso, acompanhe o @uminocelo direto nos perfis.
      </p>
      <div class="social-profile-cards">
        <a
          class="social-profile-card"
          :href="socialProfiles.tiktok"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span class="social-profile-kicker">&gt; tiktok</span>
          <strong>@uminocelo</strong>
          <span class="social-profile-cta">abrir perfil ↗</span>
        </a>
        <a
          class="social-profile-card"
          :href="socialProfiles.instagram"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span class="social-profile-kicker">&gt; instagram</span>
          <strong>@uminocelo</strong>
          <span class="social-profile-cta">abrir perfil ↗</span>
        </a>
        <a
          class="social-profile-card"
          :href="socialProfiles.youtube"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span class="social-profile-kicker">&gt; youtube</span>
          <strong>@uminocelo</strong>
          <span class="social-profile-cta">abrir perfil ↗</span>
        </a>
        <a
          class="social-profile-card"
          :href="socialProfiles.x"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span class="social-profile-kicker">&gt; x</span>
          <strong>@uminocelo</strong>
          <span class="social-profile-cta">abrir perfil ↗</span>
        </a>
      </div>
    </div>
  </section>
</template>
