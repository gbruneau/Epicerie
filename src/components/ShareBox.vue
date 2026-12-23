<script setup>
// "Partager" button: builds the link for a list, copies it, and shows it.
import { ref } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import { copyText, shareLink } from '@/share'

const props = defineProps({
  groups: { type: Function, required: true }, // returns the groups to share
  label: { type: String, default: 'Partager' },
  disabled: { type: Boolean, default: false },
})

const link = ref('')
const copied = ref(false)
const failed = ref(false)
const canSend = typeof navigator.share === 'function'

async function share() {
  failed.value = false
  try {
    link.value = await shareLink(props.groups())
  } catch {
    failed.value = true
    return
  }
  copied.value = await copyText(link.value)
}

async function send() {
  try {
    await navigator.share({ title: 'Liste d’épicerie', url: link.value })
  } catch {
    // Cancelled by the user: nothing to do.
  }
}

function selectAll(event) {
  event.target.select()
}
</script>

<template>
  <button type="button" class="secondary with-icon" :disabled="disabled" @click="share">
    <AppIcon name="share" :size="18" /> {{ label }}
  </button>
  <div v-if="link || failed" class="share-box" role="status">
    <p v-if="failed" class="share-box__msg error">Impossible de créer le lien dans ce navigateur.</p>
    <template v-else>
      <p class="share-box__msg">
        <AppIcon name="link" :size="18" />
        {{ copied ? 'Lien copié dans le presse-papiers. Collez-le dans un message.' : 'Copiez ce lien et envoyez-le :' }}
      </p>
      <input class="share-box__link" :value="link" readonly aria-label="Lien de partage" @focus="selectAll" />
      <div class="share-box__actions">
        <button v-if="canSend" type="button" class="with-icon" @click="send">
          <AppIcon name="share" :size="18" /> Envoyer…
        </button>
        <button type="button" class="secondary" @click="link = ''">Fermer</button>
      </div>
    </template>
  </div>
</template>

<style scoped>
.share-box {
  order: 1; /* below the buttons next to it */
  flex-basis: 100%;
  margin-top: 0.5rem;
  padding: 0.75rem;
  border: 1px solid var(--accent);
  border-radius: 10px;
  background: color-mix(in srgb, var(--accent) 8%, var(--surface));
}
.share-box__msg {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  margin: 0 0 0.5rem;
  font-size: 0.9rem;
}
.share-box__msg.error {
  color: var(--danger);
  margin: 0;
}
.share-box__link {
  width: 100%;
  font-size: 0.8rem;
  color: var(--muted);
}
.share-box__actions {
  display: flex;
  gap: 0.5rem;
  margin-top: 0.5rem;
}
</style>
