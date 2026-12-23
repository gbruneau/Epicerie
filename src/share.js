// Sharing a list by link. The list (categories in order, items with their
// quantity and checked state) and an optional short message are compressed and put in the link itself, so
// nothing is stored on a server:  https://…/#/partage?l=<data>
import { reactive, watch } from 'vue'
import { groupedItems } from '@/store'
import { isShown } from '@/filter'

// ---- Encoding --------------------------------------------------------------

function toBase64Url(bytes) {
  let s = ''
  for (const b of bytes) s += String.fromCharCode(b)
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function fromBase64Url(text) {
  const s = atob(text.replace(/-/g, '+').replace(/_/g, '/'))
  return Uint8Array.from(s, (c) => c.charCodeAt(0))
}

async function pipe(bytes, stream) {
  const out = new Response(new Blob([bytes]).stream().pipeThrough(stream))
  return new Uint8Array(await out.arrayBuffer())
}

export const MESSAGE_MAX = 200

/** Groups (+ message) → compact JSON → deflate → base64url. */
export async function encodeList(groups, message = '') {
  const data = {
    v: 1,
    c: groups.map((g) => [g.name, g.items.map((i) => [i.name, i.quantity, i.done ? 1 : 0])]),
  }
  message = message.trim().slice(0, MESSAGE_MAX)
  if (message) data.m = message
  const bytes = new TextEncoder().encode(JSON.stringify(data))
  return toBase64Url(await pipe(bytes, new CompressionStream('deflate-raw')))
}

/** The reverse of encodeList: { message, groups }. Throws if the link is damaged. */
export async function decodeList(text) {
  const bytes = await pipe(fromBase64Url(text), new DecompressionStream('deflate-raw'))
  const data = JSON.parse(new TextDecoder().decode(bytes))
  if (data?.v !== 1 || !Array.isArray(data.c)) throw new Error('bad list')
  const groups = data.c.map(([name, items]) => ({
    name: String(name || '?'),
    items: (Array.isArray(items) ? items : []).map(([n, q, d]) => ({
      name: String(n),
      quantity: String(q ?? ''),
      done: !!d,
    })),
  }))
  return { message: typeof data.m === 'string' ? data.m.slice(0, MESSAGE_MAX) : '', groups }
}

/** The user's own list, in the groups shown on the list page (the category filter applies). */
export function ownGroups() {
  return groupedItems.value.filter((g) => isShown(g.id)).map((g) => ({
    name: g.name,
    items: g.rows.map(({ item, product }) => ({ name: product.name, quantity: item.quantity, done: item.done })),
  }))
}

export async function shareLink(groups, message = '') {
  const base = location.href.split('#')[0]
  return `${base}#/partage?l=${await encodeList(groups, message)}`
}

// ---- Copying ---------------------------------------------------------------

/** Copies text to the clipboard; returns false if the browser refused. */
export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Older browsers, or no permission: the classic way.
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.append(area)
    area.select()
    let ok
    try {
      ok = document.execCommand('copy')
    } catch {
      ok = false
    }
    area.remove()
    return ok
  }
}

// ---- A shared list opened on this device -----------------------------------
// What the recipient changes (quantities, items checked) is kept on their
// device for that link, so it survives a reload while shopping. Items that
// were already checked in the link stay checked.

const KEY = 'epicerie:partage:'
const MAX_KEPT = 10

function hash(text) {
  let h = 5381
  for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) | 0
  return (h >>> 0).toString(36)
}

/** The shared list for a link: { message, groups }, with this device's changes. */
export async function openShared(data) {
  const key = KEY + hash(data)
  let saved
  try {
    saved = JSON.parse(localStorage.getItem(key))
  } catch {
    saved = null
  }
  if (!Array.isArray(saved?.groups)) {
    const { message, groups } = await decodeList(data)
    saved = {
      message,
      groups: groups.map((g) => ({ ...g, items: g.items.map((i) => ({ ...i, locked: i.done })) })),
    }
  }
  const list = reactive(saved)
  watch(list, () => save(key, list), { deep: true })
  save(key, list)
  return list
}

function save(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list))
    // Forget the oldest shared lists so they don't pile up.
    const index = JSON.parse(localStorage.getItem(KEY + 'index') || '[]').filter((k) => k !== key)
    index.push(key)
    for (const old of index.splice(0, Math.max(0, index.length - MAX_KEPT))) localStorage.removeItem(old)
    localStorage.setItem(KEY + 'index', JSON.stringify(index))
  } catch {
    // Storage full or blocked: changes last until the page is closed.
  }
}
