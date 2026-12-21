<script setup>
import { ref } from 'vue'

const menu = ref(null)
const stage = ref(0)
const hints = ['Um ovo digital. Toque para chocar.', 'Pingo encontrou um menu. Abrir?', 'Pingo encontrou um menu. Abrir?', 'Revisitar o mundo secreto']
</script>

<template>
  <button class="companion" :aria-label="hints[stage]" :title="hints[stage]"
    @click="stage ? menu.showModal() : stage++">
    <svg viewBox="0 0 32 28" aria-hidden="true" shape-rendering="crispEdges">
      <path fill="#24333f" d="M5 24h22v2H5z"/>
      <g v-if="!stage">
        <path fill="#defafa" d="M13 4h6v2h3v4h2v5h2v6h-2v2h-3v1H11v-1H8v-2H6v-6h2v-5h2V6h3z"/>
        <path fill="currentColor" d="M10 10h4v4h-4zm8 6h6v4h-6zm-9 3h3v3H9z"/>
      </g>
      <g v-else>
        <path fill="currentColor" d="M5 4h3v3h3v3h10V7h3V4h3v10h2v6h-3v2h-3v2h-4v-2h-6v2H9v-2H6v-2H3v-6h2z"/>
        <path fill="#07090c" d="M8 13h16v6H8z"/>
        <path fill="white" d="M11 14h2v3h-2zm8 0h2v3h-2z"/>
      </g>
      <path fill="#d8c21a" d="M28 0h1v2h2v1h-2v2h-1V3h-2V2h2z"/>
    </svg>
    {{ stage ? 'pingo ▸' : '???' }}
  </button>
  <dialog ref="menu" class="secret">
    <form method="dialog"><button aria-label="Fechar">×</button></form>
    <p class="hero-kicker">PINGO / LV. 0{{ stage }}</p>
    <template v-if="stage < 3">
      <h2>Menu de sistema</h2>
      <p>{{ stage === 1 ? 'Pingo trouxe um item do mundo digital.' : 'Uma fechadura apareceu entre os mundos.' }}</p>
      <button v-if="stage === 1" @click="stage++">◇ Equipar chave de luz</button>
      <button v-else @click="stage++">⚿ Abrir passagem</button>
    </template>
    <template v-else>
      <h2>✧ Ilha dos pixels</h2>
      <p>Você e Pingo encontraram um mundo escondido. O céu daqui tem as cores do topo do site.</p>
      <svg viewBox="0 0 160 68" role="img" aria-label="Ilha flutuante sob uma aurora colorida" shape-rendering="crispEdges">
        <rect width="160" height="68" fill="#07090c"/>
        <g v-for="(color, i) in ['gray','yellow','cyan','green','magenta','red','blue']"
           :key="color" :fill="'var(--smpte-' + color + ')'">
          <rect :x="i * 23" width="23" :height="8 + (i * 7) % 12" opacity=".35"/>
          <rect :x="i * 23 + 9" :y="23 + (i * 11) % 31" width="2" height="2"/>
        </g>
        <path fill="#35526b" d="M47 39h66v5h-9v6h-8v4H86v7H74v-5H63v-6h-8v-6h-8z"/>
        <path fill="#22c7c7" d="M47 38h66v4H47zM60 42h4v13h-4zm32 0h3v6h-3z"/>
        <path fill="#d8c21a" d="M75 38V24h3v-4h6v4h3v14z"/>
        <path fill="#07090c" d="M79 26h4v4h-1v4h-2v-4h-1z"/>
        <path fill="#2dbd4f" d="M54 38v-6h4v-6h4v6h4v6zm41 0v-5h3v-4h3v4h3v5z"/>
      </svg>
      <button @click="stage = 0; menu.close()">Voltar ao ovo</button>
    </template>
  </dialog>
</template>
