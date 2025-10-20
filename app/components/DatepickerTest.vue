<template>
  <div
    class="p-6 rounded-2xl shadow-md w-[420px] transition-colors duration-300"
    :class="theme === 'blue' ? 'bg-sky-50 text-sky-900' : 'bg-gray-800 text-white'"
  >
    <!-- Label anzeigen -->
    <div v-if="label" class="mb-2 text-base font-medium">{{ label }}</div>

    <!-- Titel + Theme Switch -->
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-xl font-semibold">Zeitraum auswählen</h2>
      <button
        @click="toggleTheme"
        class="text-sm px-3 py-1 rounded-lg border transition-colors"
        :class="theme === 'blue'
          ? 'border-sky-400 hover:bg-sky-100 text-sky-700'
          : 'border-gray-500 hover:bg-gray-700 text-gray-200'"
      >
        {{ theme === 'blue' ? '🌙 Dunkel' : '☀️ Hellblau' }}
      </button>
    </div>

    <!-- 🗓️ Datepicker mit Custom Input -->
    <ClientOnly>
  <VueDatePicker
    v-model="value"
    :range="range"
    :type="type"
    :enable-time-picker="mode !== 'date'"
    :time-picker-inline="true"
    :format="format"
    :placeholder="placeholder"
    :teleport="false"
    :shadow="false"
    auto-apply
    :class="themeClass"
    :disabled="disabled"
    :readonly="readonly"
    :min-date="minDate"
    :max-date="maxDate"
  >
    <!-- Custom Input Slot -->
    <template #trigger="{ togglePopover }">
      <div
        @click="togglePopover"
        class="flex items-center justify-between rounded-lg p-4 w-full cursor-pointer border transition-colors duration-200 select-none"
        :class="[theme === 'blue'
          ? 'border-sky-400 bg-sky-100 text-sky-800 hover:border-sky-500'
          : 'border-gray-600 bg-gray-700 text-gray-100 hover:border-gray-400',
          textAlignClass,
          { 'border-red-500': invalid }]"
      >
        <slot name="prefix">
          <div class="flex items-center justify-center">
            <Icon :icon="prefixIcon" />
          </div>
        </slot>

        <input
          type="text"
          readonly
          class="flex-1 bg-transparent outline-none text-sm truncate cursor-pointer"
          :value="range
            ? Array.isArray(value)
              ? `${formatDate(value[0])} - ${formatDate(value[1])}`
              : ''
            : formatDate(value)"
        />
        <span v-if="suffixIcon" class="ml-2 text-lg">{{ suffixIcon }}</span>
      </div>
    </template>
  </VueDatePicker>
</ClientOnly>

    <!-- Anzeige -->
    <div class="mt-4 text-sm space-y-1">
      <p><span class="font-medium">Start:</span> {{ range ? formatDate(Array.isArray(value) ? value[0] : value) : '-' }}</p>
      <p><span class="font-medium">Ende:</span> {{ range ? formatDate(Array.isArray(value) ? value[1] : null) : '-' }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, defineProps, defineEmits } from 'vue'
import VueDatePicker from '@vuepic/vue-datepicker'
import '@vuepic/vue-datepicker/dist/main.css'
import Icon from "@/components/icons/icon.vue";

const props = defineProps({
  modelValue: { type: [Date, Array, null], default: null },
  label: { type: String, default: '' },
  placeholder: { type: String, default: 'Wähle Zeitraum' },
  disabled: { type: Boolean, default: false },
  readonly: { type: Boolean, default: false },
  invalid: { type: Boolean, default: false },
  range: { type: Boolean, default: false },
  minDate: { type: Date, default: undefined },
  maxDate: { type: Date, default: undefined },
  prefixIcon: { type: String, default: '' },
  suffixIcon: { type: String, default: '' },
  textAlign: { type: String as () => 'left' | 'center' | 'right', default: 'left' },
  mode: { type: String as () => 'date' | 'time' | 'datetime', default: 'date' },
  format: { type: String, default: 'dd.MM.yyyy HH:mm' }
})

const emit = defineEmits(['update:modelValue'])

const theme = ref('blue')
const themeClass = computed(() =>
  theme.value === 'blue' ? 'dp__theme_blue' : 'dp__theme_dark'
)

const textAlignClass = computed(() => {
  switch (props.textAlign) {
    case 'center': return 'text-center'
    case 'right': return 'text-right'
    default: return 'text-left'
  }
})

const type = computed(() => {
  switch (props.mode) {
    case 'time': return 'time'
    case 'datetime': return 'datetime'
    default: return 'date'
  }
})

const toggleTheme = () => {
  theme.value = theme.value === 'blue' ? 'dark' : 'blue'
}

// v-model binding
const value = computed({
  get: () => props.modelValue,
  set: v => emit('update:modelValue', v)
})

const formatDate = (date: Date | null) => {
  if (!date) return '-'
  return new Date(date).toLocaleString('de-DE', {
    dateStyle: 'short',
    timeStyle: 'short'
  })
}
</script>
