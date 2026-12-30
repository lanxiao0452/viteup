<template>
  <section>
    <h1 class="text-6xl font-bold tracking-tight">Viteup</h1>
    <p class="text-muted-foreground text-base">This is the about page.</p>
    <div class="flex items-center gap-3">
      <RouterLink v-slot="{ navigate }" custom :to="{ name: 'index' }">
        <Button variant="outline" @click="navigate">Back to Home</Button>
      </RouterLink>
    </div>
  </section>
</template>

<script setup lang="ts">
import Button from '@/components/Button.vue'
</script>
