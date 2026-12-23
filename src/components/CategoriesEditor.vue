<script setup>
import { onBeforeUnmount, ref } from 'vue'
import {
  addCategory,
  deleteCategory,
  moveCategory,
  moveCategoryTo,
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

// ---- Drag and drop (mouse, touch and pen, via pointer events) ------------
// Grab a row by its handle (⠿) and move it; the list reorders as you go.
// The handle also works from the keyboard with the up and down arrows.

const list = ref(null)
const dragId = ref(null)
let lastY = 0
let scrollTimer = null

function startDrag(event, category) {
  if (event.button > 0) return
  event.preventDefault()
  dragId.value = category.id
  lastY = event.clientY
  // Listen on the window: the row moves in the page as it is reordered, and
  // the browser stops sending events to an element that has moved.
  addEventListener('pointermove', onDrag)
  addEventListener('pointerup', endDrag)
  addEventListener('pointercancel', endDrag)
  scrollTimer = setInterval(autoScroll, 16)
}

function onDrag(event) {
  if (!dragId.value) return
  lastY = event.clientY
  reorder()
}

/** Puts the dragged row where the pointer is: after every other row whose middle is above it. */
function reorder() {
  // offsetTop ignores the slide animation, so rows don't jitter while they move.
  const ol = list.value.$el
  const top = ol.getBoundingClientRect().top
  const rows = [...ol.children].filter((row) => row.dataset.id !== dragId.value)
  const index = rows.filter((row) => top + row.offsetTop + row.offsetHeight / 2 < lastY).length
  moveCategoryTo(dragId.value, index)
}

/** Scrolls the page while dragging near the top or bottom of the screen. */
function autoScroll() {
  const edge = 70
  const speed = lastY < edge ? -(edge - lastY) / 5 : lastY > innerHeight - edge ? (lastY - (innerHeight - edge)) / 5 : 0
  if (speed) {
    scrollBy(0, speed)
    reorder()
  }
}

function endDrag() {
  dragId.value = null
  clearInterval(scrollTimer)
  removeEventListener('pointermove', onDrag)
  removeEventListener('pointerup', endDrag)
  removeEventListener('pointercancel', endDrag)
}

onBeforeUnmount(endDrag)

function keyMove(event, category, delta) {
  moveCategory(category.id, delta)
  // Keep the focus on the moved row's handle.
  requestAnimationFrame(() => list.value.$el.querySelector(`[data-id="${category.id}"] .handle`)?.focus())
  event.preventDefault()
}
</script>

<template>
  <section class="card">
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
      Faites glisser les catégories par la poignée ⠿ pour les placer dans l’ordre de vos allées.
    </p>

    <TransitionGroup ref="list" tag="ol" name="row" :class="{ dragging: dragId }">
      <li
        v-for="category in sortedCategories"
        :key="category.id"
        :data-id="category.id"
        :class="{ lifted: dragId === category.id }"
      >
        <button
          v-if="state.categorySort === 'custom'"
          type="button"
          class="icon handle"
          :title="`Déplacer « ${category.name} »`"
          :aria-label="`Déplacer « ${category.name} » (flèches haut et bas)`"
          @pointerdown="startDrag($event, category)"
          @keydown.up="keyMove($event, category, -1)"
          @keydown.down="keyMove($event, category, 1)"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <circle v-for="(p, n) in [[9, 6], [15, 6], [9, 12], [15, 12], [9, 18], [15, 18]]" :key="n" :cx="p[0]" :cy="p[1]" r="1.6" fill="currentColor" />
          </svg>
        </button>
        <input :value="category.name" aria-label="Nom de la catégorie" @change="rename(category, $event)" />
        <span class="count" :title="`${productCount(category.id)} produit(s)`">{{ productCount(category.id) }}</span>
        <button class="icon danger" title="Supprimer" aria-label="Supprimer" @click="remove(category)">×</button>
      </li>
    </TransitionGroup>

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
  position: relative; /* rows measure their offsetTop from the list */
  padding: 0;
  margin: 0.75rem 0;
}
li {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.25rem 0.25rem;
  border-radius: 10px;
  background: var(--surface);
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

.handle {
  cursor: grab;
  touch-action: none; /* lets a finger drag the row instead of scrolling the page */
  display: flex;
  align-items: center;
  justify-content: center;
}
.dragging,
.dragging * {
  cursor: grabbing;
  user-select: none;
}
li.lifted {
  position: relative;
  z-index: 1;
  box-shadow: 0 6px 18px rgb(0 0 0 / 0.18);
  outline: 2px solid var(--accent);
}
li.lifted .handle {
  color: var(--accent);
}

/* Other rows slide out of the way. */
.row-move {
  transition: transform 0.15s ease;
}
.lifted.row-move {
  transition: none;
}
</style>
