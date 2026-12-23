<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header class="top">
    <h1>Épicerie</h1>
    <nav>
      <RouterLink to="/">Liste</RouterLink>
      <RouterLink to="/reglages">Réglages</RouterLink>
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
  color: var(--accent);
}
nav {
  display: flex;
  gap: 0.25rem;
}
nav a {
  padding: 0.4rem 0.85rem;
  border-radius: 999px;
  color: var(--text);
  text-decoration: none;
}
nav a.router-link-exact-active {
  background: var(--accent);
  color: var(--on-accent);
}
</style>
