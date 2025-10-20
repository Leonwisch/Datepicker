<template>
  <main class="min-h-screen flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 p-6">
    <h1 class="text-3xl font-bold mb-8 text-gray-800 dark:text-gray-100">
      Nuxt 3 + Tailwind + Datepicker Demo
    </h1>

    <Icon icon="ri:accessibility-fill" class="text-4xl text-orange-500 mb-6" />

    <AppDatepicker
      v-model="dateRange"
      label="Zeitraum"
      placeholder="Wähle Zeitraum"
      range
      prefix-icon="ri:calendar-2-fill"
      suffix-icon="📅"
      theme="blue"
    />
  </main>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AppDatepicker from '../components/DatepickerTest.vue'
import Icon from '../components/icons/icon.vue'

const dateRange = ref<[Date|null, Date|null] | null>(null)
</script>
