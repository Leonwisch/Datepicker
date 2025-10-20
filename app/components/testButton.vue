<template>
  <button
    @click="handleClick"
    :class="[
      'rounded-md text-white font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1',
      size,
      colorClasses[color] || colorClasses['blue']
    ]"
  >
    <slot>{{ label }}</slot>
  </button>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    label?: string
    color?: string
    size?: string
    variant?: 'primary' | 'secondary' | 'danger'
  }>(),
  { label: 'Button', color: 'blue', size: 'py-2 px-4', variant: 'primary' }
)

const emit = defineEmits<{ (e: 'click'): void }>()

const handleClick = () => emit('click')

// Tailwind-Klassen für Farben
const colorClasses: Record<string, string> = {
  blue: 'bg-blue-500 hover:bg-blue-600',
  red: 'bg-red-500 hover:bg-red-600',
  green: 'bg-green-500 hover:bg-green-600',
  purple: 'bg-purple-500 hover:bg-purple-600',
  gray: 'bg-gray-500 hover:bg-gray-600',
  primary: 'bg-blue-500 hover:bg-blue-600',
  secondary: 'bg-gray-500 hover:bg-gray-600',
  danger: 'bg-red-500 hover:bg-red-600',
}
</script>
