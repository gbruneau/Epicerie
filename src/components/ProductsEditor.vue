<script setup>
import AppIcon from '@/components/AppIcon.vue'
import { matchScore } from '@/search'
import { computed, nextTick, ref } from 'vue'
import { t } from '@/i18n'
import {
  addOne,
  addProduct,
  byName,
  deleteProduct,
  findProductByName,
  listQuantity,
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
  const q = filter.value.trim()
  const shown = state.products.filter((p) => !q || matchScore(p.name, q))
  const known = new Set(state.categories.map((c) => c.id))
  return [
    ...sortedCategories.value.map((c) => ({ id: c.id, name: c.name, products: shown.filter((p) => p.categoryId === c.id) })),
    { id: 'none', name: t('common.noCategory'), products: shown.filter((p) => !known.has(p.categoryId)) },
  ]
    .map((g) => ({ ...g, products: g.products.sort(byName) }))
    .filter((g) => g.products.length)
})

function add() {
  if (findProductByName(newName.value)) {
    message.value = t('prod.exists', { name: newName.value.trim() })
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
    editError.value = t('np.empty')
    return
  }
  if (name !== product.name && !renameProduct(product.id, name)) {
    editError.value = t('prod.exists', { name })
    return
  }
  setProductCategory(product.id, editCategory.value)
  editId.value = null
}

function remove(product) {
  if (confirm(t('prod.confirmDelete', { name: product.name }))) deleteProduct(product.id)
}
</script>

<template>
  <section class="card">
    <form class="row" @submit.prevent="add">
      <input v-model="newName" :placeholder="t('prod.newPh')" :aria-label="t('prod.newPh')" @input="message = ''" />
      <select v-model="newCategory" :aria-label="t('prod.newCategory')">
        <option value="">{{ t('common.noCategory') }}</option>
        <option v-for="c in sortedCategories" :key="c.id" :value="c.id">{{ c.name }}</option>
      </select>
      <button type="submit" :disabled="!newName.trim()">{{ t('common.add') }}</button>
    </form>
    <p v-if="message" class="message">{{ message }}</p>

    <input v-model="filter" class="filter" type="search" :placeholder="t('prod.search')" :aria-label="t('prod.searchAria')" />

    <p v-if="!groups.length" class="hint">{{ t('prod.none') }}</p>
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
            <input v-model="editName" :aria-label="t('prod.nameAria')" @input="editError = ''" />
            <div class="edit__row">
              <select v-model="editCategory" :aria-label="t('np.category')">
                <option value="">{{ t('common.noCategory') }}</option>
                <option v-for="c in sortedCategories" :key="c.id" :value="c.id">{{ c.name }}</option>
              </select>
              <button type="submit">{{ t('common.save') }}</button>
              <button type="button" class="secondary" @click="cancelEdit">{{ t('common.cancel') }}</button>
            </div>
            <p v-if="editError" class="message">{{ editError }}</p>
          </form>
          <template v-else>
            <span class="name">
              {{ product.name }}
              <span v-if="listQuantity(product.id)" class="on-list" :title="t('prod.onList', { q: listQuantity(product.id) })">
                <AppIcon name="cart" :size="14" /> {{ listQuantity(product.id) }}
              </span>
            </span>
            <button
              class="icon add"
              :title="t('prod.addToList', { name: product.name })"
              :aria-label="t('prod.addToList', { name: product.name })"
              @click="addOne(product.id)"
            >
              <AppIcon name="add" :size="20" />
            </button>
            <button
              class="icon"
              :title="t('prod.edit', { name: product.name })"
              :aria-label="t('prod.edit', { name: product.name })"
              @click="startEdit(product)"
            >
              <AppIcon name="pencil" :size="18" />
            </button>
            <button
              class="icon danger"
              :title="t('prod.deleteAria', { name: product.name })"
              :aria-label="t('prod.deleteAria', { name: product.name })"
              @click="remove(product)"
            >
              <AppIcon name="close" :size="18" />
            </button>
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
.on-list {
  display: inline-flex;
  align-items: center;
  gap: 0.15rem;
  margin-left: 0.35rem;
  padding: 0.05rem 0.45rem;
  border-radius: 999px;
  background: var(--accent);
  color: var(--on-accent);
  font-size: 0.75rem;
  font-weight: 600;
  vertical-align: 1px;
}
.icon.add {
  color: var(--accent);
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
