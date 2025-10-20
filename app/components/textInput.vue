<template>
  <div class="flex flex-col gap-2">
    <label class="font-semibold text-gray-700">{{ label }}</label>
    <input
      type="text"
      :placeholder="placeholder"
      v-model="inputValue"
      :class="['border rounded-md p-2 focus:outline-none', colorClass]"
    />
    <p class="text-sm text-gray-500">Eingegebener Wert: {{ inputValue }}</p>
  </div>
</template>

<script setup>
import { ref, watch, computed } from 'vue'

const props = defineProps({
  label: { type: String, required: true },
  placeholder: { type: String, default: 'Gib etwas ein...' },
  modelValue: { type: String, default: '' },
  color: { type: String, default: 'blue' } // z. B. 'red', 'green', 'purple'
})

const emit = defineEmits(['update:modelValue'])

const inputValue = ref(props.modelValue)

watch(inputValue, (newVal) => {
  emit('update:modelValue', newVal)
})

// Dynamische Tailwind-Klassen für Farbe
const colorClass = computed(() => {
  return `border-${props.color}-300 focus:ring-2 focus:ring-${props.color}-400`
})
</script>
