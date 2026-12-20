<script setup lang="ts">
import { MANAGE_ITEMS } from "~/constants/manage";
</script>

<template>
  <section
    class="relative isolate content-grid bg-brand-900 pt-home-manage-pt pb-home-manage-pb overflow-x-clip lg:py-17.25"
  >
    <div
      class="flex flex-col gap-4 w-full max-w-main mx-auto lg:max-w-none lg:gap-7"
    >
      <div class="h-0.5 w-6.25 bg-accent-500" />
      <div
        class="grid auto-rows-min gap-home-manage-gap lg:grid-cols-manage lg:justify-between"
      >
        <h2 class="text-preset-5 max-w-home-manage-h2 lg:text-preset-3">
          Build & manage distributed teams like no one else.
        </h2>
        <ul class="flex flex-col gap-6 md:gap-3">
          <li
            v-for="item in MANAGE_ITEMS"
            :key="item.title"
            class="flex flex-col gap-2 items-center text-center md:flex-row md:text-start md:items-start md:gap-3"
          >
            <component
              :is="item.icon"
              class="w-9 shrink-0"
              aria-hidden="true"
            />
            <div class="flex flex-col gap-1 md:gap-2">
              <h3 class="text-preset-6-bold text-accent-500">
                {{ item.title }}
              </h3>
              <p class="text-preset-7-semibold text-surface-0/80">
                {{ item.description }}
              </p>
            </div>
          </li>
        </ul>
      </div>
    </div>
    <SvgoIcon
      name="icon:bg-pattern-home-3"
      class="absolute w-25 breakout -grid-right-12.5 -z-10 lg:bottom-0 pointer-events-none"
      aria-hidden="true"
    />
  </section>
</template>
