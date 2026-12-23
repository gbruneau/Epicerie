<script setup>
import { RouterLink, RouterView, useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <header class="top">
    <h1><RouterLink to="/">Épicerie</RouterLink></h1>
    <nav>
      <RouterLink to="/" class="list-link">Liste</RouterLink>
      <RouterLink
        to="/reglages"
        class="gear"
        :class="{ active: route.path.startsWith('/reglages') }"
        title="Réglages"
        aria-label="Réglages"
      >
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.488.488 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"
          />
        </svg>
      </RouterLink>
    </nav>
  </header>
  <main>
    <RouterView />
  </main>
</template>

<style scoped>
.top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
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
  gap: 0.25rem;
}
nav a {
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  color: var(--text);
  text-decoration: none;
}
.list-link {
  padding: 0.4rem 0.85rem;
}
.gear {
  width: 2.5rem;
  height: 2.5rem;
  color: var(--muted);
}
.gear:hover {
  color: var(--text);
  background: var(--line);
}
.list-link.router-link-exact-active,
.gear.active {
  background: var(--accent);
  color: var(--on-accent);
}
</style>
