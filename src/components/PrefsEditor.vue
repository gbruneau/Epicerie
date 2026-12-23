<script setup>
// Settings › Préférences: the interface language and how the list is ordered.
import { computed } from 'vue'
import { LANGUAGES, detectedLang, langChoice, setLang, t } from '@/i18n'
import { setCompletedLast, state } from '@/store'

const language = computed({ get: () => langChoice.value, set: setLang })
</script>

<template>
  <div class="prefs">
    <section class="card">
      <h3><label for="language">{{ t('prefs.language') }}</label></h3>
      <select id="language" v-model="language">
        <option value="">{{ t('prefs.languageAuto', { name: LANGUAGES[detectedLang] }) }}</option>
        <option v-for="(name, code) in LANGUAGES" :key="code" :value="code" :lang="code">{{ name }}</option>
      </select>
      <p class="hint">{{ t('prefs.languageHint') }}</p>
    </section>

    <section class="card">
      <h3>{{ t('prefs.list') }}</h3>
      <label class="option">
        <input type="checkbox" :checked="state.completedLast" @change="setCompletedLast($event.target.checked)" />
        <span>{{ t('prefs.completedLast') }}</span>
      </label>
      <p class="hint">{{ t('prefs.completedLastHint') }}</p>
    </section>
  </div>
</template>

<style scoped>
h3 {
  margin: 0 0 0.5rem;
}
select {
  width: 100%;
}
.card + .card {
  margin-top: 1rem;
}
.option {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  cursor: pointer;
}
.option input {
  width: 1.25rem;
  height: 1.25rem;
  flex: none;
  accent-color: var(--accent);
}
.hint {
  color: var(--muted);
  font-size: 0.9rem;
}
</style>
