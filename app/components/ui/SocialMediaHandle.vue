<script setup lang="ts">
defineProps<{
  href: string;
  icon: Component;
  label: string;
}>();
</script>

<template>
  <a
    :href="href"
    target="_blank"
    rel="noopener noreferrer"
    :aria-label="label"
    class="group"
  >
    <component
      :is="icon"
      class="w-3 group-hover:[&_path]:fill-accent-500 [&_path]:transition-colors"
      aria-hidden="true"
    />
  </a>
</template>
