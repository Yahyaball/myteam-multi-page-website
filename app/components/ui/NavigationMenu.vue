<script setup lang="ts">
import type { RouteLocationRaw } from "vue-router";

const props = defineProps<{
  to?: RouteLocationRaw;
  href?: string;
}>();

const componentTag = computed(() => {
  if (props.to) return resolveComponent("NuxtLink");
  if (props.href) return "a";
  return "button";
});
</script>

<template>
  <component
    :is="componentTag"
    :to="to"
    :href="href"
    class="text-preset-6-semibold lowercase cursor-pointer hover:text-accent-500 transition-colors"
  >
    <slot />
  </component>
</template>
