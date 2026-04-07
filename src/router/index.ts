import { createRouter, createWebHistory } from '@ionic/vue-router';
import { RouteRecordRaw } from 'vue-router';
import HomePage from '../views/HomePage.vue';
import TarefaPage from '@/views/TarefaPage.vue';
import FavoritosPage from '@/views/FavoritosPage.vue';
import EventosPage from '@/views/EventosPage.vue';

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    redirect: '/home'
  },
  {
    path: '/home',
    name: 'Home',
    component: HomePage
  },
  {
    path: '/tarefa',
    name: 'tarefa',
    component: TarefaPage
  },
  {
    path: '/favoritos',
    name: 'favoritos',
    component: FavoritosPage
  },
  {
    path: '/eventos',
    name: 'eventos',
    component: EventosPage
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
