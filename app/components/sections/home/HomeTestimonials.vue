<script setup lang="ts">
import { TESTIMONIALS } from "~/constants/testimonials";
</script>

<template>
  <section
    class="relative isolate content-grid bg-brand-850 pt-home-testimonial-pt pb-home-testimonial-pb lg:py-18.25"
  >
    <div
      class="flex flex-col gap-6 text-center items-center max-w-main mx-auto lg:max-w-none lg:gap-7"
    >
      <h2 class="text-preset-5 lg:text-preset-3 lg:max-w-116.5">
        Delivering real results for top companies. Some of our success stories.
      </h2>
      <ul class="grid gap-6 lg:grid-flow-col lg:gap-3.75">
        <li
          v-for="testimonial in TESTIMONIALS"
          :key="testimonial.name"
          class="relative isolate"
        >
          <figure
            class="flex flex-col gap-1 items-center text-center lg:gap-1.5"
          >
            <blockquote class="mt-4.5">
              <p class="text-preset-7-semibold">“{{ testimonial.quote }}”</p>
            </blockquote>
            <figcaption class="flex flex-col gap-2 items-center lg:gap-4">
              <div class="flex flex-col gap-0.25 text-center">
                <strong class="text-highlight-100 text-preset-6-bold">{{
                  testimonial.name
                }}</strong>
                <span class="text-preset-8 italic">{{ testimonial.role }}</span>
              </div>
              <NuxtImg
                :src="testimonial.avatar"
                :alt="`Portrait of ${testimonial.name}`"
                format="jpg"
                width="62"
                height="62"
                sizes="62px"
                class="size-7.75 rounded-full outline-2 outline-brand-400"
              />
            </figcaption>
          </figure>
          <SvgoIcon
            name="icon:icon-quotes"
            class="absolute -z-10 top-0 h-7 left-1/2 -translate-x-1/2 pointer-events-none"
            aria-hidden="true"
          />
        </li>
      </ul>
    </div>
    <SvgoIcon
      name="icon:bg-pattern-home-4-about-3"
      class="absolute breakout -z-10 h-12.5 grid-left-0 pointer-events-none"
      aria-hidden="true"
    />
    <SvgoIcon
      name="icon:bg-pattern-home-5"
      class="absolute breakout -z-10 w-25 bottom-0 grid-right-0 pointer-events-none"
      aria-hidden="true"
    />
  </section>
</template>
