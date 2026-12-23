// Light / dark theme. Follows the system until the user picks one with the
// toggle; the choice is then remembered on this device.
// (index.html applies the saved choice before the page is drawn.)
import { ref } from 'vue'

const KEY = 'epicerie:theme'
const system = matchMedia('(prefers-color-scheme: dark)')

function saved() {
  try {
    return localStorage.getItem(KEY)
  } catch {
    return null
  }
}

export const isDark = ref(saved() ? saved() === 'dark' : system.matches)

function apply(dark) {
  isDark.value = dark
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', dark ? '#121819' : '#0b7f86')
}

export function toggleTheme() {
  const theme = isDark.value ? 'light' : 'dark'
  document.documentElement.dataset.theme = theme
  try {
    localStorage.setItem(KEY, theme)
  } catch {
    // Private mode: the choice lasts until the page is closed.
  }
  apply(theme === 'dark')
}

// While nothing has been chosen, follow changes to the system setting.
system.addEventListener('change', (e) => {
  if (!saved()) apply(e.matches)
})
