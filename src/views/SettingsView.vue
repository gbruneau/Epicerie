<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import CategoriesEditor from '@/components/CategoriesEditor.vue'
import BackupEditor from '@/components/BackupEditor.vue'
import PrefsEditor from '@/components/PrefsEditor.vue'
import ProductsEditor from '@/components/ProductsEditor.vue'
import { t } from '@/i18n'
import { state } from '@/store'

const route = useRoute()
const tab = computed(() => route.params.tab || 'produits')
const tabs = ref(null)
watch(tab, async () => {
  await nextTick()
  tabs.value?.querySelector('.active')?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
}, { immediate: true })
</script>

<template>
  <div class="settings">
    <nav ref="tabs" class="tabs" role="tablist" :aria-label="t('nav.settings')">
      <RouterLink
        to="/reglages/produits"
        role="tab"
        :aria-selected="tab === 'produits'"
        :class="{ active: tab === 'produits' }"
      >
        {{ t('settings.products') }} <span class="badge">{{ state.products.length }}</span>
      </RouterLink>
      <RouterLink
        to="/reglages/categories"
        role="tab"
        :aria-selected="tab === 'categories'"
        :class="{ active: tab === 'categories' }"
      >
        {{ t('settings.categories') }} <span class="badge">{{ state.categories.length }}</span>
      </RouterLink>
      <RouterLink
        to="/reglages/preferences"
        role="tab"
        :aria-selected="tab === 'preferences'"
        :class="{ active: tab === 'preferences' }"
      >
        {{ t('settings.prefs') }}
      </RouterLink>
      <RouterLink
        to="/reglages/sauvegarde"
        role="tab"
        :aria-selected="tab === 'sauvegarde'"
        :class="{ active: tab === 'sauvegarde' }"
      >
        {{ t('settings.backup') }}
      </RouterLink>
    </nav>

    <ProductsEditor v-if="tab === 'produits'" role="tabpanel" />
    <CategoriesEditor v-else-if="tab === 'categories'" role="tabpanel" />
    <PrefsEditor v-else-if="tab === 'preferences'" role="tabpanel" />
    <BackupEditor v-else role="tabpanel" />
  </div>
</template>

<style scoped>
/* Four tabs don't fit on a narrow phone in every language: the row scrolls
   sideways, and the active tab is scrolled into view. */
.tabs {
  display: flex;
  border-bottom: 2px solid var(--line);
  margin-bottom: 1rem;
  overflow-x: auto;
  scrollbar-width: none;
}
.tabs::-webkit-scrollbar {
  display: none;
}
.tabs a {
  flex: 1 0 auto;
  text-align: center;
  white-space: nowrap;
  padding: 0.6rem 0.5rem;
  font-size: 0.9rem;
  color: var(--muted);
  text-decoration: none;
  font-weight: 600;
  border-bottom: 3px solid transparent;
  margin-bottom: -2px;
}
.tabs a:hover {
  color: var(--text);
}
.tabs a.active {
  color: var(--accent);
  border-bottom-color: var(--accent);
}
.badge {
  display: inline-block;
  min-width: 1.3rem;
  padding: 0 0.35rem;
  margin-left: 0.2rem;
  border-radius: 999px;
  background: var(--line);
  color: var(--muted);
  font-size: 0.75rem;
  font-weight: 600;
  line-height: 1.4rem;
}
.tabs a.active .badge {
  background: var(--accent);
  color: var(--on-accent);
}
</style>
