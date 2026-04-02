<script setup>
import { useI18n } from '../composables/useI18n.js'

const { t } = useI18n()
</script>

<template>
  <section class="pt-28 pb-16 px-6">
    <div class="max-w-5xl mx-auto">
      <h2 class="font-heading text-4xl md:text-5xl font-bold text-sea-400 mb-16 text-center">
        {{ t('about.title') }}
      </h2>

      <div class="grid md:grid-cols-2 gap-12 items-start">
        <div class="rounded-2xl overflow-hidden">
          <img
            src="/images/about/tato-profile.jpg"
            alt="Tato Sheriff"
            class="w-full h-auto object-cover aspect-[3/4]"
          />
        </div>

        <div class="space-y-6">
          <p
            v-for="(paragraph, i) in t('about.bio')"
            :key="i"
            class="text-lg leading-relaxed text-dark-100"
          >
            {{ paragraph }}
          </p>

          <div class="border-t border-dark-500/50 pt-6">
            <h3 class="font-heading text-2xl text-sea-300 mb-3">{{ t('about.technique') }}</h3>
            <p class="text-dark-200 leading-relaxed">
              {{ t('about.techniqueText') }}
            </p>
          </div>

          <blockquote class="border-l-4 border-sea-500 pl-4 italic text-sea-200 font-heading text-xl">
            "{{ t('home.tagline') }}"
          </blockquote>
        </div>
      </div>
    </div>
  </section>
</template>
