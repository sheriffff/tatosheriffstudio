<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from '../composables/useI18n.js'

const { locale, t, toggleLocale } = useI18n()
const menuOpen = ref(false)

const links = [
  { to: '/', key: 'nav.home' },
  { to: '/obra', key: 'nav.work' },
  { to: '/exposiciones', key: 'nav.exhibitions' },
  { to: '/sobre-mi', key: 'nav.about' },
  { to: '/contacto', key: 'nav.contact' },
]
</script>

<template>
  <nav class="fixed top-0 left-0 right-0 z-50 bg-dark-800/80 backdrop-blur-md border-b border-dark-500/50">
    <div class="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <RouterLink to="/" class="text-2xl text-sea-400 hover:text-sea-300 transition-colors" style="font-family: var(--font-logo)">
        TatoSheriffStudio
      </RouterLink>

      <div class="hidden md:flex items-center gap-8">
        <RouterLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="text-sm tracking-wide text-dark-200 hover:text-sea-400 transition-colors"
          active-class="!text-sea-400"
        >
          {{ t(link.key) }}
        </RouterLink>
      </div>

      <div class="flex items-center gap-4">
        <div class="flex items-center gap-1">
          <button
            @click="locale !== 'es' && toggleLocale()"
            class="text-xl leading-none transition-all duration-200 cursor-pointer"
            :class="locale === 'es' ? 'opacity-100 scale-110' : 'opacity-40 hover:opacity-70'"
            aria-label="Español"
          >🇪🇸</button>
          <button
            @click="locale !== 'en' && toggleLocale()"
            class="text-xl leading-none transition-all duration-200 cursor-pointer"
            :class="locale === 'en' ? 'opacity-100 scale-110' : 'opacity-40 hover:opacity-70'"
            aria-label="English"
          >🇬🇧</button>
        </div>

        <button
          @click="menuOpen = !menuOpen"
          class="md:hidden text-dark-100 cursor-pointer"
          :aria-label="menuOpen ? 'Cerrar menú' : 'Abrir menú'"
        >
          <svg v-if="!menuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <Transition name="fade">
      <div v-if="menuOpen" class="md:hidden bg-dark-800/95 backdrop-blur-md border-t border-dark-500/50">
        <div class="px-6 py-4 flex flex-col gap-4">
          <RouterLink
            v-for="link in links"
            :key="link.to"
            :to="link.to"
            class="text-dark-200 hover:text-sea-400 transition-colors py-2"
            active-class="!text-sea-400"
            @click="menuOpen = false"
          >
            {{ t(link.key) }}
          </RouterLink>
        </div>
      </div>
    </Transition>
  </nav>
</template>
