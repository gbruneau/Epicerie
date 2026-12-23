// State shared between the header toolbar and the pages.
// The page on screen says what the Share button shares (registerShare); the
// toolbar opens the share panel, which is shown under the header.
import { computed, onBeforeUnmount, ref, shallowRef } from 'vue'

export const shareOpen = ref(false)
const source = shallowRef(null) // { groups: () => groups, enabled: () => boolean, reply: boolean }

export const canShare = computed(() => !!source.value && source.value.enabled())
export const shareSource = computed(() => source.value)

/** Called by a page while it is shown. */
export function registerShare(options) {
  source.value = options
  onBeforeUnmount(() => {
    if (source.value === options) source.value = null
    shareOpen.value = false
  })
}
