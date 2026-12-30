<template>
  <button
    class="inline-flex h-9 shrink-0 items-center justify-center rounded-md border px-2.5 text-sm font-medium whitespace-nowrap transition-all outline-none select-none active:translate-y-px"
    :class="variants[variant]"
  >
    <slot></slot>
  </button>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'default' | 'outline' | 'ghost'
  }>(),
  {
    variant: 'default',
  },
)

const variants = {
  default: 'bg-primary text-primary-foreground hover:bg-primary/80 border-transparent',
  outline:
    'bg-background hover:bg-muted hover:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 border-border',
  ghost: 'hover:bg-muted hover:text-foreground dark:hover:bg-muted/50 border-transparent',
}
</script>
