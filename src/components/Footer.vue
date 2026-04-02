<script setup>
import { useI18n } from '../composables/useI18n.js'

const { t } = useI18n()
</script>

<template>
  <footer class="border-t border-dark-500/50 py-8 mt-20">
    <div class="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-dark-200">
<span>&copy; {{ new Date().getFullYear() }} Tato Sheriff Studio. {{ t('footer.rights') }}.</span>
      <div class="flex items-center gap-4">
        <a
          href="https://instagram.com/tatosheriffstudio"
          target="_blank"
          rel="noopener"
          class="hover:text-sea-400 transition-colors"
        >
          Instagram
        </a>
        <a
          href="https://wa.me/351914858247"
          target="_blank"
          rel="noopener"
          class="hover:text-sea-400 transition-colors"
        >
          WhatsApp
        </a>
      </div>
    </div>
  </footer>
</template>
