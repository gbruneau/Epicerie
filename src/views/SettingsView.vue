<script setup>
import CategoriesEditor from '@/components/CategoriesEditor.vue'
import ProductsEditor from '@/components/ProductsEditor.vue'
</script>

<template>
  <div class="settings">
    <CategoriesEditor />
    <ProductsEditor />
  </div>
</template>

<style scoped>
.settings {
  display: grid;
  gap: 1.25rem;
}
@media (min-width: 900px) {
  .settings {
    grid-template-columns: 2fr 3fr;
    align-items: start;
  }
}
</style>
