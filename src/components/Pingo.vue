<script setup>
defineProps({ power: String, sleeping: Boolean })
</script>

<template>
  <svg viewBox="-4 -5 40 33" shape-rendering="crispEdges" aria-hidden="true">
    <path fill="#24333f" d="M5 24h22v2H5z"/>
    <path :fill="power === 'digital' ? '#c53fc5' : '#22c7c7'" d="M5 4h3v3h3v3h10V7h3V4h3v10h2v6h-3v2h-3v2h-4v-2h-6v2H9v-2H6v-2H3v-6h2z"/>
    <path fill="#07090c" d="M8 13h16v6H8z"/>
    <path v-if="sleeping" fill="white" d="M10 16h4v1h-4zm8 0h4v1h-4z"/>
    <path v-else fill="white" d="M11 14h2v3h-2zm8 0h2v3h-2z"/>
    <path v-if="power === 'crown'" fill="#d8c21a" d="M10 1l3 3 3-6 3 6 3-3v7H10z"/>
    <path v-if="power === 'dual'" stroke="white" stroke-width="2" d="M-3 7l8 16M35 7l-8 16"/>
    <path v-if="power === 'dual'" stroke="#d8c21a" stroke-width="2" d="M-1 21l7-4m20 0 7 4"/>
    <path v-if="sleeping" fill="none" stroke="white" d="M28 -3h5l-5 5h5"/>
  </svg>
</template>
