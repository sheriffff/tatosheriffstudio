<script setup>
import { RouterLink } from 'vue-router'
import { useI18n } from '../composables/useI18n.js'

const { t } = useI18n()
</script>

<template>
  <section class="relative min-h-screen flex items-center justify-center overflow-hidden">
    <div class="absolute inset-0">
      <img
        src="/images/about/tato-hero.jpg"
        alt="Tato Sheriff Studio"
        class="w-full h-full object-cover"
      />
      <div class="absolute inset-0 bg-gradient-to-b from-dark-800/60 via-dark-800/40 to-dark-700"></div>
    </div>

    <div class="relative z-10 text-center px-6 max-w-4xl">
      <h1 class="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-wide" v-html="t('home.tagline')"></h1>
      <p class="mt-6 text-xl md:text-2xl text-white max-w-xl mx-auto whitespace-pre-line">
        {{ t('home.subtitle') }}
      </p>
      <RouterLink
        to="/obra"
        class="inline-block mt-10 px-8 py-3 rounded-full border-2 border-sea-400 text-sea-400 hover:bg-sea-400 hover:text-dark-800 transition-all duration-300 tracking-widest text-sm uppercase"
      >
        {{ t('home.cta') }}
      </RouterLink>
    </div>
  </section>
</template>
