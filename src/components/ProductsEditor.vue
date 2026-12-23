<script setup>
import { computed, ref } from 'vue'
import {
  addProduct,
  byName,
  deleteProduct,
  findProductByName,
  renameProduct,
  setProductCategory,
  sortedCategories,
  state,
} from '@/store'

const newName = ref('')
const newCategory = ref('')
const filter = ref('')
const message = ref('')

/** Products grouped by category (in category order), filtered by the search box. */
const groups = computed(() => {
  const q = filter.value.trim().toLocaleLowerCase('fr')
  const shown = state.products.filter((p) => !q || p.name.toLocaleLowerCase('fr').includes(q))
  const known = new Set(state.categories.map((c) => c.id))
  return [
    ...sortedCategories.value.map((c) => ({ id: c.id, name: c.name, products: shown.filter((p) => p.categoryId === c.id) })),
    { id: 'none', name: 'Sans catégorie', products: shown.filter((p) => !known.has(p.categoryId)) },
  ]
    .map((g) => ({ ...g, products: g.products.sort(byName) }))
    .filter((g) => g.products.length)
})

function add() {
  if (findProductByName(newName.value)) {
    message.value = `« ${newName.value.trim()} » existe déjà.`
    return
  }
  if (addProduct(newName.value, newCategory.value || null)) {
    newName.value = ''
    message.value = ''
  }
}

function rename(product, event) {
  if (!renameProduct(product.id, event.target.value)) event.target.value = product.name
}

function remove(product) {
  if (confirm(`Supprimer le produit « ${product.name} » ? Il sera aussi retiré de la liste.`)) deleteProduct(product.id)
}
</script>

<template>
  <section class="card">
    <h2>Produits</h2>

    <form class="row" @submit.prevent="add">
      <input v-model="newName" placeholder="Nouveau produit" aria-label="Nouveau produit" @input="message = ''" />
      <select v-model="newCategory" aria-label="Catégorie du nouveau produit">
        <option value="">Sans catégorie</option>
        <option v-for="c in sortedCategories" :key="c.id" :value="c.id">{{ c.name }}</option>
      </select>
      <button type="submit" :disabled="!newName.trim()">Ajouter</button>
    </form>
    <p v-if="message" class="message">{{ message }}</p>

    <input v-model="filter" class="filter" type="search" placeholder="Rechercher un produit…" aria-label="Rechercher" />

    <p v-if="!groups.length" class="hint">Aucun produit.</p>
    <div v-for="group in groups" :key="group.id" class="group">
      <h3>{{ group.name }}</h3>
      <ul>
        <li v-for="product in group.products" :key="product.id">
          <input :value="product.name" aria-label="Nom du produit" @change="rename(product, $event)" />
          <select
            :value="product.categoryId ?? ''"
            aria-label="Catégorie"
            @change="setProductCategory(product.id, $event.target.value)"
          >
            <option value="">Sans catégorie</option>
            <option v-for="c in sortedCategories" :key="c.id" :value="c.id">{{ c.name }}</option>
          </select>
          <button class="icon danger" title="Supprimer" aria-label="Supprimer" @click="remove(product)">×</button>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.filter {
  width: 100%;
  margin: 1rem 0 0.5rem;
}
.message {
  color: var(--danger);
  font-size: 0.9rem;
  margin: 0.4rem 0 0;
}
.hint {
  color: var(--muted);
}
h3 {
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--accent);
  margin: 1rem 0 0.25rem;
}
ul {
  list-style: none;
  padding: 0;
  margin: 0;
}
li {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.2rem 0;
}
li input {
  flex: 1 1 8rem;
  min-width: 0;
}
li select {
  flex: 0 1 11rem;
  min-width: 0;
}
</style>
