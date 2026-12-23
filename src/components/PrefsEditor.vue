<script setup>
// Settings › Préférences: the interface language.
import { computed } from 'vue'
import { LANGUAGES, detectedLang, langChoice, setLang, t } from '@/i18n'

const language = computed({ get: () => langChoice.value, set: setLang })
</script>

<template>
  <section class="card">
    <h3><label for="language">{{ t('prefs.language') }}</label></h3>
    <select id="language" v-model="language">
      <option value="">{{ t('prefs.languageAuto', { name: LANGUAGES[detectedLang] }) }}</option>
      <option v-for="(name, code) in LANGUAGES" :key="code" :value="code" :lang="code">{{ name }}</option>
    </select>
    <p class="hint">{{ t('prefs.languageHint') }}</p>
  </section>
</template>

<style scoped>
h3 {
  margin: 0 0 0.5rem;
}
select {
  width: 100%;
}
.hint {
  color: var(--muted);
  font-size: 0.9rem;
}
</style>
