<script setup lang="ts">
import IconTwitter from "~/assets/svg/icon-twitter.svg?component";
import IconLinkedin from "~/assets/svg/icon-linkedin.svg?component";
import SocialMediaHandle from "./SocialMediaHandle.vue";
import CardButton from "./CardButton.vue";
import type { DirectorItem } from "~/constants/directors.ts";

defineProps<{
  director: DirectorItem;
}>();

const isFlipped = ref(false);
const id = useId();
</script>

<template>
  <article class="relative w-full h-full">
    <div :id="id" class="w-full mb-3.5">
      <Transition name="flip" mode="out-in">
        <div
          v-if="!isFlipped"
          class="flex flex-col items-center gap-2 text-center bg-brand-900 px-1.5 pt-4 min-h-31.75"
        >
          <NuxtImg
            :src="director.avatar"
            :alt="`Portrait of ${director.name}`"
            class="w-12 rounded-full outline-2 outline-brand-400"
          />
          <div>
            <h3 class="text-highlight-100 text-preset-6-bold">
              {{ director.name }}
            </h3>
            <p class="text-preset-7-medium italic">{{ director.role }}</p>
          </div>
        </div>
        <div v-else class="text-center bg-brand-900 px-1.5 pt-4.5 min-h-31.75">
          <div class="flex flex-col items-center gap-2">
            <div class="flex flex-col gap-1">
              <h3 class="text-highlight-100 text-preset-6-bold">
                {{ director.name }}
              </h3>
              <blockquote>
                <p class="text-preset-7-semibold">
                  “Empowered teams create truly amazing products. Set the north
                  star and let them follow it.”
                </p>
              </blockquote>
            </div>
            <ul class="flex gap-2 items-center">
              <li>
                <SocialMediaHandle
                  :icon="IconTwitter"
                  href="https://twitter.com"
                  label="Follow us on Twitter"
                />
              </li>
              <li>
                <SocialMediaHandle
                  :icon="IconLinkedin"
                  href="https://linkedin.com"
                  label="Follow us on Linkedin"
                />
              </li>
            </ul>
          </div>
        </div>
      </Transition>
    </div>
    <CardButton
      :id="id"
      class="absolute bottom-0 left-1/2 -translate-x-1/2"
      :is-flipped="isFlipped"
      name="Nikita Marks"
      @click="isFlipped = !isFlipped"
    />
  </article>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .flip-enter-active {
    transition: transform 0.25s ease-out;
  }

  .flip-leave-active {
    transition: transform 0.25s ease-in;
  }

  .flip-enter-from {
    transform: rotateY(-90deg);
  }

  .flip-leave-to {
    transform: rotateY(90deg);
  }
}
</style>
