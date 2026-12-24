<script setup lang="ts">
import { CLIENTS } from "~/constants/clients";
</script>

<template>
  <section
    class="relative isolate content-grid justify-items-center bg-brand-900 overflow-hidden"
  >
    <div
      class="py-about-client-py w-full mx-auto text-center flex flex-col items-center gap-about-client-gap lg:gap-8 lg:py-17.5"
    >
      <h2 class="text-preset-5 lg:text-preset-3">Some of our clients</h2>
      <ul
        class="flex flex-col gap-7 items-center md:flex-row md:gap-6 lg:gap-10"
      >
        <li v-for="client in CLIENTS" :key="client.name">
          <a :href="client.href">
            <NuxtImg
              :src="client.logo"
              :sizes="client.width"
              :alt="client.name"
            />
          </a>
        </li>
      </ul>
    </div>
    <SvgoIcon
      name="icon:bg-pattern-about-4"
      class="absolute breakout -z-10 -grid-left-12.5 -top-12.5 w-25 md:grid-left-0 lg:top-0 pointer-events-none"
      aria-hidden="true"
    />
  </section>
</template>
