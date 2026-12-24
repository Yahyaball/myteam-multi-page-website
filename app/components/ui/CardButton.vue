<script setup lang="ts">
defineProps<{
  isFlipped: boolean;
  name: string;
  id: string;
}>();
</script>

<template>
  <button
    type="button"
    class="cursor-pointer size-7 rounded-full bg-accent-500 flex items-center justify-center hover:bg-highlight-100 aria-expanded:bg-highlight-100 aria-expanded:hover:bg-accent-500 group transition-colors"
    :aria-expanded="isFlipped"
    :aria-controls="id"
    :aria-label="
      isFlipped ? `Close quote for ${name}` : `Show quote for ${name}`
    "
  >
    <SvgoIcon
      name="icon:icon-cross"
      class="w-2 group-aria-expanded:rotate-45 motion-safe:transition-transform"
      aria-hidden="true"
    />
  </button>
</template>
