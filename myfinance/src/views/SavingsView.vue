<script setup>
import { ref, computed } from 'vue'
import {
  Plus,
  PiggyBank,
  Target,
  X,
  Trash2,
  Wallet,
  CalendarDays,
  ArrowDownToLine,
} from 'lucide-vue-next'

const goals = ref([
  { id: 1, name: 'Mon ordinateur', target: 500000, saved: 175000, deadline: '2027-06-30' },
  { id: 2, name: "Fonds d'urgence", target: 300000, saved: 80000, deadline: '2027-12-31' },
  { id: 3, name: 'Projet personnel', target: 200000, saved: 45000, deadline: '2027-09-30' },
])

const showAddModal = ref(false)
const showDepositModal = ref(false)
const selectedGoal = ref(null)

const newGoal = ref({
  name: '',
  target: '',
  deadline: '',
})

const depositAmount = ref('')

const totalSaved = computed(() =>
  goals.value.reduce((total, goal) => total + goal.saved, 0)
)

const totalTarget = computed(() =>
  goals.value.reduce((total, goal) => total + goal.target, 0)
)

const overallProgress = computed(() =>
  totalTarget.value ? Math.min((totalSaved.value / totalTarget.value) * 100, 100) : 0
)

const formatMoney = (amount) =>
  new Intl.NumberFormat('fr-FR').format(amount) + ' FCFA'

const progress = (goal) =>
  goal.target ? Math.min((goal.saved / goal.target) * 100, 100) : 0

function addGoal() {
  if (!newGoal.value.name.trim() || Number(newGoal.value.target) <= 0) return

  goals.value.push({
    id: Date.now(),
    name: newGoal.value.name,
    target: Number(newGoal.value.target),
    saved: 0,
    deadline: newGoal.value.deadline,
  })

  newGoal.value = { name: '', target: '', deadline: '' }
  showAddModal.value = false
}

function openDeposit(goal) {
  selectedGoal.value = goal
  depositAmount.value = ''
  showDepositModal.value = true
}

function makeDeposit() {
  const amount = Number(depositAmount.value)

  if (!amount || amount <= 0 || !selectedGoal.value) return

  selectedGoal.value.saved += amount
  showDepositModal.value = false
  selectedGoal.value = null
}

function deleteGoal(id) {
  goals.value = goals.value.filter(goal => goal.id !== id)
}
</script>

<template>
  <div class="space-y-8 pb-10">

    <!-- En-tête -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <p class="text-sm text-gray-400 mb-1">Mon patrimoine</p>
        <h1 class="text-2xl font-bold text-gray-800">Mon épargne</h1>
        <p class="text-sm text-gray-500 mt-1">
          Chaque petite économie te rapproche de tes objectifs.
        </p>
      </div>

      <button
        @click="showAddModal = true"
        class="flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-5 py-3 rounded-xl font-medium transition"
      >
        <Plus :size="19" />
        Nouvel objectif
      </button>
    </div>

    <!-- Résumé -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-5">

      <div class="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-500">Total épargné</p>
            <h2 class="text-2xl font-bold text-gray-800 mt-2">
              {{ formatMoney(totalSaved) }}
            </h2>
          </div>
          <div class="w-12 h-12 rounded-xl bg-pink-100 text-pink-500 flex items-center justify-center">
            <PiggyBank :size="24" />
          </div>
        </div>
        <p class="text-xs text-gray-400 mt-4">Montant actuellement mis de côté</p>
      </div>

      <div class="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-500">Objectif total</p>
            <h2 class="text-2xl font-bold text-gray-800 mt-2">
              {{ formatMoney(totalTarget) }}
            </h2>
          </div>
          <div class="w-12 h-12 rounded-xl bg-yellow-100 text-yellow-600 flex items-center justify-center">
            <Target :size="24" />
          </div>
        </div>
        <p class="text-xs text-gray-400 mt-4">Somme de tous tes objectifs</p>
      </div>

      <div class="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-500">Progression globale</p>
            <h2 class="text-2xl font-bold text-gray-800 mt-2">
              {{ overallProgress.toFixed(1) }} %
            </h2>
          </div>
          <div class="w-12 h-12 rounded-xl bg-blue-100 text-blue-500 flex items-center justify-center">
            <Wallet :size="24" />
          </div>
        </div>
        <div class="w-full bg-gray-100 rounded-full h-2 mt-5">
          <div
            class="bg-blue-500 h-2 rounded-full transition-all"
            :style="{ width: overallProgress + '%' }"
          ></div>
        </div>
      </div>

    </div>

    <!-- Objectifs -->
    <div>
      <div class="flex items-center justify-between mb-5">
        <div>
          <h2 class="text-lg font-bold text-gray-800">Mes objectifs</h2>
          <p class="text-sm text-gray-400 mt-1">Suis l'évolution de tes économies.</p>
        </div>
        <span class="text-sm text-gray-500">{{ goals.length }} objectif(s)</span>
      </div>

      <div v-if="goals.length" class="grid grid-cols-1 lg:grid-cols-2 gap-5">

        <div
          v-for="(goal, index) in goals"
          :key="goal.id"
          class="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
        >
          <div class="flex items-start justify-between">
            <div class="flex items-center gap-3">
              <div
                class="w-12 h-12 rounded-xl flex items-center justify-center"
                :class="[
                  index % 3 === 0 ? 'bg-blue-100 text-blue-500' :
                  index % 3 === 1 ? 'bg-pink-100 text-pink-500' :
                  'bg-yellow-100 text-yellow-600'
                ]"
              >
                <Target :size="23" />
              </div>

              <div>
                <h3 class="font-semibold text-gray-800">{{ goal.name }}</h3>
                <p class="text-xs text-gray-400 mt-1">
                  <CalendarDays :size="13" class="inline mr-1" />
                  {{ goal.deadline || 'Aucune échéance' }}
                </p>
              </div>
            </div>

            <button
              @click="deleteGoal(goal.id)"
              class="text-gray-300 hover:text-red-500 transition"
              title="Supprimer"
            >
              <Trash2 :size="18" />
            </button>
          </div>

          <div class="mt-7 flex items-end justify-between">
            <div>
              <p class="text-xs text-gray-400 mb-1">Déjà économisé</p>
              <p class="text-xl font-bold text-gray-800">
                {{ formatMoney(goal.saved) }}
              </p>
            </div>
            <p class="text-sm font-semibold text-blue-500">
              {{ progress(goal).toFixed(0) }} %
            </p>
          </div>

          <div class="w-full bg-gray-100 rounded-full h-2.5 mt-4">
            <div
              class="h-2.5 rounded-full transition-all"
              :class="[
                index % 3 === 0 ? 'bg-blue-400' :
                index % 3 === 1 ? 'bg-pink-400' :
                'bg-yellow-400'
              ]"
              :style="{ width: progress(goal) + '%' }"
            ></div>
          </div>

          <div class="flex justify-between text-xs text-gray-400 mt-3">
            <span>Objectif : {{ formatMoney(goal.target) }}</span>
            <span>Reste : {{ formatMoney(Math.max(goal.target - goal.saved, 0)) }}</span>
          </div>

          <button
            @click="openDeposit(goal)"
            class="w-full mt-6 flex items-center justify-center gap-2 py-3 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 font-medium text-sm transition"
          >
            <ArrowDownToLine :size="17" />
            Ajouter une économie
          </button>
        </div>

      </div>

      <div v-else class="bg-white rounded-2xl p-10 text-center border border-gray-100">
        <PiggyBank :size="40" class="mx-auto text-pink-300 mb-3" />
        <h3 class="font-semibold text-gray-700">Aucun objectif pour le moment</h3>
        <p class="text-sm text-gray-400 mt-2">Commence par créer ton premier objectif d'épargne.</p>
      </div>
    </div>

    <!-- Modal nouvel objectif -->
    <div
      v-if="showAddModal"
      class="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center p-4 z-50"
    >
      <div class="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-lg font-bold text-gray-800">Nouvel objectif</h2>
          <button @click="showAddModal = false" class="text-gray-400 hover:text-gray-700">
            <X :size="21" />
          </button>
        </div>

        <form @submit.prevent="addGoal" class="space-y-4">
          <div>
            <label class="text-sm font-medium text-gray-600">Nom de l'objectif</label>
            <input
              v-model="newGoal.name"
              type="text"
              placeholder="Ex : Acheter un ordinateur"
              required
              class="w-full mt-2 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blue-400"
            />
          </div>

          <div>
            <label class="text-sm font-medium text-gray-600">Montant à atteindre (FCFA)</label>
            <input
              v-model="newGoal.target"
              type="number"
              min="1"
              placeholder="500000"
              required
              class="w-full mt-2 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blue-400"
            />
          </div>

          <div>
            <label class="text-sm font-medium text-gray-600">Date limite</label>
            <input
              v-model="newGoal.deadline"
              type="date"
              class="w-full mt-2 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blue-400"
            />
          </div>

          <button
            type="submit"
            class="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-xl font-medium transition"
          >
            Créer l'objectif
          </button>
        </form>
      </div>
    </div>

    <!-- Modal dépôt -->
    <div
      v-if="showDepositModal"
      class="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center p-4 z-50"
    >
      <div class="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-lg font-bold text-gray-800">Ajouter une économie</h2>
          <button @click="showDepositModal = false" class="text-gray-400 hover:text-gray-700">
            <X :size="21" />
          </button>
        </div>

        <p class="text-sm text-gray-500 mb-4">
          Objectif : <strong class="text-gray-800">{{ selectedGoal?.name }}</strong>
        </p>

        <form @submit.prevent="makeDeposit">
          <label class="text-sm font-medium text-gray-600">Montant à ajouter (FCFA)</label>
          <input
            v-model="depositAmount"
            type="number"
            min="1"
            placeholder="Ex : 10000"
            required
            class="w-full mt-2 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-pink-400"
          />

          <button
            type="submit"
            class="w-full mt-5 bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-xl font-medium transition"
          >
            Confirmer le dépôt
          </button>
        </form>
      </div>
    </div>

  </div>
</template>