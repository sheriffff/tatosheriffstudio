import { ref } from 'vue'
import es from '../i18n/es.js'
import en from '../i18n/en.js'

const messages = { es, en }
const locale = ref('es')

export function useI18n() {
  function t(key) {
    const keys = key.split('.')
    let result = messages[locale.value]
    for (const k of keys) {
      result = result?.[k]
    }
    return result ?? key
  }

  function toggleLocale() {
    locale.value = locale.value === 'es' ? 'en' : 'es'
  }

  return { locale, t, toggleLocale }
}
