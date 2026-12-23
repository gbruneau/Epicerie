import { createRouter, createWebHashHistory } from 'vue-router'
import ListView from '@/views/ListView.vue'
import SettingsView from '@/views/SettingsView.vue'

// Hash URLs (#/reglages) so the app works on any static host.
export default createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'list', component: ListView },
    { path: '/reglages', redirect: '/reglages/produits' },
    { path: '/reglages/:tab(produits|categories|sauvegarde)', name: 'settings', component: SettingsView },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})
