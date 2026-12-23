<script setup>
// Dialog for a new product: the name can be corrected and a category chosen.
// From the list (toList), it is added to the products and to the list; from
// Settings, only to the products, and an existing name can't be added again.
import { computed, onMounted, ref } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import { findProductByName, sortedCategories } from '@/store'
import { t } from '@/i18n'

const props = defineProps({
  name: { type: String, required: true },
  categoryId: { type: String, default: '' },
  toList: { type: Boolean, default: true },
})
const emit = defineEmits(['add', 'cancel'])

const dialog = ref(null)
const nameInput = ref(null)
const name = ref(props.name.trim())
const category = ref(sortedCategories.value.some((c) => c.id === props.categoryId) ? props.categoryId : '')

// The corrected name may be a product that already exists.
const existing = computed(() => (name.value.trim() ? findProductByName(name.value) : null))
const existingCategory = computed(
  () => sortedCategories.value.find((c) => c.id === existing.value?.categoryId)?.name ?? t('common.noCategory'),
)

onMounted(() => {
  dialog.value.showModal()
  nameInput.value?.focus()
  nameInput.value?.select()
})

const blocked = computed(() => !name.value.trim() || (!props.toList && !!existing.value))

function submit() {
  if (blocked.value) return
  emit('add', { name: name.value.trim(), categoryId: category.value || null })
}

function backdrop(event) {
  if (event.target === dialog.value) emit('cancel')
}
</script>

<template>
  <dialog ref="dialog" class="dialog" aria-labelledby="new-product-title" @close="emit('cancel')" @click="backdrop">
    <div class="dialog__head">
      <h2 id="new-product-title" class="with-icon"><AppIcon name="add" :size="22" /> {{ t('np.title') }}</h2>
      <button type="button" class="dialog__x" :title="t('common.close')" :aria-label="t('common.close')" @click="emit('cancel')">
        <AppIcon name="close" :size="20" />
      </button>
    </div>

    <form @submit.prevent="submit">
      <label for="new-product-name">{{ t('np.name') }}</label>
      <input id="new-product-name" ref="nameInput" :value="name" autocomplete="off" @input="name = $event.target.value" />

      <label for="new-product-category">{{ t('np.category') }}</label>
      <select id="new-product-category" v-model="category" :disabled="!!existing">
        <option value="">{{ t('common.noCategory') }}</option>
        <option v-for="c in sortedCategories" :key="c.id" :value="c.id">{{ c.name }}</option>
      </select>

      <p v-if="!name.trim()" class="note error">{{ t('np.empty') }}</p>
      <p v-else-if="existing && !toList" class="note error">{{ t('prod.exists', { name: existing.name }) }}</p>
      <p v-else-if="existing" class="note">
        {{ t('np.exists', { name: existing.name, category: existingCategory }) }}
      </p>
      <p v-else class="note">{{ t(toList ? 'np.willAdd' : 'np.willAddProduct') }}</p>

      <div class="dialog__actions">
        <button
          type="submit"
          class="dialog__btn"
          :disabled="blocked"
          :title="t(toList ? 'np.addToList' : 'common.add')"
          :aria-label="t(toList ? 'np.addToList' : 'common.add')"
        >
          <AppIcon name="check" :size="22" />
        </button>
        <button type="button" class="secondary dialog__btn" :title="t('common.cancel')" :aria-label="t('common.cancel')" @click="emit('cancel')">
          <AppIcon name="close" :size="22" />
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
  color: var(--muted);
}
.note.error {
  color: var(--danger);
}
</style>
