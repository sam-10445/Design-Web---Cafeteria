import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import CardapioView from '@/views/CardapioView.vue'
import CarrinhoView from '@/views/CarrinhoView.vue'
import ContatoView from '@/views/ContatoView.vue'
import EventosView from '@/views/EventosView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [{
    path: '/',
    name: 'Home',
    component: HomeView
  },
  {
    path: '/cardapio',
    name: 'Cardapio',
    component: CardapioView
  },
  {
    path: '/eventos',
    name: 'Eventos',
    component: EventosView
  },
  {
    path: '/contato',
    name: 'Contato',
    component: ContatoView
  },
  {
    path: '/carrinho',
    name: 'Carrinho',
    component: CarrinhoView
  }],
})

export default router
