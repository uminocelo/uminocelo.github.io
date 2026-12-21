<script setup>
import { computed } from 'vue'
import { profile, posts } from '@/data/content'
import Projects from '@/components/Projects.vue'
import Now from '@/components/Now.vue'
import Secret from '@/components/Secret.vue'
import SocialFeed from '@/components/SocialFeed.vue'

const latestPosts = computed(() => posts.slice(0, 4))
</script>

<template>
  <div>
    <section class="hero hero-frame intro">
      <Secret />
      <p class="hero-kicker">&gt; uminocelo</p>
      <h1 class="hero-title">Oi, eu sou o {{ profile.name }}.</h1>
      <p class="hero-description">{{ profile.description }}</p>
      <RouterLink class="section-link" to="/sobre">mais sobre mim →</RouterLink>
    </section>

    <Projects compact />

    <section v-if="latestPosts.length" class="home-section blog-section" aria-labelledby="blog-heading">
      <div class="section-header">
        <h2 id="blog-heading">blog</h2>
        <RouterLink class="section-link" to="/blog">todos os posts →</RouterLink>
      </div>

      <div v-if="latestPosts.length" class="blog-grid">
        <RouterLink
          v-for="post in latestPosts"
          :key="post.slug"
          class="post-card"
          :to="`/blog/${post.slug}`"
        >
          <div class="post-card-meta">
            <time :datetime="post.date">{{ post.date }}</time>
            <span v-if="post.tags?.length" class="post-card-tag">#{{ post.tags[0] }}</span>
          </div>
          <h3 class="post-card-title">{{ post.title }}</h3>
          <p class="post-card-excerpt">{{ post.excerpt }}</p>
        </RouterLink>
      </div>
      <div v-else class="empty-state">
        ainda não há posts.
      </div>
    </section>

    <Now />
    <SocialFeed />
  </div>
</template>
