<script setup>
import { computed, nextTick, ref } from 'vue'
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

// ---- Editing one product (pencil icon) ----------------------------------

const editId = ref(null)
const editName = ref('')
const editCategory = ref('')
const editError = ref('')

async function startEdit(product) {
  editId.value = product.id
  editName.value = product.name
  editCategory.value = product.categoryId ?? ''
  editError.value = ''
  await nextTick()
  const input = document.querySelector('.edit input')
  input?.focus()
  input?.select()
}

function cancelEdit() {
  editId.value = null
}

function saveEdit(product) {
  const name = editName.value.trim()
  if (!name) {
    editError.value = 'Le nom ne peut pas être vide.'
    return
  }
  if (name !== product.name && !renameProduct(product.id, name)) {
    editError.value = `« ${name} » existe déjà.`
    return
  }
  setProductCategory(product.id, editCategory.value)
  editId.value = null
}

function remove(product) {
  if (confirm(`Supprimer le produit « ${product.name} » ? Il sera aussi retiré de la liste.`)) deleteProduct(product.id)
}
</script>

<template>
  <section class="card">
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
          <form
            v-if="editId === product.id"
            class="edit"
            @submit.prevent="saveEdit(product)"
            @keydown.esc="cancelEdit"
          >
            <input v-model="editName" aria-label="Nom du produit" @input="editError = ''" />
            <div class="edit__row">
              <select v-model="editCategory" aria-label="Catégorie">
                <option value="">Sans catégorie</option>
                <option v-for="c in sortedCategories" :key="c.id" :value="c.id">{{ c.name }}</option>
              </select>
              <button type="submit">Enregistrer</button>
              <button type="button" class="secondary" @click="cancelEdit">Annuler</button>
            </div>
            <p v-if="editError" class="message">{{ editError }}</p>
          </form>
          <template v-else>
            <span class="name">{{ product.name }}</span>
            <button
              class="icon"
              :title="`Modifier « ${product.name} »`"
              :aria-label="`Modifier « ${product.name} »`"
              @click="startEdit(product)"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"
                />
              </svg>
            </button>
            <button
              class="icon danger"
              :title="`Supprimer « ${product.name} »`"
              :aria-label="`Supprimer « ${product.name} »`"
              @click="remove(product)"
            >×</button>
          </template>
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
  gap: 0.25rem;
  padding: 0.15rem 0;
  border-bottom: 1px solid var(--line);
}
.name {
  flex: 1;
  min-width: 0;
  padding: 0.4rem 0;
  overflow-wrap: anywhere;
}
.edit {
  flex: 1;
  display: grid;
  gap: 0.5rem;
  padding: 0.5rem 0 0.6rem;
}
.edit__row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.edit__row select {
  flex: 1 1 10rem;
  min-width: 0;
}
.edit .message {
  margin: 0;
}
</style>
