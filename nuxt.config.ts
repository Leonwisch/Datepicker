// https://nuxt.com/docs/api/configuration/nuxt-config

import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  ssr: false,
   build: {
  transpile: ['@vuepic/vue-datepicker']
  },
  vite: { plugins: [tailwindcss()] },
  css: ["./app/assets/tailwind.css",
    './app/assets/datepicker-theme.css'
  ],
  modules: ["@nuxt/icon"],
  icon: {
    componentName: "NuxtIcon",
  },
})
