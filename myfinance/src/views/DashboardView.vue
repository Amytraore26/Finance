
<script setup>
import { Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'

import {
  Wallet,
  TrendingUp,
  TrendingDown,
  PiggyBank,
  ShoppingBag,
  Coffee,
  Car,
} from 'lucide-vue-next'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
)

const stats = [
  {
    title: 'Solde disponible',
    amount: '245 000',
    description: 'Argent actuellement disponible',
    icon: Wallet,
    color: 'bg-[#BDE0FE] text-[#2474B8]',
  },
  {
    title: 'Revenus du mois',
    amount: '350 000',
    description: 'Total des entrées',
    icon: TrendingUp,
    color: 'bg-[#B7E4C7] text-[#238653]',
  },
  {
    title: 'Dépenses du mois',
    amount: '105 000',
    description: 'Total des sorties',
    icon: TrendingDown,
    color: 'bg-[#FFCAD4] text-[#C74665]',
  },
  {
    title: 'Épargne totale',
    amount: '180 000',
    description: 'Objectif en cours',
    icon: PiggyBank,
    color: 'bg-[#DCC6F7] text-[#8754C7]',
  },
]

const transactions = [
  {
    name: 'Courses alimentaires',
    category: 'Alimentation',
    date: '18 Décembre',
    amount: '- 15 000',
    icon: ShoppingBag,
    color: 'bg-[#FFCAD4] text-[#C74665]',
    type: 'expense',
  },
  {
    name: 'Salaire',
    category: 'Revenu',
    date: '15 Décembre',
    amount: '+ 45 000',
    icon: Wallet,
    color: 'bg-[#B7E4C7] text-[#238653]',
    type: 'income',
  },
  {
    name: 'Transport',
    category: 'Déplacement',
    date: '14 Décembre',
    amount: '- 5 000',
    icon: Car,
    color: 'bg-[#BDE0FE] text-[#2474B8]',
    type: 'expense',
  },
  {
    name: 'Restaurant',
    category: 'Alimentation',
    date: '12 Décembre',
    amount: '- 8 000',
    icon: Coffee,
    color: 'bg-[#FFE8A3] text-[#B27B16]',
    type: 'expense',
  },
]

const chartData = {
  labels: ['Juil.', 'Août', 'Sept.', 'Oct.', 'Nov.', 'Déc.'],
  datasets: [
    {
      label: 'Revenus',
      data: [180000, 220000, 200000, 280000, 300000, 350000],
      borderColor: '#35B982',
      backgroundColor: 'rgba(53, 185, 130, 0.15)',
      fill: true,
      tension: 0.4,
      pointBackgroundColor: '#35B982',
      pointRadius: 4,
    },
    {
      label: 'Dépenses',
      data: [90000, 120000, 85000, 150000, 110000, 105000],
      borderColor: '#F07891',
      backgroundColor: 'rgba(240, 120, 145, 0.12)',
      fill: true,
      tension: 0.4,
      pointBackgroundColor: '#F07891',
      pointRadius: 4,
    },
  ],
}

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'top',
      align: 'end',
      labels: {
        usePointStyle: true,
        boxWidth: 8,
        padding: 20,
        color: '#667085',
      },
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      grid: {
        color: '#EDF1F7',
      },
      ticks: {
        color: '#98A2B3',
        callback: (value) => `${value / 1000}k`,
      },
    },
    x: {
      grid: {
        display: false,
      },
      ticks: {
        color: '#98A2B3',
      },
    },
  },
}
</script>

<template>
  <div class="min-h-screen space-y-8 bg-[#F7F8FC]">

    <!-- Bienvenue -->
    <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <p class="text-sm font-medium text-[#98A2B3]">
          Vendredi 18 décembre 2026
        </p>
        <h1 class="mt-1 text-3xl font-bold text-[#344054]">
          Bonjour ! 👋
        </h1>
        <p class="mt-1 text-sm text-[#98A2B3]">
          Voici un aperçu de votre situation financière.
        </p>
      </div>

      <button class="rounded-xl bg-[#35B982] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#279F6E]">
        + Ajouter une transaction
      </button>
    </div>

    <!-- Cartes financières -->
    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      <div
        v-for="stat in stats"
        :key="stat.title"
        class="rounded-2xl border border-[#EEF0F5] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
      >
        <div class="flex items-center justify-between">
          <p class="text-sm font-medium text-[#667085]">
            {{ stat.title }}
          </p>

          <div :class="['rounded-2xl p-3', stat.color]">
            <component :is="stat.icon" class="h-6 w-6" />
          </div>
        </div>

        <h2 class="mt-5 text-2xl font-bold text-[#344054]">
          {{ stat.amount }}
          <span class="text-sm font-medium">FCFA</span>
        </h2>

        <p class="mt-2 text-xs text-[#98A2B3]">
          {{ stat.description }}
        </p>
      </div>
    </div>

    <!-- Graphique et budget -->
    <div class="grid grid-cols-1 gap-5 xl:grid-cols-3">

      <!-- Graphique -->
      <div class="rounded-2xl border border-[#EEF0F5] bg-white p-6 shadow-sm xl:col-span-2">
        <div class="mb-6">
          <h3 class="text-lg font-bold text-[#344054]">
            Évolution financière
          </h3>
          <p class="mt-1 text-sm text-[#98A2B3]">
            Comparaison des revenus et dépenses
          </p>
        </div>

        <div class="h-72">
          <Line :data="chartData" :options="chartOptions" />
        </div>
      </div>

      <!-- Budget -->
      <div class="rounded-2xl border border-[#EEF0F5] bg-white p-6 shadow-sm">
        <h3 class="text-lg font-bold text-[#344054]">
          Mon budget
        </h3>
        <p class="mt-1 text-sm text-[#98A2B3]">
          Budget mensuel
        </p>

        <div class="mt-8 flex justify-center">
          <div class="relative flex h-40 w-40 items-center justify-center rounded-full"
               style="background: conic-gradient(#35B982 0% 70%, #E8F5EE 70% 100%)">
            <div class="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-white">
              <p class="text-3xl font-bold text-[#344054]">70%</p>
              <p class="text-xs text-[#98A2B3]">Utilisé</p>
            </div>
          </div>
        </div>

        <div class="mt-8 space-y-5">
          <div class="flex items-center justify-between text-sm">
            <span class="text-[#667085]">Budget total</span>
            <span class="font-semibold text-[#344054]">150 000 F</span>
          </div>

          <div class="flex items-center justify-between text-sm">
            <span class="text-[#667085]">Dépensé</span>
            <span class="font-semibold text-[#E56F88]">105 000 F</span>
          </div>

          <div class="flex items-center justify-between border-t border-[#EEF0F5] pt-4 text-sm">
            <span class="text-[#667085]">Reste</span>
            <span class="font-bold text-[#279F6E]">45 000 F</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Transactions -->
    <div class="rounded-2xl border border-[#EEF0F5] bg-white p-6 shadow-sm">

      <div class="mb-6 flex items-center justify-between">
        <div>
          <h3 class="text-lg font-bold text-[#344054]">
            Transactions récentes
          </h3>
          <p class="mt-1 text-sm text-[#98A2B3]">
            Vos dernières opérations financières
          </p>
        </div>

        <RouterLink
          to="/transactions"
          class="text-sm font-semibold text-[#35B982] hover:underline"
        >
          Voir tout
        </RouterLink>
      </div>

      <div class="space-y-5">
        <div
          v-for="transaction in transactions"
          :key="transaction.name"
          class="flex items-center justify-between gap-3"
        >
          <div class="flex min-w-0 items-center gap-3">
            <div :class="['rounded-xl p-3', transaction.color]">
              <component :is="transaction.icon" class="h-5 w-5" />
            </div>

            <div class="min-w-0">
              <p class="truncate text-sm font-semibold text-[#344054]">
                {{ transaction.name }}
              </p>
              <p class="text-xs text-[#98A2B3]">
                {{ transaction.category }} · {{ transaction.date }}
              </p>
            </div>
          </div>

          <p
            :class="[
              'shrink-0 text-sm font-bold',
              transaction.type === 'income'
                ? 'text-[#279F6E]'
                : 'text-[#E56F88]',
            ]"
          >
            {{ transaction.amount }} F
          </p>
        </div>
      </div>

    </div>

  </div>
</template>