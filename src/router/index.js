import { createRouter, createWebHashHistory } from 'vue-router'
import InfoView from '@/views/InfoView.vue'
import ListView from '@/views/ListView.vue'
import SettingsView from '@/views/SettingsView.vue'
import SharedView from '@/views/SharedView.vue'

// Hash URLs (#/reglages) so the app works on any static host. Every page is
// in the main bundle, so the whole app works offline.
export default createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'list', component: ListView },
    { path: '/partage', name: 'shared', component: SharedView },
    { path: '/reglages', redirect: '/reglages/produits' },
    { path: '/reglages/:tab(produits|categories|preferences|sauvegarde)', name: 'settings', component: SettingsView },
    { path: '/aide', name: 'help', component: InfoView },
    { path: '/a-propos', name: 'about', component: InfoView },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior: () => ({ top: 0 }),
})
