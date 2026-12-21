<script setup>
import pins from '@/data/pins.json'

defineProps({ compact: Boolean })
const descriptions = {
  'uminocelo/koralreef': 'Reúne imagens de sites em um único PDF.',
  'uminocelo/manto': 'CMS e gerador de sites estáticos em Markdown, com Git e Elixir.',
  'uminocelo/alembic_ex': 'Motor de templates compatível com Liquid para Elixir, sem dependências em execução.',
  'uminocelo/candle': 'Tela inicial e player para projetores Android TV, com o celular como servidor de mídia.',
  'uminocelo/eat-a-bit': 'Um diário de hábitos feito de commits vazios no Git.',
  'uminocelo/terra': 'Biblioteca para criar interfaces de terminal em Elixir.'
}
const organizations = [
  { name: 'FlipbookMD', login: 'FlipbookMD-HQ' },
  { name: 'Atlana', login: 'atlana-ai-hq', article: '/blog/atlana' }
]
</script>

<template>
  <section v-if="pins.length" class="home-section">
    <div class="section-header">
      <h2>{{ compact ? 'projetos' : 'fixados no GitHub' }}</h2>
      <RouterLink v-if="compact" class="section-link" to="/projetos">todos os projetos →</RouterLink>
    </div>
    <div class="repos">
      <a v-for="repo in compact ? pins.slice(0, 3) : pins" :key="repo.nameWithOwner"
         :href="'https://github.com/' + repo.nameWithOwner">
        <strong>{{ repo.nameWithOwner.replace('uminocelo/', '') }} ↗</strong>
        <p>{{ descriptions[repo.nameWithOwner] || repo.description }}</p>
        <small>{{ repo.primaryLanguage?.name }}　★ {{ repo.stargazerCount }}</small>
      </a>
    </div>
  </section>
  <section class="home-section">
    <div class="section-header"><h2>organizações que administro</h2></div>
    <div v-for="org in organizations" :key="org.login" class="info-line">
      <a :href="'https://github.com/' + org.login">{{ org.name }} ↗</a>
      <RouterLink v-if="org.article" class="section-link" :to="org.article">por que criei o Atlana →</RouterLink>
    </div>
  </section>
</template>
