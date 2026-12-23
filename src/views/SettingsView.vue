<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import CategoriesEditor from '@/components/CategoriesEditor.vue'
import BackupEditor from '@/components/BackupEditor.vue'
import ProductsEditor from '@/components/ProductsEditor.vue'
import { state } from '@/store'

const route = useRoute()
const tab = computed(() => route.params.tab || 'produits')
</script>

<template>
  <div class="settings">
    <nav class="tabs" role="tablist" aria-label="Réglages">
      <RouterLink
        to="/reglages/produits"
        role="tab"
        :aria-selected="tab === 'produits'"
        :class="{ active: tab === 'produits' }"
      >
        Produits <span class="badge">{{ state.products.length }}</span>
      </RouterLink>
      <RouterLink
        to="/reglages/categories"
        role="tab"
        :aria-selected="tab === 'categories'"
        :class="{ active: tab === 'categories' }"
      >
        Catégories <span class="badge">{{ state.categories.length }}</span>
      </RouterLink>
      <RouterLink
        to="/reglages/sauvegarde"
        role="tab"
        :aria-selected="tab === 'sauvegarde'"
        :class="{ active: tab === 'sauvegarde' }"
      >
        Sauvegarde
      </RouterLink>
    </nav>

    <ProductsEditor v-if="tab === 'produits'" role="tabpanel" />
    <CategoriesEditor v-else-if="tab === 'categories'" role="tabpanel" />
    <BackupEditor v-else role="tabpanel" />
  </div>
</template>

<style scoped>
.tabs {
  display: flex;
  border-bottom: 2px solid var(--line);
  margin-bottom: 1rem;
}
.tabs a {
  flex: 1;
  text-align: center;
  white-space: nowrap;
  padding: 0.6rem 0.25rem;
  font-size: 0.95rem;
  color: var(--muted);
  text-decoration: none;
  font-weight: 600;
  border-bottom: 3px solid transparent;
  margin-bottom: -2px;
}
.tabs a:hover {
  color: var(--text);
}
.tabs a.active {
  color: var(--accent);
  border-bottom-color: var(--accent);
}
.badge {
  display: inline-block;
  min-width: 1.3rem;
  padding: 0 0.35rem;
  margin-left: 0.2rem;
  border-radius: 999px;
  background: var(--line);
  color: var(--muted);
  font-size: 0.75rem;
  font-weight: 600;
  line-height: 1.4rem;
}
.tabs a.active .badge {
  background: var(--accent);
  color: var(--on-accent);
}
</style>
