<script setup>
import { watch } from 'vue'
import { RouterLink, RouterView, useRoute, useRouter } from 'vue-router'
import AppIcon from '@/components/AppIcon.vue'
import ShareBox from '@/components/ShareBox.vue'
import { newList, state } from '@/store'
import { isDark, toggleTheme } from '@/theme'
import { t } from '@/i18n'
import { canShare, shareOpen, shareSource } from '@/toolbar'

const route = useRoute()
const router = useRouter()
const on = (prefix) => route.path.startsWith(prefix)

// The share panel belongs to the page it was opened on.
watch(() => route.fullPath, () => (shareOpen.value = false))

function startNewList() {
  const n = state.items.length
  if (!n) return
  if (confirm(t('nav.confirmNewList', { n }))) {
    newList()
    router.push('/')
  }
}
</script>

<template>
  <header class="top">
    <nav class="bar" :aria-label="t('nav.toolbar')">
      <div class="side">
        <RouterLink to="/" class="logo" :title="t('app.name')" :aria-label="t('app.name')">
          <img src="/favicon.svg" alt="" width="36" height="36" />
        </RouterLink>
        <button type="button" class="round" :title="t('nav.newList')" :aria-label="t('nav.newList')" :disabled="!state.items.length" @click="startNewList">
          <AppIcon name="newList" />
        </button>
        <RouterLink to="/" class="round" :class="{ active: route.path === '/' }" :title="t('nav.myList')" :aria-label="t('nav.myList')">
          <AppIcon name="checklist" />
        </RouterLink>
      </div>
      <div class="side">
        <button
          type="button"
          class="round"
          :title="t(isDark ? 'nav.light' : 'nav.dark')"
          :aria-label="t(isDark ? 'nav.light' : 'nav.dark')"
          @click="toggleTheme"
        >
          <!-- Sun in dark mode (to go light), moon in light mode (to go dark). -->
          <AppIcon :name="isDark ? 'sun' : 'moon'" />
        </button>
        <RouterLink to="/aide" class="round" :class="{ active: on('/aide') || on('/a-propos') }" :title="t('nav.help')" :aria-label="t('nav.help')">
          <AppIcon name="help" />
        </RouterLink>
        <RouterLink to="/reglages" class="round" :class="{ active: on('/reglages') }" :title="t('nav.settings')" :aria-label="t('nav.settings')">
          <AppIcon name="gear" />
        </RouterLink>
        <button
          type="button"
          class="round"
          :class="{ active: shareOpen }"
          :title="t(shareSource?.reply ? 'nav.reply' : 'nav.share')"
          :aria-label="t(shareSource?.reply ? 'nav.reply' : 'nav.share')"
          :aria-expanded="shareOpen"
          :disabled="!canShare"
          @click="shareOpen = !shareOpen"
        >
          <AppIcon name="share" />
        </button>
      </div>
    </nav>
  </header>
  <main>
    <ShareBox v-if="shareOpen && canShare" />
    <RouterView />
  </main>
  <footer class="bottom">
    <RouterLink to="/aide">{{ t('nav.help') }}</RouterLink>
    <span aria-hidden="true">·</span>
    <RouterLink to="/a-propos">{{ t('nav.about') }}</RouterLink>
  </footer>
</template>

<style scoped>
.top {
  position: sticky;
  top: 0;
  z-index: 10;
  margin: 0 -1rem 1.25rem;
  padding: 0.5rem 1rem;
  background: var(--bg);
  border-bottom: 1px solid var(--line);
}
.bar {
  max-width: 640px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}
.side {
  display: flex;
  align-items: center;
  gap: 0.1rem;
}
.logo {
  display: flex;
  margin-right: 0.35rem;
  border-radius: 9px;
}
.logo img {
  display: block;
  width: 2.25rem;
  height: 2.25rem;
}
.round {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  padding: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--muted);
  text-decoration: none;
}
.round:hover:not(:disabled) {
  color: var(--text);
  background: var(--line);
}
.round:disabled {
  opacity: 0.35;
  cursor: default;
}
.round.active,
.round.active:hover {
  background: var(--accent);
  color: var(--on-accent);
}
.bottom {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 3rem;
  font-size: 0.85rem;
  color: var(--muted);
}
.bottom a {
  color: var(--muted);
}
.bottom a:hover {
  color: var(--accent);
}
</style>
