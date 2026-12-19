import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import SaboresView from '../views/SaboresView.vue'
import NovidadesView from '../views/NovidadesView.vue'
import PromocoesView from '../views/PromocoesView.vue'
import ContatoView from '../views/ContatoView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/sabores', name: 'sabores', component: SaboresView },
  { path: '/novidades', name: 'novidades', component: NovidadesView },
  { path: '/promocoes', name: 'promocoes', component: PromocoesView },
  { path: '/contato', name: 'contato', component: ContatoView }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
