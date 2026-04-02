<script setup>
import { ref } from 'vue'
import { useI18n } from '../composables/useI18n.js'
import { pieces } from '../data/pieces.js'
import PieceModal from '../components/PieceModal.vue'

const { t } = useI18n()
const selectedPiece = ref(null)
const loaded = ref({})

function onLoad(id) {
  loaded.value = { ...loaded.value, [id]: true }
}
</script>

<template>
  <div>
  <section class="pt-28 pb-16 px-6">
    <div class="max-w-6xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="font-heading text-4xl md:text-5xl font-bold text-sea-400">
          {{ t('work.title') }}
        </h2>
        <p class="mt-4 text-dark-200 text-lg">{{ t('work.subtitle') }}</p>
      </div>

      <div class="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
        <div
          v-for="piece in pieces"
          :key="piece.id"
          class="break-inside-avoid cursor-pointer group"
          @click="selectedPiece = piece"
        >
          <div class="relative rounded-2xl overflow-hidden bg-dark-600">
            <img
              :src="piece.image"
              :alt="`Pieza ${piece.id}`"
              class="w-full h-auto object-cover transition-all duration-700 group-hover:scale-105"
              :class="loaded[piece.id] ? 'opacity-100' : 'opacity-0'"
              @load="onLoad(piece.id)"
            />
          </div>
        </div>
      </div>
    </div>
  </section>

  <PieceModal
    v-if="selectedPiece"
    :piece="selectedPiece"
    @close="selectedPiece = null"
  />
  </div>
</template>
