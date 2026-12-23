<script setup>
// Dialog opened by the + of a category on the list: the category's products,
// each with a + that puts it on the list or raises its quantity by 1, as in
// Settings › Produits. A badge shows the quantity already on the list.
import { computed, onMounted, ref } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import { t } from '@/i18n'
import { addOne, byName, listQuantity, state } from '@/store'

const props = defineProps({
  // A category id, or 'none' for products without a category.
  categoryId: { type: String, required: true },
  name: { type: String, required: true },
})
const emit = defineEmits(['close'])

const dialog = ref(null)

const products = computed(() => {
  const known = new Set(state.categories.map((c) => c.id))
  return state.products
    .filter((p) => (props.categoryId === 'none' ? !known.has(p.categoryId) : p.categoryId === props.categoryId))
    .sort(byName)
})

onMounted(() => dialog.value.showModal())

function backdrop(event) {
  if (event.target === dialog.value) emit('close')
}
</script>

<template>
  <dialog ref="dialog" class="dialog" aria-labelledby="category-products-title" @close="emit('close')" @click="backdrop">
    <div class="dialog__head">
      <h2 id="category-products-title" class="with-icon"><AppIcon name="add" :size="22" /> {{ name }}</h2>
      <button type="button" class="dialog__x" :title="t('common.close')" :aria-label="t('common.close')" @click="emit('close')">
        <AppIcon name="close" :size="20" />
      </button>
    </div>

    <p class="hint">{{ t('cp.hint') }}</p>
    <ul class="products">
      <li v-for="product in products" :key="product.id">
        <span class="name">
          {{ product.name }}
          <span v-if="listQuantity(product.id)" class="on-list" :title="t('prod.onList', { q: listQuantity(product.id) })">
            <AppIcon name="checklist" :size="14" /> {{ listQuantity(product.id) }}
          </span>
        </span>
        <button
          type="button"
          class="icon add"
          :title="t('prod.addToList', { name: product.name })"
          :aria-label="t('prod.addToList', { name: product.name })"
          @click="addOne(product.id)"
        >
          <AppIcon name="add" :size="20" />
        </button>
      </li>
    </ul>

    <div class="dialog__actions">
      <button type="button" class="secondary" @click="emit('close')">{{ t('common.close') }}</button>
    </div>
  </dialog>
</template>

<style scoped>
.hint {
  color: var(--muted);
  font-size: 0.85rem;
  margin: 0 0 0.5rem;
}
.products {
  list-style: none;
  padding: 0;
  margin: 0;
  max-height: 55vh;
  overflow-y: auto;
}
li {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  border-bottom: 1px solid var(--line);
}
.name {
  flex: 1;
  min-width: 0;
  padding: 0.55rem 0.2rem;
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
</style>
