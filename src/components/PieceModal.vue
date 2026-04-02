<script setup>
import { useI18n } from '../composables/useI18n.js'

const { t } = useI18n()

const props = defineProps({
  piece: { type: Object, required: true },
})

const emit = defineEmits(['close'])

function onOverlayClick(e) {
  if (e.target === e.currentTarget) emit('close')
}
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
        @click="onOverlayClick"
        @keydown.escape="emit('close')"
      >
        <div class="relative bg-dark-600 rounded-3xl overflow-hidden max-w-lg w-full shadow-2xl">
          <button
            @click="emit('close')"
            class="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-dark-700/80 text-dark-100 hover:text-white hover:bg-dark-500 transition-colors cursor-pointer"
            :aria-label="t('modal.close')"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <img
            :src="piece.image"
            :alt="`Pieza ${piece.id}`"
            class="w-full max-h-[70vh] object-cover"
          />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
