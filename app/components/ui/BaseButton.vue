<script setup lang="ts">
import type { RouteLocationRaw } from "vue-router";
import type { VariantProps } from "tailwind-variants";
import { tv } from "../../utils/tv";

const button = tv({
  base: "h-5.5 flex items-center justify-center ring-2 ring-inset rounded-full text-preset-6-semibold lowercase transition-colors py-1 px-4",
  variants: {
    intent: {
      primary:
        "text-surface-0 ring-surface-0 hover:bg-surface-0 hover:text-brand-950",
      secondary:
        "text-brand-900 ring-brand-900 hover:bg-brand-900 hover:text-surface-0",
    },
  },
  defaultVariants: {
    intent: "primary",
  },
});

type ButtonVariants = VariantProps<typeof button>;

const props = defineProps<{
  to?: RouteLocationRaw;
  href?: string;
  intent?: ButtonVariants["intent"];
}>();

const styles = computed(() => button({ intent: props.intent }));

const componentTag = computed(() => {
  if (props.to) return resolveComponent("NuxtLink");
  if (props.href) return "a";
  return "button";
});
</script>

<template>
  <component :is="componentTag" :to="to" :href="href" :class="styles">
    <slot />
  </component>
</template>
