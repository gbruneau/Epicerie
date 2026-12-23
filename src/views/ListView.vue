<script setup>
import { computed, ref } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import CategoryProductsDialog from '@/components/CategoryProductsDialog.vue'
import NewProductDialog from '@/components/NewProductDialog.vue'
import { ownGroups } from '@/share'
import { registerShare } from '@/toolbar'
import { clearFilter, filterActive, isShown, showProductCategory } from '@/filter'
import { searchProducts } from '@/search'
import { t } from '@/i18n'
import {
  addItem,
  addProduct,
  clearDone,
  findProductByName,
  groupedItems,
  onList,
  removeItem,
  state,
} from '@/store'

const name = ref('')
// The category whose products are shown in a dialog (the + of a category heading).
const browsing = ref(null)
// A name that is not a product yet opens the new product dialog. The
// category chosen last time is offered first.
const newName = ref(null)
const LAST_CATEGORY = 'epicerie:derniere-categorie'
const lastCategory = ref(sessionStorage.getItem(LAST_CATEGORY) ?? '')
const nameInput = ref(null)

const match = computed(() => (name.value.trim() ? findProductByName(name.value) : null))
// Suggestions under the box: accents, capitals and apostrophes don't matter.
const suggestions = computed(() => (name.value.trim() ? searchProducts(state.products, name.value, 8) : []))
const highlighted = ref(-1)
const showSuggestions = ref(false)
const listOpen = computed(() => showSuggestions.value && suggestions.value.length > 0 && !(suggestions.value.length === 1 && match.value))

// Read on every keystroke: v-model waits until an Android keyboard commits the word.
function typed(event) {
  name.value = event.target.value
  showSuggestions.value = true
  highlighted.value = -1
}

// Arrow keys move through the suggestions; -1 means back to what was typed.
function moveHighlight(step) {
  if (!listOpen.value) return
  const n = suggestions.value.length
  const next = highlighted.value + step
  highlighted.value = next < -1 ? n - 1 : next >= n ? -1 : next
}

function pick(product) {
  addItem(product.id)
  showProductCategory(product)
  name.value = ''
  showSuggestions.value = false
  highlighted.value = -1
  nameInput.value?.focus()
}
// The categories chosen with the toolbar's filter button (all when none).
const shownGroups = computed(() => groupedItems.value.filter((g) => isShown(g.id)))
const shownRows = computed(() => shownGroups.value.flatMap((g) => g.rows))
const hiddenCount = computed(() => state.items.length - shownRows.value.length)
const doneCount = computed(() => shownRows.value.filter((r) => r.item.done).length)
const leftCount = computed(() => shownRows.value.length - doneCount.value)

registerShare({ groups: ownGroups, enabled: () => shownRows.value.length > 0 })

function add() {
  if (listOpen.value && highlighted.value >= 0) return pick(suggestions.value[highlighted.value])
  if (!name.value.trim()) return
  showSuggestions.value = false
  if (match.value) return addAndClear(match.value)
  newName.value = name.value
}

function addAndClear(product) {
  addItem(product.id)
  showProductCategory(product)
  name.value = ''
  nameInput.value?.focus()
}

function addNew({ name: productName, categoryId }) {
  const product = addProduct(productName, categoryId)
  if (categoryId) {
    lastCategory.value = categoryId
    sessionStorage.setItem(LAST_CATEGORY, categoryId)
  }
  newName.value = null
  if (product) addAndClear(product)
}

function cancelNew() {
  newName.value = null
  nameInput.value?.focus()
}
</script>

<template>
  <section>
    <form class="add" @submit.prevent="add">
      <div class="add__box">
        <input
          ref="nameInput"
          :value="name"
          :placeholder="t('list.addPh')"
          :aria-label="t('list.addAria')"
          autocomplete="off"
          role="combobox"
          aria-autocomplete="list"
          aria-controls="suggestions"
          :aria-expanded="listOpen"
          :aria-activedescendant="highlighted >= 0 ? 'suggestion-' + highlighted : undefined"
          @input="typed($event)"
          @focus="showSuggestions = true"
          @blur="showSuggestions = false"
          @keydown.down.prevent="moveHighlight(1)"
          @keydown.up.prevent="moveHighlight(-1)"
          @keydown.esc="showSuggestions = false"
        />
        <ul v-if="listOpen" id="suggestions" class="suggestions" role="listbox">
          <li
            v-for="(product, i) in suggestions"
            :id="'suggestion-' + i"
            :key="product.id"
            role="option"
            :aria-selected="i === highlighted"
            :class="{ highlighted: i === highlighted }"
            @mousedown.prevent="pick(product)"
          >
            <span>{{ product.name }}</span>
            <small v-if="onList(product.id)">{{ t('list.onList') }}</small>
          </li>
        </ul>
      </div>
      <button type="submit" :disabled="!name.trim()">{{ t('common.add') }}</button>
    </form>

    <NewProductDialog
      v-if="newName !== null"
      :name="newName"
      :category-id="lastCategory"
      @add="addNew"
      @cancel="cancelNew"
    />

    <p v-if="filterActive" class="filtered">
      <AppIcon name="filter" :size="18" />
      <span>{{ t('filter.banner', { n: hiddenCount }) }}</span>
      <button type="button" class="link" @click="clearFilter">{{ t('filter.clear') }}</button>
    </p>

    <p v-if="filterActive && groupedItems.length && !shownGroups.length" class="empty">{{ t('filter.nothing') }}</p>
    <p v-if="!groupedItems.length" class="empty">
      {{ t('list.empty') }}
    </p>

    <div v-for="group in shownGroups" :key="group.id" class="group">
      <h2>
        <span>{{ group.name }}</span>
        <button
          type="button"
          class="icon add"
          :title="t('cp.open', { name: group.name })"
          :aria-label="t('cp.open', { name: group.name })"
          @click="browsing = group"
        >
          <AppIcon name="add" :size="20" />
        </button>
      </h2>
      <ul>
        <li v-for="{ item, product } in group.rows" :key="item.id" :class="{ done: item.done }">
          <label class="item">
            <input v-model="item.done" type="checkbox" />
            <span class="item__name">{{ product.name }}</span>
          </label>
          <input
            :value="item.quantity"
            @input="item.quantity = $event.target.value"
            class="item__qty"
            :placeholder="t('common.qty')"
            :aria-label="t('common.quantity')"
          />
          <button class="icon" :title="t('list.remove')" :aria-label="t('list.remove')" @click="removeItem(item.id)">
            <AppIcon name="close" :size="18" />
          </button>
        </li>
      </ul>
    </div>

    <CategoryProductsDialog v-if="browsing" :category-id="browsing.id" :name="browsing.name" @close="browsing = null" />

    <footer v-if="state.items.length" class="summary">
      <span>{{ t('common.summary', { left: leftCount, done: doneCount }) }}</span>
      <button v-if="doneCount" class="secondary with-icon" @click="clearDone">
        <AppIcon name="sweep" :size="18" /> {{ t('list.clearDone') }}
      </button>
    </footer>
  </section>
</template>

<style scoped>
.add {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}
.add__box {
  position: relative;
  flex: 1 1 12rem;
}
.add__box input {
  width: 100%;
}
.suggestions {
  position: absolute;
  z-index: 5;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  margin: 0;
  padding: 0.3rem;
  list-style: none;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 10px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
}
.suggestions li {
  border: none;
  min-height: 0;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.55rem 0.7rem;
  border-radius: 7px;
  cursor: pointer;
}
.suggestions li:hover,
.suggestions li.highlighted {
  background: color-mix(in srgb, var(--accent) 14%, var(--surface));
}
.suggestions small {
  color: var(--muted);
  font-size: 0.8rem;
  white-space: nowrap;
}
.group + .group {
  margin-top: 1.25rem;
}
.filtered {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  margin: 0 0 1rem;
  padding: 0.45rem 0.7rem;
  border-radius: 10px;
  background: var(--surface);
  border: 1px solid var(--accent);
  color: var(--accent);
  font-size: 0.9rem;
}
.filtered span {
  flex: 1;
}
.filtered .link {
  background: none;
  border: none;
  padding: 0.2rem;
  color: var(--accent);
  font: inherit;
  font-weight: 600;
  text-decoration: underline;
  cursor: pointer;
}
h2 {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--accent);
  border-bottom: 2px solid var(--accent);
  padding-bottom: 0.1rem;
  margin: 0 0 0.25rem;
}
h2 .icon.add {
  color: var(--accent);
  margin: -0.3rem 0 -0.2rem;
}
ul {
  list-style: none;
  margin: 0;
  padding: 0;
}
li {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.35rem 0;
  border-bottom: 1px solid var(--line);
}
.item {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  min-height: 2.25rem;
}
.item input {
  width: 1.3rem;
  height: 1.3rem;
  accent-color: var(--accent);
}
.done .item__name {
  text-decoration: line-through;
  color: var(--muted);
}
.item__qty {
  width: 5rem;
  padding: 0.3rem 0.5rem;
  text-align: center;
}
.summary {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  margin-top: 1.5rem;
  color: var(--muted);
  font-size: 0.9rem;
}
.empty {
  color: var(--muted);
  text-align: center;
  padding: 2rem 0;
}
</style>
