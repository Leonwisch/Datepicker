<template>
  <main class="min-h-screen flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 p-6">
    <h1 class="text-3xl font-bold mb-8 text-gray-800 dark:text-gray-100">
      Nuxt 3 + Tailwind + Datepicker Demo
    </h1>

    <AppDatepicker
      v-model="date"
      label="Zeitraum"
      placeholder="Wähle Zeitraum"
      :range="false"
      prefix-icon="ri:calendar-fill"
      suffix-icon="ri:close-large-fill"
      theme="blue"
      :invalid="false"
      :disabled="false"
      position="left"
      mode="datetime"
      min-date=""
      max-date=""
      :text-input = "true"
    />

  </main>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AppDatepicker from '../components/datepicker.vue'
import Icon from '../components/icons/icon.vue'

const date = ref();
</script>
