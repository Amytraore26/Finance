import { createRouter, createWebHistory } from 'vue-router'

import DashboardView from '../views/DashboardView.vue'
import TransactionsView from '../views/TransactionsView.vue'
import BudgetsView from '../views/BudgetsView.vue'
import SavingsView from '../views/SavingsView.vue'
import StatisticsView from '../views/StatisticsView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    { path: '/', name: 'dashboard', component: DashboardView },
    { path: '/transactions', name: 'transactions', component: TransactionsView },
    { path: '/budgets', name: 'budgets', component: BudgetsView },
    { path: '/savings', name: 'savings', component: SavingsView },
    { path: '/statistics', name: 'statistics', component: StatisticsView },
  ],
})

export default router