<template>
  <section>
    <h1 class="text-6xl font-bold tracking-tight">Viteup</h1>
    <p class="text-muted-foreground text-base">
      Edit
      <code class="bg-muted text-foreground rounded-md px-1.5 py-0.5 text-sm">src/App.vue</code>
      to get started.
    </p>
    <div class="flex items-center gap-3">
      <Button @click="count++">Count is {{ count }}</Button>
      <RouterLink v-slot="{ navigate }" custom :to="{ name: 'about' }">
        <Button variant="outline" @click="navigate">About</Button>
      </RouterLink>
    </div>
  </section>
  <section>
    <div
      class="text-muted-foreground flex w-full items-center gap-4 text-sm font-medium [&:before,&:after]:inline-flex [&:before,&:after]:flex-1 [&:before,&:after]:border-t [&:before,&:after]:content-['']"
    >
      Built with
    </div>
    <div class="flex items-center justify-center gap-6">
      <span
        v-for="item in builtWith"
        :key="item"
        class="text-muted-foreground text-sm font-medium"
        >{{ item }}</span
      >
    </div>
  </section>
</template>

<script setup lang="ts">
import Button from '@/components/Button.vue'
import { ref } from 'vue'

const count = ref(0)

const builtWith = ['Vue', 'Vite', 'Oxc', 'Tailwind CSS']
</script>
