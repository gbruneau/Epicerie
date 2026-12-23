<script setup>
import { ref } from 'vue'
import { exportSettings, importSettings, state } from '@/store'

const fileInput = ref(null)
const message = ref('')
const error = ref(false)

function show(text, isError = false) {
  message.value = text
  error.value = isError
}

function download() {
  const json = JSON.stringify(exportSettings(), null, 2)
  const blob = new Blob([json], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `epicerie-reglages-${new Date().toISOString().slice(0, 10)}.json`
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
  show(`Réglages exportés : ${state.categories.length} catégories et ${state.products.length} produits.`)
}

async function load(event) {
  const file = event.target.files?.[0]
  event.target.value = ''
  if (!file) return
  let data
  try {
    data = JSON.parse(await file.text())
  } catch {
    show('Ce fichier n’est pas un fichier JSON valide.', true)
    return
  }
  const n = Array.isArray(data?.products) ? data.products.length : 0
  if (!confirm(`Remplacer vos catégories et vos ${state.products.length} produits par ceux du fichier (${n} produits) ?`)) return
  try {
    const r = importSettings(data)
    let text = `Réglages importés : ${r.categories} catégories et ${r.products} produits.`
    if (r.dropped) text += ` ${r.dropped} article(s) de la liste ont été retirés, car leur produit n’existe plus.`
    show(text)
  } catch (e) {
    show(e.message, true)
  }
}
</script>

<template>
  <section class="card">
    <h3>Exporter</h3>
    <p class="hint">
      Enregistre vos catégories, leur ordre et vos produits dans un fichier JSON.
      Utile comme sauvegarde, ou pour copier vos réglages sur un autre appareil.
    </p>
    <button @click="download">Exporter les réglages</button>

    <h3>Importer</h3>
    <p class="hint">
      Remplace vos catégories et vos produits par ceux d’un fichier exporté.
      Les articles de votre liste sont conservés si leur produit existe dans le fichier.
    </p>
    <input ref="fileInput" type="file" accept=".json,application/json" hidden @change="load" />
    <button class="secondary" @click="fileInput.click()">Importer un fichier…</button>

    <p v-if="message" class="message" :class="{ error }" role="status">{{ message }}</p>
  </section>
</template>

<style scoped>
h3 {
  margin: 0 0 0.25rem;
  font-size: 1.05rem;
}
h3:not(:first-child) {
  margin-top: 1.5rem;
}
.hint {
  color: var(--muted);
  font-size: 0.9rem;
  margin: 0 0 0.75rem;
}
.message {
  margin: 1.25rem 0 0;
  padding: 0.6rem 0.8rem;
  border-radius: 8px;
  background: color-mix(in srgb, var(--accent) 12%, transparent);
  font-size: 0.9rem;
}
.message.error {
  background: color-mix(in srgb, var(--danger) 12%, transparent);
  color: var(--danger);
}
</style>
