<script setup lang="ts">
import BaseHeader from "~/components/ui/BaseHeader.vue";

const isOpen = useTemplateRef<{ isOpen: boolean }>("header");
</script>

<template>
  <div>
    <div class="pt-header-pt lg:pt-header-pt-desktop">
      <BaseHeader ref="header" />
    </div>
    <main class="contents" :inert="isOpen?.isOpen">
      <slot />
    </main>
  </div>
</template>
