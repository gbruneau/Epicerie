<script setup>
import AppIcon from '@/components/AppIcon.vue'
import CategoryDialog from '@/components/CategoryDialog.vue'
import NewProductDialog from '@/components/NewProductDialog.vue'
import { onBeforeUnmount, ref } from 'vue'
import { t } from '@/i18n'
import {
  addProduct,
  findProductByName,
  moveCategory,
  moveCategoryTo,
  productCount,
  setCategorySort,
  sortedCategories,
  state,
} from '@/store'

// Dialogs: a category to edit ('new' for a new one), or a category to add a product to.
const editing = ref(null)
const addingTo = ref(null)

function addTo({ name, categoryId }) {
  if (!findProductByName(name)) addProduct(name, categoryId)
  addingTo.value = null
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
      <legend>{{ t('cat.order') }}</legend>
      <label>
        <input type="radio" :checked="state.categorySort === 'alpha'" @change="setCategorySort('alpha')" />
        {{ t('cat.alpha') }}
      </label>
      <label>
        <input type="radio" :checked="state.categorySort === 'custom'" @change="setCategorySort('custom')" />
        {{ t('cat.custom') }}
      </label>
    </fieldset>
    <p v-if="state.categorySort === 'custom'" class="hint">
      {{ t('cat.dragHint') }}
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
          :title="t('cat.move', { name: category.name })"
          :aria-label="t('cat.moveAria', { name: category.name })"
          @pointerdown="startDrag($event, category)"
          @keydown.up="keyMove($event, category, -1)"
          @keydown.down="keyMove($event, category, 1)"
        >
          <AppIcon name="grip" :size="20" />
        </button>
        <button type="button" class="cat" @click="editing = category">
          <span class="cat__name">{{ category.name }}</span>
          <span class="count" :title="t('cat.count', { n: productCount(category.id) })">{{ productCount(category.id) }}</span>
        </button>
        <button
          type="button"
          class="icon add"
          :title="t('cat.addProduct', { name: category.name })"
          :aria-label="t('cat.addProduct', { name: category.name })"
          @click="addingTo = category"
        >
          <AppIcon name="add" :size="20" />
        </button>
        <button
          type="button"
          class="icon"
          :title="t('cat.edit', { name: category.name })"
          :aria-label="t('cat.edit', { name: category.name })"
          @click="editing = category"
        >
          <AppIcon name="pencil" :size="18" />
        </button>
      </li>
    </TransitionGroup>

    <button type="button" class="with-icon" @click="editing = 'new'">
      <AppIcon name="add" :size="20" /> {{ t('cat.new') }}
    </button>

    <CategoryDialog v-if="editing" :category="editing === 'new' ? null : editing" @close="editing = null" />
    <NewProductDialog
      v-if="addingTo"
      name=""
      :category-id="addingTo.id"
      :to-list="false"
      @add="addTo"
      @cancel="addingTo = null"
    />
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
.sort input {
  accent-color: var(--accent);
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
.cat {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.55rem 0.4rem;
  border: none;
  background: none;
  color: var(--text);
  font: inherit;
  text-align: left;
  cursor: pointer;
  border-radius: 8px;
}
.cat:hover {
  background: var(--line);
}
.cat__name {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}
.icon.add {
  color: var(--accent);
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
