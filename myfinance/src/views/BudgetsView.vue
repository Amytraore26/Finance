<script setup>
import { ref, computed } from 'vue'
import { Plus, Wallet, Utensils, Car, House, Heart, ShoppingBag, MoreHorizontal, X } from 'lucide-vue-next'

const showForm = ref(false)

const budgets = ref([
  { id: 1, category: 'Alimentation', icon: Utensils, color: '#F59E0B', limit: 50000, spent: 32000 },
  { id: 2, category: 'Transport', icon: Car, color: '#3B82F6', limit: 25000, spent: 18000 },
  { id: 3, category: 'Logement', icon: House, color: '#8B5CF6', limit: 40000, spent: 25000 },
  { id: 4, category: 'Santé', icon: Heart, color: '#EC4899', limit: 15000, spent: 5000 },
  { id: 5, category: 'Shopping', icon: ShoppingBag, color: '#14B8A6', limit: 20000, spent: 12000 },
  { id: 6, category: 'Autres', icon: MoreHorizontal, color: '#64748B', limit: 10000, spent: 3000 },
])

const form = ref({
  category: 'Alimentation',
  limit: '',
})

const totalBudget = computed(() =>
  budgets.value.reduce((sum, budget) => sum + budget.limit, 0)
)

const totalSpent = computed(() =>
  budgets.value.reduce((sum, budget) => sum + budget.spent, 0)
)

const remaining = computed(() => totalBudget.value - totalSpent.value)

const percentage = (budget) =>
  Math.min((budget.spent / budget.limit) * 100, 100)

const formatMoney = (amount) =>
  new Intl.NumberFormat('fr-FR').format(amount) + ' FCFA'

function addBudget() {
  if (!form.value.limit || Number(form.value.limit) <= 0) return

  const existing = budgets.value.find(
    budget => budget.category === form.value.category
  )

  if (existing) {
    existing.limit = Number(form.value.limit)
  } else {
    budgets.value.push({
      id: Date.now(),
      category: form.value.category,
      icon: Wallet,
      color: '#35B982',
      limit: Number(form.value.limit),
      spent: 0,
    })
  }

  form.value.limit = ''
  showForm.value = false
}

function deleteBudget(id) {
  budgets.value = budgets.value.filter(budget => budget.id !== id)
}
</script>

<template>
  <div class="space-y-8">

    <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <p class="text-sm text-gray-400">Organisation financière</p>
        <h1 class="mt-1 text-3xl font-bold text-[#344054]">Mes budgets</h1>
        <p class="mt-2 text-sm text-gray-500">
          Planifie tes dépenses et garde le contrôle de ton argent.
        </p>
      </div>

      <button
        @click="showForm = true"
        class="flex items-center justify-center gap-2 rounded-xl bg-[#35B982] px-5 py-3 font-semibold text-white transition hover:bg-[#279F70]"
      >
        <Plus :size="19" />
        Créer un budget
      </button>
    </div>

    <!-- Résumé -->
    <div class="grid gap-5 sm:grid-cols-3">
      <div class="rounded-2xl bg-[#DCEBFF] p-6">
        <p class="text-sm font-medium text-[#2474B8]">Budget total</p>
        <h2 class="mt-3 text-2xl font-bold text-[#2474B8]">
          {{ formatMoney(totalBudget) }}
        </h2>
      </div>

      <div class="rounded-2xl bg-[#FFE1E7] p-6">
        <p class="text-sm font-medium text-[#C74665]">Total dépensé</p>
        <h2 class="mt-3 text-2xl font-bold text-[#C74665]">
          {{ formatMoney(totalSpent) }}
        </h2>
      </div>

      <div class="rounded-2xl bg-[#DDF5E8] p-6">
        <p class="text-sm font-medium text-[#238653]">Reste disponible</p>
        <h2 class="mt-3 text-2xl font-bold text-[#238653]">
          {{ formatMoney(remaining) }}
        </h2>
      </div>
    </div>

    <!-- Progression générale -->
    <div class="rounded-2xl bg-white p-6 shadow-sm">
      <div class="flex items-center justify-between gap-3">
        <div>
          <h2 class="font-bold text-[#344054]">Utilisation du budget</h2>
          <p class="mt-1 text-sm text-gray-400">Progression globale</p>
        </div>
        <span class="text-lg font-bold text-[#35B982]">
          {{ totalBudget ? Math.round(totalSpent / totalBudget * 100) : 0 }} %
        </span>
      </div>

      <div class="mt-5 h-3 overflow-hidden rounded-full bg-gray-100">
        <div
          class="h-full rounded-full bg-[#35B982] transition-all"
          :style="{ width: `${totalBudget ? Math.min(totalSpent / totalBudget * 100, 100) : 0}%` }"
        ></div>
      </div>
    </div>

    <!-- Budgets par catégorie -->
    <div>
      <h2 class="mb-5 text-xl font-bold text-[#344054]">
        Répartition par catégorie
      </h2>

      <div class="grid gap-5 md:grid-cols-2">
        <div
          v-for="budget in budgets"
          :key="budget.id"
          class="rounded-2xl bg-white p-6 shadow-sm"
        >
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div
                class="rounded-xl p-3"
                :style="{ backgroundColor: budget.color + '20', color: budget.color }"
              >
                <component :is="budget.icon" :size="21" />
              </div>

              <div>
                <h3 class="font-semibold text-[#344054]">
                  {{ budget.category }}
                </h3>
                <p class="text-xs text-gray-400">Budget mensuel</p>
              </div>
            </div>

            <button
              @click="deleteBudget(budget.id)"
              class="text-gray-300 transition hover:text-red-500"
              title="Supprimer"
            >
              <X :size="19" />
            </button>
          </div>

          <div class="mt-6 flex items-end justify-between">
            <div>
              <p class="text-xs text-gray-400">Dépensé</p>
              <p class="mt-1 text-lg font-bold text-[#344054]">
                {{ formatMoney(budget.spent) }}
              </p>
            </div>

            <div class="text-right">
              <p class="text-xs text-gray-400">Limite</p>
              <p class="mt-1 font-semibold text-gray-600">
                {{ formatMoney(budget.limit) }}
              </p>
            </div>
          </div>

          <div class="mt-4 h-2.5 overflow-hidden rounded-full bg-gray-100">
            <div
              class="h-full rounded-full transition-all"
              :style="{
                width: `${percentage(budget)}%`,
                backgroundColor: budget.color
              }"
            ></div>
          </div>

          <div class="mt-3 flex justify-between text-xs">
            <span class="text-gray-400">
              {{ Math.round(budget.spent / budget.limit * 100) }} % utilisé
            </span>
            <span
              :class="budget.spent > budget.limit ? 'text-red-500' : 'text-[#238653]'"
            >
              {{ formatMoney(budget.limit - budget.spent) }} restant
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Formulaire -->
    <div
      v-if="showForm"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      @click.self="showForm = false"
    >
      <div class="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <div class="mb-6 flex items-center justify-between">
          <h2 class="text-xl font-bold text-[#344054]">Nouveau budget</h2>
          <button @click="showForm = false" class="text-gray-400">
            <X :size="22" />
          </button>
        </div>

        <form @submit.prevent="addBudget" class="space-y-5">
          <div>
            <label class="mb-2 block text-sm font-medium text-gray-600">
              Catégorie
            </label>
            <select
              v-model="form.category"
              class="w-full rounded-xl border border-gray-200 p-3 outline-none"
            >
              <option>Alimentation</option>
              <option>Transport</option>
              <option>Logement</option>
              <option>Santé</option>
              <option>Shopping</option>
              <option>Loisirs</option>
              <option>Autres</option>
            </select>
          </div>

          <div>
            <label class="mb-2 block text-sm font-medium text-gray-600">
              Montant du budget (FCFA)
            </label>
            <input
              v-model="form.limit"
              type="number"
              min="1"
              placeholder="Ex : 25000"
              required
              class="w-full rounded-xl border border-gray-200 p-3 outline-none focus:border-[#35B982]"
            />
          </div>

          <button
            type="submit"
            class="w-full rounded-xl bg-[#35B982] py-3 font-semibold text-white transition hover:bg-[#279F70]"
          >
            Enregistrer le budget
          </button>
        </form>
      </div>
    </div>

  </div>
</template>