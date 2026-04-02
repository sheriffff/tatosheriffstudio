<script setup>
import { useI18n } from '../composables/useI18n.js'
import { exhibitions } from '../data/exhibitions.js'

const { locale, t } = useI18n()
</script>

<template>
  <section class="pt-28 pb-16 px-6">
    <div class="max-w-5xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="font-heading text-4xl md:text-5xl font-bold text-sea-400">
          {{ t('exhibitions.title') }}
        </h2>
        <p class="mt-4 text-dark-200 text-lg">{{ t('exhibitions.subtitle') }}</p>
      </div>

      <div class="grid gap-8 md:grid-cols-3">
        <component
          v-for="expo in exhibitions"
          :key="expo.id"
          :is="expo.link ? 'a' : 'div'"
          v-bind="expo.link ? { href: expo.link, target: '_blank', rel: 'noopener' } : {}"
          class="group block rounded-2xl overflow-hidden bg-dark-600 transition-all duration-300"
          :class="expo.link ? 'hover:ring-2 hover:ring-sea-500/50 cursor-pointer' : 'cursor-default'"
        >
          <div v-if="expo.image" class="aspect-video overflow-hidden">
            <img
              :src="expo.image"
              :alt="expo.name[locale]"
              class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div class="p-6 flex items-center justify-between">
            <h3 class="font-heading text-xl text-dark-50 transition-colors" :class="expo.link ? 'group-hover:text-sea-300' : ''">
              {{ expo.name[locale] }}
            </h3>
            <span v-if="expo.link" class="text-sm text-sea-400 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
              {{ t('exhibitions.visit') }}
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </span>
          </div>
        </component>
      </div>
    </div>
  </section>
</template>
