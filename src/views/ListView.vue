<script setup>
import { computed, ref } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import ShareBox from '@/components/ShareBox.vue'
import { ownGroups } from '@/share'
import {
  addItem,
  addProduct,
  clearDone,
  newList,
  findProductByName,
  groupedItems,
  removeItem,
  sortedCategories,
  state,
} from '@/store'

const name = ref('')
const newCategory = ref('')
const nameInput = ref(null)

const match = computed(() => (name.value.trim() ? findProductByName(name.value) : null))
const isNew = computed(() => name.value.trim() !== '' && !match.value)
const productNames = computed(() => [...state.products].map((p) => p.name).sort((a, b) => a.localeCompare(b, 'fr')))
const doneCount = computed(() => state.items.filter((i) => i.done).length)
const leftCount = computed(() => state.items.length - doneCount.value)

function startNewList() {
  const n = state.items.length
  if (confirm(`Commencer une nouvelle liste ? Les ${n} article(s) de la liste actuelle seront retirés.`)) newList()
}

function add() {
  const product = match.value ?? addProduct(name.value, newCategory.value || null)
  if (!product) return
  addItem(product.id)
  name.value = ''
  nameInput.value?.focus()
}
</script>

<template>
  <section>
    <form class="add" @submit.prevent="add">
      <input
        ref="nameInput"
        v-model="name"
        list="products"
        placeholder="Ajouter un produit…"
        aria-label="Produit à ajouter"
        autocomplete="off"
      />
      <datalist id="products">
        <option v-for="n in productNames" :key="n" :value="n" />
      </datalist>
      <button type="submit" :disabled="!name.trim()">Ajouter</button>
      <label v-if="isNew" class="add__new">
        Nouveau produit, dans la catégorie
        <select v-model="newCategory">
          <option value="">Sans catégorie</option>
          <option v-for="c in sortedCategories" :key="c.id" :value="c.id">{{ c.name }}</option>
        </select>
      </label>
    </form>

    <div v-if="state.items.length" class="toolbar">
      <ShareBox :groups="ownGroups" />
      <button type="button" class="secondary with-icon" @click="startNewList">
        <AppIcon name="newList" :size="18" /> Nouvelle liste
      </button>
    </div>

    <p v-if="!groupedItems.length" class="empty">
      La liste est vide. Ajoutez un produit ci-dessus.
    </p>

    <div v-for="group in groupedItems" :key="group.id" class="group">
      <h2>{{ group.name }}</h2>
      <ul>
        <li v-for="{ item, product } in group.rows" :key="item.id" :class="{ done: item.done }">
          <label class="item">
            <input v-model="item.done" type="checkbox" />
            <span class="item__name">{{ product.name }}</span>
          </label>
          <input
            v-model="item.quantity"
            class="item__qty"
            placeholder="Qté"
            aria-label="Quantité"
          />
          <button class="icon" title="Retirer de la liste" aria-label="Retirer de la liste" @click="removeItem(item.id)">
            <AppIcon name="close" :size="18" />
          </button>
        </li>
      </ul>
    </div>

    <footer v-if="state.items.length" class="summary">
      <span>{{ leftCount }} à acheter · {{ doneCount }} dans le panier</span>
      <button v-if="doneCount" class="secondary with-icon" @click="clearDone">
        <AppIcon name="sweep" :size="18" /> Retirer les articles cochés
      </button>
    </footer>
  </section>
</template>

<style scoped>
.toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: -0.5rem 0 1.25rem;
}
.add {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}
.add input {
  flex: 1 1 12rem;
}
.add__new {
  flex-basis: 100%;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
  color: var(--muted);
}
.group + .group {
  margin-top: 1.25rem;
}
h2 {
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--accent);
  border-bottom: 2px solid var(--accent);
  padding-bottom: 0.25rem;
  margin: 0 0 0.25rem;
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
