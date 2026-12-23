// Category filter of the list (toolbar filter button). Empty = everything
// shown. Saved on the device, so the list reopens filtered the same way.
import { computed, ref, watch } from 'vue'
import { state } from '@/store'

const KEY = 'epicerie:filtre'

function load() {
  try {
    const ids = JSON.parse(localStorage.getItem(KEY))
    return Array.isArray(ids) ? ids.filter((id) => typeof id === 'string') : []
  } catch {
    return []
  }
}

const chosen = ref(load())
watch(chosen, (ids) => localStorage.setItem(KEY, JSON.stringify(ids)))

export const filterOpen = ref(false)

/** The chosen ids that still exist: category ids, and 'none' for "Sans catégorie". */
export const filterIds = computed(() => {
  const known = new Set(['none', ...state.categories.map((c) => c.id)])
  return chosen.value.filter((id) => known.has(id))
})
export const filterActive = computed(() => filterIds.value.length > 0)

export const isShown = (groupId) => !filterActive.value || filterIds.value.includes(groupId)

export function toggleCategory(id) {
  chosen.value = filterIds.value.includes(id) ? filterIds.value.filter((x) => x !== id) : [...filterIds.value, id]
}

export function clearFilter() {
  chosen.value = []
}

/** A product just put on the list stays visible: its category joins the filter. */
export function showProductCategory(product) {
  if (!filterActive.value || !product) return
  const id = state.categories.some((c) => c.id === product.categoryId) ? product.categoryId : 'none'
  if (!filterIds.value.includes(id)) chosen.value = [...filterIds.value, id]
}
