<script setup lang="ts">
import type { RouteLocationRaw } from "vue-router";
import type { VariantProps } from "tailwind-variants";
import { tv } from "../../utils/tv";

const button = tv({
  base: "h-5.5 flex items-center justify-center ring-2 ring-inset rounded-full text-preset-6-semibold lowercase transition-colors py-1 px-4",
  variants: {
    intent: {
      primary:
        "text-neutral-0 ring-neutral-0 hover:bg-neutral-0 hover:text-teal-950",
      secondary:
        "text-teal-900 ring-teal-900 hover:bg-teal-900 hover:text-neutral-0",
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
