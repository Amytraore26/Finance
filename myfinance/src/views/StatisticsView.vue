<script setup>
import { ref, computed } from 'vue'
import { Line, Doughnut } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  ChartNoAxesCombined,
} from 'lucide-vue-next'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler
)

const selectedPeriod = ref('6 mois')

const formatMoney = (amount) =>
  new Intl.NumberFormat('fr-FR').format(amount) + ' FCFA'

const periods = ['7 jours', '30 jours', '6 mois', '1 an']

const statistics = {
  revenus: 250000,
  depenses: 145000,
  solde: 105000,
}

const balance = computed(() => statistics.revenus - statistics.depenses)

const evolutionData = computed(() => {
  const data = {
    '7 jours': {
      labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
      revenus: [15000, 22000, 18000, 30000, 25000, 35000, 28000],
      depenses: [10000, 12000, 8000, 15000, 12000, 18000, 14000],
    },
    '30 jours': {
      labels: ['Sem. 1', 'Sem. 2', 'Sem. 3', 'Sem. 4'],
      revenus: [65000, 55000, 70000, 60000],
      depenses: [35000, 40000, 30000, 40000],
    },
    '6 mois': {
      labels: ['Juil', 'Août', 'Sept', 'Oct', 'Nov', 'Déc'],
      revenus: [180000, 210000, 195000, 230000, 220000, 250000],
      depenses: [120000, 145000, 110000, 160000, 135000, 145000],
    },
    '1 an': {
      labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sept', 'Oct', 'Nov', 'Déc'],
      revenus: [150000, 180000, 170000, 190000, 200000, 210000, 180000, 210000, 195000, 230000, 220000, 250000],
      depenses: [90000, 110000, 105000, 120000, 130000, 125000, 115000, 140000, 110000, 160000, 135000, 145000],
    },
  }

  return data[selectedPeriod.value]
})

const lineChartData = computed(() => ({
  labels: evolutionData.value.labels,
  datasets: [
    {
      label: 'Revenus',
      data: evolutionData.value.revenus,
      borderColor: '#F5C542',
      backgroundColor: 'rgba(245, 197, 66, 0.12)',
      fill: true,
      tension: 0.4,
      pointRadius: 3,
      pointHoverRadius: 6,
    },
    {
      label: 'Dépenses',
      data: evolutionData.value.depenses,
      borderColor: '#F28DB2',
      backgroundColor: 'rgba(242, 141, 178, 0.08)',
      fill: true,
      tension: 0.4,
      pointRadius: 3,
      pointHoverRadius: 6,
    },
  ],
}))

const lineChartOptions = {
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
      },
    },
    tooltip: {
      callbacks: {
        label: (context) =>
          context.dataset.label + ' : ' + formatMoney(context.parsed.y),
      },
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      grid: {
        color: '#F1F2F5',
      },
      ticks: {
        callback: (value) => value >= 1000 ? value / 1000 + 'k' : value,
      },
    },
    x: {
      grid: {
        display: false,
      },
    },
  },
}

const categories = [
  { name: 'Alimentation', amount: 45000, color: '#F28DB2' },
  { name: 'Transport', amount: 30000, color: '#7EB6F5' },
  { name: 'Logement', amount: 40000, color: '#F5C542' },
  { name: 'Loisirs', amount: 18000, color: '#A99AEF' },
  { name: 'Autres', amount: 12000, color: '#A8DCC5' },
]

const totalCategories = computed(() =>
  categories.reduce((total, category) => total + category.amount, 0)
)

const doughnutData = {
  labels: categories.map(category => category.name),
  datasets: [
    {
      data: categories.map(category => category.amount),
      backgroundColor: categories.map(category => category.color),
      borderWidth: 0,
      hoverOffset: 6,
    },
  ],
}

const doughnutOptions = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: '72%',
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      callbacks: {
        label: (context) =>
          context.label + ' : ' + formatMoney(context.parsed),
      },
    },
  },
}
</script>

<template>
  <div class="space-y-8 pb-10">

    <!-- En-tête -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <p class="text-sm text-gray-400 mb-1">Vue d'ensemble</p>
        <h1 class="text-2xl font-bold text-gray-800">Statistiques</h1>
        <p class="text-sm text-gray-500 mt-1">
          Comprends mieux tes habitudes financières.
        </p>
      </div>

      <div class="flex flex-wrap gap-2">
        <button
          v-for="period in periods"
          :key="period"
          @click="selectedPeriod = period"
          class="px-4 py-2 rounded-xl text-sm font-medium transition"
          :class="selectedPeriod === period
            ? 'bg-blue-500 text-white shadow-sm'
            : 'bg-white text-gray-500 border border-gray-100 hover:bg-blue-50'"
        >
          {{ period }}
        </button>
      </div>
    </div>

    <!-- Cartes résumé -->
    <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">

      <div class="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <div class="flex justify-between items-center">
          <div>
            <p class="text-sm text-gray-500">Total des revenus</p>
            <h2 class="text-2xl font-bold text-gray-800 mt-2">
              {{ formatMoney(statistics.revenus) }}
            </h2>
          </div>
          <div class="w-12 h-12 rounded-xl bg-yellow-100 text-yellow-600 flex items-center justify-center">
            <TrendingUp :size="24" />
          </div>
        </div>
        <p class="text-xs text-gray-400 mt-4">Revenus enregistrés</p>
      </div>

      <div class="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <div class="flex justify-between items-center">
          <div>
            <p class="text-sm text-gray-500">Total des dépenses</p>
            <h2 class="text-2xl font-bold text-gray-800 mt-2">
              {{ formatMoney(statistics.depenses) }}
            </h2>
          </div>
          <div class="w-12 h-12 rounded-xl bg-pink-100 text-pink-500 flex items-center justify-center">
            <TrendingDown :size="24" />
          </div>
        </div>
        <p class="text-xs text-gray-400 mt-4">Dépenses enregistrées</p>
      </div>

      <div class="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <div class="flex justify-between items-center">
          <div>
            <p class="text-sm text-gray-500">Solde disponible</p>
            <h2 class="text-2xl font-bold text-gray-800 mt-2">
              {{ formatMoney(balance) }}
            </h2>
          </div>
          <div class="w-12 h-12 rounded-xl bg-blue-100 text-blue-500 flex items-center justify-center">
            <Wallet :size="24" />
          </div>
        </div>
        <p class="text-xs text-gray-400 mt-4">Revenus moins dépenses</p>
      </div>

    </div>

    <!-- Évolution financière -->
    <div class="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
      <div class="flex items-center gap-3 mb-6">
        <div class="w-10 h-10 rounded-xl bg-blue-100 text-blue-500 flex items-center justify-center">
          <ChartNoAxesCombined :size="21" />
        </div>
        <div>
          <h2 class="font-bold text-gray-800">Évolution financière</h2>
          <p class="text-xs text-gray-400 mt-1">Comparaison des revenus et dépenses</p>
        </div>
      </div>

      <div class="h-80">
        <Line :data="lineChartData" :options="lineChartOptions" />
      </div>
    </div>

    <!-- Répartition des dépenses -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">

      <div class="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <h2 class="font-bold text-gray-800">Répartition des dépenses</h2>
        <p class="text-xs text-gray-400 mt-1">Où va ton argent ?</p>

        <div class="relative h-64 mt-5">
          <Doughnut :data="doughnutData" :options="doughnutOptions" />

          <div class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <p class="text-xs text-gray-400">Total dépensé</p>
            <p class="text-xl font-bold text-gray-800">
              {{ formatMoney(totalCategories) }}
            </p>
          </div>
        </div>

        <div class="space-y-4 mt-5">
          <div
            v-for="category in categories"
            :key="category.name"
            class="flex items-center justify-between"
          >
            <div class="flex items-center gap-3">
              <span
                class="w-3 h-3 rounded-full"
                :style="{ backgroundColor: category.color }"
              ></span>
              <span class="text-sm text-gray-600">{{ category.name }}</span>
            </div>

            <div class="text-right">
              <span class="text-sm font-semibold text-gray-800">
                {{ formatMoney(category.amount) }}
              </span>
              <span class="text-xs text-gray-400 ml-2">
                {{ ((category.amount / totalCategories) * 100).toFixed(0) }} %
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Bilan -->
      <div class="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <h2 class="font-bold text-gray-800">Mon bilan financier</h2>
        <p class="text-xs text-gray-400 mt-1">Résumé de ta situation</p>

        <div class="mt-7 space-y-6">

          <div class="bg-yellow-50 rounded-2xl p-5">
            <p class="text-sm text-yellow-700">Revenus</p>
            <p class="text-xl font-bold text-gray-800 mt-2">
              + {{ formatMoney(statistics.revenus) }}
            </p>
          </div>

          <div class="bg-pink-50 rounded-2xl p-5">
            <p class="text-sm text-pink-600">Dépenses</p>
            <p class="text-xl font-bold text-gray-800 mt-2">
              - {{ formatMoney(statistics.depenses) }}
            </p>
          </div>

          <div class="bg-blue-50 rounded-2xl p-5">
            <p class="text-sm text-blue-600">Solde restant</p>
            <p class="text-2xl font-bold text-gray-800 mt-2">
              {{ formatMoney(balance) }}
            </p>
          </div>

        </div>

        <div class="mt-6 p-4 rounded-xl bg-gray-50">
          <p class="text-sm text-gray-600">
            Tu as conservé
            <strong class="text-blue-600">
              {{ ((balance / statistics.revenus) * 100).toFixed(1) }} %
            </strong>
            de tes revenus après tes dépenses.
          </p>
        </div>
      </div>

    </div>

  </div>
</template>