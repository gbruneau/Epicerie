<script setup>
// Dialog to create a category, or to rename or delete one (Settings › Catégories).
// Deleting a category moves its products to "Sans catégorie".
import { computed, onMounted, ref } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import { t } from '@/i18n'
import { addCategory, deleteCategory, productCount, renameCategory, sameName, state } from '@/store'

const props = defineProps({
  // The category to edit, or null for a new one.
  category: { type: Object, default: null },
})
const emit = defineEmits(['close'])

const dialog = ref(null)
const nameInput = ref(null)
const name = ref(props.category?.name ?? '')
const count = computed(() => (props.category ? productCount(props.category.id) : 0))

const error = computed(() => {
  const n = name.value.trim()
  if (!n) return t('np.empty')
  if (state.categories.some((c) => c.id !== props.category?.id && sameName(c.name, n))) return t('prod.exists', { name: n })
  return ''
})

onMounted(() => {
  dialog.value.showModal()
  nameInput.value?.focus()
  nameInput.value?.select()
})

function save() {
  if (error.value) return
  if (props.category) renameCategory(props.category.id, name.value)
  else addCategory(name.value)
  emit('close')
}

function remove() {
  const c = props.category
  if (confirm(t('cat.confirmDelete', { name: c.name, n: count.value, none: t('common.noCategory') }))) {
    deleteCategory(c.id)
    emit('close')
  }
}

function backdrop(event) {
  if (event.target === dialog.value) emit('close')
}
</script>

<template>
  <dialog ref="dialog" class="dialog" aria-labelledby="category-title" @close="emit('close')" @click="backdrop">
    <div class="dialog__head">
      <h2 id="category-title" class="with-icon">
        <AppIcon :name="category ? 'pencil' : 'add'" :size="22" /> {{ t(category ? 'cat.editTitle' : 'cat.new') }}
      </h2>
      <button type="button" class="dialog__x" :title="t('common.close')" :aria-label="t('common.close')" @click="emit('close')">
        <AppIcon name="close" :size="20" />
      </button>
    </div>

    <form @submit.prevent="save">
      <label for="category-name">{{ t('np.name') }}</label>
      <input id="category-name" ref="nameInput" :value="name" autocomplete="off" @input="name = $event.target.value" />
      <p v-if="error" class="note error">{{ error }}</p>
      <p v-else-if="category" class="note">{{ t('cat.count', { n: count }) }}</p>

      <div class="dialog__actions">
        <button
          type="submit"
          class="dialog__btn"
          :disabled="!!error"
          :title="t(category ? 'common.save' : 'common.add')"
          :aria-label="t(category ? 'common.save' : 'common.add')"
        >
          <AppIcon name="check" :size="22" />
        </button>
        <button type="button" class="secondary dialog__btn" :title="t('common.cancel')" :aria-label="t('common.cancel')" @click="emit('close')">
          <AppIcon name="close" :size="22" />
        </button>
        <button v-if="category" type="button" class="secondary danger-text dialog__btn" :title="t('common.delete')" :aria-label="t('common.delete')" @click="remove">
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
input {
  width: 100%;
}
.note {
  margin: 0.75rem 0 0;
  font-size: 0.85rem;
  color: var(--muted);
}
.note.error {
  color: var(--danger);
}
</style>
