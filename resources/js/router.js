import { createRouter, createWebHistory } from 'vue-router';
import HomePage from './pages/HomePage.vue';

const routes = [
  { path: '/', component: HomePage },
  {
    path: '/projects/checklist',
    component: () => import('./pages/ChecklistPage.vue'),
  },
  {
    path: '/projects/stock-analysis',
    component: () => import('./pages/StockAnalysisPage.vue'),
  },
  {
    path: '/projects/knowledge-base',
    component: () => import('./pages/KnowledgeBasePage.vue'),
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    }
    return { top: 0 };
  },
});

export default router;
