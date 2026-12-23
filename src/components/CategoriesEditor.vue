<script setup>
import { ref } from 'vue'
import {
  addCategory,
  deleteCategory,
  moveCategory,
  productCount,
  renameCategory,
  setCategorySort,
  sortedCategories,
  state,
} from '@/store'

const newName = ref('')

function add() {
  if (addCategory(newName.value)) newName.value = ''
}

function rename(category, event) {
  if (!renameCategory(category.id, event.target.value)) event.target.value = category.name
}

function remove(category) {
  const n = productCount(category.id)
  const msg = n
    ? `Supprimer « ${category.name} » ? Ses ${n} produit(s) passeront dans « Sans catégorie ».`
    : `Supprimer « ${category.name} » ?`
  if (confirm(msg)) deleteCategory(category.id)
}
</script>

<template>
  <section class="card">
    <h2>Catégories</h2>

    <fieldset class="sort">
      <legend>Ordre des catégories</legend>
      <label>
        <input type="radio" :checked="state.categorySort === 'alpha'" @change="setCategorySort('alpha')" />
        Alphabétique
      </label>
      <label>
        <input type="radio" :checked="state.categorySort === 'custom'" @change="setCategorySort('custom')" />
        Personnalisé
      </label>
    </fieldset>
    <p v-if="state.categorySort === 'custom'" class="hint">
      Placez les catégories dans l’ordre de vos allées avec ▲ et ▼.
    </p>

    <ol>
      <li v-for="(category, i) in sortedCategories" :key="category.id">
        <input :value="category.name" aria-label="Nom de la catégorie" @change="rename(category, $event)" />
        <span class="count" :title="`${productCount(category.id)} produit(s)`">{{ productCount(category.id) }}</span>
        <template v-if="state.categorySort === 'custom'">
          <button class="icon" :disabled="i === 0" title="Monter" aria-label="Monter" @click="moveCategory(category.id, -1)">▲</button>
          <button
            class="icon"
            :disabled="i === sortedCategories.length - 1"
            title="Descendre"
            aria-label="Descendre"
            @click="moveCategory(category.id, 1)"
          >▼</button>
        </template>
        <button class="icon danger" title="Supprimer" aria-label="Supprimer" @click="remove(category)">×</button>
      </li>
    </ol>

    <form class="row" @submit.prevent="add">
      <input v-model="newName" placeholder="Nouvelle catégorie" aria-label="Nouvelle catégorie" />
      <button type="submit" :disabled="!newName.trim()">Ajouter</button>
    </form>
  </section>
</template>

<style scoped>
.sort {
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem;
  border: none;
  padding: 0;
  margin: 0 0 0.5rem;
}
.sort legend {
  font-weight: 600;
  margin-bottom: 0.4rem;
  padding: 0;
}
.sort label {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  cursor: pointer;
}
.hint {
  color: var(--muted);
  font-size: 0.9rem;
  margin: 0 0 0.5rem;
}
ol {
  list-style: none;
  padding: 0;
  margin: 0.75rem 0;
}
li {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.25rem 0;
}
li input {
  flex: 1;
  min-width: 0;
}
.count {
  min-width: 2rem;
  text-align: center;
  font-size: 0.8rem;
  color: var(--muted);
}
</style>
