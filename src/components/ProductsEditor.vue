<script setup>
import AppIcon from '@/components/AppIcon.vue'
import NewProductDialog from '@/components/NewProductDialog.vue'
import ProductDialog from '@/components/ProductDialog.vue'
import { matchScore } from '@/search'
import { computed, ref } from 'vue'
import { t } from '@/i18n'
import {
  addOne,
  addProduct,
  byName,
  findProductByName,
  listQuantity,
  sortedCategories,
  state,
} from '@/store'

const filter = ref('')
// The new product dialog; the category chosen last time is offered first.
const adding = ref(false)
const newCategory = ref('')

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

function add({ name, categoryId }) {
  if (findProductByName(name)) return
  addProduct(name, categoryId)
  newCategory.value = categoryId ?? ''
  adding.value = false
}

// The product being edited in its dialog (pencil, or a tap on the name).
const editing = ref(null)
</script>

<template>
  <section class="card">
    <div class="tools">
      <input :value="filter" class="filter" @input="filter = $event.target.value" type="search" :placeholder="t('prod.search')" :aria-label="t('prod.searchAria')" />
      <button type="button" class="with-icon" @click="adding = true">
        <AppIcon name="add" :size="20" /> {{ t('prod.newBtn') }}
      </button>
    </div>

    <NewProductDialog
      v-if="adding"
      :name="filter"
      :category-id="newCategory"
      :to-list="false"
      @add="add"
      @cancel="adding = false"
    />
    <ProductDialog v-if="editing" :product="editing" @close="editing = null" />

    <p v-if="!groups.length" class="hint">{{ t('prod.none') }}</p>
    <div v-for="group in groups" :key="group.id" class="group">
      <h3>{{ group.name }}</h3>
      <ul>
        <li v-for="product in group.products" :key="product.id">
            <button type="button" class="name" @click="editing = product">
              {{ product.name }}
              <span v-if="listQuantity(product.id)" class="on-list" :title="t('prod.onList', { q: listQuantity(product.id) })">
                <AppIcon name="checklist" :size="14" /> {{ listQuantity(product.id) }}
              </span>
            </button>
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
              @click="editing = product"
            >
              <AppIcon name="pencil" :size="18" />
            </button>

        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.tools {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}
.filter {
  flex: 1 1 10rem;
  min-width: 0;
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
  padding: 0.55rem 0.3rem;
  overflow-wrap: anywhere;
  border: none;
  background: none;
  color: var(--text);
  font: inherit;
  text-align: left;
  cursor: pointer;
  border-radius: 8px;
}
.name:hover {
  background: var(--line);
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
</style>
