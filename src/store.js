// The app's data: categories, products and the grocery list.
// Everything is kept in the browser (localStorage), so it survives reloads.
import { computed, reactive, watch } from 'vue'
import { allTexts, lang, t } from '@/i18n'
import { fold } from '@/search'

const STORAGE_KEY = 'epicerie:v1'

const collator = new Intl.Collator(['fr', 'en', 'es'], { sensitivity: 'base', numeric: true })
export const byName = (a, b) => collator.compare(a.name, b.name)
// "Sirop d’érable" and "sirop d'erable" are the same name.
export const sameName = (a, b) => fold(a) === fold(b)

function uid() {
  return globalThis.crypto?.randomUUID?.() ?? Date.now().toString(36) + Math.random().toString(36).slice(2)
}

// The categories and products offered at first. Each has a key, so its name
// follows the interface language until the user renames it.
const DEFAULTS = [
  ['produce', ['apples', 'bananas', 'carrots', 'lettuce']],
  ['bakery', ['bread', 'croissants']],
  ['dairy', ['milk', 'butter', 'cheese', 'yogurt']],
  ['meat', ['chicken', 'salmon']],
  ['pantry', ['pasta', 'rice', 'coffee', 'mapleSyrup']],
  ['frozen', ['frozenPeas']],
  ['drinks', ['orangeJuice']],
  ['cleaning', ['dishSoap', 'paperTowels', 'foil']],
]
// Bumped when default products are added: existing users get the new ones once.
const DEFAULTS_VERSION = 2
const ADDED_IN = { foil: 2 }
const CATEGORY_KEYS = DEFAULTS.map(([key]) => key)
const PRODUCT_KEYS = DEFAULTS.flatMap(([, products]) => products)

function defaults() {
  const categories = []
  const products = []
  for (const [key, productKeys] of DEFAULTS) {
    const category = { id: uid(), key, name: t(`dcat.${key}`) }
    categories.push(category)
    for (const p of productKeys) products.push({ id: uid(), key: p, name: t(`dprod.${p}`), categoryId: category.id })
  }
  // completedLast: categories whose items are all checked go to the bottom of the list (Préférences).
  return { categories, categorySort: 'custom', products, items: [], completedLast: false, defaultsVersion: DEFAULTS_VERSION }
}

/** Adds default products that came out after the user's data was created (once only). */
function addNewDefaults(data) {
  const from = data.defaultsVersion ?? 1
  for (const [categoryKey, productKeys] of DEFAULTS) {
    for (const key of productKeys) {
      if (!(ADDED_IN[key] > from)) continue
      const names = allTexts(`dprod.${key}`)
      if (data.products.some((p) => p.key === key || names.some((n) => sameName(n, p.name)))) continue
      const category = data.categories.find((c) => c.key === categoryKey)
      data.products.push({ id: uid(), key, name: t(`dprod.${key}`), categoryId: category?.id ?? null })
    }
  }
  data.defaultsVersion = DEFAULTS_VERSION
}

/** The default key whose name, in any language, is this name. */
const keyFor = (prefix, keys, name) => keys.find((k) => allTexts(`${prefix}.${k}`).some((n) => sameName(n, name)))

/** Gives keys to categories and products that still have a default name (data from before keys). */
function assignKeys(data) {
  for (const [list, prefix, keys] of [[data.categories, 'dcat', CATEGORY_KEYS], [data.products, 'dprod', PRODUCT_KEYS]]) {
    for (const x of list) {
      if (x.key) continue
      const key = keyFor(prefix, keys, x.name)
      if (key && !list.some((y) => y.key === key)) x.key = key
    }
  }
}

/** Puts default names in the current language; names the user changed stay. */
function relabel(data) {
  for (const [list, prefix] of [[data.categories, 'dcat'], [data.products, 'dprod']]) {
    for (const x of list) {
      if (x.key && allTexts(`${prefix}.${x.key}`).some((n) => sameName(n, x.name))) x.name = t(`${prefix}.${x.key}`)
    }
  }
}

/** A default category or product name in the current language ("Pommes" → "Apples"). */
export function localName(kind, name) {
  if (allTexts('common.noCategory').some((n) => sameName(n, name))) return t('common.noCategory')
  const key = kind === 'category' ? keyFor('dcat', CATEGORY_KEYS, name) : keyFor('dprod', PRODUCT_KEYS, name)
  return key ? t(`${kind === 'category' ? 'dcat' : 'dprod'}.${key}`) : name
}

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (saved && Array.isArray(saved.categories) && Array.isArray(saved.products) && Array.isArray(saved.items)) {
      assignKeys(saved)
      addNewDefaults(saved)
      return { ...defaults(), ...saved }
    }
  } catch {
    // Unreadable data: start again from the defaults.
  }
  return defaults()
}

export const state = reactive(load())

const save = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
watch(state, save, { deep: true })

// Default names follow the interface language.
relabel(state)
watch(lang, () => relabel(state))
// Save what loading changed (keys, new default products), so it happens once.
save()

// ---- Categories -----------------------------------------------------------

/** Categories in display order: alphabetical, or the custom order. */
export const sortedCategories = computed(() =>
  state.categorySort === 'alpha' ? [...state.categories].sort(byName) : state.categories,
)

export function setCategorySort(mode) {
  // The stored order is always the custom one; alphabetical is only a view of
  // it, so switching back to custom finds the last custom order unchanged.
  state.categorySort = mode
}

export function addCategory(name) {
  name = name.trim()
  if (!name) return null
  const existing = state.categories.find((c) => sameName(c.name, name))
  if (existing) return existing
  const category = { id: uid(), name }
  state.categories.push(category)
  return category
}

export function renameCategory(id, name) {
  const category = state.categories.find((c) => c.id === id)
  name = name.trim()
  if (category && name && !state.categories.some((c) => c.id !== id && sameName(c.name, name))) {
    category.name = name
    return true
  }
  return false
}

/** Deletes a category; its products become uncategorized. */
export function deleteCategory(id) {
  state.categories = state.categories.filter((c) => c.id !== id)
  for (const p of state.products) if (p.categoryId === id) p.categoryId = null
}

/** Moves a category up (-1) or down (+1) in the custom order. */
export function moveCategory(id, delta) {
  const list = state.categories
  const from = list.findIndex((c) => c.id === id)
  const to = from + delta
  if (from < 0 || to < 0 || to >= list.length) return
  const [category] = list.splice(from, 1)
  list.splice(to, 0, category)
}

/** Moves a category to a position in the custom order (used by drag and drop). */
export function moveCategoryTo(id, index) {
  const list = state.categories
  const from = list.findIndex((c) => c.id === id)
  if (from < 0) return
  index = Math.max(0, Math.min(index, list.length - 1))
  if (index === from) return
  const [category] = list.splice(from, 1)
  list.splice(index, 0, category)
}

export const productCount = (categoryId) => state.products.filter((p) => p.categoryId === categoryId).length

// ---- Products -------------------------------------------------------------

export const findProduct = (id) => state.products.find((p) => p.id === id)
export const findProductByName = (name) => state.products.find((p) => sameName(p.name, name))

export function addProduct(name, categoryId = null) {
  name = name.trim()
  if (!name) return null
  const existing = findProductByName(name)
  if (existing) return existing
  const product = { id: uid(), name, categoryId }
  state.products.push(product)
  return product
}

export function renameProduct(id, name) {
  const product = findProduct(id)
  name = name.trim()
  if (product && name && !state.products.some((p) => p.id !== id && sameName(p.name, name))) {
    product.name = name
    return true
  }
  return false
}

export function setProductCategory(id, categoryId) {
  const product = findProduct(id)
  if (product) product.categoryId = categoryId || null
}

/** Deletes a product and takes it off the grocery list. */
export function deleteProduct(id) {
  state.products = state.products.filter((p) => p.id !== id)
  state.items = state.items.filter((i) => i.productId !== id)
}

// ---- Grocery list ---------------------------------------------------------

/** Puts a product on the list (or back on it, if it was checked off). */
export function addItem(productId) {
  const item = state.items.find((i) => i.productId === productId)
  if (item) {
    item.done = false
    return item
  }
  const created = { id: uid(), productId, quantity: '1', done: false }
  state.items.push(created)
  return created
}

/**
 * Adds one more of a product: on the list, its quantity goes up by 1 ("2" → "3",
 * "2 L" → "3 L", empty → "2"; text without a number stays as is). A product not
 * on the list, or already checked off, goes on it with a quantity of 1.
 */
export function addOne(productId) {
  const item = state.items.find((i) => i.productId === productId)
  if (!item) return addItem(productId)
  if (item.done) {
    item.done = false
    item.quantity = '1'
    return item
  }
  item.quantity = plusOne(item.quantity)
  return item
}

function plusOne(quantity) {
  const text = String(quantity ?? '').trim()
  if (!text) return '2'
  const m = text.match(/^(\d+(?:[.,]\d+)?)(?![\d.,]*\s*\/)(.*)$/)
  if (!m) return text
  const comma = m[1].includes(',')
  const next = String(Math.round((parseFloat(m[1].replace(',', '.')) + 1) * 1000) / 1000)
  return (comma ? next.replace('.', ',') : next) + m[2]
}

/** The quantity of a product still to buy on the list, or null. */
export const listQuantity = (productId) => {
  const item = state.items.find((i) => i.productId === productId && !i.done)
  return item ? item.quantity || '1' : null
}

export function removeItem(id) {
  state.items = state.items.filter((i) => i.id !== id)
}

export function clearDone() {
  state.items = state.items.filter((i) => !i.done)
}

/** Starts a new, empty list (products and categories are kept). */
export function newList() {
  state.items = []
}

export const onList = (productId) => state.items.some((i) => i.productId === productId && !i.done)

/**
 * The list grouped by category, in category order. Within a group, items
 * still to buy come first, then alphabetical. Uncategorized items come last.
 */
export const groupedItems = computed(() => {
  const rows = state.items
    .map((item) => ({ item, product: findProduct(item.productId) }))
    .filter((r) => r.product)
  const order = (a, b) => a.item.done - b.item.done || byName(a.product, b.product)
  const groups = sortedCategories.value.map((category) => ({
    id: category.id,
    name: category.name,
    rows: rows.filter((r) => r.product.categoryId === category.id).sort(order),
  }))
  const known = new Set(state.categories.map((c) => c.id))
  groups.push({
    id: 'none',
    name: t('common.noCategory'),
    rows: rows.filter((r) => !known.has(r.product.categoryId)).sort(order),
  })
  const shown = groups.filter((g) => g.rows.length)
  if (!state.completedLast) return shown
  // Stable: categories keep their order among the unfinished ones and among the finished ones.
  const finished = (g) => g.rows.every((r) => r.item.done)
  return [...shown.filter((g) => !finished(g)), ...shown.filter(finished)]
})

export function setCompletedLast(on) {
  state.completedLast = !!on
}

// ---- Export / import of settings -------------------------------------------

/**
 * The settings (categories, their order, products) as plain JSON. Names are
 * used instead of internal ids, so the file is easy to read and edit.
 */
export function exportSettings() {
  const names = new Map(state.categories.map((c) => [c.id, c.name]))
  return {
    app: 'epicerie',
    version: 1,
    exportedAt: new Date().toISOString(),
    categorySort: state.categorySort,
    categories: state.categories.map((c) => c.name),
    products: [...state.products].sort(byName).map((p) => ({ name: p.name, category: names.get(p.categoryId) ?? null })),
  }
}

/**
 * Replaces the settings with those from an exported file. Items on the list
 * are kept when a product with the same name is in the file.
 * Throws an Error with a message in the current language when the file isn't usable.
 */
export function importSettings(data) {
  const fail = () => {
    throw new Error(t('backup.wrongFile'))
  }
  if (!data || typeof data !== 'object' || !Array.isArray(data.categories) || !Array.isArray(data.products)) fail()

  const categories = []
  const addCat = (name) => {
    name = typeof name === 'string' ? name.trim() : ''
    if (!name) return null
    let c = categories.find((x) => sameName(x.name, name))
    if (!c) categories.push((c = { id: uid(), name }))
    return c
  }
  for (const name of data.categories) addCat(name)

  const products = []
  for (const p of data.products) {
    const name = typeof p === 'string' ? p.trim() : typeof p?.name === 'string' ? p.name.trim() : ''
    if (!name || products.some((x) => sameName(x.name, name))) continue
    products.push({ id: uid(), name, categoryId: addCat(p?.category)?.id ?? null })
  }

  // Keep what's on the list, matched by product name.
  const oldNames = new Map(state.products.map((p) => [p.id, p.name]))
  const items = []
  for (const item of state.items) {
    const product = products.find((p) => sameName(p.name, oldNames.get(item.productId) ?? ''))
    if (product) items.push({ ...item, productId: product.id })
  }
  const dropped = state.items.length - items.length

  assignKeys({ categories, products })
  relabel({ categories, products })
  state.categories = categories
  state.products = products
  state.items = items
  state.categorySort = data.categorySort === 'alpha' ? 'alpha' : 'custom'
  return { categories: categories.length, products: products.length, dropped }
}
