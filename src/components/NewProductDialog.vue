<script setup>
// Dialog shown when a name typed on the list is not a known product: the
// name can be corrected and a category chosen before it is added to the
// products and to the list.
import { computed, onMounted, ref } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import { findProductByName, sortedCategories } from '@/store'

const props = defineProps({
  name: { type: String, required: true },
  categoryId: { type: String, default: '' },
})
const emit = defineEmits(['add', 'cancel'])

const dialog = ref(null)
const nameInput = ref(null)
const name = ref(props.name.trim())
const category = ref(sortedCategories.value.some((c) => c.id === props.categoryId) ? props.categoryId : '')

// The corrected name may be a product that already exists.
const existing = computed(() => (name.value.trim() ? findProductByName(name.value) : null))
const existingCategory = computed(
  () => sortedCategories.value.find((c) => c.id === existing.value?.categoryId)?.name ?? 'Sans catégorie',
)

onMounted(() => {
  dialog.value.showModal()
  nameInput.value?.focus()
  nameInput.value?.select()
})

function submit() {
  if (!name.value.trim()) return
  emit('add', { name: name.value.trim(), categoryId: category.value || null })
}

function backdrop(event) {
  if (event.target === dialog.value) emit('cancel')
}
</script>

<template>
  <dialog ref="dialog" class="dialog" aria-labelledby="new-product-title" @close="emit('cancel')" @click="backdrop">
    <div class="dialog__head">
      <h2 id="new-product-title" class="with-icon"><AppIcon name="add" :size="22" /> Nouveau produit</h2>
      <button type="button" class="dialog__x" title="Fermer" aria-label="Fermer" @click="emit('cancel')">
        <AppIcon name="close" :size="20" />
      </button>
    </div>

    <form @submit.prevent="submit">
      <label for="new-product-name">Nom</label>
      <input id="new-product-name" ref="nameInput" v-model="name" autocomplete="off" />

      <label for="new-product-category">Catégorie</label>
      <select id="new-product-category" v-model="category" :disabled="!!existing">
        <option value="">Sans catégorie</option>
        <option v-for="c in sortedCategories" :key="c.id" :value="c.id">{{ c.name }}</option>
      </select>

      <p v-if="!name.trim()" class="note error">Le nom ne peut pas être vide.</p>
      <p v-else-if="existing" class="note">
        « {{ existing.name }} » existe déjà ({{ existingCategory }}) : il sera ajouté à la liste tel quel.
      </p>
      <p v-else class="note">Il sera ajouté à vos produits et à votre liste.</p>

      <div class="dialog__actions">
        <button type="submit" class="with-icon" :disabled="!name.trim()">
          <AppIcon name="cart" :size="18" /> Ajouter à la liste
        </button>
        <button type="button" class="secondary" @click="emit('cancel')">Annuler</button>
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
