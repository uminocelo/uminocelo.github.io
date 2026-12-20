<script setup>
import { profile } from '@/data/content'

const year = new Date().getFullYear()
</script>

<template>
  <div class="site-shell">
    <div class="smpte-bar" aria-hidden="true"></div>

    <header class="site-header">
      <div class="container header-inner">
        <RouterLink class="site-brand" to="/">&gt; {{ profile.handle }}</RouterLink>
        <nav class="site-nav" aria-label="Navegação principal">
          <ul>
            <li>
              <RouterLink to="/" :class="{ 'is-current': $route.path === '/' && $route.hash !== '#redes' }">início</RouterLink>
            </li>
            <li>
              <RouterLink to="/blog">blog</RouterLink>
            </li>
            <li>
              <RouterLink to="/#redes" :class="{ 'is-current': $route.hash === '#redes' }">redes</RouterLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>

    <main class="site-main">
      <div class="container">
        <RouterView />
      </div>
    </main>

    <footer class="site-footer">
      <div class="container footer-inner">
        <div class="footer-status">
          <span class="smpte-micro" aria-hidden="true"></span>
          <span class="footer-copy">@{{ profile.handle }} · {{ year }}</span>
        </div>
        <div class="footer-links">
          <a :href="profile.links.github" target="_blank" rel="noopener noreferrer">github</a>
          <a :href="profile.links.tiktok" target="_blank" rel="noopener noreferrer">tiktok</a>
          <a :href="profile.links.instagram" target="_blank" rel="noopener noreferrer">instagram</a>
          <a :href="profile.links.x" target="_blank" rel="noopener noreferrer">x</a>
          <a :href="profile.links.youtube" target="_blank" rel="noopener noreferrer">youtube</a>
        </div>
      </div>
    </footer>
  </div>
</template>
