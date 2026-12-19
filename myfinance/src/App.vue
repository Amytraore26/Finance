<script setup>
import { RouterLink, RouterView } from 'vue-router'
import {
  LayoutDashboard,
  ArrowLeftRight,
  Wallet,
  PiggyBank,
  ChartNoAxesCombined,
  Settings,
  CircleHelp,
  Bell,
  Search,
  Menu,
} from 'lucide-vue-next'

const menuItems = [
  { name: 'Tableau de bord', path: '/', icon: LayoutDashboard },
  { name: 'Transactions', path: '/transactions', icon: ArrowLeftRight },
  { name: 'Budgets', path: '/budgets', icon: Wallet },
  { name: 'Épargne', path: '/savings', icon: PiggyBank },
  { name: 'Statistiques', path: '/statistics', icon: ChartNoAxesCombined },
]
</script>

<template>
  <div class="min-h-screen bg-[#F8F9FC] text-white md:flex">

<aside class="flex w-full flex-col bg-pink-400 text-white border-r border-pink-200 md:min-h-screen md:w-64 md:shrink-0">
      <div class="flex items-center justify-between border-b border-gray-100 px-6 py-6">
        <div>
          <h1 class="text-2xl font-bold tracking-tight text-white">
            MyFinance<span class="text-blue-500">.</span>
          </h1>
          <p class="mt-1 text-xs text-white">Votre argent, en équilibre.</p>
        </div>
        <Menu class="h-6 w-6 text-white md:hidden" />
      </div>

      <nav class="flex gap-2 overflow-x-auto p-4 md:flex-1 md:flex-col">
        <p class="hidden px-3 pb-2 text-xs font-semibold uppercase tracking-widest text-white md:block">
          MENU PRINCIPAL
        </p>

        <RouterLink
          v-for="item in menuItems"
          :key="item.path"
          :to="item.path"
          class="flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm text-gray-500 transition hover:bg-blue-50 hover:text-blue-600"
          active-class="!bg-blue-100 !text-blue-600 font-semibold"
        >
          <component :is="item.icon" class="h-5 w-5" />
          {{ item.name }}
        </RouterLink>
      </nav>

      <div class="hidden space-y-2 border-t border-gray-100 p-4 md:block">

        <button class="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-white transition hover:bg-yellow-50 hover:text-yellow-600">
          <Settings class="h-5 w-5" />
          Paramètres
        </button>

        <button class="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-white transition hover:bg-pink-50 hover:text-pink-500">
          <CircleHelp class="h-5 w-5" />
          Aide
        </button>

        <div class="mt-5 rounded-2xl bg-gradient-to-br from-blue-50 via-white to-pink-50 p-4">
          <div class="mb-2 flex items-center gap-2">
            <PiggyBank class="h-5 w-5 text-blue-500" />
            <span class="text-sm font-semibold text-gray-700">Petit rappel</span>
          </div>
          <p class="text-xs leading-relaxed text-gray-500">
            Chaque économie compte. Continue à avancer vers tes objectifs !
          </p>
        </div>

      </div>
    </aside>

    <main class="min-w-0 flex-1">

      <header class="flex items-center justify-between border-b border-gray-100 bg-white px-5 py-5 md:px-10">

        <div>
          <p class="text-sm text-gray-400">Bienvenue dans ton espace</p>
          <h2 class="text-lg font-semibold text-gray-800">Ton espace financier</h2>
        </div>

        <div class="flex items-center gap-3">

          <button class="hidden rounded-full bg-blue-50 p-3 text-blue-500 transition hover:bg-blue-100 sm:block">
            <Search class="h-5 w-5" />
          </button>

          <button class="relative rounded-full bg-pink-50 p-3 text-pink-500 transition hover:bg-pink-100">
            <Bell class="h-5 w-5" />
            <span class="absolute right-2 top-2 h-2 w-2 rounded-full bg-yellow-400"></span>
          </button>

          <div class="flex h-10 w-10 items-center justify-center rounded-full bg-yellow-100 font-semibold text-yellow-700">
            A
          </div>

        </div>
      </header>

      <section class="p-5 md:p-10">
        <RouterView />
      </section>

    </main>
  </div>
</template>