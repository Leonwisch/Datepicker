<template>
  <main class="min-h-screen flex flex-col items-center justify-center p-6 bg-gray-100 dark:bg-gray-900 space-y-6">
    <h1 class="text-3xl font-bold mb-4 text-gray-800 dark:text-gray-100">Datepicker Props Test</h1>

    <AppDatepicker v-model="d1" label="Standard" placeholder="Datum wählen" />
    <AppDatepicker v-model="d2" label="Disabled" :disabled="true" placeholder="Kann nicht ausgewählt werden" />
    <AppDatepicker v-model="d3" label="Readonly" :readonly="true" placeholder="Nur lesen" />
    <AppDatepicker v-model="d4" label="Range" :range="true" placeholder="Zeitraum wählen" />
    <AppDatepicker v-model="d5" label="Min/Max" :min-date="new Date(2025,0,1)" :max-date="new Date(2025,11,31)" placeholder="Nur 2025" />
    <AppDatepicker v-model="d6" label="Mit Icons" prefix-icon="😄" suffix-icon="📅" placeholder="Mit Icons" />
    <AppDatepicker v-model="d7" label="Custom Format" format="yyyy-MM-dd HH:mm" placeholder="Custom Format" />
    <AppDatepicker v-model="d8" label="Dark Theme" placeholder="Dark" />
    <AppDatepicker v-model="d9" label="Readonly & Disabled" :readonly="true" :disabled="true" placeholder="Nicht editierbar" />
    <AppDatepicker v-model="d10" label="Invalid" :invalid="true" placeholder="Ungültig" />
    <AppDatepicker v-model="d11" label="Text Align Center" text-align="center" placeholder="Zentriert" />
    <AppDatepicker v-model="d12" label="Text Align Right" text-align="right" placeholder="Rechts" />
    <AppDatepicker v-model="d13" label="Time Only" mode="time" placeholder="Nur Zeit" />
    <AppDatepicker v-model="d14" label="Datetime" mode="datetime" placeholder="Datum & Zeit" />
  </main>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AppDatepicker from '../components/DatepickerTest.vue'

const d1 = ref<Date | null>(null)
const d2 = ref<Date | null>(null)
const d3 = ref<Date | null>(new Date())
const d4 = ref<[Date|null, Date|null] | null>(null)
const d5 = ref<Date | null>(null)
const d6 = ref<Date | null>(null)
const d7 = ref<Date | null>(null)
const d8 = ref<Date | null>(null)
const d9 = ref<Date | null>(null)
const d10 = ref<Date | null>(null)
const d11 = ref<Date | null>(null)
const d12 = ref<Date | null>(null)
const d13 = ref<Date | null>(null)
const d14 = ref<Date | null>(null)
</script>
