<template>
  <main class="p-8 font-sans space-y-8">
    <h1 class="text-3xl font-bold mb-4">💡 Testseite: Buttons mit Tailwind & Props</h1>

    <!-- 1️⃣ Einfacher Button -->
    <section class="space-y-2">
      <h2 class="text-xl font-semibold">1️⃣ Einfacher Text-Button</h2>
      <TestButton label="Klick mich!" @click="onClickSimple" />
    </section>

    <!-- 2️⃣ Buttons mit Standardwerten -->
    <section class="space-y-2">
      <h2 class="text-xl font-semibold">2️⃣ Buttons mit Standardwerten</h2>
      <div class="flex gap-4">
        <TestButton /> <!-- Default -->
        <TestButton label="Rot" color="red" @click="onClickRed" />
      </div>
    </section>

    <!-- 3️⃣ Varianten Buttons -->
    <section class="space-y-2">
      <h2 class="text-xl font-semibold">3️⃣ Buttons mit Varianten</h2>
      <div class="flex gap-4">
        <TestButton label="Speichern" variant="primary" @click="onClickSave" />
        <TestButton label="Abbrechen" variant="secondary" @click="onClickCancel" />
        <TestButton label="Löschen" variant="danger" @click="onClickDelete" />
      </div>
    </section>

    <!-- 4️⃣ Button mit Slot (Icon + Text) -->
    <section class="space-y-2">
      <h2 class="text-xl font-semibold">4️⃣ Button mit Slot</h2>
      <div class="flex gap-4">
        <TestButton>
          <span>🔔 Benachrichtigung</span>
        </TestButton>
        <TestButton label="Normaler Button" @click="onClickNormal" />
      </div>
    </section>

    <!-- 5️⃣ Button mit Farbe, Größe & Klick-Event -->
    <section class="space-y-2">
      <h2 class="text-xl font-semibold">5️⃣ Buttons mit Farbe & Größe</h2>
      <div class="flex gap-4">
        <TestButton color="green" size="py-10 px-20" @click="onClickGreen">
          ✅ Bestätigen
        </TestButton>
        <TestButton color="purple" size="py-5 px-10" @click="onClickPurple">
          ✨ Lila
        </TestButton>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import TestButton from '../components/testButton.vue'

// Klick-Funktionen definieren
const onClickSimple = () => alert('Einfacher Button geklickt!')
const onClickRed = () => alert('Roter Button geklickt!')
const onClickSave = () => alert('Speichern geklickt!')
const onClickCancel = () => alert('Abbrechen geklickt!')
const onClickDelete = () => alert('Löschen geklickt!')
const onClickNormal = () => alert('Normaler Button geklickt!')
const onClickGreen = () => alert('Grüner Button geklickt!')
const onClickPurple = () => alert('Lila Button geklickt!')
</script>
