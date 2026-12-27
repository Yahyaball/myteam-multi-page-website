<script setup lang="ts">
import AboutCard from "~/components/ui/AboutCard.vue";
import { DIRECTORS } from "~/constants/directors";
</script>

<template>
  <section
    class="relative isolate content-grid justify-items-center bg-brand-850 overflow-hidden"
  >
    <div
      class="py-about-directors-py flex flex-col gap-6 max-w-main mx-auto w-full items-center lg:max-w-none lg:py-17.5 lg:gap-8"
    >
      <h2 class="text-preset-5 lg:text-preset-3">Meet the directors</h2>
      <ul
        class="w-full grid md:grid-cols-2 gap-y-grid-directors gap-x-1.25 lg:grid-cols-3 lg:gap-x-3.75"
      >
        <li v-for="director in DIRECTORS" :key="director.name">
          <AboutCard :director="director" />
        </li>
      </ul>
    </div>
    <SvgoIcon
      name="icon:bg-pattern-about-2-contact-1"
      class="absolute breakout -z-10 w-25 -grid-left-12.5 -top-12.5 pointer-events-none md:top-0"
      aria-hidden="true"
    />
    <SvgoIcon
      name="icon:bg-pattern-home-4-about-3"
      class="absolute breakout -z-10 h-12.5 grid-right-0 bottom-0 pointer-events-none"
      aria-hidden="true"
    />
  </section>
</template>
