<script setup>
import { profile, shelves, playlistId, bookmarks } from '@/data/content'
import Now from '@/components/Now.vue'
const collections = Object.entries(shelves).filter(([, items]) => items.length)
</script>

<template>
  <section class="home-section hero-frame">
    <p class="hero-kicker">&gt; sobre</p>
    <h1 class="hero-title">Quem é o Celo?</h1>
    <p class="hero-description">{{ profile.description }}</p>
    <p class="hero-description">Uso macOS e Windows. Tentar manter minhas ferramentas em sintonia nos dois computadores acabou virando um projeto, o <RouterLink to="/blog/atlana">Atlana</RouterLink>.</p>
  </section>
  <Now />
  <section v-for="[label, items] in collections" :key="label" class="home-section">
    <div class="section-header"><h2>{{ label }}</h2></div>
    <div v-for="(item, i) in items" :key="item" class="info-line">
      <span class="section-caption">{{ String(i + 1).padStart(2, '0') }}</span>{{ item }}
    </div>
  </section>
  <section v-if="playlistId" class="home-section">
    <div class="section-header"><h2>minha playlist</h2></div>
    <iframe title="Minha playlist no Spotify" loading="lazy" width="100%" height="352"
      :src="'https://open.spotify.com/embed/playlist/' + playlistId" allow="encrypted-media" />
  </section>
  <section v-if="bookmarks.length" class="home-section">
    <div class="section-header"><h2>favoritos</h2></div>
    <a v-for="item in bookmarks" :key="item.url" class="info-line" :href="item.url">{{ item.title }} ↗</a>
  </section>
</template>
