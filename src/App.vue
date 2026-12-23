<script setup>
import { RouterLink, RouterView, useRoute } from 'vue-router'
import AppIcon from '@/components/AppIcon.vue'
import { isDark, toggleTheme } from '@/theme'

const route = useRoute()
const on = (prefix) => route.path.startsWith(prefix)
</script>

<template>
  <header class="top">
    <h1><RouterLink to="/">Épicerie</RouterLink></h1>
    <nav>
      <RouterLink to="/" class="list-link">Liste</RouterLink>
      <button
        type="button"
        class="round"
        :title="isDark ? 'Passer au mode clair' : 'Passer au mode sombre'"
        :aria-label="isDark ? 'Passer au mode clair' : 'Passer au mode sombre'"
        @click="toggleTheme"
      >
        <!-- Sun in dark mode (to go light), moon in light mode (to go dark). -->
        <AppIcon :name="isDark ? 'sun' : 'moon'" />
      </button>
      <RouterLink to="/aide" class="round" :class="{ active: on('/aide') || on('/a-propos') }" title="Aide" aria-label="Aide">
        <AppIcon name="help" />
      </RouterLink>
      <RouterLink to="/reglages" class="round" :class="{ active: on('/reglages') }" title="Réglages" aria-label="Réglages">
        <AppIcon name="gear" :size="24" />
      </RouterLink>
    </nav>
  </header>
  <main>
    <RouterView />
  </main>
  <footer class="bottom">
    <RouterLink to="/aide">Aide</RouterLink>
    <span aria-hidden="true">·</span>
    <RouterLink to="/a-propos">À propos</RouterLink>
  </footer>
</template>

<style scoped>
.top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.75rem 0;
  margin-bottom: 1.25rem;
  border-bottom: 1px solid var(--line);
}
h1 {
  margin: 0;
  font-size: 1.5rem;
}
h1 a {
  color: var(--accent);
  text-decoration: none;
}
nav {
  display: flex;
  align-items: center;
  gap: 0.15rem;
}
nav a,
nav button {
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  color: var(--text);
  text-decoration: none;
}
.list-link {
  padding: 0.4rem 0.85rem;
  margin-right: 0.15rem;
}
.round {
  width: 2.5rem;
  height: 2.5rem;
  padding: 0;
  background: transparent;
  color: var(--muted) !important;
}
.round:hover {
  color: var(--text) !important;
  background: var(--line);
}
.list-link.router-link-exact-active,
.round.active {
  background: var(--accent);
  color: var(--on-accent) !important;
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
