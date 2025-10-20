<template>
  <div class="max-w-md mx-auto mt-10 p-4 space-y-6">
    <TextInput label="Blaues Inputfeld" v-model="name" color="blue" />
    <TextInput label="Rotes Inputfeld" v-model="email" color="red" />
    <TextInput label="Grünes Inputfeld" v-model="city" color="green" />
  </div>
</template>


<script setup>
import { ref } from 'vue'
import TextInput from '../components/textInput.vue'

const name = ref('')
const email = ref('')
const city = ref('')
</script>
