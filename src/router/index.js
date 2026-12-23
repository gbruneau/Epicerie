import { createRouter, createWebHashHistory } from 'vue-router'
import ListView from '@/views/ListView.vue'

// Hash URLs (#/reglages) so the app works on any static host.
export default createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'list', component: ListView },
    { path: '/reglages', redirect: '/reglages/produits' },
    { path: '/reglages/:tab(produits|categories|sauvegarde)', name: 'settings', component: () => import('@/views/SettingsView.vue') },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})
