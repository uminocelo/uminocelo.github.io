<script setup>
import { ref } from 'vue'
import { profile, personal } from '@/data/content'
import { books, games, playlists, song, watchlist } from '@/data/about'
import Now from '@/components/Now.vue'
import Collection from '@/components/Collection.vue'
import Passport from '@/components/Passport.vue'
import '@/assets/about.css'

const playlist = ref(playlists[0])
const profiles = Object.entries(personal.profiles).filter(([, url]) => url)
const setup = Object.entries(personal.setup).filter(([, items]) => items.length)
const facts = Object.entries(personal.facts).filter(([, value]) => value)
const gameGroups = [['jogando', 'jogando agora'], ['favorite', 'hall da fama'], ['zerados', 'zerados'], ['backlog', 'backlog']]
const screenGroups = [['assistindo', 'assistindo agora'], ['favorite', 'favoritos'], ['assistidos', 'já assisti'], ['quero assistir', 'quero assistir']]
const bookGroups = [['lendo', 'lendo agora'], ['favorite', 'favoritos'], ['concluídos', 'leituras concluídas'], ['quero ler', 'quero ler']]
</script>

<template>
  <div class="about">
    <section class="home-section hero-frame bio">
      <img v-if="personal.avatar" :src="personal.avatar" width="108" height="108" alt="" @error="$event.target.hidden = true">
      <p class="hero-kicker">&gt; @{{ profile.handle }}</p>
      <h1 class="hero-title">Quem é o Celo?</h1>
      <p class="hero-description">{{ profile.description }}</p>
      <p v-if="personal.routine" class="hero-description">{{ personal.routine }}</p>
      <p class="hero-description">Por aqui eu escrevo sobre o que aprendo e compartilho meus projetos. Meu foco agora é o <RouterLink to="/blog/atlana">Atlana</RouterLink>.</p>
    </section>
    <Now />
    <Collection v-if="games.length || personal.consoles.length || profiles.length" heading="games" :entries="games" :groups="gameGroups">
      <div v-if="personal.consoles.length" class="info-line">
        <span class="section-caption">consoles</span>{{ personal.consoles.join(' · ') }}
      </div>
      <div v-if="profiles.length" class="info-line">
        <a v-for="[name, url] in profiles" :key="name" :href="url">{{ name }} ↗</a>
      </div>
    </Collection>
    <Collection heading="minha estante" :entries="books" :groups="bookGroups" />
    <Collection heading="animes, mangás, séries e filmes" :entries="watchlist" :groups="screenGroups" />
    <section v-if="playlist || song" class="home-section">
      <div class="section-header"><h2>música</h2></div>
      <p v-if="song" class="info-line">{{ song }}</p>
      <template v-if="playlist">
        <div class="playlist-options">
          <button v-for="item in playlists" :key="item.id" :aria-pressed="playlist.id === item.id" @click="playlist = item">{{ item.title }}</button>
        </div>
        <iframe :title="playlist.title" loading="lazy" width="100%" height="352"
          :src="'https://open.spotify.com/embed/playlist/' + playlist.id" allow="encrypted-media; autoplay; picture-in-picture" />
        <a class="section-link" :href="'https://open.spotify.com/playlist/' + playlist.id">abrir no Spotify ↗</a>
      </template>
    </section>
    <Passport />
    <section v-for="[label, entries] in [['meu setup', setup], ['curiosidades.exe', facts]].filter(([, rows]) => rows.length)" :key="label" class="home-section">
      <div class="section-header"><h2>{{ label }}</h2></div>
      <div v-for="[key, value] in entries" :key="key" class="info-line">
        <span class="section-caption">{{ key }}</span>{{ Array.isArray(value) ? value.join(' · ') : value }}
      </div>
    </section>
    <section v-if="personal.bookmarks.length" class="home-section">
      <div class="section-header"><h2>favoritos</h2></div>
      <a v-for="item in personal.bookmarks" :key="item.url" class="info-line" :href="item.url">{{ item.title }} ↗</a>
    </section>
  </div>
</template>
