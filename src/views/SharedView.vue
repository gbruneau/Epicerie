<script setup>
// A list received by link. The recipient can change quantities and check
// items that were not already checked; nothing can be added or removed.
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import AppIcon from '@/components/AppIcon.vue'
import { openShared } from '@/share'
import { registerShare } from '@/toolbar'
import { t } from '@/i18n'
import { localName } from '@/store'

const route = useRoute()
const shared = ref(null) // { message, groups }
const error = ref(false)

watch(
  () => route.query.l,
  async (data) => {
    shared.value = null
    error.value = false
    try {
      if (!data) throw new Error('no list')
      shared.value = await openShared(String(data))
    } catch {
      error.value = true
    }
  },
  { immediate: true },
)

const groups = computed(() => shared.value?.groups ?? [])
const items = computed(() => groups.value.flatMap((g) => g.items))
const doneCount = computed(() => items.value.filter((i) => i.done).length)
registerShare({ groups: () => groups.value, enabled: () => items.value.length > 0, reply: true })
</script>

<template>
  <section>
    <div class="banner">
      <AppIcon name="share" :size="20" />
      <div>
        <strong>{{ t('shared.title') }}</strong>
        <p>{{ t('shared.intro') }}</p>
      </div>
    </div>

    <p v-if="error" class="empty">
      {{ t('shared.bad') }}<br />
      <RouterLink to="/">{{ t('shared.back') }}</RouterLink>
    </p>

    <template v-else-if="shared">
      <blockquote v-if="shared.message" class="message">
        <span class="message__label">{{ t('shared.message') }}</span>
        <p class="message__text">{{ shared.message }}</p>
      </blockquote>

      <p v-if="!items.length" class="empty">{{ t('shared.empty') }}</p>

      <div v-for="(group, g) in groups" :key="g" class="group">
        <h2>{{ localName('category', group.name) }}</h2>
        <ul>
          <li v-for="(item, i) in group.items" :key="i" :class="{ done: item.done }">
            <label class="item" :class="{ locked: item.locked }">
              <input
                v-model="item.done"
                type="checkbox"
                :disabled="item.locked"
                :title="item.locked ? t('shared.locked') : ''"
              />
              <span class="item__name">{{ localName('product', item.name) }}</span>
            </label>
            <input :value="item.quantity" @input="item.quantity = $event.target.value" class="item__qty" :placeholder="t('common.qty')" :aria-label="t('common.quantity')" />
          </li>
        </ul>
      </div>

      <footer v-if="items.length" class="summary">
        <span>{{ t('common.summary', { left: items.length - doneCount, done: doneCount }) }}</span>
      </footer>

      <div class="toolbar">
        <RouterLink to="/" class="back with-icon">{{ t('shared.back') }}</RouterLink>
      </div>
    </template>
  </section>
</template>

<style scoped>
.banner {
  display: flex;
  gap: 0.75rem;
  align-items: flex-start;
  padding: 0.75rem 1rem;
  margin-bottom: 1.25rem;
  border-radius: 10px;
  background: color-mix(in srgb, var(--accent) 12%, var(--surface));
  color: var(--text);
}
.banner :deep(svg) {
  color: var(--accent);
  margin-top: 0.15rem;
}
.banner p {
  margin: 0.15rem 0 0;
  font-size: 0.9rem;
  color: var(--muted);
}
.message {
  margin: 0 0 1.25rem;
  padding: 0.75rem 1rem;
  border-left: 4px solid var(--accent);
  border-radius: 0 10px 10px 0;
  background: var(--surface);
  font-size: 1.05rem;
}
.message__text {
  margin: 0.2rem 0 0;
  white-space: pre-line;
  overflow-wrap: anywhere;
}
.message__label {
  display: block;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--accent);
}
.group + .group {
  margin-top: 1.25rem;
}
h2 {
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--accent);
  border-bottom: 2px solid var(--accent);
  padding-bottom: 0.25rem;
  margin: 0 0 0.25rem;
}
ul {
  list-style: none;
  margin: 0;
  padding: 0;
}
li {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.35rem 0;
  border-bottom: 1px solid var(--line);
}
.item {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  min-height: 2.25rem;
}
.item.locked {
  cursor: default;
}
.item input {
  width: 1.3rem;
  height: 1.3rem;
  accent-color: var(--accent);
}
.done .item__name {
  text-decoration: line-through;
  color: var(--muted);
}
.item__qty {
  width: 5rem;
  padding: 0.3rem 0.5rem;
  text-align: center;
}
.summary {
  margin-top: 1.25rem;
  color: var(--muted);
  font-size: 0.9rem;
}
.toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  margin-top: 1.25rem;
}
.back {
  color: var(--accent);
}
.empty {
  color: var(--muted);
  text-align: center;
  padding: 2rem 0;
}
</style>
