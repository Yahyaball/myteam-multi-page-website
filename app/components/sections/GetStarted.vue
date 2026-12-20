<script setup lang="ts">
import BaseButton from "../ui/BaseButton.vue";

const nav = useNavRoutes();
</script>

<template>
  <section
    class="relative isolate content-grid bg-accent-500 text-brand-900 py-footer-contact-py overflow-y-clip lg:py-9.5"
  >
    <div
      class="flex flex-col gap-3 items-center text-center md:flex-row max-w-main mx-auto w-full md:justify-between lg:max-w-114.5"
    >
      <h2 class="text-preset-5 lg:text-preset-3">Ready to get started?</h2>
      <BaseButton v-if="nav.contact" :to="nav.contact.to" intent="secondary">{{
        nav.contact.label
      }}</BaseButton>
    </div>
    <SvgoIcon
      name="icon:bg-pattern-home-6-about-5"
      class="absolute breakout -z-10 w-25 grid-left-0 -bottom-2.75 pointer-events-none lg:bottom-0"
      aria-hidden="true"
    />
  </section>
</template>
