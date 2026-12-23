<script setup>
// Dialog to edit a product (Settings › Produits): rename it, change its
// category, or delete it (it is then also taken off the list).
import { computed, onMounted, ref } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import { t } from '@/i18n'
import { deleteProduct, renameProduct, sameName, setProductCategory, sortedCategories, state } from '@/store'

const props = defineProps({
  product: { type: Object, required: true },
})
const emit = defineEmits(['close'])

const dialog = ref(null)
const nameInput = ref(null)
const name = ref(props.product.name)
const category = ref(props.product.categoryId ?? '')

const error = computed(() => {
  const n = name.value.trim()
  if (!n) return t('np.empty')
  if (state.products.some((p) => p.id !== props.product.id && sameName(p.name, n))) return t('prod.exists', { name: n })
  return ''
})

onMounted(() => {
  dialog.value.showModal()
  nameInput.value?.focus()
  nameInput.value?.select()
})

function save() {
  if (error.value) return
  if (name.value.trim() !== props.product.name) renameProduct(props.product.id, name.value)
  setProductCategory(props.product.id, category.value)
  emit('close')
}

function remove() {
  if (confirm(t('prod.confirmDelete', { name: props.product.name }))) {
    deleteProduct(props.product.id)
    emit('close')
  }
}

function backdrop(event) {
  if (event.target === dialog.value) emit('close')
}
</script>

<template>
  <dialog ref="dialog" class="dialog" aria-labelledby="product-title" @close="emit('close')" @click="backdrop">
    <div class="dialog__head">
      <h2 id="product-title" class="with-icon"><AppIcon name="pencil" :size="22" /> {{ t('prod.editTitle') }}</h2>
      <button type="button" class="dialog__x" :title="t('common.close')" :aria-label="t('common.close')" @click="emit('close')">
        <AppIcon name="close" :size="20" />
      </button>
    </div>

    <form @submit.prevent="save">
      <label for="product-name">{{ t('np.name') }}</label>
      <input id="product-name" ref="nameInput" :value="name" autocomplete="off" @input="name = $event.target.value" />

      <label for="product-category">{{ t('np.category') }}</label>
      <select id="product-category" v-model="category">
        <option value="">{{ t('common.noCategory') }}</option>
        <option v-for="c in sortedCategories" :key="c.id" :value="c.id">{{ c.name }}</option>
      </select>

      <p v-if="error" class="note error">{{ error }}</p>

      <div class="dialog__actions">
        <button type="submit" class="dialog__btn" :disabled="!!error" :title="t('common.save')" :aria-label="t('common.save')">
          <AppIcon name="check" :size="22" />
        </button>
        <button type="button" class="secondary dialog__btn" :title="t('common.cancel')" :aria-label="t('common.cancel')" @click="emit('close')">
          <AppIcon name="close" :size="22" />
        </button>
        <button type="button" class="secondary danger-text dialog__btn" :title="t('common.delete')" :aria-label="t('common.delete')" @click="remove">
          <AppIcon name="delete" :size="22" />
        </button>
      </div>
    </form>
  </dialog>
</template>

<style scoped>
label {
  display: block;
  margin: 0.5rem 0 0.25rem;
  font-weight: 600;
  font-size: 0.9rem;
}
input,
select {
  width: 100%;
}
.note {
  margin: 0.75rem 0 0;
  font-size: 0.85rem;
}
.note.error {
  color: var(--danger);
}
</style>
