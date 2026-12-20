<script setup>
import { computed } from 'vue'
import { profile, posts, tilTopics } from '@/data/content'
import SocialFeed from '@/components/SocialFeed.vue'

const latestPosts = computed(() => posts.slice(0, 4))
</script>

<template>
  <div>
    <section class="hero hero-frame">
      <p class="hero-kicker">&gt; uminocelo</p>
      <h1 class="hero-title">{{ profile.name }}</h1>
      <p class="hero-description">{{ profile.description }}</p>
    </section>

    <section class="home-section blog-section" aria-labelledby="blog-heading">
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

    <SocialFeed />

    <section class="home-section">
      <div class="til-section" aria-labelledby="til-heading">
        <div class="section-header">
          <h2 id="til-heading">TIL</h2>
          <span class="section-caption">today i learned</span>
        </div>

        <div class="scroll-list" role="region" aria-label="Tópicos de Today I Learned" tabindex="0">
          <template v-if="tilTopics.length">
            <RouterLink
              v-for="item in tilTopics"
              :key="item.slug"
              class="scroll-item til-item"
              :to="`/til/${item.slug}`"
            >
              <div class="item-top">
                <span class="til-topic">{{ item.topic }}</span>
                <time :datetime="item.date">{{ item.date }}</time>
              </div>
              <p class="item-title">{{ item.title }}</p>
            </RouterLink>
          </template>
          <p v-else class="empty-inline">ainda não há tópicos.</p>
        </div>
      </div>
    </section>
  </div>
</template>
