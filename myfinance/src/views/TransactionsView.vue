<script setup>
import { ref, computed } from 'vue'
import {
  Plus,
  Search,
  ArrowDownLeft,
  ArrowUpRight,
  Trash2,
  X,
} from 'lucide-vue-next'

const showForm = ref(false)
const search = ref('')
const filter = ref('Toutes')

const transactions = ref([
  { id: 1, title: 'Salaire', category: 'Travail', date: '18/12/2026', amount: 90000, type: 'Revenu' },
  { id: 2, title: 'Transport', category: 'Transport', date: '17/12/2026', amount: 2500, type: 'Dépense' },
  { id: 3, title: 'Courses', category: 'Alimentation', date: '16/12/2026', amount: 12000, type: 'Dépense' },
  { id: 4, title: 'Épargne mensuelle', category: 'Épargne', date: '15/12/2026', amount: 10000, type: 'Revenu' },
])

const form = ref({
  title: '',
  category: 'Alimentation',
  amount: '',
  type: 'Dépense',
  date: new Date().toISOString().slice(0, 10),
})

const filteredTransactions = computed(() => {
  return transactions.value.filter((transaction) => {
    const matchesFilter =
      filter.value === 'Toutes' || transaction.type === filter.value

    const matchesSearch = transaction.title
      .toLowerCase()
      .includes(search.value.toLowerCase())

    return matchesFilter && matchesSearch
  })
})

const totalIncome = computed(() =>
  transactions.value
    .filter(t => t.type === 'Revenu')
    .reduce((sum, t) => sum + Number(t.amount), 0)
)

const totalExpense = computed(() =>
  transactions.value
    .filter(t => t.type === 'Dépense')
    .reduce((sum, t) => sum + Number(t.amount), 0)
)

const formatMoney = (amount) =>
  new Intl.NumberFormat('fr-FR').format(amount) + ' FCFA'

const formatDate = (date) =>
  new Date(date + 'T00:00:00').toLocaleDateString('fr-FR')

function addTransaction() {
  if (!form.value.title || !form.value.amount || Number(form.value.amount) <= 0) {
    return
  }

  transactions.value.unshift({
    id: Date.now(),
    title: form.value.title,
    category: form.value.category,
    amount: Number(form.value.amount),
    type: form.value.type,
    date: form.value.date,
  })

  form.value = {
    title: '',
    category: 'Alimentation',
    amount: '',
    type: 'Dépense',
    date: new Date().toISOString().slice(0, 10),
  }

  showForm.value = false
}

function deleteTransaction(id) {
  transactions.value = transactions.value.filter(t => t.id !== id)
}
</script>

<template>
  <div class="space-y-8">

    <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <p class="text-sm text-gray-400">Gestion financière</p>
        <h1 class="mt-1 text-3xl font-bold text-[#344054]">Transactions</h1>
        <p class="mt-2 text-sm text-gray-500">
          Suis et organise toutes tes opérations financières.
        </p>
      </div>

      <button
        @click="showForm = true"
        class="flex items-center justify-center gap-2 rounded-xl bg-[#35B982] px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-[#279F70]"
      >
        <Plus :size="19" />
        Ajouter une opération
      </button>
    </div>

    <!-- Résumé -->
    <div class="grid gap-5 sm:grid-cols-2">
      <div class="rounded-2xl bg-[#DDF5E8] p-6">
        <div class="flex items-center gap-3">
          <div class="rounded-xl bg-white/70 p-3 text-[#238653]">
            <ArrowDownLeft :size="22" />
          </div>
          <p class="font-medium text-[#238653]">Total des revenus</p>
        </div>
        <h2 class="mt-5 text-2xl font-bold text-[#238653]">
          {{ formatMoney(totalIncome) }}
        </h2>
      </div>

      <div class="rounded-2xl bg-[#FFE1E7] p-6">
        <div class="flex items-center gap-3">
          <div class="rounded-xl bg-white/70 p-3 text-[#C74665]">
            <ArrowUpRight :size="22" />
          </div>
          <p class="font-medium text-[#C74665]">Total des dépenses</p>
        </div>
        <h2 class="mt-5 text-2xl font-bold text-[#C74665]">
          {{ formatMoney(totalExpense) }}
        </h2>
      </div>
    </div>

    <!-- Liste -->
    <div class="rounded-2xl bg-white p-5 shadow-sm sm:p-7">

      <div class="mb-6 flex flex-col justify-between gap-4 sm:flex-row">
        <h2 class="text-lg font-bold text-[#344054]">Toutes les opérations</h2>

        <div class="flex flex-col gap-3 sm:flex-row">
          <div class="flex items-center gap-2 rounded-xl border border-gray-100 px-3 py-2">
            <Search :size="18" class="text-gray-400" />
            <input
              v-model="search"
              type="text"
              placeholder="Rechercher..."
              class="w-full text-sm outline-none sm:w-36"
            />
          </div>

          <select
            v-model="filter"
            class="rounded-xl border border-gray-100 px-3 py-2 text-sm outline-none"
          >
            <option>Toutes</option>
            <option>Revenu</option>
            <option>Dépense</option>
          </select>
        </div>
      </div>

      <div v-if="filteredTransactions.length" class="space-y-3">
        <div
          v-for="transaction in filteredTransactions"
          :key="transaction.id"
          class="flex items-center justify-between gap-3 rounded-xl border border-gray-50 p-4 transition hover:bg-gray-50"
        >
          <div class="flex min-w-0 items-center gap-3">
            <div
              class="rounded-xl p-3"
              :class="transaction.type === 'Revenu'
                ? 'bg-[#DDF5E8] text-[#238653]'
                : 'bg-[#FFE1E7] text-[#C74665]'"
            >
              <ArrowDownLeft v-if="transaction.type === 'Revenu'" :size="20" />
              <ArrowUpRight v-else :size="20" />
            </div>

            <div class="min-w-0">
              <h3 class="truncate font-semibold text-[#344054]">
                {{ transaction.title }}
              </h3>
              <p class="text-xs text-gray-400">
                {{ transaction.category }} · {{ formatDate(transaction.date) }}
              </p>
            </div>
          </div>

          <div class="flex shrink-0 items-center gap-3">
            <span
              class="text-sm font-bold sm:text-base"
              :class="transaction.type === 'Revenu' ? 'text-[#238653]' : 'text-[#C74665]'"
            >
              {{ transaction.type === 'Revenu' ? '+' : '-' }}
              {{ formatMoney(transaction.amount) }}
            </span>

            <button
              @click="deleteTransaction(transaction.id)"
              class="rounded-lg p-2 text-gray-300 transition hover:bg-red-50 hover:text-red-500"
              title="Supprimer"
            >
              <Trash2 :size="17" />
            </button>
          </div>
        </div>
      </div>

      <p v-else class="py-10 text-center text-sm text-gray-400">
        Aucune transaction trouvée.
      </p>
    </div>

    <!-- Formulaire -->
    <div
      v-if="showForm"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      @click.self="showForm = false"
    >
      <div class="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <div class="mb-6 flex items-center justify-between">
          <h2 class="text-xl font-bold text-[#344054]">Nouvelle opération</h2>
          <button @click="showForm = false" class="text-gray-400 hover:text-gray-700">
            <X :size="22" />
          </button>
        </div>

        <form @submit.prevent="addTransaction" class="space-y-4">

          <div>
            <label class="mb-2 block text-sm font-medium text-gray-600">Type</label>
            <select v-model="form.type" class="w-full rounded-xl border border-gray-200 p-3 outline-none">
              <option>Revenu</option>
              <option>Dépense</option>
            </select>
          </div>

          <div>
            <label class="mb-2 block text-sm font-medium text-gray-600">Description</label>
            <input
              v-model="form.title"
              type="text"
              placeholder="Ex : Salaire, transport..."
              required
              class="w-full rounded-xl border border-gray-200 p-3 outline-none focus:border-[#35B982]"
            />
          </div>

          <div>
            <label class="mb-2 block text-sm font-medium text-gray-600">Catégorie</label>
            <select v-model="form.category" class="w-full rounded-xl border border-gray-200 p-3 outline-none">
              <option>Alimentation</option>
              <option>Transport</option>
              <option>Logement</option>
              <option>Travail</option>
              <option>Santé</option>
              <option>Épargne</option>
              <option>Loisirs</option>
              <option>Autre</option>
            </select>
          </div>

          <div>
            <label class="mb-2 block text-sm font-medium text-gray-600">Montant (FCFA)</label>
            <input
              v-model="form.amount"
              type="number"
              min="1"
              placeholder="Ex : 5000"
              required
              class="w-full rounded-xl border border-gray-200 p-3 outline-none focus:border-[#35B982]"
            />
          </div>

          <div>
            <label class="mb-2 block text-sm font-medium text-gray-600">Date</label>
            <input
              v-model="form.date"
              type="date"
              required
              class="w-full rounded-xl border border-gray-200 p-3 outline-none"
            />
          </div>

          <button
            type="submit"
            class="w-full rounded-xl bg-[#35B982] py-3 font-semibold text-white transition hover:bg-[#279F70]"
          >
            Enregistrer l'opération
          </button>
        </form>
      </div>
    </div>

  </div>
</template>