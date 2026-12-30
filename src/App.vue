<template>
  <main
    class="relative flex min-h-svh flex-col items-center justify-center gap-16 px-6 py-16 [&_section]:flex [&_section]:w-full [&_section]:max-w-xl [&_section]:flex-col [&_section]:items-center [&_section]:gap-6"
  >
    <div
      class="text-muted-foreground bg-muted absolute top-4 right-4 inline-flex h-8 w-fit items-center justify-center rounded-lg p-0.75"
    >
      <button
        v-for="theme in themes"
        :key="theme.value"
        :data-active="activeTheme === theme.value"
        @click="activeTheme = theme.value"
        class="text-foreground/60 hover:text-foreground dark:text-muted-foreground dark:hover:text-foreground data-[active=true]:bg-background data-[active=true]:text-foreground dark:data-[active=true]:border-input dark:data-[active=true]:bg-input/30 dark:data-[active=true]:text-foreground inline-flex items-center justify-center rounded-md border border-transparent px-1.5 py-0.5 text-sm font-medium whitespace-nowrap transition-all outline-none select-none"
      >
        {{ theme.label }}
      </button>
    </div>
    <RouterView />
  </main>
</template>

<script setup lang="ts">
import { ref, watchEffect, onMounted, onUnmounted } from 'vue'

const storageKey = 'viteup-theme-appearance'
const themes = [
  { label: 'System', value: 'system' },
  { label: 'Light', value: 'light' },
  { label: 'Dark', value: 'dark' },
]
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)')
const savedTheme = localStorage.getItem(storageKey)
const activeTheme = ref(themes.find((theme) => theme.value === savedTheme)?.value ?? 'system')

function handleSystemThemeChange() {
  if (activeTheme.value === 'system') {
    document.documentElement.classList.toggle('dark', systemTheme.matches)
  }
}

watchEffect(() => {
  localStorage.setItem(storageKey, activeTheme.value)
  document.documentElement.classList.toggle(
    'dark',
    activeTheme.value === 'dark' || (activeTheme.value === 'system' && systemTheme.matches),
  )
})

onMounted(() => {
  systemTheme.addEventListener('change', handleSystemThemeChange)
})

onUnmounted(() => {
  systemTheme.removeEventListener('change', handleSystemThemeChange)
})
</script>
