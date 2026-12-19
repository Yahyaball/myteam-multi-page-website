<script setup lang="ts">
import BaseHeader from "~/components/ui/BaseHeader.vue";

const isOpen = useTemplateRef<{ isOpen: boolean }>("header");
</script>

<template>
  <div>
    <div class="pt-[clamp(3rem,1.986rem+4.326vw,4.063rem)] lg:pt-[4.5625rem]">
      <BaseHeader ref="header" />
    </div>
    <main class="contents" :inert="isOpen?.isOpen">
      <slot />
    </main>
  </div>
</template>
